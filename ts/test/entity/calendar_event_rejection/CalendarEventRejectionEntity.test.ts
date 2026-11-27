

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


describe('CalendarEventRejectionEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
  afterEach(liveDelay('LUMA_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = LumaSDK.test()
    const ent = testsdk.CalendarEventRejection()
    assert(null != ent)
  })


  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = LumaSDK.test(undefined, { feature: { validate: { active: true } } })
    await assert.rejects(client.CalendarEventRejection().create({"calendar_event_id":1} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.LUMA_TEST_LIVE
    for (const op of ['create']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'calendar_event_rejection.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"calendar_event_id":{"a":true,"h":"Calendar Event Id","n":"calendar_event_id","r":true,"sh":"Calendar event ID (starts with `calev-`).","t":"`$STRING`","key$":"calendar_event_id","index$":0},"message":{"a":true,"h":"Message","n":"message","r":false,"sh":"Optional message to email the submitter explaining the rejection.","t":"`$STRING`","key$":"message","index$":1},"notify_submitter":{"a":true,"h":"Notify Submitter","n":"notify_submitter","r":false,"sh":"Email the submitter that their event wasn’t included.","t":"`$BOOLEAN`","key$":"notify_submitter","index$":2}},"name":"calendar_event_rejection","op":{"create":{"input":"data","name":"create","points":[{"a":true,"bf":["calendar_event_id","message","notify_submitter"],"co":{"id":"POST /v1/calendars/events/reject","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/calendars/events/reject","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"calendars"},{"lit":"events"},{"lit":"reject"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"create"}},"relations":{"ancestors":[]},"fact":{"desc":{"cell":"","code":"","codecell":"","flat":"","inline":"","label":"","link":"","raw":"","text":"","vendor":true}},"key$":"calendar_event_rejection","name__orig":"calendar_event_rejection","Name":"CalendarEventRejection","name_":"calendar_event_rejection","name-":"calendar-event-rejection","NAME":"CALENDAR_EVENT_REJECTION","index$":6}, {"active":true,"entity":"calendar_event_rejection","key$":"BasicCalendarEventRejectionFlow","kind":"basic","name":"BasicCalendarEventRejectionFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"calendar_event_rejection_ref01"},"m":{},"o":"create","s":[],"v":[],"index$":0}]}, 'CalendarEventRejection', {"POST /v1/calendars/events/reject":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"calendar_event_id":{"type":"string","description":"Calendar event ID (starts with `calev-`). You can also pass the Luma event ID (starts with `evt-`) — we'll resolve it to the active submission on your calendar.","key$":"calendar_event_id"},"message":{"description":"Optional message to email the submitter explaining the rejection. Passing a message notifies the submitter.","type":"string","key$":"message"},"notify_submitter":{"description":"Email the submitter that their event wasn’t included. Defaults to `false`, unless you pass a `message`.","type":"boolean","key$":"notify_submitter"}},"required":["calendar_event_id"]}}}},"parameters":[]}}, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? {"calendar_event_rejection.create.0":"GET-only live run: needs POST /v1/calendars/events/reject"} : {})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const calendar_event_rejection_ref01_ent = client.CalendarEventRejection()
    let calendar_event_rejection_ref01_data = setup.data.new.calendar_event_rejection['calendar_event_rejection_ref01']

    calendar_event_rejection_ref01_data = (await calendar_event_rejection_ref01_ent.create(calendar_event_rejection_ref01_data)).data()
    assert(null != calendar_event_rejection_ref01_data)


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
      '../../../../.sdk/test/entity/calendar_event_rejection/CalendarEventRejectionTestData.json')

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
    ['calendar_event_rejection01','calendar_event_rejection02','calendar_event_rejection03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'LUMA_TEST_CALENDAR_EVENT_REJECTION_ENTID': idmap,
    'LUMA_TEST_LIVE': 'FALSE',
    'LUMA_TEST_EXPLAIN': 'FALSE',
    'LUMA_APIKEY': '',
  })

  idmap = env['LUMA_TEST_CALENDAR_EVENT_REJECTION_ENTID']

  const live = 'TRUE' === env.LUMA_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['LUMA_TEST_CALENDAR_EVENT_REJECTION_ENTID']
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
  
