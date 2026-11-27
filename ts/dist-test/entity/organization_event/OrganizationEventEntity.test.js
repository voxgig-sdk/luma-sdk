"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_path_1 = __importDefault(require("node:path"));
const Fs = __importStar(require("node:fs"));
const node_test_1 = require("node:test");
const node_assert_1 = __importDefault(require("node:assert"));
const live_runner_1 = require("../../live-runner");
const live_entity_1 = require("../../live-entity");
const __1 = require("../../..");
const utility_1 = require("../../utility");
(0, utility_1.loadEnvLocal)(__dirname + '/../../../../.env.local');
(0, node_test_1.describe)('OrganizationEventEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('LUMA_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.LumaSDK.test();
        const ent = testsdk.OrganizationEvent();
        (0, node_assert_1.default)(null != ent);
    });
    class FailHook extends __1.BaseFeature {
        name = 'failhook';
        version = '0.0.1';
        active = true;
        unexpected = 0;
        init() { }
        PreSpec() { throw new Error('organization_event hook failed'); }
        PreUnexpected() { this.unexpected++; }
    }
    (0, node_test_1.test)('stream-error', async () => {
        const offline = { net: { offline: true } };
        await node_assert_1.default.rejects(async () => {
            for await (const _item of __1.LumaSDK.test(offline).OrganizationEvent().stream('list')) { }
        }, /offline/);
        for await (const _item of __1.LumaSDK.test(offline).OrganizationEvent()
            .stream('list', undefined, { ctrl: { throw: false } })) { }
        if (null != __1.config.feature?.rbac) {
            const denied = __1.LumaSDK.test(undefined, { feature: { rbac: { active: true, deny: true } } });
            await node_assert_1.default.rejects(async () => {
                for await (const _item of denied.OrganizationEvent().stream('list')) { }
            }, (err) => 'rbac_denied' === err.code);
        }
    });
    (0, node_test_1.test)('stream-ctrl', async () => {
        const explain = {};
        const ctrl = { explain };
        for await (const _item of __1.LumaSDK.test().OrganizationEvent().stream('list', undefined, { ctrl })) { }
        node_assert_1.default.deepStrictEqual(Object.keys(ctrl), ['explain']);
        (0, node_assert_1.default)(explain === ctrl.explain && 0 < Object.keys(explain).length);
    });
    (0, node_test_1.test)('unexpected', async () => {
        const hook = new FailHook();
        const client = new __1.LumaSDK({ feature: { test: { active: true } }, extend: [hook] });
        await node_assert_1.default.rejects(client.OrganizationEvent().list(), /hook failed/);
        (0, node_assert_1.default)(0 < hook.unexpected);
        const fired = hook.unexpected;
        node_assert_1.default.strictEqual(await client.OrganizationEvent().list(undefined, { throw: false }), undefined);
        (0, node_assert_1.default)(fired < hook.unexpected);
    });
    (0, node_test_1.test)('validate', async (t) => {
        if (null == __1.config.feature?.validate) {
            t.skip('feature not present in this SDK: validate');
            return;
        }
        const client = __1.LumaSDK.test(undefined, { feature: { validate: { active: true } } });
        await node_assert_1.default.rejects(client.OrganizationEvent().list({ "after": 1 }), (err) => 'validate_failed' === err.code);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.LUMA_TEST_LIVE;
        for (const op of ['list']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'organization_event.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "api_id": { "a": true, "de": true, "h": "Api Id", "n": "api_id", "r": true, "sh": "Use `id` instead.", "t": "`$STRING`", "key$": "api_id", "index$": 0 }, "calendar_api_id": { "a": true, "de": true, "h": "Calendar Api Id", "n": "calendar_api_id", "r": true, "sh": "Use `calendar_id` instead.", "t": "`$STRING`", "key$": "calendar_api_id", "index$": 1 }, "calendar_id": { "a": true, "h": "Calendar Id", "n": "calendar_id", "r": true, "t": "`$STRING`", "key$": "calendar_id", "index$": 2 }, "can_register_for_multiple_tickets": { "a": true, "h": "Can Register For Multiple Tickets", "n": "can_register_for_multiple_tickets", "r": true, "sh": "Whether a guest can register for multiple tickets in one registration (Group Registration).", "t": "`$BOOLEAN`", "key$": "can_register_for_multiple_tickets", "index$": 3 }, "coordinate": { "a": true, "h": "Coordinate", "n": "coordinate", "r": true, "sh": "Latitude and longitude of the event location.", "t": "`$ANY`", "key$": "coordinate", "index$": 4 }, "cover_url": { "a": true, "h": "Cover Url", "n": "cover_url", "r": true, "t": "`$STRING`", "key$": "cover_url", "index$": 5 }, "created_at": { "a": true, "fo": "date-time", "h": "Created At", "n": "created_at", "r": true, "sh": "ISO 8601 Datetime.", "t": "`$STRING`", "key$": "created_at", "index$": 6 }, "created_by_api_key_id": { "a": true, "h": "Created By Api Key Id", "n": "created_by_api_key_id", "r": true, "sh": "The API key that created the event.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "created_by_api_key_id", "index$": 7 }, "display_price": { "a": true, "h": "Display Price", "n": "display_price", "r": true, "sh": "The starting ticket price shown on the event card.", "t": "`$ANY`", "key$": "display_price", "index$": 8 }, "duration_interval": { "a": true, "h": "Duration Interval", "n": "duration_interval", "r": true, "sh": "ISO 8601 Duration.", "t": "`$STRING`", "key$": "duration_interval", "index$": 9 }, "end_at": { "a": true, "fo": "date-time", "h": "End At", "n": "end_at", "r": true, "sh": "ISO 8601 Datetime.", "t": "`$STRING`", "key$": "end_at", "index$": 10 }, "feedback_email": { "a": true, "h": "Feedback Email", "n": "feedback_email", "r": true, "sh": "Settings for the post-event feedback email sent to guests.", "t": "`$OBJECT`", "key$": "feedback_email", "index$": 11 }, "geo_address_json": { "a": true, "h": "Geo Address Json", "n": "geo_address_json", "r": true, "t": "`$ANY`", "key$": "geo_address_json", "index$": 12 }, "geo_latitude": { "a": true, "de": true, "h": "Geo Latitude", "n": "geo_latitude", "r": true, "sh": "Use `coordinate.latitude` instead.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "geo_latitude", "index$": 13 }, "geo_longitude": { "a": true, "de": true, "h": "Geo Longitude", "n": "geo_longitude", "r": true, "sh": "Use `coordinate.longitude` instead.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "geo_longitude", "index$": 14 }, "id": { "a": true, "h": "Id", "n": "id", "r": true, "t": "`$STRING`", "key$": "id", "index$": 15 }, "location_type": { "a": true, "h": "Location Type", "n": "location_type", "r": true, "sh": "`offline` for in-person events.", "t": "`$STRING`", "key$": "location_type", "index$": 16 }, "location_visibility": { "a": true, "h": "Location Visibility", "n": "location_visibility", "r": true, "sh": "Whether the event's address is shown to everyone or only to approved guests.", "t": "`$STRING`", "key$": "location_visibility", "index$": 17 }, "managing_calendars": { "a": true, "h": "Managing Calendars", "n": "managing_calendars", "r": true, "sh": "Calendars with manage access to this event, with the event's status on each.", "t": "`$ARRAY`", "key$": "managing_calendars", "index$": 18 }, "max_capacity": { "a": true, "h": "Max Capacity", "n": "max_capacity", "r": true, "sh": "The maximum number of approved tickets allowed across all ticket types, as configured by the host.", "t": ["`$ONE`", ["`$NUMBER`", "`$NULL`"]], "key$": "max_capacity", "index$": 19 }, "meeting_url": { "a": true, "h": "Meeting Url", "n": "meeting_url", "r": true, "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "meeting_url", "index$": 20 }, "name": { "a": true, "h": "Name", "n": "name", "r": true, "t": "`$STRING`", "key$": "name", "index$": 21 }, "platform": { "a": true, "h": "Platform", "n": "platform", "r": true, "t": "`$STRING`", "key$": "platform", "index$": 22 }, "registration_open": { "a": true, "h": "Registration Open", "n": "registration_open", "r": true, "sh": "Whether the host is accepting registrations.", "t": "`$BOOLEAN`", "key$": "registration_open", "index$": 23 }, "registration_questions": { "a": true, "h": "Registration Questions", "n": "registration_questions", "r": false, "t": "`$ARRAY`", "union": { "branches": 13, "count": 2, "depth": 5 }, "key$": "registration_questions", "index$": 24 }, "require_approval": { "a": true, "h": "Require Approval", "n": "require_approval", "r": true, "sh": "`true` if registering requires host approval — i.e.", "t": "`$BOOLEAN`", "key$": "require_approval", "index$": 25 }, "spots_remaining": { "a": true, "h": "Spots Remaining", "n": "spots_remaining", "r": true, "sh": "Spots left before the event hits its max capacity.", "t": ["`$ONE`", ["`$NUMBER`", "`$NULL`"]], "key$": "spots_remaining", "index$": 26 }, "start_at": { "a": true, "fo": "date-time", "h": "Start At", "n": "start_at", "r": true, "sh": "ISO 8601 Datetime.", "t": "`$STRING`", "key$": "start_at", "index$": 27 }, "timezone": { "a": true, "h": "Timezone", "n": "timezone", "r": true, "sh": "IANA Timezone, e.g.", "t": "`$STRING`", "key$": "timezone", "index$": 28 }, "url": { "a": true, "h": "Url", "n": "url", "r": true, "t": "`$STRING`", "key$": "url", "index$": 29 }, "user_api_id": { "a": true, "de": true, "h": "User Api Id", "n": "user_api_id", "r": true, "sh": "Use `user_id` instead.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "user_api_id", "index$": 30 }, "user_id": { "a": true, "h": "User Id", "n": "user_id", "r": true, "sh": "The user who created the event.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "user_id", "index$": 31 }, "visibility": { "a": true, "h": "Visibility", "n": "visibility", "r": true, "t": "`$STRING`", "key$": "visibility", "index$": 32 }, "waitlist_status": { "a": true, "h": "Waitlist Status", "n": "waitlist_status", "r": true, "sh": "`enabled` if the event has a waitlist.", "t": "`$STRING`", "key$": "waitlist_status", "index$": 33 }, "zoom_meeting_url": { "a": true, "de": true, "h": "Zoom Meeting Url", "n": "zoom_meeting_url", "r": true, "sh": "Use `meeting_url` instead.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "zoom_meeting_url", "index$": 34 } }, "id": { "field": "id", "name": "id" }, "name": "organization_event", "op": { "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /v1/organizations/events/list", "source": "openapi3", "version": 2 }, "g": { "query": [{ "a": true, "explode": true, "k": "query", "n": "after", "or": "after", "r": false, "style": "form", "t": "`$STRING`", "index$": 0 }, { "a": true, "explode": true, "k": "query", "n": "before", "or": "before", "r": false, "style": "form", "t": "`$STRING`", "index$": 1 }, { "a": true, "explode": true, "k": "query", "n": "pagination_cursor", "or": "pagination_cursor", "r": false, "style": "form", "t": "`$STRING`", "index$": 2 }, { "a": true, "explode": true, "k": "query", "n": "pagination_limit", "or": "pagination_limit", "r": false, "style": "form", "t": "`$NUMBER`", "index$": 3 }, { "a": true, "explode": true, "k": "query", "n": "sort_direction", "or": "sort_direction", "r": false, "style": "form", "t": "`$STRING`", "index$": 4 }] }, "k": "http", "m": "GET", "o": "/v1/organizations/events/list", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "organizations" }, { "lit": "events" }, { "lit": "list" }], "t": { "req": "`reqdata`", "res": "`body.entries`" }, "index$": 0 }], "key$": "list" } }, "relations": { "ancestors": [] }, "fact": { "desc": { "cell": "", "code": "", "codecell": "", "flat": "", "inline": "", "label": "", "link": "", "raw": "", "text": "", "vendor": true } }, "key$": "organization_event", "name__orig": "organization_event", "Name": "OrganizationEvent", "name_": "organization_event", "name-": "organization-event", "NAME": "ORGANIZATION_EVENT", "index$": 29 }, { "active": true, "entity": "organization_event", "key$": "BasicOrganizationEventFlow", "kind": "basic", "name": "BasicOrganizationEventFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": {}, "m": {}, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "organization_event_ref01" } }], "index$": 0 }] }, 'OrganizationEvent', { "GET /v1/organizations/events/list": { "protocol": "http", "parameters": [{ "name": "before", "in": "query", "required": false, "schema": { "type": "string", "format": "date-time", "description": "ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z" }, "description": "ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z", "index$": 0 }, { "name": "after", "in": "query", "required": false, "schema": { "type": "string", "format": "date-time", "description": "ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z" }, "description": "ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z", "index$": 1 }, { "name": "pagination_cursor", "in": "query", "required": false, "schema": { "description": "Value of `next_cursor` from a previous request.", "type": "string" }, "description": "Value of `next_cursor` from a previous request.", "index$": 2 }, { "name": "pagination_limit", "in": "query", "required": false, "schema": { "description": "The number of items to return. The server will enforce a maximum number.", "type": "number" }, "description": "The number of items to return. The server will enforce a maximum number.", "index$": 3 }, { "name": "sort_direction", "in": "query", "required": false, "schema": { "type": "string", "enum": ["asc", "desc", "asc nulls last", "desc nulls last"] }, "index$": 4 }] } }, { strict: LIVE_STRICT, t });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        let organization_event_ref01_data = Object.values(setup.data.existing.organization_event)[0];
        // LIST
        const organization_event_ref01_ent = client.OrganizationEvent();
        const organization_event_ref01_match = {};
        const organization_event_ref01_list = (await organization_event_ref01_ent.list(organization_event_ref01_match)).map((e) => e.data());
    });
});
// main.kit.test.live.strict is true (the default is true): a live
// request that fails, or a live test missing an input it needs,
// fails the test.
// An account with no record for a test to read skips it either way.
const LIVE_STRICT = true;
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/organization_event/OrganizationEventTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.LumaSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['organization_event01', 'organization_event02', 'organization_event03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'LUMA_TEST_ORGANIZATION_EVENT_ENTID': idmap,
        'LUMA_TEST_LIVE': 'FALSE',
        'LUMA_TEST_EXPLAIN': 'FALSE',
        'LUMA_APIKEY': '',
    });
    idmap = env['LUMA_TEST_ORGANIZATION_EVENT_ENTID'];
    const live = 'TRUE' === env.LUMA_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['LUMA_TEST_ORGANIZATION_EVENT_ENTID'];
        idmap = rawIds && rawIds.trim() ? JSON.parse(rawIds) : {};
        if (!idmap || Array.isArray(idmap) || typeof idmap !== 'object') {
            throw new Error('Live ENTID must be a JSON object');
        }
        client = new __1.LumaSDK(merge([
            // FIRST, so the generated fields below win: sdk-test-control.json's
            // test.client.options adds to the live client, it does not redirect it.
            (0, utility_1.liveClientOptions)(),
            {
                apikey: env.LUMA_APIKEY,
            },
            // 'extra || {}', not a bare 'extra': struct.merge returns UNDEFINED when the
            // last entry is undefined, and basicSetup is normally called with no
            // argument at all - so a bare 'extra' silently discarded the apikey
            // and server values above and handed the SDK undefined. Harmless
            // while there was nothing in that object; not harmless now.
            extra || {},
            { system: { fetch: transport.fetch } }
        ]));
    }
    const setup = {
        idmap,
        env,
        options,
        client,
        struct,
        data: entityData,
        explain: 'TRUE' === env.LUMA_TEST_EXPLAIN,
        live,
        transport,
        now: Date.now(),
    };
    return setup;
}
//# sourceMappingURL=OrganizationEventEntity.test.js.map