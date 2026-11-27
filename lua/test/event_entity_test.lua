-- Event entity test

local json = require("dkjson")
local vs = require("utility.struct.struct")
local sdk = require("luma_sdk")
local helpers = require("core.helpers")
local runner = require("test.runner")

local _test_dir = debug.getinfo(1, "S").source:match("^@(.+/)")  or "./"

-- main.kit.test.live.strict is true (the default is true): a live
-- request that fails, or a live test missing an input it needs,
-- fails the test.
-- An account with no record for a test to read skips it either way.
local LIVE_STRICT = true


describe("EventEntity", function()
  it("should create instance", function()
    local testsdk = sdk.test(nil, nil)
    local ent = testsdk:Event(nil)
    assert.is_not_nil(ent)
  end)

  it("should refuse an invalid request", function()
    local config = require("config_shared")()
    if type(config.feature) ~= "table" or config.feature.validate == nil then
      pending("feature not present in this SDK: validate")
      return
    end
    local client = sdk.test(nil, { feature = { validate = { active = true } } })
    local _, err = client:Event(nil):load({ ["event_id"] = 1 }, nil)
    assert.are.equal("validate_failed", type(err) == "table" and err.code or nil)
  end)

  it("should run basic flow", function()
    local setup = event_basic_setup(nil)
    -- Per-op sdk-test-control.json skip.
    local _live = setup.live or false
    for _, _op in ipairs({"create", "update", "load", "remove"}) do
      local _should_skip, _reason = runner.is_control_skipped("entityOp", "event." .. _op, _live and "live" or "unit")
      if _should_skip then
        pending(_reason or "skipped via sdk-test-control.json")
        return
      end
    end
    if setup.live and os.getenv("VOXGIG_GETONLY_GUARD") == "TRUE" then
      print("LIVE STEP {\"id\":\"event.create.0\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs POST /v1/events/create\"}")
      print("LIVE STEP {\"id\":\"event.update.1\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs POST /v1/events/update\"}")
      print("LIVE STEP {\"id\":\"event.load.2\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: reads a record only event.create.0 gives\"}")
      print("LIVE STEP {\"id\":\"event.remove.3\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs POST /v1/events/cancel\"}")
      pending("Live coverage incomplete: event.create.0 excluded (GET-only live run: needs POST /v1/events/create); event.update.1 excluded (GET-only live run: needs POST /v1/events/update); event.load.2 excluded (GET-only live run: reads a record only event.create.0 gives); event.remove.3 excluded (GET-only live run: needs POST /v1/events/cancel)")
      return
    end

    local client = setup.client

    if setup.live then
      runner.live_pace()
    end
    -- CREATE
    local event_ref01_ent = client:Event(nil)
    local event_ref01_data = helpers.to_map(vs.getprop(
      vs.getpath(setup.data, "new.event"), "event_ref01"))

    local event_ref01_data_result, err = event_ref01_ent:create(event_ref01_data, nil)
    assert.is_nil(err)
    event_ref01_data = helpers.to_map(type(event_ref01_data_result) == 'table' and event_ref01_data_result.data_get and event_ref01_data_result:data_get() or event_ref01_data_result)
    assert.is_not_nil(event_ref01_data)
    assert.is_not_nil(event_ref01_data["id"])

    if setup.live then
      runner.live_pace()
    end
    -- UPDATE
    local event_ref01_data_up0_up = {
      id = event_ref01_data["id"],
    }

    local event_ref01_markdef_up0_name = "confirmation_email_md"
    local event_ref01_markdef_up0_value = "Mark01-event_ref01_" .. tostring(setup.now)
    event_ref01_data_up0_up[event_ref01_markdef_up0_name] = event_ref01_markdef_up0_value

    local event_ref01_resdata_up0_result, err = event_ref01_ent:update(event_ref01_data_up0_up, nil)
    assert.is_nil(err)
    local event_ref01_resdata_up0 = helpers.to_map(type(event_ref01_resdata_up0_result) == 'table' and event_ref01_resdata_up0_result.data_get and event_ref01_resdata_up0_result:data_get() or event_ref01_resdata_up0_result)
    assert.is_not_nil(event_ref01_resdata_up0)
    assert.is_true(runner.live_same_id(event_ref01_resdata_up0["id"], event_ref01_data_up0_up["id"]))
    assert.are.equal(event_ref01_resdata_up0[event_ref01_markdef_up0_name], event_ref01_markdef_up0_value)

    if setup.live then
      runner.live_pace()
    end
    -- LOAD
    local event_ref01_match_dt0 = {
      id = event_ref01_data["id"],
    }
    local event_ref01_data_dt0_loaded, err = event_ref01_ent:load(event_ref01_match_dt0, nil)
    assert.is_nil(err)
    local event_ref01_data_dt0_load_result = helpers.to_map(type(event_ref01_data_dt0_loaded) == 'table' and event_ref01_data_dt0_loaded.data_get and event_ref01_data_dt0_loaded:data_get() or event_ref01_data_dt0_loaded)
    assert.is_not_nil(event_ref01_data_dt0_load_result)
    assert.is_true(runner.live_same_id(event_ref01_data_dt0_load_result["id"], event_ref01_data["id"]))

    if setup.live then
      runner.live_pace()
    end
    -- REMOVE
    local event_ref01_match_rm0 = {
      id = event_ref01_data["id"],
    }
    local _, err = event_ref01_ent:remove(event_ref01_match_rm0, nil)
    assert.is_nil(err)

  end)
end)

function event_basic_setup(extra)
  runner.load_env_local()

  local entity_data_file = _test_dir .. "../../.sdk/test/entity/event/EventTestData.json"
  local f = io.open(entity_data_file, "r")
  if f == nil then
    error("failed to read event test data: " .. entity_data_file)
  end
  local entity_data_source = f:read("*a")
  f:close()

  local entity_data = json.decode(entity_data_source)

  local options = {}
  options["entity"] = entity_data["existing"]

  local client = sdk.test(options, extra)

  -- Generate idmap via transform.
  local idmap = vs.transform(
    { "event01", "event02", "event03" },
    {
      ["`$PACK`"] = { "", {
        ["`$KEY`"] = "`$COPY`",
        ["`$VAL`"] = { "`$FORMAT`", "upper", "`$COPY`" },
      }},
    }
  )

  -- Whether *_ENTID supplied the idmap, read before env_override consumes
  -- it: without it, the ids a live flow binds are the fixture's synthetic ones.
  local entid_env_raw = os.getenv("LUMA_TEST_EVENT_ENTID")
  local idmap_overridden = entid_env_raw ~= nil and entid_env_raw:match("^%s*{") ~= nil

  local env = runner.env_override({
    ["LUMA_TEST_EVENT_ENTID"] = idmap,
    ["LUMA_TEST_LIVE"] = "FALSE",
    ["LUMA_TEST_EXPLAIN"] = "FALSE",
    ["LUMA_APIKEY"] = "",
  })

  local idmap_resolved = helpers.to_map(
    env["LUMA_TEST_EVENT_ENTID"])
  if idmap_resolved == nil then
    idmap_resolved = helpers.to_map(idmap)
  end

  if env["LUMA_TEST_LIVE"] == "TRUE" then
    local merged_opts = vs.merge({
      -- FIRST, so the generated fields below win: sdk-test-control.json's
      -- test.client.options adds to the live client, it does not redirect it.
      runner.live_client_options(),
      {
        apikey = env["LUMA_APIKEY"],
      },
      extra or {},
    })
    client = sdk.new(helpers.to_map(merged_opts))
  end

  local live = env["LUMA_TEST_LIVE"] == "TRUE"
  return {
    client = client,
    data = entity_data,
    idmap = idmap_resolved,
    env = env,
    explain = env["LUMA_TEST_EXPLAIN"] == "TRUE",
    live = live,
    synthetic_only = live and not idmap_overridden,
    now = os.time() * 1000,
  }
end
