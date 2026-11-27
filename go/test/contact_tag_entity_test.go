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
const contact_tagEntityLiveStrict = true


type contact_tagFailHook struct {
	sdk.BaseFeature
	unexpected int
}

func (f *contact_tagFailHook) PreSpec(ctx *sdk.Context) {
	panic("contact_tag hook failed")
}

func (f *contact_tagFailHook) PreUnexpected(ctx *sdk.Context) {
	f.unexpected++
}

func TestContactTagEntity(t *testing.T) {
	t.Run("instance", func(t *testing.T) {
		testsdk := sdk.TestSDK(nil, nil)
		ent := testsdk.ContactTag(nil)
		if ent == nil {
			t.Fatal("expected non-nil ContactTagEntity")
		}
	})

	// The entity Stream(action, ...) method runs the op pipeline and
	// returns a channel over result items. With the streaming feature active it
	// yields the feature's incremental output; otherwise it falls back to the
	// materialised list so Stream always yields.
	t.Run("stream", func(t *testing.T) {
		seed := map[string]any{
			"entity": map[string]any{
				"contact_tag": map[string]any{
					"s1": map[string]any{"id": "s1"},
					"s2": map[string]any{"id": "s2"},
					"s3": map[string]any{"id": "s3"},
				},
			},
		}

		// Fallback: streaming inactive -> yields the materialised list items.
		base := sdk.TestSDK(seed, nil)
		var seen []any
		for si := range base.ContactTag(nil).Stream("list", nil, nil) {
			if si.Err != nil {
				t.Fatalf("stream failed: %v", si.Err)
			}
			seen = append(seen, si.Item)
		}
		if len(seen) != 3 {
			t.Fatalf("expected 3 streamed items, got %d", len(seen))
		}

		// Inbound: streaming active -> yields each item from the feature iterator.
		hasStreaming := false
		if fm, ok := core.SharedConfig()["feature"].(map[string]any); ok {
			_, hasStreaming = fm["streaming"]
		}
		if hasStreaming {
			streamSdk := sdk.TestSDK(seed, map[string]any{
				"feature": map[string]any{"streaming": map[string]any{"active": true}},
			})
			var got []any
			for si := range streamSdk.ContactTag(nil).Stream("list", nil, nil) {
				if si.Err != nil {
					t.Fatalf("stream failed: %v", si.Err)
				}
				if sub, ok := si.Item.([]any); ok {
					got = append(got, sub...)
				} else {
					got = append(got, si.Item)
				}
			}
			if len(got) != 3 {
				t.Fatalf("expected 3 items via streaming feature, got %d", len(got))
			}
		}
	})

	t.Run("stream-error", func(t *testing.T) {
		offline := map[string]any{"net": map[string]any{"offline": true}}
		var streamerr error
		for si := range sdk.TestSDK(offline, nil).ContactTag(nil).Stream("list", nil, nil) {
			if si.Err != nil {
				streamerr = si.Err
			}
		}
		if nil == streamerr || !strings.Contains(streamerr.Error(), "offline") {
			t.Fatalf("expected the transport failure as a stream value, got %v", streamerr)
		}

		quiet := map[string]any{"ctrl": map[string]any{"throw": false}}
		for si := range sdk.TestSDK(offline, nil).ContactTag(nil).Stream("list", nil, quiet) {
			if si.Err != nil {
				t.Fatalf("throw false: expected no error value, got %v", si.Err)
			}
		}

		if fhHasFeature("rbac") {
			denied := sdk.TestSDK(nil, map[string]any{
				"feature": map[string]any{"rbac": map[string]any{"active": true, "deny": true}},
			})
			var denyerr error
			for si := range denied.ContactTag(nil).Stream("list", nil, nil) {
				if si.Err != nil {
					denyerr = si.Err
				}
			}
			if sdkerr, ok := denyerr.(*core.LumaError); !ok || "rbac_denied" != sdkerr.Code {
				t.Fatalf("expected the rbac denial as a stream value, got %v", denyerr)
			}
		}
	})

	t.Run("stream-ctrl", func(t *testing.T) {
		explain := map[string]any{}
		ctrl := map[string]any{"explain": explain}
		for range sdk.TestSDK(nil, nil).ContactTag(nil).Stream("list", nil, map[string]any{"ctrl": ctrl}) {
		}
		if _, has := ctrl["stream"]; has || 1 != len(ctrl) {
			t.Fatalf("the stream changed the caller's ctrl")
		}
		if 0 == len(explain) {
			t.Fatalf("the caller's explain record was not filled")
		}
	})

	t.Run("unexpected", func(t *testing.T) {
		hook := &contact_tagFailHook{
			BaseFeature: sdk.BaseFeature{Version: "0.0.1", Name: "failhook", Active: true}}
		client := sdk.TestSDK(nil, map[string]any{"extend": []any{hook}})

		_, err := client.ContactTag(nil).List(nil, nil)
		if nil == err || !strings.Contains(err.Error(), "hook failed") {
			t.Fatalf("expected the hook's failure, got %v", err)
		}
		if 0 == hook.unexpected {
			t.Fatalf("PreUnexpected did not fire")
		}

		fired := hook.unexpected
		if _, err := client.ContactTag(nil).List(nil, map[string]any{"throw": false}); nil != err {
			t.Fatalf("throw false: expected no error, got %v", err)
		}
		if fired == hook.unexpected {
			t.Fatalf("throw false: PreUnexpected did not fire")
		}
	})

	t.Run("validate", func(t *testing.T) {
		if !fhHasFeature("validate") {
			t.Skip("feature not present in this SDK: validate")
		}
		client := sdk.TestSDK(nil, map[string]any{
			"feature": map[string]any{"validate": map[string]any{"active": true}},
		})
		_, err := client.ContactTag(nil).List(map[string]any{"id": 1}, nil)
		if sdkerr, ok := err.(*core.LumaError); !ok || "validate_failed" != sdkerr.Code {
			t.Fatalf("expected validate_failed, got %v", err)
		}
	})

	t.Run("basic", func(tt *testing.T) {
		var t testing.TB = tt
		setup := contact_tagBasicSetup(nil)
		// Per-op sdk-test-control.json skip — basic test exercises a flow
		// with multiple ops; skipping any op skips the whole flow.
		_mode := "unit"
		if setup.live {
			_mode = "live"
		}
		for _, _op := range []string{"create", "list", "update", "remove"} {
			if _shouldSkip, _reason := isControlSkipped("entityOp", "contact_tag." + _op, _mode); _shouldSkip {
				if _reason == "" {
					_reason = "skipped via sdk-test-control.json"
				}
				t.Skip(_reason)
				return
			}
		}
		if setup.live && os.Getenv("VOXGIG_GETONLY_GUARD") == "TRUE" {
			t.Log("LIVE STEP {\"id\":\"contact_tag.create.0\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs POST /v1/calendars/contact-tags/create\"}")
			t.Log("LIVE STEP {\"id\":\"contact_tag.update.2\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs POST /v1/calendars/contact-tags/update\"}")
			t.Log("LIVE STEP {\"id\":\"contact_tag.remove.3\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs POST /v1/calendars/contact-tags/delete\"}")
			t.Log("LIVE STEP {\"id\":\"contact_tag.list.4\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: checks a removal this run does not make\"}")
		client := setup.client
		_ = client

		// Bootstrap entity data from existing test data (no create step in flow).
		contactTagRef01DataRaw := vs.Items(core.ToMapAny(vs.GetPath(setup.data, "existing.contact_tag")))
		var contactTagRef01Data map[string]any
		if len(contactTagRef01DataRaw) > 0 {
			contactTagRef01Data = core.ToMapAny(contactTagRef01DataRaw[0][1])
		}
		// Discard guards against Go's unused-var check when the flow's steps
		// happen not to consume the bootstrap data (e.g. list-only flows).
		_ = contactTagRef01Data

		if setup.live {
			livePace()
		}
		// LIST
		contactTagRef01Ent := client.ContactTag(nil)
		contactTagRef01Match := map[string]any{}

		contactTagRef01ListResult, err := contactTagRef01Ent.List(contactTagRef01Match, nil)
		if err != nil {
			t.Fatalf("list failed: %v", err)
		}
		_, contactTagRef01ListOk := contactTagRef01ListResult.([]any)
		if !contactTagRef01ListOk {
			t.Fatalf("expected list result to be an array, got %T", contactTagRef01ListResult)
		}

		return
		}

		client := setup.client
		_ = client

		if setup.live {
			livePace()
		}
		// CREATE
		contactTagRef01Ent := client.ContactTag(nil)
		contactTagRef01Data := core.ToMapAny(vs.GetProp(
			vs.GetPath(setup.data, []any{"new", "contact_tag"}), "contact_tag_ref01"))

		contactTagRef01DataResult, err := contactTagRef01Ent.Create(contactTagRef01Data, nil)
		if err != nil {
			t.Fatalf("create failed: %v", err)
		}
		contactTagRef01Data = core.ToMapAny(entityData(contactTagRef01DataResult))
		if contactTagRef01Data == nil {
			t.Fatal("expected create result to be a map")
		}
		if contactTagRef01Data["id"] == nil {
			t.Fatal("expected created entity to have an id")
		}

		if setup.live {
			livePace()
		}
		// LIST
		contactTagRef01Match := map[string]any{}

		contactTagRef01ListResult, err := contactTagRef01Ent.List(contactTagRef01Match, nil)
		if err != nil {
			t.Fatalf("list failed: %v", err)
		}
		contactTagRef01List, contactTagRef01ListOk := contactTagRef01ListResult.([]any)
		if !contactTagRef01ListOk {
			t.Fatalf("expected list result to be an array, got %T", contactTagRef01ListResult)
		}

		foundItem := vs.Select(entityListToData(contactTagRef01List), map[string]any{"id": contactTagRef01Data["id"]})
		if vs.IsEmpty(foundItem) {
			t.Fatal("expected to find created entity in list")
		}

		if setup.live {
			livePace()
		}
		// UPDATE
		contactTagRef01DataUp0Up := map[string]any{
			"id": contactTagRef01Data["id"],
		}

		contactTagRef01MarkdefUp0Name := "name"
		contactTagRef01MarkdefUp0Value := fmt.Sprintf("Mark01-contact_tag_ref01_%d", setup.now)
		contactTagRef01DataUp0Up[contactTagRef01MarkdefUp0Name] = contactTagRef01MarkdefUp0Value

		contactTagRef01ResdataUp0Result, err := contactTagRef01Ent.Update(contactTagRef01DataUp0Up, nil)
		if err != nil {
			t.Fatalf("update failed: %v", err)
		}
		contactTagRef01ResdataUp0 := core.ToMapAny(entityData(contactTagRef01ResdataUp0Result))
		if contactTagRef01ResdataUp0 == nil {
			t.Fatal("expected update result to be a map")
		}
		if !liveSameId(contactTagRef01ResdataUp0["id"], contactTagRef01DataUp0Up["id"]) {
			t.Fatal("expected update result id to match")
		}
		if contactTagRef01ResdataUp0[contactTagRef01MarkdefUp0Name] != contactTagRef01MarkdefUp0Value {
			t.Fatalf("expected %s to be updated, got %v", contactTagRef01MarkdefUp0Name, contactTagRef01ResdataUp0[contactTagRef01MarkdefUp0Name])
		}

		if setup.live {
			livePace()
		}
		// REMOVE
		contactTagRef01MatchRm0 := map[string]any{
			"id": contactTagRef01Data["id"],
		}
		_, err = contactTagRef01Ent.Remove(contactTagRef01MatchRm0, nil)
		if err != nil {
			t.Fatalf("remove failed: %v", err)
		}

		if setup.live {
			livePace()
		}
		// LIST
		contactTagRef01MatchRt0 := map[string]any{}

		contactTagRef01ListRt0Result, err := contactTagRef01Ent.List(contactTagRef01MatchRt0, nil)
		if err != nil {
			t.Fatalf("list failed: %v", err)
		}
		contactTagRef01ListRt0, contactTagRef01ListRt0Ok := contactTagRef01ListRt0Result.([]any)
		if !contactTagRef01ListRt0Ok {
			t.Fatalf("expected list result to be an array, got %T", contactTagRef01ListRt0Result)
		}

		notFoundItem := vs.Select(entityListToData(contactTagRef01ListRt0), map[string]any{"id": contactTagRef01Data["id"]})
		if !vs.IsEmpty(notFoundItem) {
			t.Fatal("expected removed entity to not be in list")
		}

	})
}

func contact_tagBasicSetup(extra map[string]any) *entityTestSetup {
	loadEnvLocal()

	_, filename, _, _ := runtime.Caller(0)
	dir := filepath.Dir(filename)

	entityDataFile := filepath.Join(dir, "..", "..", ".sdk", "test", "entity", "contact_tag", "ContactTagTestData.json")

	entityDataSource, err := os.ReadFile(entityDataFile)
	if err != nil {
		panic("failed to read contact_tag test data: " + err.Error())
	}

	var entityData map[string]any
	if err := json.Unmarshal(entityDataSource, &entityData); err != nil {
		panic("failed to parse contact_tag test data: " + err.Error())
	}

	options := map[string]any{}
	options["entity"] = entityData["existing"]

	client := sdk.TestSDK(options, extra)

	// Generate idmap via transform, matching TS pattern.
	idmap, _ := vs.Transform(
		[]any{"contact_tag01", "contact_tag02", "contact_tag03"},
		map[string]any{
			"`$PACK`": []any{"", map[string]any{
				"`$KEY`": "`$COPY`",
				"`$VAL`": []any{"`$FORMAT`", "upper", "`$COPY`"},
			}},
		},
	)

	// Whether *_ENTID supplied the idmap, read before envOverride consumes it:
	// without it, the ids a live flow binds are the fixture's synthetic ones.
	entidEnvRaw := os.Getenv("LUMA_TEST_CONTACT_TAG_ENTID")
	idmapOverridden := entidEnvRaw != "" && strings.HasPrefix(strings.TrimSpace(entidEnvRaw), "{")

	env := envOverride(map[string]any{
		"LUMA_TEST_CONTACT_TAG_ENTID": idmap,
		"LUMA_TEST_LIVE":      "FALSE",
		"LUMA_TEST_EXPLAIN":   "FALSE",
		"LUMA_APIKEY":         "",
	})

	idmapResolved := core.ToMapAny(env["LUMA_TEST_CONTACT_TAG_ENTID"])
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
