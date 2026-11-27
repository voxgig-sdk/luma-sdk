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
(0, node_test_1.describe)('ContactTagAssignmentEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('LUMA_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.LumaSDK.test();
        const ent = testsdk.ContactTagAssignment();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('validate', async (t) => {
        if (null == __1.config.feature?.validate) {
            t.skip('feature not present in this SDK: validate');
            return;
        }
        const client = __1.LumaSDK.test(undefined, { feature: { validate: { active: true } } });
        await node_assert_1.default.rejects(client.ContactTagAssignment().create({ "tag": 1 }), (err) => 'validate_failed' === err.code);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.LUMA_TEST_LIVE;
        for (const op of ['create', 'remove']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'contact_tag_assignment.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "applied_count": { "a": true, "h": "Applied Count", "n": "applied_count", "r": true, "sh": "Number of contacts the tag was successfully applied to", "t": "`$NUMBER`", "key$": "applied_count", "index$": 0 }, "emails": { "a": true, "h": "Emails", "n": "emails", "r": false, "sh": "Array of email addresses to apply the tag to", "t": "`$ARRAY`", "key$": "emails", "index$": 1 }, "skipped_count": { "a": true, "h": "Skipped Count", "n": "skipped_count", "r": true, "sh": "Number of users skipped because they are not calendar contacts", "t": "`$NUMBER`", "key$": "skipped_count", "index$": 2 }, "tag": { "a": true, "h": "Tag", "n": "tag", "r": true, "sh": "Tag ID (e.g., 'tag-123') or tag name", "t": "`$STRING`", "key$": "tag", "index$": 3 }, "user_ids": { "a": true, "h": "User Ids", "n": "user_ids", "r": false, "sh": "Array of user IDs to apply the tag to", "t": "`$ARRAY`", "key$": "user_ids", "index$": 4 } }, "name": "contact_tag_assignment", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "bf": ["emails", "tag", "user_ids"], "co": { "id": "POST /v1/calendars/contact-tags/apply", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/calendars/contact-tags/apply", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "calendars" }, { "lit": "contact-tags" }, { "lit": "apply" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "create" }, "remove": { "input": "data", "name": "remove", "points": [{ "a": true, "bf": ["emails", "tag", "user_ids"], "co": { "id": "POST /v1/calendars/contact-tags/unapply", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/calendars/contact-tags/unapply", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "calendars" }, { "lit": "contact-tags" }, { "lit": "unapply" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "remove" } }, "relations": { "ancestors": [] }, "fact": { "desc": { "cell": "", "code": "", "codecell": "", "flat": "", "inline": "", "label": "", "link": "", "raw": "", "text": "", "vendor": true } }, "key$": "contact_tag_assignment", "name__orig": "contact_tag_assignment", "Name": "ContactTagAssignment", "name_": "contact_tag_assignment", "name-": "contact-tag-assignment", "NAME": "CONTACT_TAG_ASSIGNMENT", "index$": 11 }, { "active": true, "entity": "contact_tag_assignment", "key$": "BasicContactTagAssignmentFlow", "kind": "basic", "name": "BasicContactTagAssignmentFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "contact_tag_assignment_ref01" }, "m": {}, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": { "ref": "contact_tag_assignment_ref01", "suffix": "_rm0" }, "m": {}, "o": "remove", "s": [], "v": [], "index$": 1 }] }, 'ContactTagAssignment', { "POST /v1/calendars/contact-tags/apply": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "properties": { "tag": { "type": "string", "description": "Tag ID (e.g., 'tag-123') or tag name", "key$": "tag" }, "user_ids": { "description": "Array of user IDs to apply the tag to", "type": "array", "items": { "type": "string" }, "key$": "user_ids" }, "emails": { "description": "Array of email addresses to apply the tag to", "type": "array", "items": { "type": "string" }, "key$": "emails" } }, "required": ["tag"] } } } }, "parameters": [] }, "POST /v1/calendars/contact-tags/unapply": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "properties": { "tag": { "type": "string", "description": "Tag ID (e.g., 'tag-123') or tag name" }, "user_ids": { "description": "Array of user IDs to remove the tag from", "type": "array", "items": { "type": "string" } }, "emails": { "description": "Array of email addresses to remove the tag from", "type": "array", "items": { "type": "string" } } }, "required": ["tag"] } } } }, "parameters": [] } }, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? { "contact_tag_assignment.create.0": "GET-only live run: needs POST /v1/calendars/contact-tags/apply", "contact_tag_assignment.remove.1": "GET-only live run: needs POST /v1/calendars/contact-tags/unapply" } : {});
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const contact_tag_assignment_ref01_ent = client.ContactTagAssignment();
        let contact_tag_assignment_ref01_data = setup.data.new.contact_tag_assignment['contact_tag_assignment_ref01'];
        contact_tag_assignment_ref01_data = (await contact_tag_assignment_ref01_ent.create(contact_tag_assignment_ref01_data)).data();
        (0, node_assert_1.default)(null != contact_tag_assignment_ref01_data);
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
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/contact_tag_assignment/ContactTagAssignmentTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.LumaSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['contact_tag_assignment01', 'contact_tag_assignment02', 'contact_tag_assignment03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'LUMA_TEST_CONTACT_TAG_ASSIGNMENT_ENTID': idmap,
        'LUMA_TEST_LIVE': 'FALSE',
        'LUMA_TEST_EXPLAIN': 'FALSE',
        'LUMA_APIKEY': '',
    });
    idmap = env['LUMA_TEST_CONTACT_TAG_ASSIGNMENT_ENTID'];
    const live = 'TRUE' === env.LUMA_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['LUMA_TEST_CONTACT_TAG_ASSIGNMENT_ENTID'];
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
//# sourceMappingURL=ContactTagAssignmentEntity.test.js.map