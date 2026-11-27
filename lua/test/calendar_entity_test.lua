-- Calendar entity test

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


describe("CalendarEntity", function()
  it("should create instance", function()
    local testsdk = sdk.test(nil, nil)
    local ent = testsdk:Calendar(nil)
    assert.is_not_nil(ent)
  end)

  it("should refuse an invalid request", function()
    local config = require("config_shared")()
    if type(config.feature) ~= "table" or config.feature.validate == nil then
      pending("feature not present in this SDK: validate")
      return
    end
    local client = sdk.test(nil, { feature = { validate = { active = true } } })
    local _, err = client:Calendar(nil):load({ ["avatar_url"] = 1, ["id"] = "x" }, nil)
    assert.are.equal("validate_failed", type(err) == "table" and err.code or nil)
  end)

  it("should run basic flow", function()
    local setup = calendar_basic_setup(nil)
    -- Per-op sdk-test-control.json skip.
    local _live = setup.live or false
    for _, _op in ipairs({"update", "load"}) do
      local _should_skip, _reason = runner.is_control_skipped("entityOp", "calendar." .. _op, _live and "live" or "unit")
      if _should_skip then
        pending(_reason or "skipped via sdk-test-control.json")
        return
      end
    end
    if setup.live and os.getenv("VOXGIG_GETONLY_GUARD") == "TRUE" then
      print("LIVE STEP {\"id\":\"calendar.update.0\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs POST /v1/calendars/update\"}")
    local client = setup.client
    if setup.live then
      runner.live_existing(pending, setup, LIVE_STRICT, "calendar", function()
        return { { id = setup.idmap["calendar01"] } }
      end, "id", setup.idmap["calendar01"])
    end

    -- Bootstrap entity data from existing test data.
    local calendar_ref01_data_raw = vs.items(helpers.to_map(
      vs.getpath(setup.data, "existing.calendar")))
    local calendar_ref01_data = nil
    if #calendar_ref01_data_raw > 0 then
      calendar_ref01_data = helpers.to_map(calendar_ref01_data_raw[1][2])
    end

    if setup.live then
      runner.live_pace()
    end
    -- LOAD
    local calendar_ref01_ent = client:Calendar(nil)
    local calendar_ref01_match_dt0 = {
      id = calendar_ref01_data["id"],
    }
    local calendar_ref01_data_dt0_loaded, err = calendar_ref01_ent:load(calendar_ref01_match_dt0, nil)
    assert.is_nil(err)
    local calendar_ref01_data_dt0_load_result = helpers.to_map(type(calendar_ref01_data_dt0_loaded) == 'table' and calendar_ref01_data_dt0_loaded.data_get and calendar_ref01_data_dt0_loaded:data_get() or calendar_ref01_data_dt0_loaded)
    assert.is_not_nil(calendar_ref01_data_dt0_load_result)
    if not setup.live then
      assert.is_true(runner.live_same_id(calendar_ref01_data_dt0_load_result["id"], calendar_ref01_data["id"]))
    end

      return
    end

    if setup.live then
      runner.live_miss(pending, LIVE_STRICT, "Live entity test blocked: " .. "the flow updates a calendar record it did not create")
    end
    local client = setup.client

    -- Bootstrap entity data from existing test data.
    local calendar_ref01_data_raw = vs.items(helpers.to_map(
      vs.getpath(setup.data, "existing.calendar")))
    local calendar_ref01_data = nil
    if #calendar_ref01_data_raw > 0 then
      calendar_ref01_data = helpers.to_map(calendar_ref01_data_raw[1][2])
    end

    if setup.live then
      runner.live_pace()
    end
    -- UPDATE
    local calendar_ref01_ent = client:Calendar(nil)
    local calendar_ref01_data_up0_up = {
      id = calendar_ref01_data["id"],
    }

    local calendar_ref01_markdef_up0_name = "avatar_url"
    local calendar_ref01_markdef_up0_value = "Mark01-calendar_ref01_" .. tostring(setup.now)
    calendar_ref01_data_up0_up[calendar_ref01_markdef_up0_name] = calendar_ref01_markdef_up0_value

    local calendar_ref01_resdata_up0_result, err = calendar_ref01_ent:update(calendar_ref01_data_up0_up, nil)
    assert.is_nil(err)
    local calendar_ref01_resdata_up0 = helpers.to_map(type(calendar_ref01_resdata_up0_result) == 'table' and calendar_ref01_resdata_up0_result.data_get and calendar_ref01_resdata_up0_result:data_get() or calendar_ref01_resdata_up0_result)
    assert.is_not_nil(calendar_ref01_resdata_up0)
    assert.is_true(runner.live_same_id(calendar_ref01_resdata_up0["id"], calendar_ref01_data_up0_up["id"]))
    assert.are.equal(calendar_ref01_resdata_up0[calendar_ref01_markdef_up0_name], calendar_ref01_markdef_up0_value)

    if setup.live then
      runner.live_pace()
    end
    -- LOAD
    local calendar_ref01_match_dt0 = {
      id = calendar_ref01_data["id"],
    }
    local calendar_ref01_data_dt0_loaded, err = calendar_ref01_ent:load(calendar_ref01_match_dt0, nil)
    assert.is_nil(err)
    local calendar_ref01_data_dt0_load_result = helpers.to_map(type(calendar_ref01_data_dt0_loaded) == 'table' and calendar_ref01_data_dt0_loaded.data_get and calendar_ref01_data_dt0_loaded:data_get() or calendar_ref01_data_dt0_loaded)
    assert.is_not_nil(calendar_ref01_data_dt0_load_result)
    if not setup.live then
      assert.is_true(runner.live_same_id(calendar_ref01_data_dt0_load_result["id"], calendar_ref01_data["id"]))
    end

  end)
end)

function calendar_basic_setup(extra)
  runner.load_env_local()

  local entity_data_file = _test_dir .. "../../.sdk/test/entity/calendar/CalendarTestData.json"
  local f = io.open(entity_data_file, "r")
  if f == nil then
    error("failed to read calendar test data: " .. entity_data_file)
  end
  local entity_data_source = f:read("*a")
  f:close()

  local entity_data = json.decode(entity_data_source)

  local options = {}
  options["entity"] = entity_data["existing"]

  local client = sdk.test(options, extra)

  -- Generate idmap via transform.
  local idmap = vs.transform(
    { "calendar01", "calendar02", "calendar03" },
    {
      ["`$PACK`"] = { "", {
        ["`$KEY`"] = "`$COPY`",
        ["`$VAL`"] = { "`$FORMAT`", "upper", "`$COPY`" },
      }},
    }
  )

  -- Whether *_ENTID supplied the idmap, read before env_override consumes
  -- it: without it, the ids a live flow binds are the fixture's synthetic ones.
  local entid_env_raw = os.getenv("LUMA_TEST_CALENDAR_ENTID")
  local idmap_overridden = entid_env_raw ~= nil and entid_env_raw:match("^%s*{") ~= nil

  local env = runner.env_override({
    ["LUMA_TEST_CALENDAR_ENTID"] = idmap,
    ["LUMA_TEST_LIVE"] = "FALSE",
    ["LUMA_TEST_EXPLAIN"] = "FALSE",
    ["LUMA_APIKEY"] = "",
  })

  local idmap_resolved = helpers.to_map(
    env["LUMA_TEST_CALENDAR_ENTID"])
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
