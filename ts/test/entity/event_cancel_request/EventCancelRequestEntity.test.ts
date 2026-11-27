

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


describe('EventCancelRequestEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
  afterEach(liveDelay('LUMA_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = LumaSDK.test()
    const ent = testsdk.EventCancelRequest()
    assert(null != ent)
  })


  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = LumaSDK.test(undefined, { feature: { validate: { active: true } } })
    await assert.rejects(client.EventCancelRequest().create({"event_id":1} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.LUMA_TEST_LIVE
    for (const op of ['create']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'event_cancel_request.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"cancellation_token":{"a":true,"h":"Cancellation Token","n":"cancellation_token","r":true,"sh":"A short-lived token to confirm the cancellation.","t":"`$STRING`","key$":"cancellation_token","index$":0},"event_id":{"a":true,"h":"Event Id","n":"event_id","r":true,"sh":"Event ID, this usually starts with evt-","t":"`$STRING`","key$":"event_id","index$":1},"guest_count":{"a":true,"h":"Guest Count","n":"guest_count","r":true,"sh":"The number of approved guests for this event.","t":"`$NUMBER`","key$":"guest_count","index$":2},"is_paid":{"a":true,"h":"Is Paid","n":"is_paid","r":true,"sh":"Whether the event has paid guests.","t":"`$BOOLEAN`","key$":"is_paid","index$":3}},"name":"event_cancel_request","op":{"create":{"input":"data","name":"create","points":[{"a":true,"bf":["event_id"],"co":{"id":"POST /v1/events/cancel/request","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/events/cancel/request","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"events"},{"lit":"cancel"},{"lit":"request"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"create"}},"relations":{"ancestors":[]},"fact":{"desc":{"cell":"","code":"","codecell":"","flat":"","inline":"","label":"","link":"","raw":"","text":"","vendor":true}},"key$":"event_cancel_request","name__orig":"event_cancel_request","Name":"EventCancelRequest","name_":"event_cancel_request","name-":"event-cancel-request","NAME":"EVENT_CANCEL_REQUEST","index$":16}, {"active":true,"entity":"event_cancel_request","key$":"BasicEventCancelRequestFlow","kind":"basic","name":"BasicEventCancelRequestFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"event_cancel_request_ref01"},"m":{},"o":"create","s":[],"v":[],"index$":0}]}, 'EventCancelRequest', {"POST /v1/events/cancel/request":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"event_id":{"type":"string","description":"Event ID, this usually starts with evt-","key$":"event_id"}},"required":["event_id"]}}}},"parameters":[]}}, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? {"event_cancel_request.create.0":"GET-only live run: needs POST /v1/events/cancel/request"} : {})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const event_cancel_request_ref01_ent = client.EventCancelRequest()
    let event_cancel_request_ref01_data = setup.data.new.event_cancel_request['event_cancel_request_ref01']

    event_cancel_request_ref01_data = (await event_cancel_request_ref01_ent.create(event_cancel_request_ref01_data)).data()
    assert(null != event_cancel_request_ref01_data)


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
      '../../../../.sdk/test/entity/event_cancel_request/EventCancelRequestTestData.json')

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
    ['event_cancel_request01','event_cancel_request02','event_cancel_request03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'LUMA_TEST_EVENT_CANCEL_REQUEST_ENTID': idmap,
    'LUMA_TEST_LIVE': 'FALSE',
    'LUMA_TEST_EXPLAIN': 'FALSE',
    'LUMA_APIKEY': '',
  })

  idmap = env['LUMA_TEST_EVENT_CANCEL_REQUEST_ENTID']

  const live = 'TRUE' === env.LUMA_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['LUMA_TEST_EVENT_CANCEL_REQUEST_ENTID']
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
  
