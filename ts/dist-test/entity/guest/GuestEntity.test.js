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
(0, node_test_1.describe)('GuestEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('LUMA_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.LumaSDK.test();
        const ent = testsdk.Guest();
        (0, node_assert_1.default)(null != ent);
    });
    class FailHook extends __1.BaseFeature {
        name = 'failhook';
        version = '0.0.1';
        active = true;
        unexpected = 0;
        init() { }
        PreSpec() { throw new Error('guest hook failed'); }
        PreUnexpected() { this.unexpected++; }
    }
    (0, node_test_1.test)('stream-error', async () => {
        const offline = { net: { offline: true } };
        await node_assert_1.default.rejects(async () => {
            for await (const _item of __1.LumaSDK.test(offline).Guest().stream('list')) { }
        }, /offline/);
        for await (const _item of __1.LumaSDK.test(offline).Guest()
            .stream('list', undefined, { ctrl: { throw: false } })) { }
        if (null != __1.config.feature?.rbac) {
            const denied = __1.LumaSDK.test(undefined, { feature: { rbac: { active: true, deny: true } } });
            await node_assert_1.default.rejects(async () => {
                for await (const _item of denied.Guest().stream('list')) { }
            }, (err) => 'rbac_denied' === err.code);
        }
    });
    (0, node_test_1.test)('stream-ctrl', async () => {
        const explain = {};
        const ctrl = { explain };
        for await (const _item of __1.LumaSDK.test().Guest().stream('list', undefined, { ctrl })) { }
        node_assert_1.default.deepStrictEqual(Object.keys(ctrl), ['explain']);
        (0, node_assert_1.default)(explain === ctrl.explain && 0 < Object.keys(explain).length);
    });
    (0, node_test_1.test)('unexpected', async () => {
        const hook = new FailHook();
        const client = new __1.LumaSDK({ feature: { test: { active: true } }, extend: [hook] });
        await node_assert_1.default.rejects(client.Guest().list(), /hook failed/);
        (0, node_assert_1.default)(0 < hook.unexpected);
        const fired = hook.unexpected;
        node_assert_1.default.strictEqual(await client.Guest().list(undefined, { throw: false }), undefined);
        (0, node_assert_1.default)(fired < hook.unexpected);
    });
    (0, node_test_1.test)('validate', async (t) => {
        if (null == __1.config.feature?.validate) {
            t.skip('feature not present in this SDK: validate');
            return;
        }
        const client = __1.LumaSDK.test(undefined, { feature: { validate: { active: true } } });
        await node_assert_1.default.rejects(client.Guest().list({ "approval_status": 1, "event_id": "x" }), (err) => 'validate_failed' === err.code);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.LUMA_TEST_LIVE;
        for (const op of ['create', 'list', 'update', 'load']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'guest.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "approval_status": { "a": true, "h": "Approval Status", "n": "approval_status", "op": { "create": { "req": false, "type": "`$ANY`" } }, "r": true, "sh": "Optional.", "t": "`$STRING`", "key$": "approval_status", "index$": 0 }, "attribution_params": { "a": true, "h": "Attribution Params", "n": "attribution_params", "r": true, "sh": "Marketing parameters captured from the URL when the guest registered: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and ad click IDs such as `gclid` or `fbclid`.", "t": "`$ANY`", "key$": "attribution_params", "index$": 1 }, "check_in_qr_code": { "a": true, "h": "Check In Qr Code", "n": "check_in_qr_code", "r": true, "t": "`$STRING`", "key$": "check_in_qr_code", "index$": 2 }, "eth_address": { "a": true, "h": "Eth Address", "n": "eth_address", "r": true, "t": "`$ANY`", "key$": "eth_address", "index$": 3 }, "event_id": { "a": true, "h": "Event Id", "n": "event_id", "r": true, "sh": "Event ID, this usually starts with evt-", "t": "`$STRING`", "key$": "event_id", "index$": 4 }, "event_ticket_orders": { "a": true, "h": "Event Ticket Orders", "n": "event_ticket_orders", "r": true, "sh": "Detailed ticket orders for this guest.", "t": "`$ARRAY`", "key$": "event_ticket_orders", "index$": 5 }, "event_tickets": { "a": true, "h": "Event Tickets", "n": "event_tickets", "r": true, "t": "`$ARRAY`", "key$": "event_tickets", "index$": 6 }, "guest_id": { "a": true, "h": "Guest Id", "n": "guest_id", "r": true, "sh": "Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email.", "t": "`$STRING`", "key$": "guest_id", "index$": 7 }, "guests": { "a": true, "h": "Guests", "n": "guests", "r": true, "t": "`$ARRAY`", "union": { "branches": 4, "count": 1, "depth": 8 }, "key$": "guests", "index$": 8 }, "id": { "a": true, "h": "Id", "n": "id", "r": true, "t": "`$STRING`", "key$": "id", "index$": 9 }, "invited_at": { "a": true, "h": "Invited At", "n": "invited_at", "r": true, "sh": "When the guest was invited to the event.", "t": "`$ANY`", "key$": "invited_at", "index$": 10 }, "is_ticket_key_invalidated": { "a": true, "h": "Is Ticket Key Invalidated", "n": "is_ticket_key_invalidated", "r": true, "sh": "True when `id` is a ticket key whose ticket has been removed, transferred or refunded.", "t": "`$BOOLEAN`", "key$": "is_ticket_key_invalidated", "index$": 11 }, "joined_at": { "a": true, "h": "Joined At", "n": "joined_at", "r": true, "sh": "When the guest first clicked the virtual join link (luma.com/join/...).", "t": "`$ANY`", "key$": "joined_at", "index$": 12 }, "message": { "a": true, "h": "Message", "n": "message", "r": false, "sh": "Optional.", "t": "`$ANY`", "key$": "message", "index$": 13 }, "phone_number": { "a": true, "h": "Phone Number", "n": "phone_number", "r": true, "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "phone_number", "index$": 14 }, "registered_at": { "a": true, "h": "Registered At", "n": "registered_at", "r": true, "sh": "When the guest registered for the event.", "t": "`$ANY`", "key$": "registered_at", "index$": 15 }, "registration_answers": { "a": true, "h": "Registration Answers", "n": "registration_answers", "r": true, "t": "`$ANY`", "union": { "branches": 8, "count": 3, "depth": 9 }, "key$": "registration_answers", "index$": 16 }, "send_email": { "a": true, "h": "Send Email", "n": "send_email", "r": false, "sh": "Optional.", "t": ["`$ONE`", ["`$BOOLEAN`", "`$NULL`"]], "key$": "send_email", "index$": 17 }, "should_refund": { "a": true, "h": "Should Refund", "n": "should_refund", "r": false, "sh": "If you are moving a guest who has paid to `declined`, `waitlist`, or `pending_approval`, should we refund their payment?", "t": "`$BOOLEAN`", "key$": "should_refund", "index$": 18 }, "skipped": { "a": true, "h": "Skipped", "n": "skipped", "r": true, "sh": "Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them.", "t": "`$ARRAY`", "key$": "skipped", "index$": 19 }, "solana_address": { "a": true, "h": "Solana Address", "n": "solana_address", "r": true, "t": "`$ANY`", "key$": "solana_address", "index$": 20 }, "status": { "a": true, "h": "Status", "n": "status", "r": true, "t": "`$STRING`", "key$": "status", "index$": 21 }, "ticket": { "a": true, "h": "Ticket", "n": "ticket", "r": false, "sh": "Optional.", "t": "`$ANY`", "key$": "ticket", "index$": 22 }, "tickets": { "a": true, "h": "Tickets", "n": "tickets", "r": false, "sh": "Optional.", "t": "`$ANY`", "key$": "tickets", "index$": 23 }, "user_email": { "a": true, "h": "User Email", "n": "user_email", "r": true, "t": "`$STRING`", "key$": "user_email", "index$": 24 }, "user_first_name": { "a": true, "h": "User First Name", "n": "user_first_name", "r": true, "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "user_first_name", "index$": 25 }, "user_id": { "a": true, "h": "User Id", "n": "user_id", "r": true, "t": "`$STRING`", "key$": "user_id", "index$": 26 }, "user_last_name": { "a": true, "h": "User Last Name", "n": "user_last_name", "r": true, "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "user_last_name", "index$": 27 }, "user_name": { "a": true, "h": "User Name", "n": "user_name", "r": true, "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "user_name", "index$": 28 }, "utm_source": { "a": true, "de": true, "h": "Utm Source", "n": "utm_source", "r": true, "sh": "Use `attribution_params.utm_source` instead.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "utm_source", "index$": 29 } }, "id": { "field": "id", "name": "id" }, "name": "guest", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "bf": ["approval_status", "event_id", "guests", "send_email", "ticket", "tickets"], "co": { "id": "POST /v1/events/guests/add", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/events/guests/add", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "guests" }, { "lit": "add" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "create" }, "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /v1/events/guests/list", "source": "openapi3", "version": 2 }, "g": { "query": [{ "a": true, "explode": true, "k": "query", "n": "approval_status", "or": "approval_status", "r": false, "style": "form", "t": "`$STRING`", "index$": 0 }, { "a": true, "explode": true, "k": "query", "n": "event_id", "or": "event_id", "r": true, "style": "form", "t": "`$STRING`", "index$": 1 }, { "a": true, "explode": true, "k": "query", "n": "pagination_cursor", "or": "pagination_cursor", "r": false, "style": "form", "t": "`$STRING`", "index$": 2 }, { "a": true, "explode": true, "k": "query", "n": "pagination_limit", "or": "pagination_limit", "r": false, "style": "form", "t": "`$NUMBER`", "index$": 3 }, { "a": true, "explode": true, "k": "query", "n": "sort_column", "or": "sort_column", "r": false, "style": "form", "t": "`$STRING`", "index$": 4 }, { "a": true, "explode": true, "k": "query", "n": "sort_direction", "or": "sort_direction", "r": false, "style": "form", "t": "`$STRING`", "index$": 5 }] }, "k": "http", "m": "GET", "o": "/v1/events/guests/list", "q": { "exist": ["event_id"] }, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "guests" }, { "lit": "list" }], "t": { "req": "`reqdata`", "res": "`body.entries`" }, "index$": 0 }], "key$": "list" }, "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /v1/events/guests/get", "source": "openapi3", "version": 2 }, "g": { "query": [{ "a": true, "explode": true, "k": "query", "n": "event_id", "or": "event_id", "r": true, "style": "form", "t": "`$STRING`", "index$": 0 }, { "a": true, "explode": true, "k": "query", "n": "id", "or": "id", "r": true, "style": "form", "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/v1/events/guests/get", "q": { "exist": ["event_id", "id"] }, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "guests" }, { "lit": "get" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "load" }, "update": { "input": "data", "name": "update", "points": [{ "a": true, "bf": ["event_id", "guest_id", "message", "send_email", "should_refund", "status"], "co": { "id": "POST /v1/events/guests/update-status", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/events/guests/update-status", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "guests" }, { "lit": "update-status" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "update" } }, "relations": { "ancestors": [] }, "fact": { "desc": { "cell": "", "code": "", "codecell": "", "flat": "", "inline": "", "label": "", "link": "", "raw": "", "text": "", "vendor": true } }, "key$": "guest", "name__orig": "guest", "Name": "Guest", "name_": "guest", "name-": "guest", "NAME": "GUEST", "index$": 20 }, { "active": true, "entity": "guest", "key$": "BasicGuestFlow", "kind": "basic", "name": "BasicGuestFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "guest_ref01" }, "m": {}, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": {}, "m": {}, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "guest_ref01" } }], "index$": 0 }, { "a": true, "d": {}, "i": { "ref": "guest_ref01", "srcdatavar": "guest_ref01_data", "suffix": "_up0", "textfield": "approval_status" }, "m": {}, "o": "update", "s": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-guest_ref01" } }], "v": [], "index$": 2 }, { "a": true, "d": {}, "i": { "ref": "guest_ref01", "srcdatavar": "guest_ref01_data", "suffix": "_dt0" }, "m": {}, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-guest_ref01" } }], "index$": 1 }] }, 'Guest', { "POST /v1/events/guests/add": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "properties": { "event_id": { "type": "string", "description": "Event ID, this usually starts with evt-", "key$": "event_id" }, "guests": { "type": "array", "items": { "type": "object", "properties": { "email": { "type": "string" }, "name": { "type": [] }, "registration_answers": { "description": "Optional. The guest's answers to the event's registration questions. If the guest is already registered with answers, their existing answers are kept.", "anyOf": [] } }, "required": ["email"], "description": "Information about the guests you want to add to the event. If a user already has a name, this will not overwrite their name." }, "key$": "guests" }, "ticket": { "description": "Optional. Assign a single ticket of the specified type to each guest. Cannot be used with `tickets` parameter.", "anyOf": [{ "type": "object", "properties": { "event_ticket_type_id": {} }, "required": ["event_ticket_type_id"] }, { "type": "null" }], "key$": "ticket" }, "tickets": { "description": "Optional. Assign multiple tickets to each guest. Each guest receives all tickets in the array. Use this to add multiple tickets of the same or different types. Cannot be used with `ticket` parameter.", "anyOf": [{ "type": "array", "items": { "type": "object", "properties": {}, "required": [] } }, { "type": "null" }], "key$": "tickets" }, "approval_status": { "description": "Optional. Status to assign to each added guest. Defaults to `approved` (\"Going\"). Use `pending_approval` to add guests for host review, or `waitlist` to add to the event waitlist. To send a soft invite that guests can accept, use `/v1/events/guests/send-invites` instead.", "anyOf": [{ "type": "string", "enum": ["approved", "pending_approval", "waitlist"] }, { "type": "null" }], "key$": "approval_status" }, "send_email": { "description": "Optional. Whether Luma should email each added guest. Defaults to true. Set to false if your integration sends its own notifications.", "type": ["boolean", "null"], "key$": "send_email" } }, "required": ["event_id", "guests"] } } } }, "parameters": [] }, "GET /v1/events/guests/list": { "protocol": "http", "parameters": [{ "name": "event_id", "in": "query", "required": true, "schema": { "type": "string", "description": "Event ID, this usually starts with evt-" }, "description": "Event ID, this usually starts with evt-", "index$": 0 }, { "name": "approval_status", "in": "query", "required": false, "schema": { "type": "string", "enum": ["approved", "session", "pending_approval", "invited", "declined", "waitlist"] }, "index$": 1 }, { "name": "pagination_cursor", "in": "query", "required": false, "schema": { "description": "Value of `next_cursor` from a previous request.", "type": "string" }, "description": "Value of `next_cursor` from a previous request.", "index$": 2 }, { "name": "pagination_limit", "in": "query", "required": false, "schema": { "description": "The number of items to return. The server will enforce a maximum number.", "type": "number" }, "description": "The number of items to return. The server will enforce a maximum number.", "index$": 3 }, { "name": "sort_column", "in": "query", "required": false, "schema": { "type": "string", "enum": ["name", "email", "created_at", "registered_at", "checked_in_at"] }, "index$": 4 }, { "name": "sort_direction", "in": "query", "required": false, "schema": { "type": "string", "enum": ["asc", "desc", "asc nulls last", "desc nulls last"] }, "index$": 5 }] }, "GET /v1/events/guests/get": { "protocol": "http", "parameters": [{ "name": "event_id", "in": "query", "required": true, "schema": { "type": "string", "description": "Event ID, this usually starts with evt-" }, "description": "Event ID, this usually starts with evt-", "index$": 0 }, { "name": "id", "in": "query", "required": true, "schema": { "type": "string", "description": "Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email." }, "description": "Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email.", "index$": 1 }] }, "POST /v1/events/guests/update-status": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "properties": { "event_id": { "type": "string", "description": "Event ID, this usually starts with evt-", "key$": "event_id" }, "guest_id": { "type": "string", "description": "Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email.", "key$": "guest_id" }, "status": { "type": "string", "enum": ["approved", "declined", "pending_approval", "waitlist"], "key$": "status" }, "should_refund": { "description": "If you are moving a guest who has paid to `declined`, `waitlist`, or `pending_approval`, should we refund their payment? Defaults to false.", "type": "boolean", "key$": "should_refund" }, "send_email": { "description": "Optional. Whether Luma should email the guest about the status change. Defaults to true. Set to false if your integration sends its own notifications.", "type": ["boolean", "null"], "key$": "send_email" }, "message": { "anyOf": [{ "type": "string", "maxLength": 200 }, { "type": "null" }], "description": "Optional. Personal message included in the email we send the guest about the status change. Max of 200 characters. Can't be combined with `send_email: false`.", "key$": "message" } }, "required": ["event_id", "guest_id", "status"] } } } }, "parameters": [] } }, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? { "guest.create.0": "GET-only live run: needs POST /v1/events/guests/add", "guest.update.2": "GET-only live run: needs POST /v1/events/guests/update-status" } : {});
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const guest_ref01_ent = client.Guest();
        let guest_ref01_data = setup.data.new.guest['guest_ref01'];
        guest_ref01_data = (await guest_ref01_ent.create(guest_ref01_data)).data();
        (0, node_assert_1.default)(null != guest_ref01_data.id);
        // LIST
        const guest_ref01_match = {};
        const guest_ref01_list = (await guest_ref01_ent.list(guest_ref01_match)).map((e) => e.data());
        (0, node_assert_1.default)(!isempty(select(guest_ref01_list, { id: guest_ref01_data.id })));
        // UPDATE
        const guest_ref01_data_up0 = {};
        guest_ref01_data_up0.id = guest_ref01_data.id;
        const guest_ref01_markdef_up0 = { name: 'approval_status', value: 'Mark01-guest_ref01_' + setup.now };
        guest_ref01_data_up0[guest_ref01_markdef_up0.name] = guest_ref01_markdef_up0.value;
        const guest_ref01_resdata_up0 = (await guest_ref01_ent.update(guest_ref01_data_up0)).data();
        (0, node_assert_1.default)(guest_ref01_resdata_up0.id === guest_ref01_data_up0.id);
        (0, node_assert_1.default)(guest_ref01_resdata_up0[guest_ref01_markdef_up0.name] === guest_ref01_markdef_up0.value);
        // LOAD
        const guest_ref01_match_dt0 = {};
        guest_ref01_match_dt0.id = guest_ref01_data.id;
        const guest_ref01_data_dt0 = (await guest_ref01_ent.load(guest_ref01_match_dt0)).data();
        (0, node_assert_1.default)(guest_ref01_data_dt0.id === guest_ref01_data.id);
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
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/guest/GuestTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.LumaSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['guest01', 'guest02', 'guest03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'LUMA_TEST_GUEST_ENTID': idmap,
        'LUMA_TEST_LIVE': 'FALSE',
        'LUMA_TEST_EXPLAIN': 'FALSE',
        'LUMA_APIKEY': '',
    });
    idmap = env['LUMA_TEST_GUEST_ENTID'];
    const live = 'TRUE' === env.LUMA_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['LUMA_TEST_GUEST_ENTID'];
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
//# sourceMappingURL=GuestEntity.test.js.map