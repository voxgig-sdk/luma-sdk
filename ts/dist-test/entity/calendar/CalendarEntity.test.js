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
(0, node_test_1.describe)('CalendarEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('LUMA_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.LumaSDK.test();
        const ent = testsdk.Calendar();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('validate', async (t) => {
        if (null == __1.config.feature?.validate) {
            t.skip('feature not present in this SDK: validate');
            return;
        }
        const client = __1.LumaSDK.test(undefined, { feature: { validate: { active: true } } });
        await node_assert_1.default.rejects(client.Calendar().load({ "avatar_url": 1, "id": "x" }), (err) => 'validate_failed' === err.code);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.LUMA_TEST_LIVE;
        for (const op of ['update', 'load']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'calendar.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "avatar_url": { "a": true, "fo": "uri", "h": "Avatar Url", "n": "avatar_url", "op": { "update": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "Specify an image that has been uploaded to the Luma CDN.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "avatar_url", "index$": 0 }, "calendar_id": { "a": true, "h": "Calendar Id", "n": "calendar_id", "r": true, "sh": "Calendar ID, this usually starts with cal-.", "t": "`$STRING`", "key$": "calendar_id", "index$": 1 }, "coordinate": { "a": true, "h": "Coordinate", "n": "coordinate", "r": true, "sh": "Latitude and longitude of the calendar's primary location (e.g.", "t": "`$ANY`", "key$": "coordinate", "index$": 2 }, "cover_image_url": { "a": true, "h": "Cover Image Url", "n": "cover_image_url", "r": true, "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "cover_image_url", "index$": 3 }, "description": { "a": true, "h": "Description", "n": "description", "op": { "update": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "Short description of the calendar.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "description", "index$": 4 }, "event_defaults": { "a": true, "h": "Event Defaults", "n": "event_defaults", "op": { "update": { "req": false, "type": "`$OBJECT`" } }, "r": true, "sh": "Settings new events on this calendar start with.", "t": "`$OBJECT`", "key$": "event_defaults", "index$": 5 }, "id": { "a": true, "h": "Id", "n": "id", "r": true, "t": "`$STRING`", "key$": "id", "index$": 6 }, "instagram_handle": { "a": true, "h": "Instagram Handle", "n": "instagram_handle", "op": { "update": { "req": false, "type": ["`$ONE`", ["`$STRING`", "`$NULL`"]] } }, "r": true, "sh": "Instagram handle or profile URL (e.g.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "instagram_handle", "index$": 7 }, "is_personal": { "a": true, "h": "Is Personal", "n": "is_personal", "r": true, "t": "`$BOOLEAN`", "key$": "is_personal", "index$": 8 }, "launch_status": { "a": true, "h": "Launch Status", "n": "launch_status", "op": { "update": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions.", "t": "`$STRING`", "key$": "launch_status", "index$": 9 }, "linkedin_handle": { "a": true, "h": "Linkedin Handle", "n": "linkedin_handle", "op": { "update": { "req": false, "type": ["`$ONE`", ["`$STRING`", "`$NULL`"]] } }, "r": true, "sh": "LinkedIn path, e.g.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "linkedin_handle", "index$": 10 }, "location": { "a": true, "h": "Location", "n": "location", "op": { "update": { "req": false, "type": "`$ANY`" } }, "r": true, "sh": "City the calendar is based in (e.g.", "t": "`$ANY`", "key$": "location", "index$": 11 }, "name": { "a": true, "h": "Name", "n": "name", "op": { "update": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "Name of the calendar.", "t": "`$STRING`", "key$": "name", "index$": 12 }, "slug": { "a": true, "h": "Slug", "n": "slug", "op": { "update": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "URL slug for the calendar page (e.g.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "slug", "index$": 13 }, "social_image_url": { "a": true, "h": "Social Image Url", "n": "social_image_url", "r": true, "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "social_image_url", "index$": 14 }, "tiktok_handle": { "a": true, "h": "Tiktok Handle", "n": "tiktok_handle", "op": { "update": { "req": false, "type": ["`$ONE`", ["`$STRING`", "`$NULL`"]] } }, "r": true, "sh": "TikTok handle or profile URL (e.g.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "tiktok_handle", "index$": 15 }, "tint_color": { "a": true, "h": "Tint Color", "n": "tint_color", "op": { "update": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "Tint color for the calendar in hex format (e.g.", "t": "`$ANY`", "key$": "tint_color", "index$": 16 }, "twitter_handle": { "a": true, "h": "Twitter Handle", "n": "twitter_handle", "op": { "update": { "req": false, "type": ["`$ONE`", ["`$STRING`", "`$NULL`"]] } }, "r": true, "sh": "X (Twitter) handle or profile URL (e.g.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "twitter_handle", "index$": 17 }, "url": { "a": true, "h": "Url", "n": "url", "r": true, "t": "`$STRING`", "key$": "url", "index$": 18 }, "website": { "a": true, "h": "Website", "n": "website", "op": { "update": { "req": false, "type": ["`$ONE`", ["`$STRING`", "`$NULL`"]] } }, "r": true, "sh": "Website URL.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "website", "index$": 19 }, "youtube_handle": { "a": true, "h": "Youtube Handle", "n": "youtube_handle", "op": { "update": { "req": false, "type": ["`$ONE`", ["`$STRING`", "`$NULL`"]] } }, "r": true, "sh": "YouTube handle or channel URL (e.g.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "youtube_handle", "index$": 20 } }, "id": { "field": "id", "name": "id" }, "name": "calendar", "op": { "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /v1/calendars/get", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "GET", "o": "/v1/calendars/get", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "calendars" }, { "lit": "get" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "load" }, "update": { "input": "data", "name": "update", "points": [{ "a": true, "bf": ["avatar_url", "calendar_id", "description", "event_defaults", "instagram_handle", "launch_status", "linkedin_handle", "location", "name", "slug", "tiktok_handle", "tint_color", "twitter_handle", "website", "youtube_handle"], "co": { "id": "POST /v1/calendars/update", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/calendars/update", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "calendars" }, { "lit": "update" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "update" } }, "relations": { "ancestors": [] }, "fact": { "desc": { "cell": "", "code": "", "codecell": "", "flat": "", "inline": "", "label": "", "link": "", "raw": "", "text": "", "vendor": true } }, "key$": "calendar", "name__orig": "calendar", "Name": "Calendar", "name_": "calendar", "name-": "calendar", "NAME": "CALENDAR", "index$": 1 }, { "active": true, "entity": "calendar", "key$": "BasicCalendarFlow", "kind": "basic", "name": "BasicCalendarFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "calendar_ref01", "srcdatavar": "calendar_ref01_data", "suffix": "_up0", "textfield": "avatar_url" }, "m": {}, "o": "update", "s": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-calendar_ref01" } }], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": { "ref": "calendar_ref01", "srcdatavar": "calendar_ref01_data", "suffix": "_dt0" }, "m": {}, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-calendar_ref01" } }], "index$": 0 }] }, 'Calendar', { "GET /v1/calendars/get": { "protocol": "http", "parameters": [] }, "POST /v1/calendars/update": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "properties": { "calendar_id": { "type": "string", "description": "Calendar ID, this usually starts with cal-.", "key$": "calendar_id" }, "name": { "description": "Name of the calendar.", "type": "string", "key$": "name" }, "launch_status": { "type": "string", "enum": ["launched", "coming-soon", "archived"], "description": "Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions.", "key$": "launch_status" }, "slug": { "description": "URL slug for the calendar page (e.g. 'my-community' → lu.ma/my-community).", "type": "string", "key$": "slug" }, "description": { "description": "Short description of the calendar.", "type": "string", "key$": "description" }, "avatar_url": { "description": "Specify an image that has been uploaded to the Luma CDN.", "type": "string", "format": "uri", "key$": "avatar_url" }, "tint_color": { "description": "Tint color for the calendar in hex format (e.g. '#E3CBEF').", "type": "string", "key$": "tint_color" }, "website": { "description": "Website URL. `https://` is added if missing.", "type": ["string", "null"], "key$": "website" }, "instagram_handle": { "description": "Instagram handle or profile URL (e.g. 'luma' or 'https://instagram.com/luma').", "type": ["string", "null"], "key$": "instagram_handle" }, "twitter_handle": { "description": "X (Twitter) handle or profile URL (e.g. '@luma' or 'https://x.com/luma').", "type": ["string", "null"], "key$": "twitter_handle" }, "youtube_handle": { "description": "YouTube handle or channel URL (e.g. '@luma' or 'https://youtube.com/@luma').", "type": ["string", "null"], "key$": "youtube_handle" }, "tiktok_handle": { "description": "TikTok handle or profile URL (e.g. '@luma' or 'https://tiktok.com/@luma').", "type": ["string", "null"], "key$": "tiktok_handle" }, "linkedin_handle": { "description": "LinkedIn company or profile URL (e.g. 'https://linkedin.com/company/luma').", "type": ["string", "null"], "key$": "linkedin_handle" }, "location": { "description": "City the calendar is based in. Use `{ type: 'lookup', query }` to search Google Maps for a city, or `{ type: 'google', place_id }` with a city's Google Places ID. The calendar's timezone and coordinate come from the city. Pass `null` to clear it.", "anyOf": [{ "oneOf": [{}, {}] }, { "type": "null" }], "key$": "location" }, "event_defaults": { "description": "Settings new events on this calendar start with. Only the provided fields change, and existing events aren't affected. `visibility: 'members-only'` requires a membership tier on the calendar.", "type": "object", "properties": { "visibility": { "type": "string", "enum": ["public", "members-only", "private"], "description": "Visibility of new events. `members-only` requires a membership tier on the calendar." }, "show_guest_list": { "type": "boolean", "description": "Whether new events show their guest list." }, "feedback_email": { "type": "object", "properties": { "enabled": {} }, "required": ["enabled"], "description": "Whether new events send the post-event feedback email. Each event can override this with its own `feedback_email`." } }, "key$": "event_defaults" } }, "required": ["calendar_id"] } } } }, "parameters": [] } }, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? { "calendar.update.0": "GET-only live run: needs POST /v1/calendars/update" } : {});
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        let calendar_ref01_data = Object.values(setup.data.existing.calendar)[0];
        // UPDATE
        const calendar_ref01_ent = client.Calendar();
        const calendar_ref01_data_up0 = {};
        calendar_ref01_data_up0.id = calendar_ref01_data.id;
        const calendar_ref01_markdef_up0 = { name: 'avatar_url', value: 'Mark01-calendar_ref01_' + setup.now };
        calendar_ref01_data_up0[calendar_ref01_markdef_up0.name] = calendar_ref01_markdef_up0.value;
        const calendar_ref01_resdata_up0 = (await calendar_ref01_ent.update(calendar_ref01_data_up0)).data();
        (0, node_assert_1.default)(calendar_ref01_resdata_up0.id === calendar_ref01_data_up0.id);
        (0, node_assert_1.default)(calendar_ref01_resdata_up0[calendar_ref01_markdef_up0.name] === calendar_ref01_markdef_up0.value);
        // LOAD
        const calendar_ref01_match_dt0 = {};
        calendar_ref01_match_dt0.id = calendar_ref01_data.id;
        const calendar_ref01_data_dt0 = (await calendar_ref01_ent.load(calendar_ref01_match_dt0)).data();
        (0, node_assert_1.default)(calendar_ref01_data_dt0.id === calendar_ref01_data.id);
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
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/calendar/CalendarTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.LumaSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['calendar01', 'calendar02', 'calendar03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'LUMA_TEST_CALENDAR_ENTID': idmap,
        'LUMA_TEST_LIVE': 'FALSE',
        'LUMA_TEST_EXPLAIN': 'FALSE',
        'LUMA_APIKEY': '',
    });
    idmap = env['LUMA_TEST_CALENDAR_ENTID'];
    const live = 'TRUE' === env.LUMA_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['LUMA_TEST_CALENDAR_ENTID'];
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
//# sourceMappingURL=CalendarEntity.test.js.map