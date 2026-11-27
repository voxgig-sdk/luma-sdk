# CalendarAdmin entity test

import json
import os
import time

import pytest

from luma_sdk.utility.voxgig_struct import voxgig_struct as vs
from luma_sdk import LumaSDK
from luma_sdk.core import helpers
from luma_sdk.config import shared_config
from luma_sdk.feature.base_feature import LumaBaseFeature

_TEST_DIR = os.path.dirname(os.path.abspath(__file__))
from test import runner


class _FailHook(LumaBaseFeature):
    def __init__(self):
        super().__init__()
        self.name = "failhook"
        self.unexpected = 0

    def init(self, ctx, options):
        pass

    def PreSpec(self, ctx):
        raise RuntimeError("calendar_admin hook failed")

    def PreUnexpected(self, ctx):
        self.unexpected += 1



# main.kit.test.live.strict is true (the default is true): a live
# request that fails, or a live test missing an input it needs,
# fails the test.
# An account with no record for a test to read skips it either way.
LIVE_STRICT = True


class TestCalendarAdminEntity:

    def test_should_create_instance(self):
        testsdk = LumaSDK.test(None, None)
        ent = testsdk.CalendarAdmin(None)
        assert ent is not None

    def test_should_stream(self):
        # The entity stream(action, ...) method runs the op
        # pipeline and yields result items. With the streaming feature active
        # it yields the feature's incremental output; otherwise it falls back
        # to the materialised list so stream always yields.
        seed = {
            "entity": {
                "calendar_admin": {
                    "s1": {"id": "s1"},
                    "s2": {"id": "s2"},
                    "s3": {"id": "s3"},
                }
            }
        }

        # Fallback: streaming inactive -> yields the materialised list items.
        base = LumaSDK.test(seed, None)
        seen = list(base.CalendarAdmin(None).stream("list", None, None))
        assert len(seen) == 3

        # Inbound: streaming active -> yields each item from the feature.
        from luma_sdk.config import shared_config
        cfg = shared_config()
        if isinstance(cfg.get("feature"), dict) and "streaming" in cfg["feature"]:
            sdk = LumaSDK.test(
                seed, {"feature": {"streaming": {"active": True}}})
            got = []
            for item in sdk.CalendarAdmin(None).stream("list", None, None):
                if isinstance(item, list):
                    got.extend(item)
                else:
                    got.append(item)
            assert len(got) == 3

    def test_should_report_a_failed_stream(self):
        offline = {"net": {"offline": True}}
        with pytest.raises(Exception, match="offline"):
            list(LumaSDK.test(offline, None).CalendarAdmin(None).stream("list", None, None))

        quiet = {"ctrl": {"throw": False}}
        list(LumaSDK.test(offline, None).CalendarAdmin(None).stream("list", None, quiet))

        if "rbac" in (shared_config().get("feature") or {}):
            denied = LumaSDK.test(
                None, {"feature": {"rbac": {"active": True, "deny": True}}})
            with pytest.raises(Exception) as err:
                list(denied.CalendarAdmin(None).stream("list", None, None))
            assert "rbac_denied" == getattr(err.value, "code", None)

    def test_should_leave_the_callers_ctrl(self):
        explain = {}
        ctrl = {"explain": explain}
        list(LumaSDK.test(None, None).CalendarAdmin(None).stream("list", None, {"ctrl": ctrl}))
        assert ["explain"] == list(ctrl.keys())
        assert explain is ctrl["explain"] and 0 < len(explain)

    def test_should_fire_pre_unexpected(self):
        hook = _FailHook()
        client = LumaSDK({"feature": {"test": {"active": True}}, "extend": [hook]})
        with pytest.raises(Exception, match="hook failed"):
            client.CalendarAdmin(None).list(None, None)
        assert 0 < hook.unexpected

        fired = hook.unexpected
        assert client.CalendarAdmin(None).list(None, {"throw": False}) is None
        assert fired < hook.unexpected

    def test_should_refuse_an_invalid_request(self):
        if "validate" not in (shared_config().get("feature") or {}):
            pytest.skip("feature not present in this SDK: validate")
        client = LumaSDK.test(
            None, {"feature": {"validate": {"active": True}}})
        with pytest.raises(Exception) as err:
            client.CalendarAdmin(None).list({"avatar_url": 1}, None)
        assert "validate_failed" == getattr(err.value, "code", None)

    def test_should_run_basic_flow(self):
        setup = _calendar_admin_basic_setup(None)
        # Per-op sdk-test-control.json skip — basic test exercises a flow with
        # multiple ops; skipping any one skips the whole flow (steps depend
        # on each other).
        _live = setup.get("live", False)
        for _op in ["create", "list"]:
            _skip, _reason = runner.is_control_skipped("entityOp", "calendar_admin." + _op, "live" if _live else "unit")
            if _skip:
                pytest.skip(_reason or "skipped via sdk-test-control.json")
                return
        if setup["live"] and os.environ.get("VOXGIG_GETONLY_GUARD") == "TRUE":
            print("LIVE STEP {\"id\":\"calendar_admin.create.0\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs POST /v1/calendars/admins/add\"}")
            return self._run_get_only_flow(setup)

        client = setup["client"]

        if setup["live"]:
            runner.live_pace()
        # CREATE
        calendar_admin_ref01_ent = client.CalendarAdmin(None)
        calendar_admin_ref01_data = helpers.to_map(vs.getprop(
            vs.getpath(setup["data"], "new.calendar_admin"), "calendar_admin_ref01"))

        calendar_admin_ref01_data = helpers.to_map(runner.entity_data(calendar_admin_ref01_ent.create(calendar_admin_ref01_data, None)))
        assert calendar_admin_ref01_data is not None
        assert calendar_admin_ref01_data["id"] is not None

        if setup["live"]:
            runner.live_pace()
        # LIST
        calendar_admin_ref01_match = {}

        calendar_admin_ref01_list_result = calendar_admin_ref01_ent.list(calendar_admin_ref01_match, None)
        assert isinstance(calendar_admin_ref01_list_result, list)

        found_item = vs.select(
            runner.entity_list_to_data(calendar_admin_ref01_list_result),
            {"id": calendar_admin_ref01_data["id"]})
        assert not vs.isempty(found_item)


    def _run_get_only_flow(self, setup):
        client = setup["client"]

        # Bootstrap entity data from existing test data.
        calendar_admin_ref01_data_raw = vs.items(helpers.to_map(
            vs.getpath(setup["data"], "existing.calendar_admin")))
        calendar_admin_ref01_data = None
        if len(calendar_admin_ref01_data_raw) > 0:
            calendar_admin_ref01_data = helpers.to_map(calendar_admin_ref01_data_raw[0][1])

        if setup["live"]:
            runner.live_pace()
        # LIST
        calendar_admin_ref01_ent = client.CalendarAdmin(None)
        calendar_admin_ref01_match = {}

        calendar_admin_ref01_list_result = calendar_admin_ref01_ent.list(calendar_admin_ref01_match, None)
        assert isinstance(calendar_admin_ref01_list_result, list)



def _calendar_admin_basic_setup(extra):
    runner.load_env_local()

    entity_data_file = os.path.join(_TEST_DIR, "../../.sdk/test/entity/calendar_admin/CalendarAdminTestData.json")
    with open(entity_data_file, "r", encoding="utf-8") as f:
        entity_data_source = f.read()

    entity_data = json.loads(entity_data_source)

    options = {}
    options["entity"] = entity_data.get("existing")

    client = LumaSDK.test(options, extra)

    # Generate idmap via transform.
    idmap = vs.transform(
        ["calendar_admin01", "calendar_admin02", "calendar_admin03"],
        {
            "`$PACK`": ["", {
                "`$KEY`": "`$COPY`",
                "`$VAL`": ["`$FORMAT`", "upper", "`$COPY`"],
            }],
        }
    )

    # Whether *_ENTID supplied the idmap, read before env_override consumes
    # it: without it, the ids a live flow binds are the fixture's synthetic ones.
    _entid_env_raw = os.environ.get(
        "LUMA_TEST_CALENDAR_ADMIN_ENTID")
    _idmap_overridden = _entid_env_raw is not None and _entid_env_raw.strip().startswith("{")

    env = runner.env_override({
        "LUMA_TEST_CALENDAR_ADMIN_ENTID": idmap,
        "LUMA_TEST_LIVE": "FALSE",
        "LUMA_TEST_EXPLAIN": "FALSE",
        "LUMA_APIKEY": "",
    })

    idmap_resolved = helpers.to_map(
        env.get("LUMA_TEST_CALENDAR_ADMIN_ENTID"))
    if idmap_resolved is None:
        idmap_resolved = helpers.to_map(idmap)

    if env.get("LUMA_TEST_LIVE") == "TRUE":
        merged_opts = vs.merge([
            # FIRST, so the generated fields below win: sdk-test-control.json's
            # test.client.options adds to the live client, it does not
            # redirect it.
            runner.live_client_options(),
            {
                "apikey": env.get("LUMA_APIKEY"),
            },
            extra or {},
        ])
        client = LumaSDK(helpers.to_map(merged_opts))

    _live = env.get("LUMA_TEST_LIVE") == "TRUE"
    return {
        "client": client,
        "data": entity_data,
        "idmap": idmap_resolved,
        "env": env,
        "explain": env.get("LUMA_TEST_EXPLAIN") == "TRUE",
        "live": _live,
        "synthetic_only": _live and not _idmap_overridden,
        "now": int(time.time() * 1000),
    }
