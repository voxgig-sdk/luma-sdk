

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


describe('CalendarEventEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
  afterEach(liveDelay('LUMA_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = LumaSDK.test()
    const ent = testsdk.CalendarEvent()
    assert(null != ent)
  })


  class FailHook extends BaseFeature {
    name = 'failhook'
    version = '0.0.1'
    active = true
    unexpected = 0
    init() { }
    PreSpec() { throw new Error('calendar_event hook failed') }
    PreUnexpected() { this.unexpected++ }
  }

  test('stream-error', async () => {
    const offline = { net: { offline: true } }
    await assert.rejects(async () => {
      for await (const _item of LumaSDK.test(offline).CalendarEvent().stream('list')) { }
    }, /offline/)

    for await (const _item of LumaSDK.test(offline).CalendarEvent()
      .stream('list', undefined, { ctrl: { throw: false } })) { }

    if (null != (config as any).feature?.rbac) {
      const denied = LumaSDK.test(undefined, { feature: { rbac: { active: true, deny: true } } })
      await assert.rejects(async () => {
        for await (const _item of denied.CalendarEvent().stream('list')) { }
      }, (err: any) => 'rbac_denied' === err.code)
    }
  })

  test('stream-ctrl', async () => {
    const explain: any = {}
    const ctrl: any = { explain }
    for await (const _item of LumaSDK.test().CalendarEvent().stream('list', undefined, { ctrl })) { }
    assert.deepStrictEqual(Object.keys(ctrl), ['explain'])
    assert(explain === ctrl.explain && 0 < Object.keys(explain).length)
  })

  test('unexpected', async () => {
    const hook = new FailHook()
    const client = new LumaSDK({ feature: { test: { active: true } }, extend: [hook] })
    await assert.rejects(client.CalendarEvent().list(), /hook failed/)
    assert(0 < hook.unexpected)

    const fired = hook.unexpected
    assert.strictEqual(await client.CalendarEvent().list(undefined, { throw: false }), undefined)
    assert(fired < hook.unexpected)
  })

  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = LumaSDK.test(undefined, { feature: { validate: { active: true } } })
    await assert.rejects(client.CalendarEvent().list({"after":1} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.LUMA_TEST_LIVE
    for (const op of ['create', 'list', 'load']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'calendar_event.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"id":{"a":true,"h":"Id","n":"id","r":true,"t":"`$STRING`","key$":"id","index$":0},"status":{"a":true,"h":"Status","n":"status","r":true,"t":"`$STRING`","key$":"status","index$":1},"submitted_by":{"a":true,"h":"Submitted By","n":"submitted_by","r":true,"sh":"The user who submitted or added this event to the calendar.","t":"`$ANY`","key$":"submitted_by","index$":2},"tags":{"a":true,"h":"Tags","n":"tags","r":true,"t":"`$ARRAY`","key$":"tags","index$":3}},"id":{"field":"id","name":"id"},"name":"calendar_event","op":{"create":{"input":"data","name":"create","points":[{"a":true,"bf":["duration_interval","event_api_id","event_id","geo_address_json","host","name","platform","start_at","submission_mode","timezone","url"],"co":{"id":"POST /v1/calendars/events/add","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/calendars/events/add","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"calendars"},{"lit":"events"},{"lit":"add"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"create"},"list":{"input":"data","name":"list","points":[{"a":true,"co":{"id":"GET /v1/calendars/events/list","source":"openapi3","version":2},"g":{"query":[{"a":true,"explode":true,"k":"query","n":"access","or":"access","r":false,"style":"form","t":"`$ARRAY`","index$":0},{"a":true,"explode":true,"k":"query","n":"after","or":"after","r":false,"style":"form","t":"`$STRING`","index$":1},{"a":true,"explode":true,"k":"query","n":"before","or":"before","r":false,"style":"form","t":"`$STRING`","index$":2},{"a":true,"explode":true,"k":"query","n":"pagination_cursor","or":"pagination_cursor","r":false,"style":"form","t":"`$STRING`","index$":3},{"a":true,"explode":true,"k":"query","n":"pagination_limit","or":"pagination_limit","r":false,"style":"form","t":"`$NUMBER`","index$":4},{"a":true,"explode":true,"k":"query","n":"platform","or":"platforms","r":false,"style":"form","t":"`$ARRAY`","index$":5},{"a":true,"explode":true,"k":"query","n":"sort_column","or":"sort_column","r":false,"style":"form","t":"`$STRING`","index$":6},{"a":true,"explode":true,"k":"query","n":"sort_direction","or":"sort_direction","r":false,"style":"form","t":"`$STRING`","index$":7},{"a":true,"explode":true,"k":"query","n":"status","or":"status","r":false,"style":"form","t":"`$STRING`","index$":8}]},"k":"http","m":"GET","o":"/v1/calendars/events/list","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"calendars"},{"lit":"events"},{"lit":"list"}],"t":{"req":"`reqdata`","res":"`body.entries`"},"index$":0}],"key$":"list"},"load":{"input":"data","name":"load","points":[{"a":true,"co":{"id":"GET /v1/calendars/events/lookup","source":"openapi3","version":2},"g":{"query":[{"a":true,"explode":true,"k":"query","n":"event_api_id","or":"event_api_id","r":false,"style":"form","t":"`$STRING`","index$":0},{"a":true,"explode":true,"k":"query","n":"event_id","or":"event_id","r":false,"style":"form","t":"`$STRING`","index$":1},{"a":true,"explode":true,"k":"query","n":"platform","or":"platform","r":false,"style":"form","t":"`$STRING`","index$":2},{"a":true,"explode":true,"k":"query","n":"url","or":"url","r":false,"style":"form","t":"`$STRING`","index$":3}]},"k":"http","m":"GET","o":"/v1/calendars/events/lookup","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"calendars"},{"lit":"events"},{"lit":"lookup"}],"t":{"req":"`reqdata`","res":"`body.event`"},"index$":0}],"key$":"load"}},"relations":{"ancestors":[]},"fact":{"desc":{"cell":"","code":"","codecell":"","flat":"","inline":"","label":"","link":"","raw":"","text":"","vendor":true}},"key$":"calendar_event","name__orig":"calendar_event","Name":"CalendarEvent","name_":"calendar_event","name-":"calendar-event","NAME":"CALENDAR_EVENT","index$":4}, {"active":true,"entity":"calendar_event","key$":"BasicCalendarEventFlow","kind":"basic","name":"BasicCalendarEventFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"calendar_event_ref01"},"m":{},"o":"create","s":[],"v":[],"index$":0},{"a":true,"d":{},"i":{},"m":{},"o":"list","s":[],"v":[{"apply":"ItemExists","def":{"ref":"calendar_event_ref01"}}],"index$":0},{"a":true,"d":{},"i":{"ref":"calendar_event_ref01","srcdatavar":"calendar_event_ref01_data","suffix":"_dt0"},"m":{},"o":"load","s":[],"v":[{"apply":"TextFieldMark","def":{"mark":"Mark01-calendar_event_ref01"}}],"index$":1}]}, 'CalendarEvent', {"POST /v1/calendars/events/add":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","oneOf":[{"type":"object","properties":{"platform":{"type":"string","const":"external"},"submission_mode":{"default":"auto","description":"`auto` approves the event immediately. `pending` keeps the event pending for calendar admin approval.","type":"string","enum":["auto","pending"]},"url":{"type":"string"},"name":{"type":"string","maxLength":500},"start_at":{"type":"string","format":"date-time","description":"ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z"},"duration_interval":{"type":"string","description":"ISO 8601 Duration. For example, PT2H"},"timezone":{"type":"string","description":"IANA Timezone, e.g. America/New_York. https://en.wikipedia.org/wiki/List_of_tz_database_time_zones"},"geo_address_json":{"anyOf":[{},{}]},"host":{"anyOf":[{},{}]}},"required":["platform","url","name","start_at","duration_interval","timezone"]},{"type":"object","properties":{"platform":{"type":"string","const":"luma"},"submission_mode":{"default":"auto","description":"`auto` approves the event immediately. `pending` keeps the event pending for calendar admin approval.","type":"string","enum":["auto","pending"]},"event_id":{"description":"Event ID, this usually starts with evt-","type":"string"},"event_api_id":{"deprecated":true,"description":"Use `event_id` instead.","type":"string"}},"required":["platform"]}]}}}},"parameters":[]},"GET /v1/calendars/events/list":{"protocol":"http","parameters":[{"name":"before","in":"query","required":false,"schema":{"type":"string","format":"date-time","description":"ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z"},"description":"ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z","index$":0},{"name":"after","in":"query","required":false,"schema":{"type":"string","format":"date-time","description":"ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z"},"description":"ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z","index$":1},{"name":"pagination_cursor","in":"query","required":false,"schema":{"description":"Value of `next_cursor` from a previous request.","type":"string"},"description":"Value of `next_cursor` from a previous request.","index$":2},{"name":"pagination_limit","in":"query","required":false,"schema":{"description":"The number of items to return. The server will enforce a maximum number.","type":"number"},"description":"The number of items to return. The server will enforce a maximum number.","index$":3},{"name":"platforms","in":"query","required":false,"schema":{"description":"Which event platforms to include. Defaults to `luma` for backwards compatibility. Pass as repeated query params, e.g. `?platforms=luma&platforms=external`.","type":"array","items":{"type":"string","enum":["luma","external"]}},"description":"Which event platforms to include. Defaults to `luma` for backwards compatibility. Pass as repeated query params, e.g. `?platforms=luma&platforms=external`.","index$":4},{"name":"sort_column","in":"query","required":false,"schema":{"type":"string","enum":["start_at"]},"index$":5},{"name":"sort_direction","in":"query","required":false,"schema":{"type":"string","enum":["asc","desc","asc nulls last","desc nulls last"]},"index$":6},{"name":"status","in":"query","required":false,"schema":{"description":"Filter by calendar submission status. Defaults to `approved`.","type":"string","enum":["approved","pending"]},"description":"Filter by calendar submission status. Defaults to `approved`.","index$":7},{"name":"access","in":"query","required":false,"schema":{"description":"Which access values to include (`manage`, `view`). Defaults to `manage`, returning only events the Calendar manages. Pass as repeated query params, e.g. `?access=manage&access=view`. Include `view` to also return events that are listed on the Calendar but managed elsewhere — those entries come back with `access: \"view\"`, their location obfuscated to city level, and host-only fields like `meeting_url`, `registration_questions`, and `feedback_email` omitted.","type":"array","items":{"type":"string","enum":["manage","view"]}},"description":"Which access values to include (`manage`, `view`). Defaults to `manage`, returning only events the Calendar manages. Pass as repeated query params, e.g. `?access=manage&access=view`. Include `view` to also return events that are listed on the Calendar but managed elsewhere — those entries come back with `access: \"view\"`, their location obfuscated to city level, and host-only fields like `meeting_url`, `registration_questions`, and `feedback_email` omitted.","index$":8}]},"GET /v1/calendars/events/lookup":{"protocol":"http","parameters":[{"name":"platform","in":"query","required":false,"schema":{"type":"string","enum":["external","luma"]},"index$":0},{"name":"url","in":"query","required":false,"schema":{"type":"string"},"index$":1},{"name":"event_id","in":"query","required":false,"schema":{"description":"Event ID, this usually starts with evt-","type":"string"},"description":"Event ID, this usually starts with evt-","index$":2},{"name":"event_api_id","in":"query","required":false,"schema":{"deprecated":true,"description":"Use `event_id` instead.","type":"string"},"description":"Use `event_id` instead.","index$":3}]}}, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? {"calendar_event.create.0":"GET-only live run: needs POST /v1/calendars/events/add"} : {})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const calendar_event_ref01_ent = client.CalendarEvent()
    let calendar_event_ref01_data = setup.data.new.calendar_event['calendar_event_ref01']

    calendar_event_ref01_data = (await calendar_event_ref01_ent.create(calendar_event_ref01_data)).data()
    assert(null != calendar_event_ref01_data.id)


    // LIST
    const calendar_event_ref01_match: any = {}

    const calendar_event_ref01_list = (await calendar_event_ref01_ent.list(calendar_event_ref01_match)).map((e: any) => e.data())

    assert(!isempty(select(calendar_event_ref01_list, { id: calendar_event_ref01_data.id })))


    // LOAD
    const calendar_event_ref01_match_dt0: any = {}
    calendar_event_ref01_match_dt0.id = calendar_event_ref01_data.id
    const calendar_event_ref01_data_dt0 = (await calendar_event_ref01_ent.load(calendar_event_ref01_match_dt0)).data()
    assert(calendar_event_ref01_data_dt0.id === calendar_event_ref01_data.id)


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
      '../../../../.sdk/test/entity/calendar_event/CalendarEventTestData.json')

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
    ['calendar_event01','calendar_event02','calendar_event03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'LUMA_TEST_CALENDAR_EVENT_ENTID': idmap,
    'LUMA_TEST_LIVE': 'FALSE',
    'LUMA_TEST_EXPLAIN': 'FALSE',
    'LUMA_APIKEY': '',
  })

  idmap = env['LUMA_TEST_CALENDAR_EVENT_ENTID']

  const live = 'TRUE' === env.LUMA_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['LUMA_TEST_CALENDAR_EVENT_ENTID']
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
  
