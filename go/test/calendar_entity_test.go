package sdktest

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"testing"
	"time"

	sdk "github.com/voxgig-sdk/luma-sdk/go"
	"github.com/voxgig-sdk/luma-sdk/go/core"

	vs "github.com/voxgig-sdk/luma-sdk/go/utility/struct"
)

// main.kit.test.live.strict is true (the default is true): a live
// request that fails, or a live test missing an input it needs,
// fails the test.
// An account with no record for a test to read skips it either way.
const calendarEntityLiveStrict = true


func TestCalendarEntity(t *testing.T) {
	t.Run("instance", func(t *testing.T) {
		testsdk := sdk.TestSDK(nil, nil)
		ent := testsdk.Calendar(nil)
		if ent == nil {
			t.Fatal("expected non-nil CalendarEntity")
		}
	})

	t.Run("validate", func(t *testing.T) {
		if !fhHasFeature("validate") {
			t.Skip("feature not present in this SDK: validate")
		}
		client := sdk.TestSDK(nil, map[string]any{
			"feature": map[string]any{"validate": map[string]any{"active": true}},
		})
		_, err := client.Calendar(nil).Load(map[string]any{"avatar_url": 1, "id": "x"}, nil)
		if sdkerr, ok := err.(*core.LumaError); !ok || "validate_failed" != sdkerr.Code {
			t.Fatalf("expected validate_failed, got %v", err)
		}
	})

	t.Run("basic", func(tt *testing.T) {
		var t testing.TB = tt
		setup := calendarBasicSetup(nil)
		// Per-op sdk-test-control.json skip — basic test exercises a flow
		// with multiple ops; skipping any op skips the whole flow.
		_mode := "unit"
		if setup.live {
			_mode = "live"
		}
		for _, _op := range []string{"update", "load"} {
			if _shouldSkip, _reason := isControlSkipped("entityOp", "calendar." + _op, _mode); _shouldSkip {
				if _reason == "" {
					_reason = "skipped via sdk-test-control.json"
				}
				t.Skip(_reason)
				return
			}
		}
		if setup.live && os.Getenv("VOXGIG_GETONLY_GUARD") == "TRUE" {
			t.Log("LIVE STEP {\"id\":\"calendar.update.0\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs POST /v1/calendars/update\"}")
		client := setup.client
		_ = client
		if setup.live {
			liveExisting(t, calendarEntityLiveStrict, setup.data, "calendar", "id", setup.idmap["calendar01"],
				func() (any, error) {
					return []any{map[string]any{"id": setup.idmap["calendar01"]}}, nil
				})
		}

		// Bootstrap entity data from existing test data (no create step in flow).
		calendarRef01DataRaw := vs.Items(core.ToMapAny(vs.GetPath(setup.data, "existing.calendar")))
		var calendarRef01Data map[string]any
		if len(calendarRef01DataRaw) > 0 {
			calendarRef01Data = core.ToMapAny(calendarRef01DataRaw[0][1])
		}
		// Discard guards against Go's unused-var check when the flow's steps
		// happen not to consume the bootstrap data (e.g. list-only flows).
		_ = calendarRef01Data

		if setup.live {
			livePace()
		}
		// LOAD
		calendarRef01Ent := client.Calendar(nil)
		calendarRef01MatchDt0 := map[string]any{
			"id": calendarRef01Data["id"],
		}
		calendarRef01DataDt0Loaded, err := calendarRef01Ent.Load(calendarRef01MatchDt0, nil)
		if err != nil {
			t.Fatalf("load failed: %v", err)
		}
		calendarRef01DataDt0LoadResult := core.ToMapAny(entityData(calendarRef01DataDt0Loaded))
		if calendarRef01DataDt0LoadResult == nil {
			t.Fatal("expected load result to be a map")
		}
		if !setup.live && !liveSameId(calendarRef01DataDt0LoadResult["id"], calendarRef01Data["id"]) {
			t.Fatal("expected load result id to match")
		}

		return
		}

		if setup.live {
			liveMiss(t, calendarEntityLiveStrict, "Live entity test blocked: %s", "the flow updates a calendar record it did not create")
		}
		client := setup.client
		_ = client

		// Bootstrap entity data from existing test data (no create step in flow).
		calendarRef01DataRaw := vs.Items(core.ToMapAny(vs.GetPath(setup.data, "existing.calendar")))
		var calendarRef01Data map[string]any
		if len(calendarRef01DataRaw) > 0 {
			calendarRef01Data = core.ToMapAny(calendarRef01DataRaw[0][1])
		}
		// Discard guards against Go's unused-var check when the flow's steps
		// happen not to consume the bootstrap data (e.g. list-only flows).
		_ = calendarRef01Data

		if setup.live {
			livePace()
		}
		// UPDATE
		calendarRef01Ent := client.Calendar(nil)
		calendarRef01DataUp0Up := map[string]any{
			"id": calendarRef01Data["id"],
		}

		calendarRef01MarkdefUp0Name := "avatar_url"
		calendarRef01MarkdefUp0Value := fmt.Sprintf("Mark01-calendar_ref01_%d", setup.now)
		calendarRef01DataUp0Up[calendarRef01MarkdefUp0Name] = calendarRef01MarkdefUp0Value

		calendarRef01ResdataUp0Result, err := calendarRef01Ent.Update(calendarRef01DataUp0Up, nil)
		if err != nil {
			t.Fatalf("update failed: %v", err)
		}
		calendarRef01ResdataUp0 := core.ToMapAny(entityData(calendarRef01ResdataUp0Result))
		if calendarRef01ResdataUp0 == nil {
			t.Fatal("expected update result to be a map")
		}
		if !liveSameId(calendarRef01ResdataUp0["id"], calendarRef01DataUp0Up["id"]) {
			t.Fatal("expected update result id to match")
		}
		if calendarRef01ResdataUp0[calendarRef01MarkdefUp0Name] != calendarRef01MarkdefUp0Value {
			t.Fatalf("expected %s to be updated, got %v", calendarRef01MarkdefUp0Name, calendarRef01ResdataUp0[calendarRef01MarkdefUp0Name])
		}

		if setup.live {
			livePace()
		}
		// LOAD
		calendarRef01MatchDt0 := map[string]any{
			"id": calendarRef01Data["id"],
		}
		calendarRef01DataDt0Loaded, err := calendarRef01Ent.Load(calendarRef01MatchDt0, nil)
		if err != nil {
			t.Fatalf("load failed: %v", err)
		}
		calendarRef01DataDt0LoadResult := core.ToMapAny(entityData(calendarRef01DataDt0Loaded))
		if calendarRef01DataDt0LoadResult == nil {
			t.Fatal("expected load result to be a map")
		}
		if !setup.live && !liveSameId(calendarRef01DataDt0LoadResult["id"], calendarRef01Data["id"]) {
			t.Fatal("expected load result id to match")
		}

	})
}

func calendarBasicSetup(extra map[string]any) *entityTestSetup {
	loadEnvLocal()

	_, filename, _, _ := runtime.Caller(0)
	dir := filepath.Dir(filename)

	entityDataFile := filepath.Join(dir, "..", "..", ".sdk", "test", "entity", "calendar", "CalendarTestData.json")

	entityDataSource, err := os.ReadFile(entityDataFile)
	if err != nil {
		panic("failed to read calendar test data: " + err.Error())
	}

	var entityData map[string]any
	if err := json.Unmarshal(entityDataSource, &entityData); err != nil {
		panic("failed to parse calendar test data: " + err.Error())
	}

	options := map[string]any{}
	options["entity"] = entityData["existing"]

	client := sdk.TestSDK(options, extra)

	// Generate idmap via transform, matching TS pattern.
	idmap, _ := vs.Transform(
		[]any{"calendar01", "calendar02", "calendar03"},
		map[string]any{
			"`$PACK`": []any{"", map[string]any{
				"`$KEY`": "`$COPY`",
				"`$VAL`": []any{"`$FORMAT`", "upper", "`$COPY`"},
			}},
		},
	)

	// Whether *_ENTID supplied the idmap, read before envOverride consumes it:
	// without it, the ids a live flow binds are the fixture's synthetic ones.
	entidEnvRaw := os.Getenv("LUMA_TEST_CALENDAR_ENTID")
	idmapOverridden := entidEnvRaw != "" && strings.HasPrefix(strings.TrimSpace(entidEnvRaw), "{")

	env := envOverride(map[string]any{
		"LUMA_TEST_CALENDAR_ENTID": idmap,
		"LUMA_TEST_LIVE":      "FALSE",
		"LUMA_TEST_EXPLAIN":   "FALSE",
		"LUMA_APIKEY":         "",
	})

	idmapResolved := core.ToMapAny(env["LUMA_TEST_CALENDAR_ENTID"])
	if idmapResolved == nil {
		idmapResolved = core.ToMapAny(idmap)
	}

	if env["LUMA_TEST_LIVE"] == "TRUE" {
		// An empty map, not a nil one: Merge returns nil when its last entry
		// is nil, and BasicSetup is normally called with no extras - so a
		// bare nil silently discarded the apikey and server values below.
		extraOpts := extra
		if extraOpts == nil {
			extraOpts = map[string]any{}
		}

		mergedOpts := vs.Merge([]any{
			// liveClientOptions() FIRST, so the generated fields below win:
			// sdk-test-control.json's test.client.options adds to the live
			// client, it does not redirect it.
			liveClientOptions(),
			map[string]any{
				"apikey": env["LUMA_APIKEY"],
			},
			extraOpts,
		})
		client = newClient(core.ToMapAny(mergedOpts))
	}

	live := env["LUMA_TEST_LIVE"] == "TRUE"
	return &entityTestSetup{
		client:        client,
		data:          entityData,
		idmap:         idmapResolved,
		env:           env,
		explain:       env["LUMA_TEST_EXPLAIN"] == "TRUE",
		live:          live,
		syntheticOnly: live && !idmapOverridden,
		now:           time.Now().UnixMilli(),
	}
}
