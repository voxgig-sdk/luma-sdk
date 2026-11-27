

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


describe('GuestInviteEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
  afterEach(liveDelay('LUMA_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = LumaSDK.test()
    const ent = testsdk.GuestInvite()
    assert(null != ent)
  })


  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = LumaSDK.test(undefined, { feature: { validate: { active: true } } })
    await assert.rejects(client.GuestInvite().create({"event_id":1,"guests":"x"} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.LUMA_TEST_LIVE
    for (const op of ['create']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'guest_invite.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"event_id":{"a":true,"h":"Event Id","n":"event_id","r":true,"sh":"Event ID, this usually starts with evt-","t":"`$STRING`","key$":"event_id","index$":0},"guests":{"a":true,"h":"Guests","n":"guests","r":true,"sh":"Information about the guests you want to invite to the event.","t":"`$ARRAY`","key$":"guests","index$":1},"message":{"a":true,"h":"Message","n":"message","r":false,"sh":"Personalize the message that will be included in the invite.","t":"`$ANY`","key$":"message","index$":2},"skipped":{"a":true,"h":"Skipped","n":"skipped","r":true,"sh":"Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them.","t":"`$ARRAY`","key$":"skipped","index$":3}},"name":"guest_invite","op":{"create":{"input":"data","name":"create","points":[{"a":true,"bf":["event_id","guests","message"],"co":{"id":"POST /v1/events/guests/send-invites","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/events/guests/send-invites","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"events"},{"lit":"guests"},{"lit":"send-invites"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"create"}},"relations":{"ancestors":[]},"fact":{"desc":{"cell":"","code":"","codecell":"","flat":"","inline":"","label":"","link":"","raw":"","text":"","vendor":true}},"key$":"guest_invite","name__orig":"guest_invite","Name":"GuestInvite","name_":"guest_invite","name-":"guest-invite","NAME":"GUEST_INVITE","index$":21}, {"active":true,"entity":"guest_invite","key$":"BasicGuestInviteFlow","kind":"basic","name":"BasicGuestInviteFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"guest_invite_ref01"},"m":{},"o":"create","s":[],"v":[],"index$":0}]}, 'GuestInvite', {"POST /v1/events/guests/send-invites":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"event_id":{"type":"string","description":"Event ID, this usually starts with evt-","key$":"event_id"},"guests":{"type":"array","items":{"type":"object","properties":{"email":{"type":"string"},"name":{"type":[]}},"required":["email"]},"description":"Information about the guests you want to invite to the event. If a user already has a name, this will not overwrite their name.","key$":"guests"},"message":{"description":"Personalize the message that will be included in the invite. Max of 200 characters.","anyOf":[{"type":"string","maxLength":200},{"type":"null"}],"key$":"message"}},"required":["event_id","guests"]}}}},"parameters":[]}}, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? {"guest_invite.create.0":"GET-only live run: needs POST /v1/events/guests/send-invites"} : {})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const guest_invite_ref01_ent = client.GuestInvite()
    let guest_invite_ref01_data = setup.data.new.guest_invite['guest_invite_ref01']

    guest_invite_ref01_data = (await guest_invite_ref01_ent.create(guest_invite_ref01_data)).data()
    assert(null != guest_invite_ref01_data)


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
      '../../../../.sdk/test/entity/guest_invite/GuestInviteTestData.json')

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
    ['guest_invite01','guest_invite02','guest_invite03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'LUMA_TEST_GUEST_INVITE_ENTID': idmap,
    'LUMA_TEST_LIVE': 'FALSE',
    'LUMA_TEST_EXPLAIN': 'FALSE',
    'LUMA_APIKEY': '',
  })

  idmap = env['LUMA_TEST_GUEST_INVITE_ENTID']

  const live = 'TRUE' === env.LUMA_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['LUMA_TEST_GUEST_INVITE_ENTID']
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
  
