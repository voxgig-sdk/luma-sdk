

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


describe('HostEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
  afterEach(liveDelay('LUMA_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = LumaSDK.test()
    const ent = testsdk.Host()
    assert(null != ent)
  })


  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = LumaSDK.test(undefined, { feature: { validate: { active: true } } })
    await assert.rejects(client.Host().create({"email":1,"event_id":"x"} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.LUMA_TEST_LIVE
    for (const op of ['create', 'update', 'remove']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'host.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"access_level":{"a":true,"h":"Access Level","n":"access_level","r":false,"sh":"Defaults to manager.","t":"`$ANY`","key$":"access_level","index$":0},"email":{"a":true,"h":"Email","n":"email","r":true,"sh":"Email of the host to update.","t":"`$STRING`","key$":"email","index$":1},"event_id":{"a":true,"h":"Event Id","n":"event_id","r":true,"sh":"Event ID, this usually starts with evt-","t":"`$STRING`","key$":"event_id","index$":2},"is_visible":{"a":true,"h":"Is Visible","n":"is_visible","r":false,"sh":"Whether the host is shown on the event page.","t":"`$BOOLEAN`","key$":"is_visible","index$":3},"name":{"a":true,"h":"Name","n":"name","r":false,"sh":"Name of the host you are adding.","t":"`$STRING`","key$":"name","index$":4}},"name":"host","op":{"create":{"input":"data","name":"create","points":[{"a":true,"bf":["access_level","email","event_id","is_visible","name"],"co":{"id":"POST /v1/events/hosts/add","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/events/hosts/add","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"events"},{"lit":"hosts"},{"lit":"add"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"create"},"remove":{"input":"data","name":"remove","points":[{"a":true,"bf":["email","event_id"],"co":{"id":"POST /v1/events/hosts/remove","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/events/hosts/remove","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"events"},{"lit":"hosts"},{"lit":"remove"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"remove"},"update":{"input":"data","name":"update","points":[{"a":true,"bf":["access_level","email","event_id","is_visible"],"co":{"id":"POST /v1/events/hosts/update","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/events/hosts/update","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"events"},{"lit":"hosts"},{"lit":"update"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"update"}},"relations":{"ancestors":[]},"fact":{"desc":{"cell":"","code":"","codecell":"","flat":"","inline":"","label":"","link":"","raw":"","text":"","vendor":true}},"key$":"host","name__orig":"host","Name":"Host","name_":"host","name-":"host","NAME":"HOST","index$":23}, {"active":true,"entity":"host","key$":"BasicHostFlow","kind":"basic","name":"BasicHostFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"host_ref01"},"m":{},"o":"create","s":[],"v":[],"index$":0},{"a":true,"d":{},"i":{"ref":"host_ref01","srcdatavar":"host_ref01_data","suffix":"_up0","textfield":"email"},"m":{},"o":"update","s":[{"apply":"TextFieldMark","def":{"mark":"Mark01-host_ref01"}}],"v":[],"index$":1},{"a":true,"d":{},"i":{"ref":"host_ref01","suffix":"_rm0"},"m":{},"o":"remove","s":[],"v":[],"index$":2}]}, 'Host', {"POST /v1/events/hosts/add":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"event_id":{"type":"string","description":"Event ID, this usually starts with evt-","key$":"event_id"},"email":{"type":"string","key$":"email"},"access_level":{"description":"Defaults to manager.","anyOf":[{"type":"string","enum":["none","check-in","manager"]},{"type":"null"}],"key$":"access_level"},"is_visible":{"description":"Whether the host is shown on the event page. Defaults to true, except for `check-in` hosts, which are never shown — passing `true` with `check-in` is an error.","type":"boolean","key$":"is_visible"},"name":{"description":"Name of the host you are adding. If they already have a Luma profile, this will be ignored.","type":"string","key$":"name"}},"required":["event_id","email"]}}}},"parameters":[]},"POST /v1/events/hosts/remove":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"event_id":{"type":"string","description":"Event ID, this usually starts with evt-"},"email":{"type":"string","description":"Email of the host to remove."}},"required":["event_id","email"]}}}},"parameters":[]},"POST /v1/events/hosts/update":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"event_id":{"type":"string","description":"Event ID, this usually starts with evt-","key$":"event_id"},"email":{"type":"string","description":"Email of the host to update.","key$":"email"},"access_level":{"description":"The new access level for the host. One of \"none\", \"check-in\", or \"manager\". The event creator’s access level cannot be changed.","type":"string","enum":["none","check-in","manager"],"key$":"access_level"},"is_visible":{"description":"Whether the host is shown on the event page. `check-in` hosts are never shown: changing a host to `check-in` hides them, and passing `true` with `check-in` is an error.","type":"boolean","key$":"is_visible"}},"required":["event_id","email"]}}}},"parameters":[]}}, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? {"host.create.0":"GET-only live run: needs POST /v1/events/hosts/add","host.update.1":"GET-only live run: needs POST /v1/events/hosts/update","host.remove.2":"GET-only live run: needs POST /v1/events/hosts/remove"} : {})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const host_ref01_ent = client.Host()
    let host_ref01_data = setup.data.new.host['host_ref01']

    host_ref01_data = (await host_ref01_ent.create(host_ref01_data)).data()
    assert(null != host_ref01_data)


    // UPDATE
    const host_ref01_data_up0: any = {}

    const host_ref01_markdef_up0 = { name: 'email', value: 'Mark01-host_ref01_' + setup.now }
    ;(host_ref01_data_up0 as any)[host_ref01_markdef_up0.name] = host_ref01_markdef_up0.value

    const host_ref01_resdata_up0 = (await host_ref01_ent.update(host_ref01_data_up0)).data()
    assert(null != host_ref01_resdata_up0)

    assert((host_ref01_resdata_up0 as any)[host_ref01_markdef_up0.name] === host_ref01_markdef_up0.value)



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
      '../../../../.sdk/test/entity/host/HostTestData.json')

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
    ['host01','host02','host03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'LUMA_TEST_HOST_ENTID': idmap,
    'LUMA_TEST_LIVE': 'FALSE',
    'LUMA_TEST_EXPLAIN': 'FALSE',
    'LUMA_APIKEY': '',
  })

  idmap = env['LUMA_TEST_HOST_ENTID']

  const live = 'TRUE' === env.LUMA_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['LUMA_TEST_HOST_ENTID']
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
  
