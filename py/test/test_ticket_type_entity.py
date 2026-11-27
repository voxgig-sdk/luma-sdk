# TicketType entity test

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
        raise RuntimeError("ticket_type hook failed")

    def PreUnexpected(self, ctx):
        self.unexpected += 1



# main.kit.test.live.strict is true (the default is true): a live
# request that fails, or a live test missing an input it needs,
# fails the test.
# An account with no record for a test to read skips it either way.
LIVE_STRICT = True


class TestTicketTypeEntity:

    def test_should_create_instance(self):
        testsdk = LumaSDK.test(None, None)
        ent = testsdk.TicketType(None)
        assert ent is not None

    def test_should_stream(self):
        # The entity stream(action, ...) method runs the op
        # pipeline and yields result items. With the streaming feature active
        # it yields the feature's incremental output; otherwise it falls back
        # to the materialised list so stream always yields.
        seed = {
            "entity": {
                "ticket_type": {
                    "s1": {"id": "s1"},
                    "s2": {"id": "s2"},
                    "s3": {"id": "s3"},
                }
            }
        }

        # Fallback: streaming inactive -> yields the materialised list items.
        base = LumaSDK.test(seed, None)
        seen = list(base.TicketType(None).stream("list", None, None))
        assert len(seen) == 3

        # Inbound: streaming active -> yields each item from the feature.
        from luma_sdk.config import shared_config
        cfg = shared_config()
        if isinstance(cfg.get("feature"), dict) and "streaming" in cfg["feature"]:
            sdk = LumaSDK.test(
                seed, {"feature": {"streaming": {"active": True}}})
            got = []
            for item in sdk.TicketType(None).stream("list", None, None):
                if isinstance(item, list):
                    got.extend(item)
                else:
                    got.append(item)
            assert len(got) == 3

    def test_should_report_a_failed_stream(self):
        offline = {"net": {"offline": True}}
        with pytest.raises(Exception, match="offline"):
            list(LumaSDK.test(offline, None).TicketType(None).stream("list", None, None))

        quiet = {"ctrl": {"throw": False}}
        list(LumaSDK.test(offline, None).TicketType(None).stream("list", None, quiet))

        if "rbac" in (shared_config().get("feature") or {}):
            denied = LumaSDK.test(
                None, {"feature": {"rbac": {"active": True, "deny": True}}})
            with pytest.raises(Exception) as err:
                list(denied.TicketType(None).stream("list", None, None))
            assert "rbac_denied" == getattr(err.value, "code", None)

    def test_should_leave_the_callers_ctrl(self):
        explain = {}
        ctrl = {"explain": explain}
        list(LumaSDK.test(None, None).TicketType(None).stream("list", None, {"ctrl": ctrl}))
        assert ["explain"] == list(ctrl.keys())
        assert explain is ctrl["explain"] and 0 < len(explain)

    def test_should_fire_pre_unexpected(self):
        hook = _FailHook()
        client = LumaSDK({"feature": {"test": {"active": True}}, "extend": [hook]})
        with pytest.raises(Exception, match="hook failed"):
            client.TicketType(None).list(None, None)
        assert 0 < hook.unexpected

        fired = hook.unexpected
        assert client.TicketType(None).list(None, {"throw": False}) is None
        assert fired < hook.unexpected

    def test_should_validate_each_listed_record(self):
        if "validate" not in (shared_config().get("feature") or {}):
            pytest.skip("feature not present in this SDK: validate")
        opts = {"feature": {"validate": {"active": True, "request": False, "response": True}}}
        listed = LumaSDK.test({"entity": {"ticket_type": {"v1": {"cents": "x", "event_id": "x", "event_ticket_type_id": "x", "min_cents": "x", "name": "x", "tint_color": "x", "type": "x", "valid_end_at": "x", "valid_start_at": "x"}}}}, opts).TicketType(None).list(None, None)
        assert ["v1"] == [ent.data_get().get("id") for ent in listed]
        with pytest.raises(Exception) as err:
            LumaSDK.test({"entity": {"ticket_type": {"v1": {"cents": "x", "event_id": "x", "event_ticket_type_id": "x", "min_cents": "x", "name": "x", "tint_color": "x", "type": "x", "valid_end_at": "x", "valid_start_at": "x", "description": 1}}}}, opts).TicketType(None).list(None, None)
        assert "validate_failed" == getattr(err.value, "code", None)

    def test_should_refuse_an_invalid_request(self):
        if "validate" not in (shared_config().get("feature") or {}):
            pytest.skip("feature not present in this SDK: validate")
        client = LumaSDK.test(
            None, {"feature": {"validate": {"active": True}}})
        with pytest.raises(Exception) as err:
            client.TicketType(None).list({"event_id": 1}, None)
        assert "validate_failed" == getattr(err.value, "code", None)

    def test_should_run_basic_flow(self):
        setup = _ticket_type_basic_setup(None)
        # Per-op sdk-test-control.json skip — basic test exercises a flow with
        # multiple ops; skipping any one skips the whole flow (steps depend
        # on each other).
        _live = setup.get("live", False)
        for _op in ["create", "list", "update", "load", "remove"]:
            _skip, _reason = runner.is_control_skipped("entityOp", "ticket_type." + _op, "live" if _live else "unit")
            if _skip:
                pytest.skip(_reason or "skipped via sdk-test-control.json")
                return
        if setup["live"] and os.environ.get("VOXGIG_GETONLY_GUARD") == "TRUE":
            print("LIVE STEP {\"id\":\"ticket_type.create.0\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs POST /v1/events/ticket-types/create\"}")
            print("LIVE STEP {\"id\":\"ticket_type.update.2\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs POST /v1/events/ticket-types/update\"}")
            print("LIVE STEP {\"id\":\"ticket_type.remove.4\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs POST /v1/events/ticket-types/delete\"}")
            print("LIVE STEP {\"id\":\"ticket_type.list.5\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: checks a removal this run does not make\"}")
            return self._run_get_only_flow(setup)

        client = setup["client"]

        if setup["live"]:
            runner.live_pace()
        # CREATE
        ticket_type_ref01_ent = client.TicketType(None)
        ticket_type_ref01_data = helpers.to_map(vs.getprop(
            vs.getpath(setup["data"], "new.ticket_type"), "ticket_type_ref01"))

        ticket_type_ref01_data = helpers.to_map(runner.entity_data(ticket_type_ref01_ent.create(ticket_type_ref01_data, None)))
        assert ticket_type_ref01_data is not None
        assert ticket_type_ref01_data["id"] is not None

        if setup["live"]:
            runner.live_pace()
        # LIST
        ticket_type_ref01_match = {}

        ticket_type_ref01_list_result = ticket_type_ref01_ent.list(ticket_type_ref01_match, None)
        assert isinstance(ticket_type_ref01_list_result, list)

        found_item = vs.select(
            runner.entity_list_to_data(ticket_type_ref01_list_result),
            {"id": ticket_type_ref01_data["id"]})
        assert not vs.isempty(found_item)

        if setup["live"]:
            runner.live_pace()
        # UPDATE
        ticket_type_ref01_data_up0_up = {
            "id": ticket_type_ref01_data["id"],
        }

        ticket_type_ref01_markdef_up0_name = "currency"
        ticket_type_ref01_markdef_up0_value = "Mark01-ticket_type_ref01_" + str(setup["now"])
        ticket_type_ref01_data_up0_up[ticket_type_ref01_markdef_up0_name] = ticket_type_ref01_markdef_up0_value

        ticket_type_ref01_resdata_up0 = helpers.to_map(runner.entity_data(ticket_type_ref01_ent.update(ticket_type_ref01_data_up0_up, None)))
        assert ticket_type_ref01_resdata_up0 is not None
        assert runner.live_same_id(ticket_type_ref01_resdata_up0.get("id"), ticket_type_ref01_data_up0_up["id"])
        assert ticket_type_ref01_resdata_up0[ticket_type_ref01_markdef_up0_name] == ticket_type_ref01_markdef_up0_value

        if setup["live"]:
            runner.live_pace()
        # LOAD
        ticket_type_ref01_match_dt0 = {
            "id": ticket_type_ref01_data["id"],
        }
        ticket_type_ref01_data_dt0_loaded = ticket_type_ref01_ent.load(ticket_type_ref01_match_dt0, None)
        ticket_type_ref01_data_dt0_load_result = helpers.to_map(runner.entity_data(ticket_type_ref01_data_dt0_loaded))
        assert ticket_type_ref01_data_dt0_load_result is not None
        assert runner.live_same_id(ticket_type_ref01_data_dt0_load_result.get("id"), ticket_type_ref01_data["id"])

        if setup["live"]:
            runner.live_pace()
        # REMOVE
        ticket_type_ref01_match_rm0 = {
            "id": ticket_type_ref01_data["id"],
        }
        ticket_type_ref01_ent.remove(ticket_type_ref01_match_rm0, None)

        if setup["live"]:
            runner.live_pace()
        # LIST
        ticket_type_ref01_match_rt0 = {}

        ticket_type_ref01_list_rt0_result = ticket_type_ref01_ent.list(ticket_type_ref01_match_rt0, None)
        assert isinstance(ticket_type_ref01_list_rt0_result, list)

        not_found_item = vs.select(
            runner.entity_list_to_data(ticket_type_ref01_list_rt0_result),
            {"id": ticket_type_ref01_data["id"]})
        assert vs.isempty(not_found_item)


    def _run_get_only_flow(self, setup):
        client = setup["client"]
        if setup["live"]:
            _live_id = None if setup.get("synthetic_only") else setup["idmap"].get("ticket_type01")
            runner.live_pace()
            runner.live_existing(setup, LIVE_STRICT, "ticket_type",
                                 lambda: client.TicketType(None).list({}, None),
                                 "id", _live_id)

        # Bootstrap entity data from existing test data.
        ticket_type_ref01_data_raw = vs.items(helpers.to_map(
            vs.getpath(setup["data"], "existing.ticket_type")))
        ticket_type_ref01_data = None
        if len(ticket_type_ref01_data_raw) > 0:
            ticket_type_ref01_data = helpers.to_map(ticket_type_ref01_data_raw[0][1])

        if setup["live"]:
            runner.live_pace()
        # LIST
        ticket_type_ref01_ent = client.TicketType(None)
        ticket_type_ref01_match = {}

        ticket_type_ref01_list_result = ticket_type_ref01_ent.list(ticket_type_ref01_match, None)
        assert isinstance(ticket_type_ref01_list_result, list)

        if setup["live"]:
            runner.live_pace()
        # LOAD
        ticket_type_ref01_match_dt0 = {
            "id": ticket_type_ref01_data["id"],
        }
        ticket_type_ref01_data_dt0_loaded = ticket_type_ref01_ent.load(ticket_type_ref01_match_dt0, None)
        ticket_type_ref01_data_dt0_load_result = helpers.to_map(runner.entity_data(ticket_type_ref01_data_dt0_loaded))
        assert ticket_type_ref01_data_dt0_load_result is not None
        assert runner.live_same_id(ticket_type_ref01_data_dt0_load_result.get("id"), ticket_type_ref01_data["id"])



def _ticket_type_basic_setup(extra):
    runner.load_env_local()

    entity_data_file = os.path.join(_TEST_DIR, "../../.sdk/test/entity/ticket_type/TicketTypeTestData.json")
    with open(entity_data_file, "r", encoding="utf-8") as f:
        entity_data_source = f.read()

    entity_data = json.loads(entity_data_source)

    options = {}
    options["entity"] = entity_data.get("existing")

    client = LumaSDK.test(options, extra)

    # Generate idmap via transform.
    idmap = vs.transform(
        ["ticket_type01", "ticket_type02", "ticket_type03"],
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
        "LUMA_TEST_TICKET_TYPE_ENTID")
    _idmap_overridden = _entid_env_raw is not None and _entid_env_raw.strip().startswith("{")

    env = runner.env_override({
        "LUMA_TEST_TICKET_TYPE_ENTID": idmap,
        "LUMA_TEST_LIVE": "FALSE",
        "LUMA_TEST_EXPLAIN": "FALSE",
        "LUMA_APIKEY": "",
    })

    idmap_resolved = helpers.to_map(
        env.get("LUMA_TEST_TICKET_TYPE_ENTID"))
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
