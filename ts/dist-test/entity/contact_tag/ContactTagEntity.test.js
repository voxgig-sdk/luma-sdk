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
(0, node_test_1.describe)('ContactTagEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('LUMA_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.LumaSDK.test();
        const ent = testsdk.ContactTag();
        (0, node_assert_1.default)(null != ent);
    });
    class FailHook extends __1.BaseFeature {
        name = 'failhook';
        version = '0.0.1';
        active = true;
        unexpected = 0;
        init() { }
        PreSpec() { throw new Error('contact_tag hook failed'); }
        PreUnexpected() { this.unexpected++; }
    }
    (0, node_test_1.test)('stream-error', async () => {
        const offline = { net: { offline: true } };
        await node_assert_1.default.rejects(async () => {
            for await (const _item of __1.LumaSDK.test(offline).ContactTag().stream('list')) { }
        }, /offline/);
        for await (const _item of __1.LumaSDK.test(offline).ContactTag()
            .stream('list', undefined, { ctrl: { throw: false } })) { }
        if (null != __1.config.feature?.rbac) {
            const denied = __1.LumaSDK.test(undefined, { feature: { rbac: { active: true, deny: true } } });
            await node_assert_1.default.rejects(async () => {
                for await (const _item of denied.ContactTag().stream('list')) { }
            }, (err) => 'rbac_denied' === err.code);
        }
    });
    (0, node_test_1.test)('stream-ctrl', async () => {
        const explain = {};
        const ctrl = { explain };
        for await (const _item of __1.LumaSDK.test().ContactTag().stream('list', undefined, { ctrl })) { }
        node_assert_1.default.deepStrictEqual(Object.keys(ctrl), ['explain']);
        (0, node_assert_1.default)(explain === ctrl.explain && 0 < Object.keys(explain).length);
    });
    (0, node_test_1.test)('unexpected', async () => {
        const hook = new FailHook();
        const client = new __1.LumaSDK({ feature: { test: { active: true } }, extend: [hook] });
        await node_assert_1.default.rejects(client.ContactTag().list(), /hook failed/);
        (0, node_assert_1.default)(0 < hook.unexpected);
        const fired = hook.unexpected;
        node_assert_1.default.strictEqual(await client.ContactTag().list(undefined, { throw: false }), undefined);
        (0, node_assert_1.default)(fired < hook.unexpected);
    });
    (0, node_test_1.test)('validate', async (t) => {
        if (null == __1.config.feature?.validate) {
            t.skip('feature not present in this SDK: validate');
            return;
        }
        const client = __1.LumaSDK.test(undefined, { feature: { validate: { active: true } } });
        await node_assert_1.default.rejects(client.ContactTag().list({ "id": 1 }), (err) => 'validate_failed' === err.code);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.LUMA_TEST_LIVE;
        for (const op of ['create', 'list', 'update', 'remove']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'contact_tag.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "color": { "a": true, "h": "Color", "n": "color", "op": { "list": { "req": true, "type": "`$STRING`" } }, "r": false, "t": "`$ANY`", "key$": "color", "index$": 0 }, "id": { "a": true, "h": "Id", "n": "id", "r": true, "sh": "Tag ID, this usually starts with tag-", "t": "`$STRING`", "key$": "id", "index$": 1 }, "name": { "a": true, "h": "Name", "n": "name", "op": { "update": { "req": false, "type": "`$STRING`" } }, "r": true, "t": "`$STRING`", "key$": "name", "index$": 2 }, "tag_id": { "a": true, "h": "Tag Id", "n": "tag_id", "r": true, "sh": "Tag ID, this usually starts with tag-", "t": "`$STRING`", "key$": "tag_id", "index$": 3 } }, "id": { "field": "id", "name": "id" }, "name": "contact_tag", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "bf": ["color", "name"], "co": { "id": "POST /v1/calendars/contact-tags/create", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/calendars/contact-tags/create", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "calendars" }, { "lit": "contact-tags" }, { "lit": "create" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "create" }, "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /v1/calendars/contact-tags/list", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "GET", "o": "/v1/calendars/contact-tags/list", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "calendars" }, { "lit": "contact-tags" }, { "lit": "list" }], "t": { "req": "`reqdata`", "res": "`body.entries`" }, "index$": 0 }], "key$": "list" }, "remove": { "input": "data", "name": "remove", "points": [{ "a": true, "bf": ["tag_id"], "co": { "id": "POST /v1/calendars/contact-tags/delete", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/calendars/contact-tags/delete", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "calendars" }, { "lit": "contact-tags" }, { "lit": "delete" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "remove" }, "update": { "input": "data", "name": "update", "points": [{ "a": true, "bf": ["color", "name", "tag_id"], "co": { "id": "POST /v1/calendars/contact-tags/update", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/calendars/contact-tags/update", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "calendars" }, { "lit": "contact-tags" }, { "lit": "update" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "update" } }, "relations": { "ancestors": [] }, "fact": { "desc": { "cell": "", "code": "", "codecell": "", "flat": "", "inline": "", "label": "", "link": "", "raw": "", "text": "", "vendor": true } }, "key$": "contact_tag", "name__orig": "contact_tag", "Name": "ContactTag", "name_": "contact_tag", "name-": "contact-tag", "NAME": "CONTACT_TAG", "index$": 10 }, { "active": true, "entity": "contact_tag", "key$": "BasicContactTagFlow", "kind": "basic", "name": "BasicContactTagFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "contact_tag_ref01" }, "m": {}, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": {}, "m": {}, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "contact_tag_ref01" } }], "index$": 0 }, { "a": true, "d": {}, "i": { "ref": "contact_tag_ref01", "srcdatavar": "contact_tag_ref01_data", "suffix": "_up0", "textfield": "name" }, "m": {}, "o": "update", "s": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-contact_tag_ref01" } }], "v": [], "index$": 2 }, { "a": true, "d": {}, "i": { "ref": "contact_tag_ref01", "suffix": "_rm0" }, "m": {}, "o": "remove", "s": [], "v": [], "index$": 3 }, { "a": true, "d": {}, "i": { "suffix": "_rt0" }, "m": {}, "o": "list", "s": [], "v": [{ "apply": "ItemNotExists", "def": { "ref": "contact_tag_ref01" } }], "index$": 4 }] }, 'ContactTag', { "POST /v1/calendars/contact-tags/create": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "properties": { "name": { "type": "string", "key$": "name" }, "color": { "anyOf": [{ "type": "string", "enum": ["cranberry", "barney", "red", "green", "blue", "purple", "yellow", "orange"] }, { "type": "null" }], "key$": "color" } }, "required": ["name"] } } } }, "parameters": [] }, "GET /v1/calendars/contact-tags/list": { "protocol": "http", "parameters": [] }, "POST /v1/calendars/contact-tags/delete": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "properties": { "tag_id": { "type": "string", "description": "Tag ID, this usually starts with tag-" } }, "required": ["tag_id"] } } } }, "parameters": [] }, "POST /v1/calendars/contact-tags/update": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "properties": { "tag_id": { "type": "string", "description": "Tag ID, this usually starts with tag-", "key$": "tag_id" }, "name": { "type": "string", "key$": "name" }, "color": { "type": "string", "enum": ["cranberry", "barney", "red", "green", "blue", "purple", "yellow", "orange"], "key$": "color" } }, "required": ["tag_id"] } } } }, "parameters": [] } }, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? { "contact_tag.create.0": "GET-only live run: needs POST /v1/calendars/contact-tags/create", "contact_tag.update.2": "GET-only live run: needs POST /v1/calendars/contact-tags/update", "contact_tag.remove.3": "GET-only live run: needs POST /v1/calendars/contact-tags/delete", "contact_tag.list.4": "GET-only live run: checks a removal this run does not make" } : {});
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const contact_tag_ref01_ent = client.ContactTag();
        let contact_tag_ref01_data = setup.data.new.contact_tag['contact_tag_ref01'];
        contact_tag_ref01_data = (await contact_tag_ref01_ent.create(contact_tag_ref01_data)).data();
        (0, node_assert_1.default)(null != contact_tag_ref01_data.id);
        // LIST
        const contact_tag_ref01_match = {};
        const contact_tag_ref01_list = (await contact_tag_ref01_ent.list(contact_tag_ref01_match)).map((e) => e.data());
        (0, node_assert_1.default)(!isempty(select(contact_tag_ref01_list, { id: contact_tag_ref01_data.id })));
        // UPDATE
        const contact_tag_ref01_data_up0 = {};
        contact_tag_ref01_data_up0.id = contact_tag_ref01_data.id;
        const contact_tag_ref01_markdef_up0 = { name: 'name', value: 'Mark01-contact_tag_ref01_' + setup.now };
        contact_tag_ref01_data_up0[contact_tag_ref01_markdef_up0.name] = contact_tag_ref01_markdef_up0.value;
        const contact_tag_ref01_resdata_up0 = (await contact_tag_ref01_ent.update(contact_tag_ref01_data_up0)).data();
        (0, node_assert_1.default)(contact_tag_ref01_resdata_up0.id === contact_tag_ref01_data_up0.id);
        (0, node_assert_1.default)(contact_tag_ref01_resdata_up0[contact_tag_ref01_markdef_up0.name] === contact_tag_ref01_markdef_up0.value);
        // REMOVE
        const contact_tag_ref01_match_rm0 = { id: contact_tag_ref01_data.id };
        await contact_tag_ref01_ent.remove(contact_tag_ref01_match_rm0);
        // LIST
        const contact_tag_ref01_match_rt0 = {};
        const contact_tag_ref01_list_rt0 = (await contact_tag_ref01_ent.list(contact_tag_ref01_match_rt0)).map((e) => e.data());
        (0, node_assert_1.default)(isempty(select(contact_tag_ref01_list_rt0, { id: contact_tag_ref01_data.id })));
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
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/contact_tag/ContactTagTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.LumaSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['contact_tag01', 'contact_tag02', 'contact_tag03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'LUMA_TEST_CONTACT_TAG_ENTID': idmap,
        'LUMA_TEST_LIVE': 'FALSE',
        'LUMA_TEST_EXPLAIN': 'FALSE',
        'LUMA_APIKEY': '',
    });
    idmap = env['LUMA_TEST_CONTACT_TAG_ENTID'];
    const live = 'TRUE' === env.LUMA_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['LUMA_TEST_CONTACT_TAG_ENTID'];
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
//# sourceMappingURL=ContactTagEntity.test.js.map