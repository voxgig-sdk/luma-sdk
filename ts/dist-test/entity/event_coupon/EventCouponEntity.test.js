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
(0, node_test_1.describe)('EventCouponEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('LUMA_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.LumaSDK.test();
        const ent = testsdk.EventCoupon();
        (0, node_assert_1.default)(null != ent);
    });
    class FailHook extends __1.BaseFeature {
        name = 'failhook';
        version = '0.0.1';
        active = true;
        unexpected = 0;
        init() { }
        PreSpec() { throw new Error('event_coupon hook failed'); }
        PreUnexpected() { this.unexpected++; }
    }
    (0, node_test_1.test)('stream-error', async () => {
        const offline = { net: { offline: true } };
        await node_assert_1.default.rejects(async () => {
            for await (const _item of __1.LumaSDK.test(offline).EventCoupon().stream('list')) { }
        }, /offline/);
        for await (const _item of __1.LumaSDK.test(offline).EventCoupon()
            .stream('list', undefined, { ctrl: { throw: false } })) { }
        if (null != __1.config.feature?.rbac) {
            const denied = __1.LumaSDK.test(undefined, { feature: { rbac: { active: true, deny: true } } });
            await node_assert_1.default.rejects(async () => {
                for await (const _item of denied.EventCoupon().stream('list')) { }
            }, (err) => 'rbac_denied' === err.code);
        }
    });
    (0, node_test_1.test)('stream-ctrl', async () => {
        const explain = {};
        const ctrl = { explain };
        for await (const _item of __1.LumaSDK.test().EventCoupon().stream('list', undefined, { ctrl })) { }
        node_assert_1.default.deepStrictEqual(Object.keys(ctrl), ['explain']);
        (0, node_assert_1.default)(explain === ctrl.explain && 0 < Object.keys(explain).length);
    });
    (0, node_test_1.test)('unexpected', async () => {
        const hook = new FailHook();
        const client = new __1.LumaSDK({ feature: { test: { active: true } }, extend: [hook] });
        await node_assert_1.default.rejects(client.EventCoupon().list(), /hook failed/);
        (0, node_assert_1.default)(0 < hook.unexpected);
        const fired = hook.unexpected;
        node_assert_1.default.strictEqual(await client.EventCoupon().list(undefined, { throw: false }), undefined);
        (0, node_assert_1.default)(fired < hook.unexpected);
    });
    (0, node_test_1.test)('validate', async (t) => {
        if (null == __1.config.feature?.validate) {
            t.skip('feature not present in this SDK: validate');
            return;
        }
        const client = __1.LumaSDK.test(undefined, { feature: { validate: { active: true } } });
        await node_assert_1.default.rejects(client.EventCoupon().list({ "event_id": 1 }), (err) => 'validate_failed' === err.code);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.LUMA_TEST_LIVE;
        for (const op of ['create', 'list', 'update']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'event_coupon.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "cents_off": { "a": true, "h": "Cents Off", "n": "cents_off", "r": true, "t": ["`$ONE`", ["`$NUMBER`", "`$NULL`"]], "key$": "cents_off", "index$": 0 }, "code": { "a": true, "h": "Code", "n": "code", "r": true, "sh": "This code is case insensitive.", "t": "`$STRING`", "key$": "code", "index$": 1 }, "currency": { "a": true, "h": "Currency", "n": "currency", "r": true, "t": "`$ANY`", "key$": "currency", "index$": 2 }, "discount": { "a": true, "h": "Discount", "n": "discount", "r": true, "t": "`$ANY`", "union": { "branches": 2, "count": 1, "depth": 0 }, "key$": "discount", "index$": 3 }, "event_id": { "a": true, "h": "Event Id", "n": "event_id", "r": true, "sh": "Event ID, this usually starts with evt-", "t": "`$STRING`", "key$": "event_id", "index$": 4 }, "event_ticket_type_id": { "a": true, "h": "Event Ticket Type Id", "n": "event_ticket_type_id", "r": false, "sh": "The ticket type this coupon is restricted to, if any.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "event_ticket_type_id", "index$": 5 }, "id": { "a": true, "h": "Id", "n": "id", "r": true, "t": "`$STRING`", "key$": "id", "index$": 6 }, "percent_off": { "a": true, "h": "Percent Off", "n": "percent_off", "r": true, "t": ["`$ONE`", ["`$NUMBER`", "`$NULL`"]], "key$": "percent_off", "index$": 7 }, "remaining_count": { "a": true, "h": "Remaining Count", "n": "remaining_count", "op": { "create": { "req": false, "type": "`$INTEGER`" }, "update": { "req": false, "type": "`$INTEGER`" } }, "r": true, "sh": "Number of times the coupon can be used, up to 100000.", "t": "`$INTEGER`", "key$": "remaining_count", "index$": 8 }, "valid_end_at": { "a": true, "h": "Valid End At", "n": "valid_end_at", "op": { "create": { "req": false, "type": "`$ANY`" }, "update": { "req": false, "type": "`$ANY`" } }, "r": true, "t": "`$ANY`", "key$": "valid_end_at", "index$": 9 }, "valid_start_at": { "a": true, "h": "Valid Start At", "n": "valid_start_at", "op": { "create": { "req": false, "type": "`$ANY`" }, "update": { "req": false, "type": "`$ANY`" } }, "r": true, "t": "`$ANY`", "key$": "valid_start_at", "index$": 10 } }, "id": { "field": "id", "name": "id" }, "name": "event_coupon", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "bf": ["code", "discount", "event_id", "event_ticket_type_id", "remaining_count", "valid_end_at", "valid_start_at"], "co": { "id": "POST /v1/events/coupons/create", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/events/coupons/create", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "coupons" }, { "lit": "create" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "create" }, "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /v1/events/coupons/list", "source": "openapi3", "version": 2 }, "g": { "query": [{ "a": true, "explode": true, "k": "query", "n": "event_id", "or": "event_id", "r": true, "style": "form", "t": "`$STRING`", "index$": 0 }, { "a": true, "explode": true, "k": "query", "n": "pagination_cursor", "or": "pagination_cursor", "r": false, "style": "form", "t": "`$STRING`", "index$": 1 }, { "a": true, "explode": true, "k": "query", "n": "pagination_limit", "or": "pagination_limit", "r": false, "style": "form", "t": "`$NUMBER`", "index$": 2 }] }, "k": "http", "m": "GET", "o": "/v1/events/coupons/list", "q": { "exist": ["event_id"] }, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "coupons" }, { "lit": "list" }], "t": { "req": "`reqdata`", "res": "`body.entries`" }, "index$": 0 }], "key$": "list" }, "update": { "input": "data", "name": "update", "points": [{ "a": true, "bf": ["code", "event_id", "remaining_count", "valid_end_at", "valid_start_at"], "co": { "id": "POST /v1/events/coupons/update", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/events/coupons/update", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "coupons" }, { "lit": "update" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "update" } }, "relations": { "ancestors": [] }, "fact": { "desc": { "cell": "", "code": "", "codecell": "", "flat": "", "inline": "", "label": "", "link": "", "raw": "", "text": "", "vendor": true } }, "key$": "event_coupon", "name__orig": "event_coupon", "Name": "EventCoupon", "name_": "event_coupon", "name-": "event-coupon", "NAME": "EVENT_COUPON", "index$": 17 }, { "active": true, "entity": "event_coupon", "key$": "BasicEventCouponFlow", "kind": "basic", "name": "BasicEventCouponFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "event_coupon_ref01" }, "m": {}, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": {}, "m": {}, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "event_coupon_ref01" } }], "index$": 0 }, { "a": true, "d": {}, "i": { "ref": "event_coupon_ref01", "srcdatavar": "event_coupon_ref01_data", "suffix": "_up0", "textfield": "code" }, "m": {}, "o": "update", "s": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-event_coupon_ref01" } }], "v": [], "index$": 2 }] }, 'EventCoupon', { "POST /v1/events/coupons/create": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "properties": { "code": { "type": "string", "minLength": 1, "maxLength": 20, "description": "This is the code that the user will enter on the event page. It is not case sensitive and can't contain spaces. Maximum 20 characters.", "key$": "code" }, "remaining_count": { "description": "Number of times the coupon can be used, up to 100000. Set to 1000000 for unlimited uses.", "type": "integer", "minimum": 0, "maximum": 1000000, "key$": "remaining_count" }, "valid_start_at": { "anyOf": [{ "type": "string", "format": "date-time", "description": "ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z" }, { "type": "null" }], "key$": "valid_start_at" }, "valid_end_at": { "anyOf": [{ "type": "string", "format": "date-time", "description": "ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z" }, { "type": "null" }], "key$": "valid_end_at" }, "discount": { "oneOf": [{ "type": "object", "properties": { "discount_type": {}, "percent_off": {} }, "required": ["discount_type", "percent_off"] }, { "type": "object", "properties": { "discount_type": {}, "cents_off": {}, "currency": {} }, "required": ["discount_type", "cents_off", "currency"] }], "key$": "discount" }, "event_id": { "type": "string", "description": "Event ID, this usually starts with evt-", "key$": "event_id" }, "event_ticket_type_id": { "description": "Optional. Restrict the coupon to a single ticket type. If that ticket type is hidden, the coupon acts as an unlock (access) code that reveals the ticket during registration. Pair a hidden ticket type that has Require Approval turned off with an unlock code to let invited guests register and pay directly, skipping the Apply to Attend step. For a code that unlocks the ticket without changing the price, set the discount to 0% (`percent_off: 0`).", "type": "string", "key$": "event_ticket_type_id" } }, "required": ["code", "discount", "event_id"] } } } }, "parameters": [] }, "GET /v1/events/coupons/list": { "protocol": "http", "parameters": [{ "name": "event_id", "in": "query", "required": true, "schema": { "type": "string", "description": "Event ID, this usually starts with evt-" }, "description": "Event ID, this usually starts with evt-", "index$": 0 }, { "name": "pagination_cursor", "in": "query", "required": false, "schema": { "description": "Value of `next_cursor` from a previous request.", "type": "string" }, "description": "Value of `next_cursor` from a previous request.", "index$": 1 }, { "name": "pagination_limit", "in": "query", "required": false, "schema": { "description": "The number of items to return. The server will enforce a maximum number.", "type": "number" }, "description": "The number of items to return. The server will enforce a maximum number.", "index$": 2 }] }, "POST /v1/events/coupons/update": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "properties": { "event_id": { "type": "string", "description": "Event ID, this usually starts with evt-", "key$": "event_id" }, "code": { "type": "string", "key$": "code" }, "remaining_count": { "type": "integer", "minimum": -9007199254740991, "maximum": 9007199254740991, "key$": "remaining_count" }, "valid_start_at": { "anyOf": [{ "type": "string", "format": "date-time", "description": "ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z" }, { "type": "null" }], "key$": "valid_start_at" }, "valid_end_at": { "anyOf": [{ "type": "string", "format": "date-time", "description": "ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z" }, { "type": "null" }], "key$": "valid_end_at" } }, "required": ["event_id", "code"] } } } }, "parameters": [] } }, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? { "event_coupon.create.0": "GET-only live run: needs POST /v1/events/coupons/create", "event_coupon.update.2": "GET-only live run: needs POST /v1/events/coupons/update" } : {});
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const event_coupon_ref01_ent = client.EventCoupon();
        let event_coupon_ref01_data = setup.data.new.event_coupon['event_coupon_ref01'];
        event_coupon_ref01_data = (await event_coupon_ref01_ent.create(event_coupon_ref01_data)).data();
        (0, node_assert_1.default)(null != event_coupon_ref01_data.id);
        // LIST
        const event_coupon_ref01_match = {};
        const event_coupon_ref01_list = (await event_coupon_ref01_ent.list(event_coupon_ref01_match)).map((e) => e.data());
        (0, node_assert_1.default)(!isempty(select(event_coupon_ref01_list, { id: event_coupon_ref01_data.id })));
        // UPDATE
        const event_coupon_ref01_data_up0 = {};
        event_coupon_ref01_data_up0.id = event_coupon_ref01_data.id;
        const event_coupon_ref01_markdef_up0 = { name: 'code', value: 'Mark01-event_coupon_ref01_' + setup.now };
        event_coupon_ref01_data_up0[event_coupon_ref01_markdef_up0.name] = event_coupon_ref01_markdef_up0.value;
        const event_coupon_ref01_resdata_up0 = (await event_coupon_ref01_ent.update(event_coupon_ref01_data_up0)).data();
        (0, node_assert_1.default)(event_coupon_ref01_resdata_up0.id === event_coupon_ref01_data_up0.id);
        (0, node_assert_1.default)(event_coupon_ref01_resdata_up0[event_coupon_ref01_markdef_up0.name] === event_coupon_ref01_markdef_up0.value);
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
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/event_coupon/EventCouponTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.LumaSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['event_coupon01', 'event_coupon02', 'event_coupon03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'LUMA_TEST_EVENT_COUPON_ENTID': idmap,
        'LUMA_TEST_LIVE': 'FALSE',
        'LUMA_TEST_EXPLAIN': 'FALSE',
        'LUMA_APIKEY': '',
    });
    idmap = env['LUMA_TEST_EVENT_COUPON_ENTID'];
    const live = 'TRUE' === env.LUMA_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['LUMA_TEST_EVENT_COUPON_ENTID'];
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
//# sourceMappingURL=EventCouponEntity.test.js.map