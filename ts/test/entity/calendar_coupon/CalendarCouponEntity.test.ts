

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


describe('CalendarCouponEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
  afterEach(liveDelay('LUMA_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = LumaSDK.test()
    const ent = testsdk.CalendarCoupon()
    assert(null != ent)
  })


  class FailHook extends BaseFeature {
    name = 'failhook'
    version = '0.0.1'
    active = true
    unexpected = 0
    init() { }
    PreSpec() { throw new Error('calendar_coupon hook failed') }
    PreUnexpected() { this.unexpected++ }
  }

  test('stream-error', async () => {
    const offline = { net: { offline: true } }
    await assert.rejects(async () => {
      for await (const _item of LumaSDK.test(offline).CalendarCoupon().stream('list')) { }
    }, /offline/)

    for await (const _item of LumaSDK.test(offline).CalendarCoupon()
      .stream('list', undefined, { ctrl: { throw: false } })) { }

    if (null != (config as any).feature?.rbac) {
      const denied = LumaSDK.test(undefined, { feature: { rbac: { active: true, deny: true } } })
      await assert.rejects(async () => {
        for await (const _item of denied.CalendarCoupon().stream('list')) { }
      }, (err: any) => 'rbac_denied' === err.code)
    }
  })

  test('stream-ctrl', async () => {
    const explain: any = {}
    const ctrl: any = { explain }
    for await (const _item of LumaSDK.test().CalendarCoupon().stream('list', undefined, { ctrl })) { }
    assert.deepStrictEqual(Object.keys(ctrl), ['explain'])
    assert(explain === ctrl.explain && 0 < Object.keys(explain).length)
  })

  test('unexpected', async () => {
    const hook = new FailHook()
    const client = new LumaSDK({ feature: { test: { active: true } }, extend: [hook] })
    await assert.rejects(client.CalendarCoupon().list(), /hook failed/)
    assert(0 < hook.unexpected)

    const fired = hook.unexpected
    assert.strictEqual(await client.CalendarCoupon().list(undefined, { throw: false }), undefined)
    assert(fired < hook.unexpected)
  })

  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = LumaSDK.test(undefined, { feature: { validate: { active: true } } })
    await assert.rejects(client.CalendarCoupon().list({"pagination_cursor":1} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.LUMA_TEST_LIVE
    for (const op of ['create', 'list', 'update']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'calendar_coupon.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"cents_off":{"a":true,"h":"Cents Off","n":"cents_off","r":true,"t":["`$ONE`",["`$NUMBER`","`$NULL`"]],"key$":"cents_off","index$":0},"code":{"a":true,"h":"Code","n":"code","r":true,"sh":"This code is case insensitive.","t":"`$STRING`","key$":"code","index$":1},"currency":{"a":true,"h":"Currency","n":"currency","r":true,"t":"`$ANY`","key$":"currency","index$":2},"discount":{"a":true,"h":"Discount","n":"discount","r":true,"t":"`$ANY`","union":{"branches":2,"count":1,"depth":0},"key$":"discount","index$":3},"event_ticket_type_id":{"a":true,"h":"Event Ticket Type Id","n":"event_ticket_type_id","r":false,"sh":"The ticket type this coupon is restricted to, if any.","t":["`$ONE`",["`$STRING`","`$NULL`"]],"key$":"event_ticket_type_id","index$":4},"id":{"a":true,"h":"Id","n":"id","r":true,"t":"`$STRING`","key$":"id","index$":5},"percent_off":{"a":true,"h":"Percent Off","n":"percent_off","r":true,"t":["`$ONE`",["`$NUMBER`","`$NULL`"]],"key$":"percent_off","index$":6},"remaining_count":{"a":true,"h":"Remaining Count","n":"remaining_count","op":{"create":{"req":false,"type":"`$INTEGER`"},"update":{"req":false,"type":"`$INTEGER`"}},"r":true,"sh":"Number of times the coupon can be used, up to 100000.","t":"`$INTEGER`","key$":"remaining_count","index$":7},"valid_end_at":{"a":true,"h":"Valid End At","n":"valid_end_at","op":{"create":{"req":false,"type":"`$ANY`"},"update":{"req":false,"type":"`$ANY`"}},"r":true,"t":"`$ANY`","key$":"valid_end_at","index$":8},"valid_start_at":{"a":true,"h":"Valid Start At","n":"valid_start_at","op":{"create":{"req":false,"type":"`$ANY`"},"update":{"req":false,"type":"`$ANY`"}},"r":true,"t":"`$ANY`","key$":"valid_start_at","index$":9}},"id":{"field":"id","name":"id"},"name":"calendar_coupon","op":{"create":{"input":"data","name":"create","points":[{"a":true,"bf":["code","discount","remaining_count","valid_end_at","valid_start_at"],"co":{"id":"POST /v1/calendars/coupons/create","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/calendars/coupons/create","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"calendars"},{"lit":"coupons"},{"lit":"create"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"create"},"list":{"input":"data","name":"list","points":[{"a":true,"co":{"id":"GET /v1/calendars/coupons/list","source":"openapi3","version":2},"g":{"query":[{"a":true,"explode":true,"k":"query","n":"pagination_cursor","or":"pagination_cursor","r":false,"style":"form","t":"`$STRING`","index$":0},{"a":true,"explode":true,"k":"query","n":"pagination_limit","or":"pagination_limit","r":false,"style":"form","t":"`$NUMBER`","index$":1}]},"k":"http","m":"GET","o":"/v1/calendars/coupons/list","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"calendars"},{"lit":"coupons"},{"lit":"list"}],"t":{"req":"`reqdata`","res":"`body.entries`"},"index$":0}],"key$":"list"},"update":{"input":"data","name":"update","points":[{"a":true,"bf":["code","remaining_count","valid_end_at","valid_start_at"],"co":{"id":"POST /v1/calendars/coupons/update","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/calendars/coupons/update","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"calendars"},{"lit":"coupons"},{"lit":"update"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"update"}},"relations":{"ancestors":[]},"fact":{"desc":{"cell":"","code":"","codecell":"","flat":"","inline":"","label":"","link":"","raw":"","text":"","vendor":true}},"key$":"calendar_coupon","name__orig":"calendar_coupon","Name":"CalendarCoupon","name_":"calendar_coupon","name-":"calendar-coupon","NAME":"CALENDAR_COUPON","index$":3}, {"active":true,"entity":"calendar_coupon","key$":"BasicCalendarCouponFlow","kind":"basic","name":"BasicCalendarCouponFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"calendar_coupon_ref01"},"m":{},"o":"create","s":[],"v":[],"index$":0},{"a":true,"d":{},"i":{},"m":{},"o":"list","s":[],"v":[{"apply":"ItemExists","def":{"ref":"calendar_coupon_ref01"}}],"index$":0},{"a":true,"d":{},"i":{"ref":"calendar_coupon_ref01","srcdatavar":"calendar_coupon_ref01_data","suffix":"_up0","textfield":"code"},"m":{},"o":"update","s":[{"apply":"TextFieldMark","def":{"mark":"Mark01-calendar_coupon_ref01"}}],"v":[],"index$":2}]}, 'CalendarCoupon', {"POST /v1/calendars/coupons/create":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"type":"object","properties":{"code":{"type":"string","minLength":1,"maxLength":20,"description":"This is the code that the user will enter on the event page. It is not case sensitive and can't contain spaces. Maximum 20 characters.","key$":"code"},"remaining_count":{"description":"Number of times the coupon can be used, up to 100000. Set to 1000000 for unlimited uses.","type":"integer","minimum":0,"maximum":1000000,"key$":"remaining_count"},"valid_start_at":{"anyOf":[{"type":"string","format":"date-time","description":"ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z"},{"type":"null"}],"key$":"valid_start_at"},"valid_end_at":{"anyOf":[{"type":"string","format":"date-time","description":"ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z"},{"type":"null"}],"key$":"valid_end_at"},"discount":{"oneOf":[{"type":"object","properties":{"discount_type":{},"percent_off":{}},"required":["discount_type","percent_off"]},{"type":"object","properties":{"discount_type":{},"cents_off":{},"currency":{}},"required":["discount_type","cents_off","currency"]}],"key$":"discount"}},"required":["code","discount"],"x-ref":"#/components/schemas/CouponCreateInput"}}}},"parameters":[]},"GET /v1/calendars/coupons/list":{"protocol":"http","parameters":[{"name":"pagination_cursor","in":"query","required":false,"schema":{"description":"Value of `next_cursor` from a previous request.","type":"string"},"description":"Value of `next_cursor` from a previous request.","index$":0},{"name":"pagination_limit","in":"query","required":false,"schema":{"description":"The number of items to return. The server will enforce a maximum number.","type":"number"},"description":"The number of items to return. The server will enforce a maximum number.","index$":1}]},"POST /v1/calendars/coupons/update":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"code":{"type":"string","key$":"code"},"remaining_count":{"type":"integer","minimum":-9007199254740991,"maximum":9007199254740991,"key$":"remaining_count"},"valid_start_at":{"anyOf":[{"type":"string","format":"date-time","description":"ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z"},{"type":"null"}],"key$":"valid_start_at"},"valid_end_at":{"anyOf":[{"type":"string","format":"date-time","description":"ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z"},{"type":"null"}],"key$":"valid_end_at"}},"required":["code"]}}}},"parameters":[]}}, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? {"calendar_coupon.create.0":"GET-only live run: needs POST /v1/calendars/coupons/create","calendar_coupon.update.2":"GET-only live run: needs POST /v1/calendars/coupons/update"} : {})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const calendar_coupon_ref01_ent = client.CalendarCoupon()
    let calendar_coupon_ref01_data = setup.data.new.calendar_coupon['calendar_coupon_ref01']

    calendar_coupon_ref01_data = (await calendar_coupon_ref01_ent.create(calendar_coupon_ref01_data)).data()
    assert(null != calendar_coupon_ref01_data.id)


    // LIST
    const calendar_coupon_ref01_match: any = {}

    const calendar_coupon_ref01_list = (await calendar_coupon_ref01_ent.list(calendar_coupon_ref01_match)).map((e: any) => e.data())

    assert(!isempty(select(calendar_coupon_ref01_list, { id: calendar_coupon_ref01_data.id })))


    // UPDATE
    const calendar_coupon_ref01_data_up0: any = {}
    calendar_coupon_ref01_data_up0.id = calendar_coupon_ref01_data.id

    const calendar_coupon_ref01_markdef_up0 = { name: 'code', value: 'Mark01-calendar_coupon_ref01_' + setup.now }
    ;(calendar_coupon_ref01_data_up0 as any)[calendar_coupon_ref01_markdef_up0.name] = calendar_coupon_ref01_markdef_up0.value

    const calendar_coupon_ref01_resdata_up0 = (await calendar_coupon_ref01_ent.update(calendar_coupon_ref01_data_up0)).data()
    assert(calendar_coupon_ref01_resdata_up0.id === calendar_coupon_ref01_data_up0.id)

    assert((calendar_coupon_ref01_resdata_up0 as any)[calendar_coupon_ref01_markdef_up0.name] === calendar_coupon_ref01_markdef_up0.value)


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
      '../../../../.sdk/test/entity/calendar_coupon/CalendarCouponTestData.json')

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
    ['calendar_coupon01','calendar_coupon02','calendar_coupon03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'LUMA_TEST_CALENDAR_COUPON_ENTID': idmap,
    'LUMA_TEST_LIVE': 'FALSE',
    'LUMA_TEST_EXPLAIN': 'FALSE',
    'LUMA_APIKEY': '',
  })

  idmap = env['LUMA_TEST_CALENDAR_COUPON_ENTID']

  const live = 'TRUE' === env.LUMA_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['LUMA_TEST_CALENDAR_COUPON_ENTID']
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
  
