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
(0, node_test_1.describe)('GuestTicketEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('LUMA_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.LumaSDK.test();
        const ent = testsdk.GuestTicket();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('validate', async (t) => {
        if (null == __1.config.feature?.validate) {
            t.skip('feature not present in this SDK: validate');
            return;
        }
        const client = __1.LumaSDK.test(undefined, { feature: { validate: { active: true } } });
        await node_assert_1.default.rejects(client.GuestTicket().update({ "event_id": 1 }), (err) => 'validate_failed' === err.code);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.LUMA_TEST_LIVE;
        for (const op of ['update']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'guest_ticket.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "event_id": { "a": true, "h": "Event Id", "n": "event_id", "r": true, "sh": "Event ID, this usually starts with evt-", "t": "`$STRING`", "key$": "event_id", "index$": 0 }, "guest_id": { "a": true, "h": "Guest Id", "n": "guest_id", "r": true, "sh": "Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email.", "t": "`$STRING`", "key$": "guest_id", "index$": 1 }, "refunds": { "a": true, "h": "Refunds", "n": "refunds", "r": true, "sh": "Refunds issued for the removed tickets, one per ticket order.", "t": "`$ARRAY`", "key$": "refunds", "index$": 2 }, "send_email": { "a": true, "h": "Send Email", "n": "send_email", "r": false, "sh": "Optional.", "t": ["`$ONE`", ["`$BOOLEAN`", "`$NULL`"]], "key$": "send_email", "index$": 3 }, "should_refund": { "a": true, "h": "Should Refund", "n": "should_refund", "r": false, "sh": "Optional.", "t": ["`$ONE`", ["`$BOOLEAN`", "`$NULL`"]], "key$": "should_refund", "index$": 4 }, "ticket_ids_to_remove": { "a": true, "h": "Ticket Ids To Remove", "n": "ticket_ids_to_remove", "r": false, "sh": "Existing ticket IDs to invalidate.", "t": "`$ARRAY`", "key$": "ticket_ids_to_remove", "index$": 5 }, "tickets_to_add": { "a": true, "h": "Tickets To Add", "n": "tickets_to_add", "r": false, "sh": "Complimentary tickets to grant.", "t": "`$ARRAY`", "key$": "tickets_to_add", "index$": 6 } }, "name": "guest_ticket", "op": { "update": { "input": "data", "name": "update", "points": [{ "a": true, "bf": ["event_id", "guest_id", "send_email", "should_refund", "ticket_ids_to_remove", "tickets_to_add"], "co": { "id": "POST /v1/events/guests/update-tickets", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/events/guests/update-tickets", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "events" }, { "lit": "guests" }, { "lit": "update-tickets" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "update" } }, "relations": { "ancestors": [] }, "fact": { "desc": { "cell": "", "code": "", "codecell": "", "flat": "", "inline": "", "label": "", "link": "", "raw": "", "text": "", "vendor": true } }, "key$": "guest_ticket", "name__orig": "guest_ticket", "Name": "GuestTicket", "name_": "guest_ticket", "name-": "guest-ticket", "NAME": "GUEST_TICKET", "index$": 22 }, { "active": true, "entity": "guest_ticket", "key$": "BasicGuestTicketFlow", "kind": "basic", "name": "BasicGuestTicketFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "guest_ticket_ref01", "srcdatavar": "guest_ticket_ref01_data", "suffix": "_up0", "textfield": "event_id" }, "m": {}, "o": "update", "s": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-guest_ticket_ref01" } }], "v": [], "index$": 0 }] }, 'GuestTicket', { "POST /v1/events/guests/update-tickets": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "properties": { "event_id": { "type": "string", "description": "Event ID, this usually starts with evt-", "key$": "event_id" }, "guest_id": { "type": "string", "description": "Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email.", "key$": "guest_id" }, "ticket_ids_to_remove": { "default": [], "description": "Existing ticket IDs to invalidate. At least one valid ticket must remain on the guest. Pass `should_refund` to refund the removed tickets.", "type": "array", "items": { "type": "string", "description": "Ticket ID, this usually starts with tkt-" }, "key$": "ticket_ids_to_remove" }, "should_refund": { "description": "Optional. Refund each removed paid ticket for what the guest paid for it. The guest stays registered with their remaining tickets. The refund is limited to what's left on the order beyond the tickets the guest keeps, so a partial refund already issued from the dashboard isn't paid out again. Crypto payments can't be refunded this way. Defaults to false.", "type": ["boolean", "null"], "key$": "should_refund" }, "tickets_to_add": { "default": [], "description": "Complimentary tickets to grant. Each entry creates a new $0 administrative ticket, even when the ticket type is normally paid.", "type": "array", "items": { "type": "object", "properties": { "event_ticket_type_id": { "type": "string", "description": "Ticket type ID, this usually starts with ttype-" } }, "required": ["event_ticket_type_id"] }, "key$": "tickets_to_add" }, "send_email": { "description": "Optional. Whether Luma may email the guest about the ticket change, including the refund receipt when `should_refund` is set. Defaults to true and still respects their notification preferences. This only controls email — the guest still gets an in-app notification, and push follows their preferences.", "type": ["boolean", "null"], "key$": "send_email" } }, "required": ["event_id", "guest_id"] } } } }, "parameters": [] } }, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? { "guest_ticket.update.0": "GET-only live run: needs POST /v1/events/guests/update-tickets" } : {});
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        let guest_ticket_ref01_data = Object.values(setup.data.existing.guest_ticket)[0];
        // UPDATE
        const guest_ticket_ref01_ent = client.GuestTicket();
        const guest_ticket_ref01_data_up0 = {};
        const guest_ticket_ref01_markdef_up0 = { name: 'event_id', value: 'Mark01-guest_ticket_ref01_' + setup.now };
        guest_ticket_ref01_data_up0[guest_ticket_ref01_markdef_up0.name] = guest_ticket_ref01_markdef_up0.value;
        const guest_ticket_ref01_resdata_up0 = (await guest_ticket_ref01_ent.update(guest_ticket_ref01_data_up0)).data();
        (0, node_assert_1.default)(null != guest_ticket_ref01_resdata_up0);
        (0, node_assert_1.default)(guest_ticket_ref01_resdata_up0[guest_ticket_ref01_markdef_up0.name] === guest_ticket_ref01_markdef_up0.value);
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
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/guest_ticket/GuestTicketTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.LumaSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['guest_ticket01', 'guest_ticket02', 'guest_ticket03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'LUMA_TEST_GUEST_TICKET_ENTID': idmap,
        'LUMA_TEST_LIVE': 'FALSE',
        'LUMA_TEST_EXPLAIN': 'FALSE',
        'LUMA_APIKEY': '',
    });
    idmap = env['LUMA_TEST_GUEST_TICKET_ENTID'];
    const live = 'TRUE' === env.LUMA_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['LUMA_TEST_GUEST_TICKET_ENTID'];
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
//# sourceMappingURL=GuestTicketEntity.test.js.map