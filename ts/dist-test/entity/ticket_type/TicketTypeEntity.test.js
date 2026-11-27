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
(0, node_test_1.describe)('TicketTypeEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('LUMA_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.LumaSDK.test();
        const ent = testsdk.TicketType();
        (0, node_assert_1.default)(null != ent);
    });
    class FailHook extends __1.BaseFeature {
        name = 'failhook';
        version = '0.0.1';
        active = true;
        unexpected = 0;
        init() { }
        PreSpec() { throw new Error('ticket_type hook failed'); }
        PreUnexpected() { this.unexpected++; }
    }
    (0, node_test_1.test)('stream-error', async () => {
        const offline = { net: { offline: true } };
        await node_assert_1.default.rejects(async () => {
            for await (const _item of __1.LumaSDK.test(offline).TicketType().stream('list')) { }
        }, /offline/);
        for await (const _item of __1.LumaSDK.test(offline).TicketType()
            .stream('list', undefined, { ctrl: { throw: false } })) { }
        if (null != __1.config.feature?.rbac) {
            const denied = __1.LumaSDK.test(undefined, { feature: { rbac: { active: true, deny: true } } });
            await node_assert_1.default.rejects(async () => {
                for await (const _item of denied.TicketType().stream('list')) { }
            }, (err) => 'rbac_denied' === err.code);
        }
    });
    (0, node_test_1.test)('stream-ctrl', async () => {
        const explain = {};
        const ctrl = { explain };
        for await (const _item of __1.LumaSDK.test().TicketType().stream('list', undefined, { ctrl })) { }
        node_assert_1.default.deepStrictEqual(Object.keys(ctrl), ['explain']);
        (0, node_assert_1.default)(explain === ctrl.explain && 0 < Object.keys(explain).length);
    });
    (0, node_test_1.test)('unexpected', async () => {
        const hook = new FailHook();
        const client = new __1.LumaSDK({ feature: { test: { active: true } }, extend: [hook] });
        await node_assert_1.default.rejects(client.TicketType().list(), /hook failed/);
        (0, node_assert_1.default)(0 < hook.unexpected);
        const fired = hook.unexpected;
        node_assert_1.default.strictEqual(await client.TicketType().list(undefined, { throw: false }), undefined);
        (0, node_assert_1.default)(fired < hook.unexpected);
    });
    (0, node_test_1.test)('validate', async (t) => {
        if (null == __1.config.feature?.validate) {
            t.skip('feature not present in this SDK: validate');
            return;
        }
        const client = __1.LumaSDK.test(undefined, { feature: { validate: { active: true } } });
        await node_assert_1.default.rejects(client.TicketType().list({ "event_id": 1 }), (err) => 'validate_failed' === err.code);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.LUMA_TEST_LIVE;
        for (const op of ['create', 'list', 'update', 'load', 'remove']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'ticket_type.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "cents": { "a": true, "h": "Cents", "n": "cents", "r": false, "sh": "Price in the currency's minor unit (e.g.", "t": "`$ANY`", "key$": "cents", "index$": 0 }, "currency": { "a": true, "h": "Currency", "n": "currency", "r": false, "sh": "ISO 4217 currency code like `usd`.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "currency", "index$": 1 }, "description": { "a": true, "h": "Description", "n": "description", "r": false, "t": "`$STRING`", "key$": "description", "index$": 2 }, "event_id": { "a": true, "h": "Event Id", "n": "event_id", "r": true, "sh": "Event ID, this usually starts with evt-", "t": "`$STRING`", "key$": "event_id", "index$": 3 }, "event_ticket_type_id": { "a": true, "h": "Event Ticket Type Id", "n": "event_ticket_type_id", "r": true, "sh": "Ticket type ID, this usually starts with ttype-", "t": "`$STRING`", "key$": "event_ticket_type_id", "index$": 4 }, "id": { "a": true, "h": "Id", "n": "id", "r": true, "t": "`$STRING`", "key$": "id", "index$": 5 }, "is_flexible": { "a": true, "h": "Is Flexible", "n": "is_flexible", "r": false, "sh": "Pay-what-you-want pricing: guests choose an amount of at least `min_cents`.", "t": "`$BOOLEAN`", "key$": "is_flexible", "index$": 6 }, "is_hidden": { "a": true, "h": "Is Hidden", "n": "is_hidden", "r": false, "t": "`$BOOLEAN`", "key$": "is_hidden", "index$": 7 }, "max_capacity": { "a": true, "h": "Max Capacity", "n": "max_capacity", "r": false, "t": ["`$ONE`", ["`$NUMBER`", "`$NULL`"]], "key$": "max_capacity", "index$": 8 }, "max_per_guest": { "a": true, "h": "Max Per Guest", "n": "max_per_guest", "r": false, "sh": "Luma Pro calendars only.", "t": ["`$ONE`", ["`$NUMBER`", "`$NULL`"]], "key$": "max_per_guest", "index$": 9 }, "min_cents": { "a": true, "h": "Min Cents", "n": "min_cents", "r": false, "sh": "Minimum amount for pay-what-you-want pricing, in the currency's minor unit.", "t": "`$ANY`", "key$": "min_cents", "index$": 10 }, "name": { "a": true, "h": "Name", "n": "name", "op": { "update": { "req": false, "type": "`$STRING`" } }, "r": true, "t": "`$STRING`", "key$": "name", "index$": 11 }, "require_approval": { "a": true, "h": "Require Approval", "n": "require_approval", "r": false, "t": "`$BOOLEAN`", "key$": "require_approval", "index$": 12 }, "tint_color": { "a": true, "h": "Tint Color", "n": "tint_color", "r": false, "sh": "Color for this ticket type, as a 3 or 6-digit hex code like `#bb2dc7`.", "t": "`$ANY`", "key$": "tint_color", "index$": 13 }, "type": { "a": true, "h": "Type", "n": "type", "op": { "update": { "req": false, "type": "`$STRING`" } }, "r": true, "t": "`$STRING`", "key$": "type", "index$": 14 }, "valid_end_at": { "a": true, "h": "Valid End At", "n": "valid_end_at", "r": false, "t": "`$ANY`", "union": { "branches": 2, "count": 1, "depth": 2 }, "key$": "valid_end_at", "index$": 15 }, "valid_start_at": { "a": true, "h": "Valid Start At", "n": "valid_start_at", "r": false, "t": "`$ANY`", "union": { "branches": 2, "count": 1, "depth": 2 }, "key$": "valid_start_at", "index$": 16 } }, "id": { "field": "id", "name": "id" }, "name": "ticket_type", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "bf": ["cents", "currency", "description", "event_id", "is_flexible", "is_hidden", "max_capacity", "max_per_guest", "min_cents", "name", "require_approval", "tint_color", "type", "valid_end_at", "valid_start_at"], "co": { "id": "POST /v1/events/ticket-types/create", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/events/ticket-types/create", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "ticket-types" }, { "lit": "create" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "create" }, "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /v1/events/ticket-types/list", "source": "openapi3", "version": 2 }, "g": { "query": [{ "a": true, "explode": true, "k": "query", "n": "event_id", "or": "event_id", "r": true, "style": "form", "t": "`$STRING`", "index$": 0 }, { "a": true, "explode": true, "k": "query", "n": "include_hidden", "or": "include_hidden", "r": false, "style": "form", "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/v1/events/ticket-types/list", "q": { "exist": ["event_id"] }, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "ticket-types" }, { "lit": "list" }], "t": { "req": "`reqdata`", "res": "`body.entries`" }, "index$": 0 }], "key$": "list" }, "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /v1/events/ticket-types/get", "source": "openapi3", "version": 2 }, "g": { "query": [{ "a": true, "explode": true, "k": "query", "n": "event_ticket_type_id", "or": "event_ticket_type_id", "r": true, "style": "form", "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/v1/events/ticket-types/get", "q": { "exist": ["event_ticket_type_id"] }, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "ticket-types" }, { "lit": "get" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "load" }, "remove": { "input": "data", "name": "remove", "points": [{ "a": true, "bf": ["event_ticket_type_id"], "co": { "id": "POST /v1/events/ticket-types/delete", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/events/ticket-types/delete", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "ticket-types" }, { "lit": "delete" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "remove" }, "update": { "input": "data", "name": "update", "points": [{ "a": true, "bf": ["cents", "currency", "description", "event_ticket_type_id", "is_flexible", "is_hidden", "max_capacity", "max_per_guest", "min_cents", "name", "require_approval", "tint_color", "type", "valid_end_at", "valid_start_at"], "co": { "id": "POST /v1/events/ticket-types/update", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/events/ticket-types/update", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "ticket-types" }, { "lit": "update" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "update" } }, "relations": { "ancestors": [] }, "fact": { "desc": { "cell": "", "code": "", "codecell": "", "flat": "", "inline": "", "label": "", "link": "", "raw": "", "text": "", "vendor": true } }, "key$": "ticket_type", "name__orig": "ticket_type", "Name": "TicketType", "name_": "ticket_type", "name-": "ticket-type", "NAME": "TICKET_TYPE", "index$": 32 }, { "active": true, "entity": "ticket_type", "key$": "BasicTicketTypeFlow", "kind": "basic", "name": "BasicTicketTypeFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "ticket_type_ref01" }, "m": {}, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": {}, "m": {}, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "ticket_type_ref01" } }], "index$": 0 }, { "a": true, "d": {}, "i": { "ref": "ticket_type_ref01", "srcdatavar": "ticket_type_ref01_data", "suffix": "_up0", "textfield": "currency" }, "m": {}, "o": "update", "s": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-ticket_type_ref01" } }], "v": [], "index$": 2 }, { "a": true, "d": {}, "i": { "ref": "ticket_type_ref01", "srcdatavar": "ticket_type_ref01_data", "suffix": "_dt0" }, "m": {}, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-ticket_type_ref01" } }], "index$": 1 }, { "a": true, "d": {}, "i": { "ref": "ticket_type_ref01", "suffix": "_rm0" }, "m": {}, "o": "remove", "s": [], "v": [], "index$": 4 }, { "a": true, "d": {}, "i": { "suffix": "_rt0" }, "m": {}, "o": "list", "s": [], "v": [{ "apply": "ItemNotExists", "def": { "ref": "ticket_type_ref01" } }], "index$": 5 }] }, 'TicketType', { "POST /v1/events/ticket-types/create": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "allOf": [{ "type": "object", "properties": { "event_id": { "type": "string", "description": "Event ID, this usually starts with evt-", "key$": "event_id" } }, "required": ["event_id"] }, { "type": "object", "properties": { "name": { "type": "string", "minLength": 1, "maxLength": 30, "key$": "name" }, "require_approval": { "type": "boolean", "key$": "require_approval" }, "is_hidden": { "type": "boolean", "key$": "is_hidden" }, "description": { "anyOf": [{}, {}], "key$": "description" }, "valid_start_at": { "anyOf": [{}, {}], "key$": "valid_start_at" }, "valid_end_at": { "anyOf": [{}, {}], "key$": "valid_end_at" }, "max_capacity": { "type": ["number", "null"], "key$": "max_capacity" }, "max_per_guest": { "description": "Luma Pro calendars only. The most tickets of this type each guest can hold, across all their registrations. `null` means no limit.", "type": ["number", "null"], "key$": "max_per_guest" }, "tint_color": { "description": "Color for this ticket type, as a 3 or 6-digit hex code like `#bb2dc7`. It themes the guest's ticket and wallet pass. Setting the first color on an event needs a Luma Pro calendar; once any ticket type on the event has a color, the rest can be colored too. `null` removes it.", "anyOf": [{}, {}], "key$": "tint_color" }, "type": { "type": "string", "enum": ["free", "paid"], "key$": "type" }, "cents": { "description": "Price in the currency's minor unit (e.g. 2500 for $25.00). Required for paid ticket types.", "anyOf": [{}, {}], "key$": "cents" }, "currency": { "description": "ISO 4217 currency code like `usd`. Required for paid ticket types.", "type": ["string", "null"], "key$": "currency" }, "is_flexible": { "description": "Pay-what-you-want pricing: guests choose an amount of at least `min_cents`.", "type": "boolean", "key$": "is_flexible" }, "min_cents": { "description": "Minimum amount for pay-what-you-want pricing, in the currency's minor unit.", "anyOf": [{}, {}], "key$": "min_cents" } }, "required": ["name", "type"], "x-ref": "#/components/schemas/TicketTypeCreateInput" }] } } } }, "parameters": [] }, "GET /v1/events/ticket-types/list": { "protocol": "http", "parameters": [{ "name": "event_id", "in": "query", "required": true, "schema": { "type": "string", "description": "Event ID, this usually starts with evt-" }, "description": "Event ID, this usually starts with evt-", "index$": 0 }, { "name": "include_hidden", "in": "query", "required": false, "schema": { "description": "Include hidden ticket types", "type": "string" }, "description": "Include hidden ticket types", "index$": 1 }] }, "GET /v1/events/ticket-types/get": { "protocol": "http", "parameters": [{ "name": "event_ticket_type_id", "in": "query", "required": true, "schema": { "type": "string", "description": "Ticket type ID, this usually starts with ttype-" }, "description": "Ticket type ID, this usually starts with ttype-", "index$": 0 }] }, "POST /v1/events/ticket-types/delete": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "properties": { "event_ticket_type_id": { "type": "string", "description": "Ticket type ID, this usually starts with ttype-" } }, "required": ["event_ticket_type_id"] } } } }, "parameters": [] }, "POST /v1/events/ticket-types/update": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "allOf": [{ "type": "object", "properties": { "event_ticket_type_id": { "type": "string", "description": "Ticket type ID, this usually starts with ttype-", "key$": "event_ticket_type_id" } }, "required": ["event_ticket_type_id"] }, { "type": "object", "properties": { "name": { "type": "string", "minLength": 1, "maxLength": 30, "key$": "name" }, "require_approval": { "type": "boolean", "key$": "require_approval" }, "is_hidden": { "type": "boolean", "key$": "is_hidden" }, "description": { "anyOf": [{}, {}], "key$": "description" }, "valid_start_at": { "anyOf": [{}, {}], "key$": "valid_start_at" }, "valid_end_at": { "anyOf": [{}, {}], "key$": "valid_end_at" }, "max_capacity": { "type": ["number", "null"], "key$": "max_capacity" }, "max_per_guest": { "description": "Luma Pro calendars only. The most tickets of this type each guest can hold, across all their registrations. `null` means no limit.", "type": ["number", "null"], "key$": "max_per_guest" }, "tint_color": { "description": "Color for this ticket type, as a 3 or 6-digit hex code like `#bb2dc7`. It themes the guest's ticket and wallet pass. Setting the first color on an event needs a Luma Pro calendar; once any ticket type on the event has a color, the rest can be colored too. `null` removes it.", "anyOf": [{}, {}], "key$": "tint_color" }, "type": { "type": "string", "enum": ["free", "paid"], "key$": "type" }, "cents": { "description": "Price in the currency's minor unit (e.g. 2500 for $25.00). Required for paid ticket types.", "anyOf": [{}, {}], "key$": "cents" }, "currency": { "description": "ISO 4217 currency code like `usd`. Required for paid ticket types.", "type": ["string", "null"], "key$": "currency" }, "is_flexible": { "description": "Pay-what-you-want pricing: guests choose an amount of at least `min_cents`.", "type": "boolean", "key$": "is_flexible" }, "min_cents": { "description": "Minimum amount for pay-what-you-want pricing, in the currency's minor unit.", "anyOf": [{}, {}], "key$": "min_cents" } }, "x-ref": "#/components/schemas/TicketTypeUpdateInput" }] } } } }, "parameters": [] } }, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? { "ticket_type.create.0": "GET-only live run: needs POST /v1/events/ticket-types/create", "ticket_type.update.2": "GET-only live run: needs POST /v1/events/ticket-types/update", "ticket_type.remove.4": "GET-only live run: needs POST /v1/events/ticket-types/delete", "ticket_type.list.5": "GET-only live run: checks a removal this run does not make" } : {});
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const ticket_type_ref01_ent = client.TicketType();
        let ticket_type_ref01_data = setup.data.new.ticket_type['ticket_type_ref01'];
        ticket_type_ref01_data = (await ticket_type_ref01_ent.create(ticket_type_ref01_data)).data();
        (0, node_assert_1.default)(null != ticket_type_ref01_data.id);
        // LIST
        const ticket_type_ref01_match = {};
        const ticket_type_ref01_list = (await ticket_type_ref01_ent.list(ticket_type_ref01_match)).map((e) => e.data());
        (0, node_assert_1.default)(!isempty(select(ticket_type_ref01_list, { id: ticket_type_ref01_data.id })));
        // UPDATE
        const ticket_type_ref01_data_up0 = {};
        ticket_type_ref01_data_up0.id = ticket_type_ref01_data.id;
        const ticket_type_ref01_markdef_up0 = { name: 'currency', value: 'Mark01-ticket_type_ref01_' + setup.now };
        ticket_type_ref01_data_up0[ticket_type_ref01_markdef_up0.name] = ticket_type_ref01_markdef_up0.value;
        const ticket_type_ref01_resdata_up0 = (await ticket_type_ref01_ent.update(ticket_type_ref01_data_up0)).data();
        (0, node_assert_1.default)(ticket_type_ref01_resdata_up0.id === ticket_type_ref01_data_up0.id);
        (0, node_assert_1.default)(ticket_type_ref01_resdata_up0[ticket_type_ref01_markdef_up0.name] === ticket_type_ref01_markdef_up0.value);
        // LOAD
        const ticket_type_ref01_match_dt0 = {};
        ticket_type_ref01_match_dt0.id = ticket_type_ref01_data.id;
        const ticket_type_ref01_data_dt0 = (await ticket_type_ref01_ent.load(ticket_type_ref01_match_dt0)).data();
        (0, node_assert_1.default)(ticket_type_ref01_data_dt0.id === ticket_type_ref01_data.id);
        // REMOVE
        const ticket_type_ref01_match_rm0 = { id: ticket_type_ref01_data.id };
        await ticket_type_ref01_ent.remove(ticket_type_ref01_match_rm0);
        // LIST
        const ticket_type_ref01_match_rt0 = {};
        const ticket_type_ref01_list_rt0 = (await ticket_type_ref01_ent.list(ticket_type_ref01_match_rt0)).map((e) => e.data());
        (0, node_assert_1.default)(isempty(select(ticket_type_ref01_list_rt0, { id: ticket_type_ref01_data.id })));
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
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/ticket_type/TicketTypeTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.LumaSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['ticket_type01', 'ticket_type02', 'ticket_type03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'LUMA_TEST_TICKET_TYPE_ENTID': idmap,
        'LUMA_TEST_LIVE': 'FALSE',
        'LUMA_TEST_EXPLAIN': 'FALSE',
        'LUMA_APIKEY': '',
    });
    idmap = env['LUMA_TEST_TICKET_TYPE_ENTID'];
    const live = 'TRUE' === env.LUMA_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['LUMA_TEST_TICKET_TYPE_ENTID'];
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
//# sourceMappingURL=TicketTypeEntity.test.js.map