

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


describe('MemberEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
  afterEach(liveDelay('LUMA_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = LumaSDK.test()
    const ent = testsdk.Member()
    assert(null != ent)
  })


  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = LumaSDK.test(undefined, { feature: { validate: { active: true } } })
    await assert.rejects(client.Member().create({"email":1,"membership_tier_id":"x"} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.LUMA_TEST_LIVE
    for (const op of ['create', 'update']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'member.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"email":{"a":true,"fo":"email","h":"Email","n":"email","r":true,"t":"`$STRING`","key$":"email","index$":0},"membership_id":{"a":true,"h":"Membership Id","n":"membership_id","r":true,"t":"`$STRING`","key$":"membership_id","index$":1},"membership_tier_id":{"a":true,"h":"Membership Tier Id","n":"membership_tier_id","r":true,"t":"`$STRING`","key$":"membership_tier_id","index$":2},"registration_answers":{"a":true,"h":"Registration Answers","n":"registration_answers","r":false,"t":"`$ARRAY`","union":{"branches":8,"count":3,"depth":7},"key$":"registration_answers","index$":3},"skip_payment":{"a":true,"h":"Skip Payment","n":"skip_payment","r":false,"sh":"Set to true for paid tiers when handling payment externally.","t":"`$BOOLEAN`","key$":"skip_payment","index$":4},"status":{"a":true,"h":"Status","n":"status","r":true,"t":"`$STRING`","key$":"status","index$":5},"user_id":{"a":true,"h":"User Id","n":"user_id","r":true,"sh":"User ID (e.g., 'usr-xxx') or email address","t":"`$STRING`","key$":"user_id","index$":6}},"name":"member","op":{"create":{"input":"data","name":"create","points":[{"a":true,"bf":["email","membership_tier_id","registration_answers","skip_payment"],"co":{"id":"POST /v1/memberships/members/add","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/memberships/members/add","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"memberships"},{"lit":"members"},{"lit":"add"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"create"},"update":{"input":"data","name":"update","points":[{"a":true,"bf":["status","user_id"],"co":{"id":"POST /v1/memberships/members/update-status","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/memberships/members/update-status","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"memberships"},{"lit":"members"},{"lit":"update-status"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"update"}},"relations":{"ancestors":[]},"fact":{"desc":{"cell":"","code":"","codecell":"","flat":"","inline":"","label":"","link":"","raw":"","text":"","vendor":true}},"key$":"member","name__orig":"member","Name":"Member","name_":"member","name-":"member","NAME":"MEMBER","index$":25}, {"active":true,"entity":"member","key$":"BasicMemberFlow","kind":"basic","name":"BasicMemberFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"member_ref01"},"m":{},"o":"create","s":[],"v":[],"index$":0},{"a":true,"d":{},"i":{"ref":"member_ref01","srcdatavar":"member_ref01_data","suffix":"_up0","textfield":"email"},"m":{},"o":"update","s":[{"apply":"TextFieldMark","def":{"mark":"Mark01-member_ref01"}}],"v":[],"index$":1}]}, 'Member', {"POST /v1/memberships/members/add":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"email":{"type":"string","format":"email","pattern":"^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$","key$":"email"},"membership_tier_id":{"type":"string","key$":"membership_tier_id"},"registration_answers":{"type":"array","items":{"anyOf":[{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]}]},"key$":"registration_answers"},"skip_payment":{"description":"Set to true for paid tiers when handling payment externally. Required for paid tiers.","type":"boolean","key$":"skip_payment"}},"required":["email","membership_tier_id"]}}}},"parameters":[]},"POST /v1/memberships/members/update-status":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"user_id":{"type":"string","description":"User ID (e.g., 'usr-xxx') or email address","key$":"user_id"},"status":{"type":"string","enum":["approved","declined"],"key$":"status"}},"required":["user_id","status"]}}}},"parameters":[]}}, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? {"member.create.0":"GET-only live run: needs POST /v1/memberships/members/add","member.update.1":"GET-only live run: needs POST /v1/memberships/members/update-status"} : {})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const member_ref01_ent = client.Member()
    let member_ref01_data = setup.data.new.member['member_ref01']

    member_ref01_data = (await member_ref01_ent.create(member_ref01_data)).data()
    assert(null != member_ref01_data)


    // UPDATE
    const member_ref01_data_up0: any = {}

    const member_ref01_markdef_up0 = { name: 'email', value: 'Mark01-member_ref01_' + setup.now }
    ;(member_ref01_data_up0 as any)[member_ref01_markdef_up0.name] = member_ref01_markdef_up0.value

    const member_ref01_resdata_up0 = (await member_ref01_ent.update(member_ref01_data_up0)).data()
    assert(null != member_ref01_resdata_up0)

    assert((member_ref01_resdata_up0 as any)[member_ref01_markdef_up0.name] === member_ref01_markdef_up0.value)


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
      '../../../../.sdk/test/entity/member/MemberTestData.json')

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
    ['member01','member02','member03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'LUMA_TEST_MEMBER_ENTID': idmap,
    'LUMA_TEST_LIVE': 'FALSE',
    'LUMA_TEST_EXPLAIN': 'FALSE',
    'LUMA_APIKEY': '',
  })

  idmap = env['LUMA_TEST_MEMBER_ENTID']

  const live = 'TRUE' === env.LUMA_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['LUMA_TEST_MEMBER_ENTID']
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
  
