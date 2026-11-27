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
(0, node_test_1.describe)('OrganizationCalendarEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('LUMA_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.LumaSDK.test();
        const ent = testsdk.OrganizationCalendar();
        (0, node_assert_1.default)(null != ent);
    });
    class FailHook extends __1.BaseFeature {
        name = 'failhook';
        version = '0.0.1';
        active = true;
        unexpected = 0;
        init() { }
        PreSpec() { throw new Error('organization_calendar hook failed'); }
        PreUnexpected() { this.unexpected++; }
    }
    (0, node_test_1.test)('stream-error', async () => {
        const offline = { net: { offline: true } };
        await node_assert_1.default.rejects(async () => {
            for await (const _item of __1.LumaSDK.test(offline).OrganizationCalendar().stream('list')) { }
        }, /offline/);
        for await (const _item of __1.LumaSDK.test(offline).OrganizationCalendar()
            .stream('list', undefined, { ctrl: { throw: false } })) { }
        if (null != __1.config.feature?.rbac) {
            const denied = __1.LumaSDK.test(undefined, { feature: { rbac: { active: true, deny: true } } });
            await node_assert_1.default.rejects(async () => {
                for await (const _item of denied.OrganizationCalendar().stream('list')) { }
            }, (err) => 'rbac_denied' === err.code);
        }
    });
    (0, node_test_1.test)('stream-ctrl', async () => {
        const explain = {};
        const ctrl = { explain };
        for await (const _item of __1.LumaSDK.test().OrganizationCalendar().stream('list', undefined, { ctrl })) { }
        node_assert_1.default.deepStrictEqual(Object.keys(ctrl), ['explain']);
        (0, node_assert_1.default)(explain === ctrl.explain && 0 < Object.keys(explain).length);
    });
    (0, node_test_1.test)('unexpected', async () => {
        const hook = new FailHook();
        const client = new __1.LumaSDK({ feature: { test: { active: true } }, extend: [hook] });
        await node_assert_1.default.rejects(client.OrganizationCalendar().list(), /hook failed/);
        (0, node_assert_1.default)(0 < hook.unexpected);
        const fired = hook.unexpected;
        node_assert_1.default.strictEqual(await client.OrganizationCalendar().list(undefined, { throw: false }), undefined);
        (0, node_assert_1.default)(fired < hook.unexpected);
    });
    (0, node_test_1.test)('validate', async (t) => {
        if (null == __1.config.feature?.validate) {
            t.skip('feature not present in this SDK: validate');
            return;
        }
        const client = __1.LumaSDK.test(undefined, { feature: { validate: { active: true } } });
        await node_assert_1.default.rejects(client.OrganizationCalendar().list({ "pagination_cursor": 1 }), (err) => 'validate_failed' === err.code);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.LUMA_TEST_LIVE;
        for (const op of ['create', 'list']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'organization_calendar.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "avatar_url": { "a": true, "fo": "uri", "h": "Avatar Url", "n": "avatar_url", "op": { "create": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "Specify an image that has been uploaded to the Luma CDN.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "avatar_url", "index$": 0 }, "coordinate": { "a": true, "h": "Coordinate", "n": "coordinate", "r": true, "sh": "Latitude and longitude of the calendar's primary location (e.g.", "t": "`$ANY`", "key$": "coordinate", "index$": 1 }, "cover_image_url": { "a": true, "h": "Cover Image Url", "n": "cover_image_url", "r": true, "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "cover_image_url", "index$": 2 }, "description": { "a": true, "h": "Description", "n": "description", "op": { "create": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "Short description of the calendar.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "description", "index$": 3 }, "id": { "a": true, "h": "Id", "n": "id", "r": true, "t": "`$STRING`", "key$": "id", "index$": 4 }, "instagram_handle": { "a": true, "h": "Instagram Handle", "n": "instagram_handle", "op": { "create": { "req": false, "type": ["`$ONE`", ["`$STRING`", "`$NULL`"]] } }, "r": true, "sh": "Instagram handle or profile URL (e.g.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "instagram_handle", "index$": 5 }, "is_personal": { "a": true, "h": "Is Personal", "n": "is_personal", "r": true, "t": "`$BOOLEAN`", "key$": "is_personal", "index$": 6 }, "launch_status": { "a": true, "h": "Launch Status", "n": "launch_status", "op": { "create": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions.", "t": "`$STRING`", "key$": "launch_status", "index$": 7 }, "linkedin_handle": { "a": true, "h": "Linkedin Handle", "n": "linkedin_handle", "op": { "create": { "req": false, "type": ["`$ONE`", ["`$STRING`", "`$NULL`"]] } }, "r": true, "sh": "LinkedIn path, e.g.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "linkedin_handle", "index$": 8 }, "location": { "a": true, "h": "Location", "n": "location", "op": { "create": { "req": false, "type": "`$ANY`" } }, "r": true, "sh": "City the calendar is based in (e.g.", "t": "`$ANY`", "key$": "location", "index$": 9 }, "name": { "a": true, "h": "Name", "n": "name", "r": true, "sh": "Name of the calendar.", "t": "`$STRING`", "key$": "name", "index$": 10 }, "slug": { "a": true, "h": "Slug", "n": "slug", "op": { "create": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "URL slug for the calendar page (e.g.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "slug", "index$": 11 }, "social_image_url": { "a": true, "h": "Social Image Url", "n": "social_image_url", "r": true, "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "social_image_url", "index$": 12 }, "tiktok_handle": { "a": true, "h": "Tiktok Handle", "n": "tiktok_handle", "op": { "create": { "req": false, "type": ["`$ONE`", ["`$STRING`", "`$NULL`"]] } }, "r": true, "sh": "TikTok handle or profile URL (e.g.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "tiktok_handle", "index$": 13 }, "tint_color": { "a": true, "h": "Tint Color", "n": "tint_color", "op": { "create": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "Tint color for the calendar in hex format (e.g.", "t": "`$ANY`", "key$": "tint_color", "index$": 14 }, "twitter_handle": { "a": true, "h": "Twitter Handle", "n": "twitter_handle", "op": { "create": { "req": false, "type": ["`$ONE`", ["`$STRING`", "`$NULL`"]] } }, "r": true, "sh": "X (Twitter) handle or profile URL (e.g.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "twitter_handle", "index$": 15 }, "url": { "a": true, "h": "Url", "n": "url", "r": true, "t": "`$STRING`", "key$": "url", "index$": 16 }, "website": { "a": true, "h": "Website", "n": "website", "op": { "create": { "req": false, "type": ["`$ONE`", ["`$STRING`", "`$NULL`"]] } }, "r": true, "sh": "Website URL.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "website", "index$": 17 }, "youtube_handle": { "a": true, "h": "Youtube Handle", "n": "youtube_handle", "op": { "create": { "req": false, "type": ["`$ONE`", ["`$STRING`", "`$NULL`"]] } }, "r": true, "sh": "YouTube handle or channel URL (e.g.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "youtube_handle", "index$": 18 } }, "id": { "field": "id", "name": "id" }, "name": "organization_calendar", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "bf": ["avatar_url", "description", "instagram_handle", "launch_status", "linkedin_handle", "location", "name", "slug", "tiktok_handle", "tint_color", "twitter_handle", "website", "youtube_handle"], "co": { "id": "POST /v2/organizations/calendars/create", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v2/organizations/calendars/create", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v2" }, { "lit": "organizations" }, { "lit": "calendars" }, { "lit": "create" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "create" }, "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /v1/organizations/calendars/list", "source": "openapi3", "version": 2 }, "g": { "query": [{ "a": true, "explode": true, "k": "query", "n": "pagination_cursor", "or": "pagination_cursor", "r": false, "style": "form", "t": "`$STRING`", "index$": 0 }, { "a": true, "explode": true, "k": "query", "n": "pagination_limit", "or": "pagination_limit", "r": false, "style": "form", "t": "`$NUMBER`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/v1/organizations/calendars/list", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "organizations" }, { "lit": "calendars" }, { "lit": "list" }], "t": { "req": "`reqdata`", "res": "`body.entries`" }, "index$": 0 }], "key$": "list" } }, "relations": { "ancestors": [] }, "fact": { "desc": { "cell": "", "code": "", "codecell": "", "flat": "", "inline": "", "label": "", "link": "", "raw": "", "text": "", "vendor": true } }, "key$": "organization_calendar", "name__orig": "organization_calendar", "Name": "OrganizationCalendar", "name_": "organization_calendar", "name-": "organization-calendar", "NAME": "ORGANIZATION_CALENDAR", "index$": 28 }, { "active": true, "entity": "organization_calendar", "key$": "BasicOrganizationCalendarFlow", "kind": "basic", "name": "BasicOrganizationCalendarFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "organization_calendar_ref01" }, "m": {}, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": {}, "m": {}, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "organization_calendar_ref01" } }], "index$": 0 }] }, 'OrganizationCalendar', { "POST /v2/organizations/calendars/create": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "properties": { "name": { "type": "string", "description": "Name of the calendar.", "key$": "name" }, "slug": { "description": "URL slug for the calendar page (e.g. 'my-community' → lu.ma/my-community).", "type": "string", "key$": "slug" }, "description": { "description": "Short description of the calendar.", "type": "string", "key$": "description" }, "avatar_url": { "description": "Specify an image that has been uploaded to the Luma CDN. If not provided, a random default avatar will be used.", "type": "string", "format": "uri", "key$": "avatar_url" }, "tint_color": { "description": "Tint color for the calendar in hex format (e.g. '#E3CBEF'). If not provided, a random color matching the default avatar will be used.", "type": "string", "key$": "tint_color" }, "launch_status": { "description": "Defaults to `launched` (Active). Use `coming-soon` to show a placeholder page while you set the calendar up.", "type": "string", "enum": ["launched", "coming-soon", "archived"], "key$": "launch_status" }, "website": { "description": "Website URL. `https://` is added if missing.", "type": ["string", "null"], "key$": "website" }, "instagram_handle": { "description": "Instagram handle or profile URL (e.g. 'luma' or 'https://instagram.com/luma').", "type": ["string", "null"], "key$": "instagram_handle" }, "twitter_handle": { "description": "X (Twitter) handle or profile URL (e.g. '@luma' or 'https://x.com/luma').", "type": ["string", "null"], "key$": "twitter_handle" }, "youtube_handle": { "description": "YouTube handle or channel URL (e.g. '@luma' or 'https://youtube.com/@luma').", "type": ["string", "null"], "key$": "youtube_handle" }, "tiktok_handle": { "description": "TikTok handle or profile URL (e.g. '@luma' or 'https://tiktok.com/@luma').", "type": ["string", "null"], "key$": "tiktok_handle" }, "linkedin_handle": { "description": "LinkedIn company or profile URL (e.g. 'https://linkedin.com/company/luma').", "type": ["string", "null"], "key$": "linkedin_handle" }, "location": { "description": "City the calendar is based in. Use `{ type: 'lookup', query }` to search Google Maps for a city, or `{ type: 'google', place_id }` with a city's Google Places ID. The calendar's timezone and coordinate come from the city.", "oneOf": [{ "type": "object", "properties": { "type": {}, "place_id": {} }, "required": ["type", "place_id"], "description": "Resolves a Google Maps Place ID for a city." }, { "type": "object", "properties": { "type": {}, "query": {} }, "required": ["type", "query"], "description": "Searches Google Maps for a city matching `query` (e.g. \"Miami Beach, FL\") and uses the top result." }], "key$": "location" } }, "required": ["name"] } } } }, "parameters": [] }, "GET /v1/organizations/calendars/list": { "protocol": "http", "parameters": [{ "name": "pagination_cursor", "in": "query", "required": false, "schema": { "description": "Value of `next_cursor` from a previous request.", "type": "string" }, "description": "Value of `next_cursor` from a previous request.", "index$": 0 }, { "name": "pagination_limit", "in": "query", "required": false, "schema": { "description": "The number of items to return. The server will enforce a maximum number.", "type": "number" }, "description": "The number of items to return. The server will enforce a maximum number.", "index$": 1 }] } }, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? { "organization_calendar.create.0": "GET-only live run: needs POST /v2/organizations/calendars/create" } : {});
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const organization_calendar_ref01_ent = client.OrganizationCalendar();
        let organization_calendar_ref01_data = setup.data.new.organization_calendar['organization_calendar_ref01'];
        organization_calendar_ref01_data = (await organization_calendar_ref01_ent.create(organization_calendar_ref01_data)).data();
        (0, node_assert_1.default)(null != organization_calendar_ref01_data.id);
        // LIST
        const organization_calendar_ref01_match = {};
        const organization_calendar_ref01_list = (await organization_calendar_ref01_ent.list(organization_calendar_ref01_match)).map((e) => e.data());
        (0, node_assert_1.default)(!isempty(select(organization_calendar_ref01_list, { id: organization_calendar_ref01_data.id })));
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
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/organization_calendar/OrganizationCalendarTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.LumaSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['organization_calendar01', 'organization_calendar02', 'organization_calendar03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'LUMA_TEST_ORGANIZATION_CALENDAR_ENTID': idmap,
        'LUMA_TEST_LIVE': 'FALSE',
        'LUMA_TEST_EXPLAIN': 'FALSE',
        'LUMA_APIKEY': '',
    });
    idmap = env['LUMA_TEST_ORGANIZATION_CALENDAR_ENTID'];
    const live = 'TRUE' === env.LUMA_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['LUMA_TEST_ORGANIZATION_CALENDAR_ENTID'];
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
//# sourceMappingURL=OrganizationCalendarEntity.test.js.map