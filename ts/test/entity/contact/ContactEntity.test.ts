

import Path from 'node:path'
import * as Fs from 'node:fs'

import { test, describe, afterEach } from 'node:test'
import assert from 'node:assert'
import { createLiveTransport } from '../../live-runner'
import { runLiveEntity } from '../../live-entity'


import { LumaSDK, BaseFeature, config, stdutil } from '../../..'

import {
  envOverride,
  liveClientOptions,
  liveDelay,
  loadEnvLocal,
  makeCtrl,
  makeMatch,
  makeReqdata,
  makeStepData,
  makeValid,
  maybeSkipControl,
} from '../../utility'


loadEnvLocal(__dirname + '/../../../../.env.local')


describe('ContactEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
  afterEach(liveDelay('LUMA_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = LumaSDK.test()
    const ent = testsdk.Contact()
    assert(null != ent)
  })


  class FailHook extends BaseFeature {
    name = 'failhook'
    version = '0.0.1'
    active = true
    unexpected = 0
    init() { }
    PreSpec() { throw new Error('contact hook failed') }
    PreUnexpected() { this.unexpected++ }
  }

  test('stream-error', async () => {
    const offline = { net: { offline: true } }
    await assert.rejects(async () => {
      for await (const _item of LumaSDK.test(offline).Contact().stream('list')) { }
    }, /offline/)

    for await (const _item of LumaSDK.test(offline).Contact()
      .stream('list', undefined, { ctrl: { throw: false } })) { }

    if (null != (config as any).feature?.rbac) {
      const denied = LumaSDK.test(undefined, { feature: { rbac: { active: true, deny: true } } })
      await assert.rejects(async () => {
        for await (const _item of denied.Contact().stream('list')) { }
      }, (err: any) => 'rbac_denied' === err.code)
    }
  })

  test('stream-ctrl', async () => {
    const explain: any = {}
    const ctrl: any = { explain }
    for await (const _item of LumaSDK.test().Contact().stream('list', undefined, { ctrl })) { }
    assert.deepStrictEqual(Object.keys(ctrl), ['explain'])
    assert(explain === ctrl.explain && 0 < Object.keys(explain).length)
  })

  test('unexpected', async () => {
    const hook = new FailHook()
    const client = new LumaSDK({ feature: { test: { active: true } }, extend: [hook] })
    await assert.rejects(client.Contact().list(), /hook failed/)
    assert(0 < hook.unexpected)

    const fired = hook.unexpected
    assert.strictEqual(await client.Contact().list(undefined, { throw: false }), undefined)
    assert(fired < hook.unexpected)
  })

  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = LumaSDK.test(undefined, { feature: { validate: { active: true } } })
    await assert.rejects(client.Contact().list({"calendar_membership_tier_id":1} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.LUMA_TEST_LIVE
    for (const op of ['create', 'list', 'remove']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'contact.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"avatar_url":{"a":true,"h":"Avatar Url","n":"avatar_url","r":true,"t":"`$STRING`","key$":"avatar_url","index$":0},"contacts":{"a":true,"h":"Contacts","n":"contacts","r":true,"sh":"Information about the contacts you want to import.","t":"`$ARRAY`","key$":"contacts","index$":1},"created_at":{"a":true,"fo":"date-time","h":"Created At","n":"created_at","r":true,"sh":"ISO 8601 Datetime.","t":"`$STRING`","key$":"created_at","index$":2},"email":{"a":true,"h":"Email","n":"email","r":true,"t":"`$STRING`","key$":"email","index$":3},"event_approved_count":{"a":true,"h":"Event Approved Count","n":"event_approved_count","r":true,"t":"`$NUMBER`","key$":"event_approved_count","index$":4},"event_checked_in_count":{"a":true,"h":"Event Checked In Count","n":"event_checked_in_count","r":true,"t":"`$NUMBER`","key$":"event_checked_in_count","index$":5},"first_name":{"a":true,"h":"First Name","n":"first_name","r":true,"t":["`$ONE`",["`$STRING`","`$NULL`"]],"key$":"first_name","index$":6},"id":{"a":true,"h":"Id","n":"id","r":true,"t":"`$STRING`","key$":"id","index$":7},"last_name":{"a":true,"h":"Last Name","n":"last_name","r":true,"t":["`$ONE`",["`$STRING`","`$NULL`"]],"key$":"last_name","index$":8},"membership":{"a":true,"h":"Membership","n":"membership","r":true,"t":"`$ANY`","union":{"branches":8,"count":3,"depth":11},"key$":"membership","index$":9},"name":{"a":true,"h":"Name","n":"name","r":true,"t":["`$ONE`",["`$STRING`","`$NULL`"]],"key$":"name","index$":10},"revenue_usd_cents":{"a":true,"h":"Revenue Usd Cents","n":"revenue_usd_cents","r":true,"t":"`$NUMBER`","key$":"revenue_usd_cents","index$":11},"tags":{"a":true,"h":"Tags","n":"tags","op":{"list":{"req":true,"type":"`$ARRAY`"}},"r":false,"sh":"Tag IDs or tag names to apply to the contacts.","t":"`$ANY`","key$":"tags","index$":12},"user_id":{"a":true,"h":"User Id","n":"user_id","r":true,"t":"`$STRING`","key$":"user_id","index$":13}},"id":{"field":"id","name":"id"},"name":"contact","op":{"create":{"input":"data","name":"create","points":[{"a":true,"bf":["contacts","tags"],"co":{"id":"POST /v1/calendars/contacts/import","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/calendars/contacts/import","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"calendars"},{"lit":"contacts"},{"lit":"import"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"create"},"list":{"input":"data","name":"list","points":[{"a":true,"co":{"id":"GET /v1/calendars/contacts/list","source":"openapi3","version":2},"g":{"query":[{"a":true,"explode":true,"k":"query","n":"calendar_membership_tier_id","or":"calendar_membership_tier_id","r":false,"style":"form","t":["`$ONE`",["`$STRING`","`$NULL`"]],"index$":0},{"a":true,"explode":true,"k":"query","n":"membership_status","or":"membership_status","r":false,"style":"form","t":"`$ANY`","index$":1},{"a":true,"explode":true,"k":"query","n":"pagination_cursor","or":"pagination_cursor","r":false,"style":"form","t":"`$STRING`","index$":2},{"a":true,"explode":true,"k":"query","n":"pagination_limit","or":"pagination_limit","r":false,"style":"form","t":"`$NUMBER`","index$":3},{"a":true,"explode":true,"k":"query","n":"query","or":"query","r":false,"style":"form","t":["`$ONE`",["`$STRING`","`$NULL`"]],"index$":4},{"a":true,"explode":true,"k":"query","n":"sort_column","or":"sort_column","r":false,"style":"form","t":"`$STRING`","index$":5},{"a":true,"explode":true,"k":"query","n":"sort_direction","or":"sort_direction","r":false,"style":"form","t":"`$STRING`","index$":6},{"a":true,"explode":true,"k":"query","n":"tag","or":"tags","r":false,"style":"form","t":"`$ANY`","index$":7}]},"k":"http","m":"GET","o":"/v1/calendars/contacts/list","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"calendars"},{"lit":"contacts"},{"lit":"list"}],"t":{"req":"`reqdata`","res":"`body.entries`"},"index$":0}],"key$":"list"},"remove":{"input":"data","name":"remove","points":[{"a":true,"bf":["contact_id","email"],"co":{"id":"POST /v1/calendars/contacts/remove","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/calendars/contacts/remove","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"calendars"},{"lit":"contacts"},{"lit":"remove"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"remove"}},"relations":{"ancestors":[]},"fact":{"desc":{"cell":"","code":"","codecell":"","flat":"","inline":"","label":"","link":"","raw":"","text":"","vendor":true}},"key$":"contact","name__orig":"contact","Name":"Contact","name_":"contact","name-":"contact","NAME":"CONTACT","index$":7}, {"active":true,"entity":"contact","key$":"BasicContactFlow","kind":"basic","name":"BasicContactFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"contact_ref01"},"m":{},"o":"create","s":[],"v":[],"index$":0},{"a":true,"d":{},"i":{},"m":{},"o":"list","s":[],"v":[{"apply":"ItemExists","def":{"ref":"contact_ref01"}}],"index$":0},{"a":true,"d":{},"i":{"ref":"contact_ref01","suffix":"_rm0"},"m":{},"o":"remove","s":[],"v":[],"index$":2},{"a":true,"d":{},"i":{"suffix":"_rt0"},"m":{},"o":"list","s":[],"v":[{"apply":"ItemNotExists","def":{"ref":"contact_ref01"}}],"index$":3}]}, 'Contact', {"POST /v1/calendars/contacts/import":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"contacts":{"type":"array","items":{"type":"object","properties":{"email":{"type":"string"},"name":{"type":[]}},"required":["email"]},"description":"Information about the contacts you want to import. You can include a name and email. Note that we will not set the name of a user once it has already been set.","key$":"contacts"},"tags":{"description":"Tag IDs or tag names to apply to the contacts.","anyOf":[{"type":"array","items":{"type":"string"}},{"type":"null"}],"key$":"tags"}},"required":["contacts"]}}}},"parameters":[]},"GET /v1/calendars/contacts/list":{"protocol":"http","parameters":[{"name":"query","in":"query","required":false,"schema":{"description":"Search over names and emails.","type":["string","null"]},"description":"Search over names and emails.","index$":0},{"name":"tags","in":"query","required":false,"schema":{"description":"Tag names or tag IDs to filter contacts. Pass as repeated query params, e.g. `?tags=vip&tags=sponsor`. Returns contacts who have any of the specified tags.","anyOf":[{"type":"array","items":{"type":"string"}},{"type":"null"}]},"description":"Tag names or tag IDs to filter contacts. Pass as repeated query params, e.g. `?tags=vip&tags=sponsor`. Returns contacts who have any of the specified tags.","index$":1},{"name":"calendar_membership_tier_id","in":"query","required":false,"schema":{"type":["string","null"]},"index$":2},{"name":"membership_status","in":"query","required":false,"schema":{"description":"This is relevant for Calendar Memberships but not relevant otherwise.","anyOf":[{"type":"string","enum":["approved","pending","approved-pending-payment","declined"]},{"type":"null"}]},"description":"This is relevant for Calendar Memberships but not relevant otherwise.","index$":3},{"name":"pagination_cursor","in":"query","required":false,"schema":{"description":"Value of `next_cursor` from a previous request.","type":"string"},"description":"Value of `next_cursor` from a previous request.","index$":4},{"name":"pagination_limit","in":"query","required":false,"schema":{"description":"The number of items to return. The server will enforce a maximum number.","type":"number"},"description":"The number of items to return. The server will enforce a maximum number.","index$":5},{"name":"sort_column","in":"query","required":false,"schema":{"type":"string","enum":["created_at","event_checked_in_count","event_approved_count","name","revenue_usd_cents"]},"index$":6},{"name":"sort_direction","in":"query","required":false,"schema":{"type":"string","enum":["asc","desc","asc nulls last","desc nulls last"]},"index$":7}]},"POST /v1/calendars/contacts/remove":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"contact_id":{"description":"Contact ID (the `id` from contacts/list, usually starts with usr-). Provide this or email.","type":"string"},"email":{"description":"Email of the contact. Provide this or contact_id.","type":"string"}}}}}},"parameters":[]}}, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? {"contact.create.0":"GET-only live run: needs POST /v1/calendars/contacts/import","contact.remove.2":"GET-only live run: needs POST /v1/calendars/contacts/remove","contact.list.3":"GET-only live run: checks a removal this run does not make"} : {})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const contact_ref01_ent = client.Contact()
    let contact_ref01_data = setup.data.new.contact['contact_ref01']

    contact_ref01_data = (await contact_ref01_ent.create(contact_ref01_data)).data()
    assert(null != contact_ref01_data.id)


    // LIST
    const contact_ref01_match: any = {}

    const contact_ref01_list = (await contact_ref01_ent.list(contact_ref01_match)).map((e: any) => e.data())

    assert(!isempty(select(contact_ref01_list, { id: contact_ref01_data.id })))


    // REMOVE
    const contact_ref01_match_rm0: any = { id: contact_ref01_data.id }
    await contact_ref01_ent.remove(contact_ref01_match_rm0)
  

    // LIST
    const contact_ref01_match_rt0: any = {}

    const contact_ref01_list_rt0 = (await contact_ref01_ent.list(contact_ref01_match_rt0)).map((e: any) => e.data())

    assert(isempty(select(contact_ref01_list_rt0, { id: contact_ref01_data.id })))


  })
})



// main.kit.test.live.strict is true (the default is true): a live
// request that fails, or a live test missing an input it needs,
// fails the test.
// An account with no record for a test to read skips it either way.
const LIVE_STRICT = true

function basicSetup(extra?: any) {
  // TODO: fix test def options
  const options: any = {} // null

  // TODO: needs test utility to resolve path
  const entityDataFile =
    Path.resolve(__dirname, 
      '../../../../.sdk/test/entity/contact/ContactTestData.json')

  // TODO: file ready util needed?
  const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8')

  // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
  const entityData = JSON.parse(entityDataSource)

  options.entity = entityData.existing

  let client = LumaSDK.test(options, extra)
  const struct = client.utility().struct
  const merge = struct.merge
  const transform = struct.transform

  let idmap = transform(
    ['contact01','contact02','contact03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'LUMA_TEST_CONTACT_ENTID': idmap,
    'LUMA_TEST_LIVE': 'FALSE',
    'LUMA_TEST_EXPLAIN': 'FALSE',
    'LUMA_APIKEY': '',
  })

  idmap = env['LUMA_TEST_CONTACT_ENTID']

  const live = 'TRUE' === env.LUMA_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['LUMA_TEST_CONTACT_ENTID']
    idmap = rawIds && rawIds.trim() ? JSON.parse(rawIds) : {}
    if (!idmap || Array.isArray(idmap) || typeof idmap !== 'object') {
      throw new Error('Live ENTID must be a JSON object')
    }
    client = new LumaSDK(merge([
      // FIRST, so the generated fields below win: sdk-test-control.json's
      // test.client.options adds to the live client, it does not redirect it.
      liveClientOptions(),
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
    ]))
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
  }

  return setup
}
  
