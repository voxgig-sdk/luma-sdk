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
(0, node_test_1.describe)('EventBlastEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('LUMA_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.LumaSDK.test();
        const ent = testsdk.EventBlast();
        (0, node_assert_1.default)(null != ent);
    });
    class FailHook extends __1.BaseFeature {
        name = 'failhook';
        version = '0.0.1';
        active = true;
        unexpected = 0;
        init() { }
        PreSpec() { throw new Error('event_blast hook failed'); }
        PreUnexpected() { this.unexpected++; }
    }
    (0, node_test_1.test)('stream-error', async () => {
        const offline = { net: { offline: true } };
        await node_assert_1.default.rejects(async () => {
            for await (const _item of __1.LumaSDK.test(offline).EventBlast().stream('list')) { }
        }, /offline/);
        for await (const _item of __1.LumaSDK.test(offline).EventBlast()
            .stream('list', undefined, { ctrl: { throw: false } })) { }
        if (null != __1.config.feature?.rbac) {
            const denied = __1.LumaSDK.test(undefined, { feature: { rbac: { active: true, deny: true } } });
            await node_assert_1.default.rejects(async () => {
                for await (const _item of denied.EventBlast().stream('list')) { }
            }, (err) => 'rbac_denied' === err.code);
        }
    });
    (0, node_test_1.test)('stream-ctrl', async () => {
        const explain = {};
        const ctrl = { explain };
        for await (const _item of __1.LumaSDK.test().EventBlast().stream('list', undefined, { ctrl })) { }
        node_assert_1.default.deepStrictEqual(Object.keys(ctrl), ['explain']);
        (0, node_assert_1.default)(explain === ctrl.explain && 0 < Object.keys(explain).length);
    });
    (0, node_test_1.test)('unexpected', async () => {
        const hook = new FailHook();
        const client = new __1.LumaSDK({ feature: { test: { active: true } }, extend: [hook] });
        await node_assert_1.default.rejects(client.EventBlast().list(), /hook failed/);
        (0, node_assert_1.default)(0 < hook.unexpected);
        const fired = hook.unexpected;
        node_assert_1.default.strictEqual(await client.EventBlast().list(undefined, { throw: false }), undefined);
        (0, node_assert_1.default)(fired < hook.unexpected);
    });
    (0, node_test_1.test)('validate', async (t) => {
        if (null == __1.config.feature?.validate) {
            t.skip('feature not present in this SDK: validate');
            return;
        }
        const client = __1.LumaSDK.test(undefined, { feature: { validate: { active: true } } });
        await node_assert_1.default.rejects(client.EventBlast().list({ "event_id": 1 }), (err) => 'validate_failed' === err.code);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.LUMA_TEST_LIVE;
        for (const op of ['create', 'list', 'update', 'load', 'remove']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'event_blast.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "blast_id": { "a": true, "h": "Blast Id", "n": "blast_id", "r": true, "sh": "Blast ID, this usually starts with ep-", "t": "`$STRING`", "key$": "blast_id", "index$": 0 }, "can_edit": { "a": true, "h": "Can Edit", "n": "can_edit", "r": true, "t": "`$BOOLEAN`", "key$": "can_edit", "index$": 1 }, "can_reschedule": { "a": true, "h": "Can Reschedule", "n": "can_reschedule", "r": true, "sh": "True until the blast is sent.", "t": "`$BOOLEAN`", "key$": "can_reschedule", "index$": 2 }, "content_md": { "a": true, "h": "Content Md", "n": "content_md", "op": { "update": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "The message, in markdown.", "t": "`$STRING`", "key$": "content_md", "index$": 3 }, "email_open_count": { "a": true, "h": "Email Open Count", "n": "email_open_count", "r": true, "t": "`$NUMBER`", "key$": "email_open_count", "index$": 4 }, "event_id": { "a": true, "h": "Event Id", "n": "event_id", "r": true, "sh": "Event ID, this usually starts with evt-", "t": "`$STRING`", "key$": "event_id", "index$": 5 }, "id": { "a": true, "h": "Id", "n": "id", "r": true, "t": "`$STRING`", "key$": "id", "index$": 6 }, "recipient_count": { "a": true, "h": "Recipient Count", "n": "recipient_count", "r": true, "sh": "Guests emailed.", "t": "`$NUMBER`", "key$": "recipient_count", "index$": 7 }, "recipient_groups": { "a": true, "h": "Recipient Groups", "n": "recipient_groups", "op": { "create": { "req": false, "type": "`$ARRAY`" }, "update": { "req": false, "type": "`$ARRAY`" } }, "r": true, "sh": "Who gets the blast.", "t": "`$ARRAY`", "union": { "branches": 2, "count": 1, "depth": 3 }, "key$": "recipient_groups", "index$": 8 }, "scheduled_for": { "a": true, "fo": "date-time", "h": "Scheduled For", "n": "scheduled_for", "op": { "create": { "req": false, "type": "`$STRING`" }, "update": { "req": false, "type": "`$STRING`" } }, "r": true, "sh": "ISO 8601 Datetime.", "t": "`$STRING`", "key$": "scheduled_for", "index$": 9 }, "sender": { "a": true, "h": "Sender", "n": "sender", "r": true, "t": "`$OBJECT`", "key$": "sender", "index$": 10 }, "sent_at": { "a": true, "h": "Sent At", "n": "sent_at", "r": true, "t": "`$ANY`", "key$": "sent_at", "index$": 11 }, "status": { "a": true, "h": "Status", "n": "status", "r": true, "sh": "`scheduled` until the send finishes, then `sent`.", "t": "`$STRING`", "key$": "status", "index$": 12 }, "subject": { "a": true, "h": "Subject", "n": "subject", "op": { "create": { "req": false, "type": "`$ANY`" }, "update": { "req": false, "type": "`$ANY`" } }, "r": true, "sh": "Email subject line.", "t": ["`$ONE`", ["`$STRING`", "`$NULL`"]], "key$": "subject", "index$": 13 } }, "id": { "field": "id", "name": "id" }, "name": "event_blast", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "bf": ["content_md", "event_id", "recipient_groups", "scheduled_for", "subject"], "co": { "id": "POST /v1/events/blasts/create", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/events/blasts/create", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "blasts" }, { "lit": "create" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "create" }, "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /v1/events/blasts/list", "source": "openapi3", "version": 2 }, "g": { "query": [{ "a": true, "explode": true, "k": "query", "n": "event_id", "or": "event_id", "r": true, "style": "form", "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/v1/events/blasts/list", "q": { "exist": ["event_id"] }, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "blasts" }, { "lit": "list" }], "t": { "req": "`reqdata`", "res": "`body.entries`" }, "index$": 0 }], "key$": "list" }, "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /v1/events/blasts/get", "source": "openapi3", "version": 2 }, "g": { "query": [{ "a": true, "explode": true, "k": "query", "n": "blast_id", "or": "blast_id", "r": true, "style": "form", "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/v1/events/blasts/get", "q": { "exist": ["blast_id"] }, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "blasts" }, { "lit": "get" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "load" }, "remove": { "input": "data", "name": "remove", "points": [{ "a": true, "bf": ["blast_id"], "co": { "id": "POST /v1/events/blasts/delete", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/events/blasts/delete", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "blasts" }, { "lit": "delete" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "remove" }, "update": { "input": "data", "name": "update", "points": [{ "a": true, "bf": ["blast_id", "content_md", "recipient_groups", "scheduled_for", "subject"], "co": { "id": "POST /v1/events/blasts/update", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/events/blasts/update", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "blasts" }, { "lit": "update" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "update" } }, "relations": { "ancestors": [] }, "fact": { "desc": { "cell": "", "code": "", "codecell": "", "flat": "", "inline": "", "label": "", "link": "", "raw": "", "text": "", "vendor": true } }, "key$": "event_blast", "name__orig": "event_blast", "Name": "EventBlast", "name_": "event_blast", "name-": "event-blast", "NAME": "EVENT_BLAST", "index$": 15 }, { "active": true, "entity": "event_blast", "key$": "BasicEventBlastFlow", "kind": "basic", "name": "BasicEventBlastFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "event_blast_ref01" }, "m": {}, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": {}, "m": {}, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "event_blast_ref01" } }], "index$": 0 }, { "a": true, "d": {}, "i": { "ref": "event_blast_ref01", "srcdatavar": "event_blast_ref01_data", "suffix": "_up0", "textfield": "blast_id" }, "m": {}, "o": "update", "s": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-event_blast_ref01" } }], "v": [], "index$": 2 }, { "a": true, "d": {}, "i": { "ref": "event_blast_ref01", "srcdatavar": "event_blast_ref01_data", "suffix": "_dt0" }, "m": {}, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-event_blast_ref01" } }], "index$": 1 }, { "a": true, "d": {}, "i": { "ref": "event_blast_ref01", "suffix": "_rm0" }, "m": {}, "o": "remove", "s": [], "v": [], "index$": 4 }, { "a": true, "d": {}, "i": { "suffix": "_rt0" }, "m": {}, "o": "list", "s": [], "v": [{ "apply": "ItemNotExists", "def": { "ref": "event_blast_ref01" } }], "index$": 5 }] }, 'EventBlast', { "POST /v1/events/blasts/create": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "allOf": [{ "type": "object", "properties": { "event_id": { "type": "string", "description": "Event ID, this usually starts with evt-", "key$": "event_id" }, "recipient_groups": { "description": "Who gets the blast. Defaults to going (`approved`) guests across every ticket type.", "minItems": 1, "type": "array", "items": { "type": "object", "properties": {}, "required": [], "x-ref": "#/components/schemas/BlastRecipientGroupInput" }, "key$": "recipient_groups" }, "scheduled_for": { "description": "When to send, as an ISO 8601 datetime in the future. Omit to send now.", "type": "string", "format": "date-time", "key$": "scheduled_for" } }, "required": ["event_id"] }, { "type": "object", "properties": { "subject": { "description": "Email subject line. Omit for the default, “New message in {event name}”.", "anyOf": [{}, {}], "key$": "subject" }, "content_md": { "type": "string", "minLength": 1, "description": "The message, in markdown. Sent as the email body.", "key$": "content_md" } }, "required": ["content_md"], "x-ref": "#/components/schemas/BlastContentInput" }] } } } }, "parameters": [] }, "GET /v1/events/blasts/list": { "protocol": "http", "parameters": [{ "name": "event_id", "in": "query", "required": true, "schema": { "type": "string", "description": "Event ID, this usually starts with evt-" }, "description": "Event ID, this usually starts with evt-", "index$": 0 }] }, "GET /v1/events/blasts/get": { "protocol": "http", "parameters": [{ "name": "blast_id", "in": "query", "required": true, "schema": { "type": "string", "description": "Blast ID, this usually starts with ep-" }, "description": "Blast ID, this usually starts with ep-", "index$": 0 }] }, "POST /v1/events/blasts/delete": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "properties": { "blast_id": { "type": "string", "description": "Blast ID, this usually starts with ep-" } }, "required": ["blast_id"] } } } }, "parameters": [] }, "POST /v1/events/blasts/update": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "properties": { "blast_id": { "type": "string", "description": "Blast ID, this usually starts with ep-", "key$": "blast_id" }, "recipient_groups": { "description": "New audience. Only for blasts that haven't been sent.", "minItems": 1, "type": "array", "items": { "type": "object", "properties": { "status": { "type": "string", "enum": [], "description": "`approved` means going; `checked_in` means checked in at the event." }, "event_ticket_type_id": { "description": "Only guests holding a valid ticket of this type. Omit to reach every ticket type. Can't be combined with `invited`, since invitees hold no tickets.", "type": [] } }, "required": ["status"], "x-ref": "#/components/schemas/BlastRecipientGroupInput" }, "key$": "recipient_groups" }, "scheduled_for": { "description": "New send time, as an ISO 8601 datetime in the future. Only for blasts that haven't been sent.", "type": "string", "format": "date-time", "key$": "scheduled_for" }, "subject": { "description": "Email subject line. Omit for the default, “New message in {event name}”.", "anyOf": [{ "type": "string", "maxLength": 200 }, { "type": "null" }], "key$": "subject" }, "content_md": { "type": "string", "minLength": 1, "description": "The message, in markdown. Sent as the email body.", "key$": "content_md" } }, "required": ["blast_id"] } } } }, "parameters": [] } }, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? { "event_blast.create.0": "GET-only live run: needs POST /v1/events/blasts/create", "event_blast.update.2": "GET-only live run: needs POST /v1/events/blasts/update", "event_blast.remove.4": "GET-only live run: needs POST /v1/events/blasts/delete", "event_blast.list.5": "GET-only live run: checks a removal this run does not make" } : {});
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const event_blast_ref01_ent = client.EventBlast();
        let event_blast_ref01_data = setup.data.new.event_blast['event_blast_ref01'];
        event_blast_ref01_data = (await event_blast_ref01_ent.create(event_blast_ref01_data)).data();
        (0, node_assert_1.default)(null != event_blast_ref01_data.id);
        // LIST
        const event_blast_ref01_match = {};
        const event_blast_ref01_list = (await event_blast_ref01_ent.list(event_blast_ref01_match)).map((e) => e.data());
        (0, node_assert_1.default)(!isempty(select(event_blast_ref01_list, { id: event_blast_ref01_data.id })));
        // UPDATE
        const event_blast_ref01_data_up0 = {};
        event_blast_ref01_data_up0.id = event_blast_ref01_data.id;
        const event_blast_ref01_markdef_up0 = { name: 'blast_id', value: 'Mark01-event_blast_ref01_' + setup.now };
        event_blast_ref01_data_up0[event_blast_ref01_markdef_up0.name] = event_blast_ref01_markdef_up0.value;
        const event_blast_ref01_resdata_up0 = (await event_blast_ref01_ent.update(event_blast_ref01_data_up0)).data();
        (0, node_assert_1.default)(event_blast_ref01_resdata_up0.id === event_blast_ref01_data_up0.id);
        (0, node_assert_1.default)(event_blast_ref01_resdata_up0[event_blast_ref01_markdef_up0.name] === event_blast_ref01_markdef_up0.value);
        // LOAD
        const event_blast_ref01_match_dt0 = {};
        event_blast_ref01_match_dt0.id = event_blast_ref01_data.id;
        const event_blast_ref01_data_dt0 = (await event_blast_ref01_ent.load(event_blast_ref01_match_dt0)).data();
        (0, node_assert_1.default)(event_blast_ref01_data_dt0.id === event_blast_ref01_data.id);
        // REMOVE
        const event_blast_ref01_match_rm0 = { id: event_blast_ref01_data.id };
        await event_blast_ref01_ent.remove(event_blast_ref01_match_rm0);
        // LIST
        const event_blast_ref01_match_rt0 = {};
        const event_blast_ref01_list_rt0 = (await event_blast_ref01_ent.list(event_blast_ref01_match_rt0)).map((e) => e.data());
        (0, node_assert_1.default)(isempty(select(event_blast_ref01_list_rt0, { id: event_blast_ref01_data.id })));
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
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/event_blast/EventBlastTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.LumaSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['event_blast01', 'event_blast02', 'event_blast03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'LUMA_TEST_EVENT_BLAST_ENTID': idmap,
        'LUMA_TEST_LIVE': 'FALSE',
        'LUMA_TEST_EXPLAIN': 'FALSE',
        'LUMA_APIKEY': '',
    });
    idmap = env['LUMA_TEST_EVENT_BLAST_ENTID'];
    const live = 'TRUE' === env.LUMA_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['LUMA_TEST_EVENT_BLAST_ENTID'];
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
//# sourceMappingURL=EventBlastEntity.test.js.map