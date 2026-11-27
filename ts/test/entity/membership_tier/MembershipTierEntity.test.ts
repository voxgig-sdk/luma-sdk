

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


describe('MembershipTierEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
  afterEach(liveDelay('LUMA_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = LumaSDK.test()
    const ent = testsdk.MembershipTier()
    assert(null != ent)
  })


  class FailHook extends BaseFeature {
    name = 'failhook'
    version = '0.0.1'
    active = true
    unexpected = 0
    init() { }
    PreSpec() { throw new Error('membership_tier hook failed') }
    PreUnexpected() { this.unexpected++ }
  }

  test('stream-error', async () => {
    const offline = { net: { offline: true } }
    await assert.rejects(async () => {
      for await (const _item of LumaSDK.test(offline).MembershipTier().stream('list')) { }
    }, /offline/)

    for await (const _item of LumaSDK.test(offline).MembershipTier()
      .stream('list', undefined, { ctrl: { throw: false } })) { }

    if (null != (config as any).feature?.rbac) {
      const denied = LumaSDK.test(undefined, { feature: { rbac: { active: true, deny: true } } })
      await assert.rejects(async () => {
        for await (const _item of denied.MembershipTier().stream('list')) { }
      }, (err: any) => 'rbac_denied' === err.code)
    }
  })

  test('stream-ctrl', async () => {
    const explain: any = {}
    const ctrl: any = { explain }
    for await (const _item of LumaSDK.test().MembershipTier().stream('list', undefined, { ctrl })) { }
    assert.deepStrictEqual(Object.keys(ctrl), ['explain'])
    assert(explain === ctrl.explain && 0 < Object.keys(explain).length)
  })

  test('unexpected', async () => {
    const hook = new FailHook()
    const client = new LumaSDK({ feature: { test: { active: true } }, extend: [hook] })
    await assert.rejects(client.MembershipTier().list(), /hook failed/)
    assert(0 < hook.unexpected)

    const fired = hook.unexpected
    assert.strictEqual(await client.MembershipTier().list(undefined, { throw: false }), undefined)
    assert(fired < hook.unexpected)
  })

  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = LumaSDK.test(undefined, { feature: { validate: { active: true } } })
    await assert.rejects(client.MembershipTier().list({"pagination_cursor":1} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.LUMA_TEST_LIVE
    for (const op of ['list']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'membership_tier.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"access_info":{"a":true,"h":"Access Info","n":"access_info","r":true,"t":"`$ANY`","union":{"branches":3,"count":1,"depth":0},"key$":"access_info","index$":0},"description":{"a":true,"h":"Description","n":"description","r":true,"t":["`$ONE`",["`$STRING`","`$NULL`"]],"key$":"description","index$":1},"id":{"a":true,"h":"Id","n":"id","r":true,"t":"`$STRING`","key$":"id","index$":2},"is_hidden":{"a":true,"h":"Is Hidden","n":"is_hidden","r":true,"sh":"Hidden tiers aren't shown on the calendar page and can't be joined by visitors, but members can still be added via the API.","t":"`$BOOLEAN`","key$":"is_hidden","index$":3},"name":{"a":true,"h":"Name","n":"name","r":true,"t":"`$STRING`","key$":"name","index$":4},"registration_questions":{"a":true,"h":"Registration Questions","n":"registration_questions","r":true,"sh":"Questions members answer when joining this tier.","t":"`$ARRAY`","union":{"branches":13,"count":2,"depth":5},"key$":"registration_questions","index$":5},"tint_color":{"a":true,"h":"Tint Color","n":"tint_color","r":true,"sh":"A hex color like '#bb2dc7'.","t":"`$STRING`","key$":"tint_color","index$":6}},"id":{"field":"id","name":"id"},"name":"membership_tier","op":{"list":{"input":"data","name":"list","points":[{"a":true,"co":{"id":"GET /v1/memberships/tiers/list","source":"openapi3","version":2},"g":{"query":[{"a":true,"explode":true,"k":"query","n":"pagination_cursor","or":"pagination_cursor","r":false,"style":"form","t":"`$STRING`","index$":0},{"a":true,"explode":true,"k":"query","n":"pagination_limit","or":"pagination_limit","r":false,"style":"form","t":"`$NUMBER`","index$":1}]},"k":"http","m":"GET","o":"/v1/memberships/tiers/list","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"memberships"},{"lit":"tiers"},{"lit":"list"}],"t":{"req":"`reqdata`","res":"`body.entries`"},"index$":0}],"key$":"list"}},"relations":{"ancestors":[]},"fact":{"desc":{"cell":"","code":"","codecell":"","flat":"","inline":"","label":"","link":"","raw":"","text":"","vendor":true}},"key$":"membership_tier","name__orig":"membership_tier","Name":"MembershipTier","name_":"membership_tier","name-":"membership-tier","NAME":"MEMBERSHIP_TIER","index$":26}, {"active":true,"entity":"membership_tier","key$":"BasicMembershipTierFlow","kind":"basic","name":"BasicMembershipTierFlow","param":{},"step":[{"a":true,"d":{},"i":{},"m":{},"o":"list","s":[],"v":[{"apply":"ItemExists","def":{"ref":"membership_tier_ref01"}}],"index$":0}]}, 'MembershipTier', {"GET /v1/memberships/tiers/list":{"protocol":"http","parameters":[{"name":"pagination_cursor","in":"query","required":false,"schema":{"description":"Value of `next_cursor` from a previous request.","type":"string"},"description":"Value of `next_cursor` from a previous request.","index$":0},{"name":"pagination_limit","in":"query","required":false,"schema":{"description":"The number of items to return. The server will enforce a maximum number.","type":"number"},"description":"The number of items to return. The server will enforce a maximum number.","index$":1}]}}, { strict: LIVE_STRICT, t })
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select

    let membership_tier_ref01_data = Object.values(setup.data.existing.membership_tier)[0] as any

    // LIST
    const membership_tier_ref01_ent = client.MembershipTier()
    const membership_tier_ref01_match: any = {}

    const membership_tier_ref01_list = (await membership_tier_ref01_ent.list(membership_tier_ref01_match)).map((e: any) => e.data())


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
      '../../../../.sdk/test/entity/membership_tier/MembershipTierTestData.json')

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
    ['membership_tier01','membership_tier02','membership_tier03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'LUMA_TEST_MEMBERSHIP_TIER_ENTID': idmap,
    'LUMA_TEST_LIVE': 'FALSE',
    'LUMA_TEST_EXPLAIN': 'FALSE',
    'LUMA_APIKEY': '',
  })

  idmap = env['LUMA_TEST_MEMBERSHIP_TIER_ENTID']

  const live = 'TRUE' === env.LUMA_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['LUMA_TEST_MEMBERSHIP_TIER_ENTID']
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
  
