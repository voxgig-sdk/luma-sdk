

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


describe('ContactTagEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
  afterEach(liveDelay('LUMA_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = LumaSDK.test()
    const ent = testsdk.ContactTag()
    assert(null != ent)
  })


  class FailHook extends BaseFeature {
    name = 'failhook'
    version = '0.0.1'
    active = true
    unexpected = 0
    init() { }
    PreSpec() { throw new Error('contact_tag hook failed') }
    PreUnexpected() { this.unexpected++ }
  }

  test('stream-error', async () => {
    const offline = { net: { offline: true } }
    await assert.rejects(async () => {
      for await (const _item of LumaSDK.test(offline).ContactTag().stream('list')) { }
    }, /offline/)

    for await (const _item of LumaSDK.test(offline).ContactTag()
      .stream('list', undefined, { ctrl: { throw: false } })) { }

    if (null != (config as any).feature?.rbac) {
      const denied = LumaSDK.test(undefined, { feature: { rbac: { active: true, deny: true } } })
      await assert.rejects(async () => {
        for await (const _item of denied.ContactTag().stream('list')) { }
      }, (err: any) => 'rbac_denied' === err.code)
    }
  })

  test('stream-ctrl', async () => {
    const explain: any = {}
    const ctrl: any = { explain }
    for await (const _item of LumaSDK.test().ContactTag().stream('list', undefined, { ctrl })) { }
    assert.deepStrictEqual(Object.keys(ctrl), ['explain'])
    assert(explain === ctrl.explain && 0 < Object.keys(explain).length)
  })

  test('unexpected', async () => {
    const hook = new FailHook()
    const client = new LumaSDK({ feature: { test: { active: true } }, extend: [hook] })
    await assert.rejects(client.ContactTag().list(), /hook failed/)
    assert(0 < hook.unexpected)

    const fired = hook.unexpected
    assert.strictEqual(await client.ContactTag().list(undefined, { throw: false }), undefined)
    assert(fired < hook.unexpected)
  })

  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = LumaSDK.test(undefined, { feature: { validate: { active: true } } })
    await assert.rejects(client.ContactTag().list({"id":1} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.LUMA_TEST_LIVE
    for (const op of ['create', 'list', 'update', 'remove']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'contact_tag.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"color":{"a":true,"h":"Color","n":"color","op":{"list":{"req":true,"type":"`$STRING`"}},"r":false,"t":"`$ANY`","key$":"color","index$":0},"id":{"a":true,"h":"Id","n":"id","r":true,"sh":"Tag ID, this usually starts with tag-","t":"`$STRING`","key$":"id","index$":1},"name":{"a":true,"h":"Name","n":"name","op":{"update":{"req":false,"type":"`$STRING`"}},"r":true,"t":"`$STRING`","key$":"name","index$":2},"tag_id":{"a":true,"h":"Tag Id","n":"tag_id","r":true,"sh":"Tag ID, this usually starts with tag-","t":"`$STRING`","key$":"tag_id","index$":3}},"id":{"field":"id","name":"id"},"name":"contact_tag","op":{"create":{"input":"data","name":"create","points":[{"a":true,"bf":["color","name"],"co":{"id":"POST /v1/calendars/contact-tags/create","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/calendars/contact-tags/create","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"calendars"},{"lit":"contact-tags"},{"lit":"create"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"create"},"list":{"input":"data","name":"list","points":[{"a":true,"co":{"id":"GET /v1/calendars/contact-tags/list","source":"openapi3","version":2},"g":{},"k":"http","m":"GET","o":"/v1/calendars/contact-tags/list","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"calendars"},{"lit":"contact-tags"},{"lit":"list"}],"t":{"req":"`reqdata`","res":"`body.entries`"},"index$":0}],"key$":"list"},"remove":{"input":"data","name":"remove","points":[{"a":true,"bf":["tag_id"],"co":{"id":"POST /v1/calendars/contact-tags/delete","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/calendars/contact-tags/delete","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"calendars"},{"lit":"contact-tags"},{"lit":"delete"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"remove"},"update":{"input":"data","name":"update","points":[{"a":true,"bf":["color","name","tag_id"],"co":{"id":"POST /v1/calendars/contact-tags/update","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/calendars/contact-tags/update","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"calendars"},{"lit":"contact-tags"},{"lit":"update"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"update"}},"relations":{"ancestors":[]},"fact":{"desc":{"cell":"","code":"","codecell":"","flat":"","inline":"","label":"","link":"","raw":"","text":"","vendor":true}},"key$":"contact_tag","name__orig":"contact_tag","Name":"ContactTag","name_":"contact_tag","name-":"contact-tag","NAME":"CONTACT_TAG","index$":10}, {"active":true,"entity":"contact_tag","key$":"BasicContactTagFlow","kind":"basic","name":"BasicContactTagFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"contact_tag_ref01"},"m":{},"o":"create","s":[],"v":[],"index$":0},{"a":true,"d":{},"i":{},"m":{},"o":"list","s":[],"v":[{"apply":"ItemExists","def":{"ref":"contact_tag_ref01"}}],"index$":0},{"a":true,"d":{},"i":{"ref":"contact_tag_ref01","srcdatavar":"contact_tag_ref01_data","suffix":"_up0","textfield":"name"},"m":{},"o":"update","s":[{"apply":"TextFieldMark","def":{"mark":"Mark01-contact_tag_ref01"}}],"v":[],"index$":2},{"a":true,"d":{},"i":{"ref":"contact_tag_ref01","suffix":"_rm0"},"m":{},"o":"remove","s":[],"v":[],"index$":3},{"a":true,"d":{},"i":{"suffix":"_rt0"},"m":{},"o":"list","s":[],"v":[{"apply":"ItemNotExists","def":{"ref":"contact_tag_ref01"}}],"index$":4}]}, 'ContactTag', {"POST /v1/calendars/contact-tags/create":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"name":{"type":"string","key$":"name"},"color":{"anyOf":[{"type":"string","enum":["cranberry","barney","red","green","blue","purple","yellow","orange"]},{"type":"null"}],"key$":"color"}},"required":["name"]}}}},"parameters":[]},"GET /v1/calendars/contact-tags/list":{"protocol":"http","parameters":[]},"POST /v1/calendars/contact-tags/delete":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"tag_id":{"type":"string","description":"Tag ID, this usually starts with tag-"}},"required":["tag_id"]}}}},"parameters":[]},"POST /v1/calendars/contact-tags/update":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"tag_id":{"type":"string","description":"Tag ID, this usually starts with tag-","key$":"tag_id"},"name":{"type":"string","key$":"name"},"color":{"type":"string","enum":["cranberry","barney","red","green","blue","purple","yellow","orange"],"key$":"color"}},"required":["tag_id"]}}}},"parameters":[]}}, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? {"contact_tag.create.0":"GET-only live run: needs POST /v1/calendars/contact-tags/create","contact_tag.update.2":"GET-only live run: needs POST /v1/calendars/contact-tags/update","contact_tag.remove.3":"GET-only live run: needs POST /v1/calendars/contact-tags/delete","contact_tag.list.4":"GET-only live run: checks a removal this run does not make"} : {})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const contact_tag_ref01_ent = client.ContactTag()
    let contact_tag_ref01_data = setup.data.new.contact_tag['contact_tag_ref01']

    contact_tag_ref01_data = (await contact_tag_ref01_ent.create(contact_tag_ref01_data)).data()
    assert(null != contact_tag_ref01_data.id)


    // LIST
    const contact_tag_ref01_match: any = {}

    const contact_tag_ref01_list = (await contact_tag_ref01_ent.list(contact_tag_ref01_match)).map((e: any) => e.data())

    assert(!isempty(select(contact_tag_ref01_list, { id: contact_tag_ref01_data.id })))


    // UPDATE
    const contact_tag_ref01_data_up0: any = {}
    contact_tag_ref01_data_up0.id = contact_tag_ref01_data.id

    const contact_tag_ref01_markdef_up0 = { name: 'name', value: 'Mark01-contact_tag_ref01_' + setup.now }
    ;(contact_tag_ref01_data_up0 as any)[contact_tag_ref01_markdef_up0.name] = contact_tag_ref01_markdef_up0.value

    const contact_tag_ref01_resdata_up0 = (await contact_tag_ref01_ent.update(contact_tag_ref01_data_up0)).data()
    assert(contact_tag_ref01_resdata_up0.id === contact_tag_ref01_data_up0.id)

    assert((contact_tag_ref01_resdata_up0 as any)[contact_tag_ref01_markdef_up0.name] === contact_tag_ref01_markdef_up0.value)


    // REMOVE
    const contact_tag_ref01_match_rm0: any = { id: contact_tag_ref01_data.id }
    await contact_tag_ref01_ent.remove(contact_tag_ref01_match_rm0)
  

    // LIST
    const contact_tag_ref01_match_rt0: any = {}

    const contact_tag_ref01_list_rt0 = (await contact_tag_ref01_ent.list(contact_tag_ref01_match_rt0)).map((e: any) => e.data())

    assert(isempty(select(contact_tag_ref01_list_rt0, { id: contact_tag_ref01_data.id })))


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
      '../../../../.sdk/test/entity/contact_tag/ContactTagTestData.json')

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
    ['contact_tag01','contact_tag02','contact_tag03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'LUMA_TEST_CONTACT_TAG_ENTID': idmap,
    'LUMA_TEST_LIVE': 'FALSE',
    'LUMA_TEST_EXPLAIN': 'FALSE',
    'LUMA_APIKEY': '',
  })

  idmap = env['LUMA_TEST_CONTACT_TAG_ENTID']

  const live = 'TRUE' === env.LUMA_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['LUMA_TEST_CONTACT_TAG_ENTID']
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
  
