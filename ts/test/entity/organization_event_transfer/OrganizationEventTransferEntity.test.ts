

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


describe('OrganizationEventTransferEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
  afterEach(liveDelay('LUMA_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = LumaSDK.test()
    const ent = testsdk.OrganizationEventTransfer()
    assert(null != ent)
  })


  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = LumaSDK.test(undefined, { feature: { validate: { active: true } } })
    await assert.rejects(client.OrganizationEventTransfer().create({"calendar_id":1,"event_id":"x"} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.LUMA_TEST_LIVE
    for (const op of ['create']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'organization_event_transfer.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"calendar_id":{"a":true,"h":"Calendar Id","n":"calendar_id","r":true,"sh":"Destination calendar ID, this usually starts with cal-.","t":"`$STRING`","key$":"calendar_id","index$":0},"event_id":{"a":true,"h":"Event Id","n":"event_id","r":true,"sh":"Event ID, this usually starts with evt-","t":"`$STRING`","key$":"event_id","index$":1}},"name":"organization_event_transfer","op":{"create":{"input":"data","name":"create","points":[{"a":true,"bf":["calendar_id","event_id"],"co":{"id":"POST /v1/organizations/events/transfer-calendar","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/organizations/events/transfer-calendar","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"organizations"},{"lit":"events"},{"lit":"transfer-calendar"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"create"}},"relations":{"ancestors":[]},"fact":{"desc":{"cell":"","code":"","codecell":"","flat":"","inline":"","label":"","link":"","raw":"","text":"","vendor":true}},"key$":"organization_event_transfer","name__orig":"organization_event_transfer","Name":"OrganizationEventTransfer","name_":"organization_event_transfer","name-":"organization-event-transfer","NAME":"ORGANIZATION_EVENT_TRANSFER","index$":30}, {"active":true,"entity":"organization_event_transfer","key$":"BasicOrganizationEventTransferFlow","kind":"basic","name":"BasicOrganizationEventTransferFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"organization_event_transfer_ref01"},"m":{},"o":"create","s":[],"v":[],"index$":0}]}, 'OrganizationEventTransfer', {"POST /v1/organizations/events/transfer-calendar":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"event_id":{"type":"string","description":"Event ID, this usually starts with evt-","key$":"event_id"},"calendar_id":{"type":"string","description":"Destination calendar ID, this usually starts with cal-. Must belong to the organization.","key$":"calendar_id"}},"required":["event_id","calendar_id"]}}}},"parameters":[]}}, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? {"organization_event_transfer.create.0":"GET-only live run: needs POST /v1/organizations/events/transfer-calendar"} : {})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const organization_event_transfer_ref01_ent = client.OrganizationEventTransfer()
    let organization_event_transfer_ref01_data = setup.data.new.organization_event_transfer['organization_event_transfer_ref01']

    organization_event_transfer_ref01_data = (await organization_event_transfer_ref01_ent.create(organization_event_transfer_ref01_data)).data()
    assert(null != organization_event_transfer_ref01_data)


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
      '../../../../.sdk/test/entity/organization_event_transfer/OrganizationEventTransferTestData.json')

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
    ['organization_event_transfer01','organization_event_transfer02','organization_event_transfer03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'LUMA_TEST_ORGANIZATION_EVENT_TRANSFER_ENTID': idmap,
    'LUMA_TEST_LIVE': 'FALSE',
    'LUMA_TEST_EXPLAIN': 'FALSE',
    'LUMA_APIKEY': '',
  })

  idmap = env['LUMA_TEST_ORGANIZATION_EVENT_TRANSFER_ENTID']

  const live = 'TRUE' === env.LUMA_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['LUMA_TEST_ORGANIZATION_EVENT_TRANSFER_ENTID']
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
  
