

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


describe('ContactBlockEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
  afterEach(liveDelay('LUMA_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = LumaSDK.test()
    const ent = testsdk.ContactBlock()
    assert(null != ent)
  })


  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = LumaSDK.test(undefined, { feature: { validate: { active: true } } })
    await assert.rejects(client.ContactBlock().create({"contact_id":1} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.LUMA_TEST_LIVE
    for (const op of ['create']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'contact_block.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"contact_id":{"a":true,"h":"Contact Id","n":"contact_id","r":false,"sh":"Contact ID (the `id` from contacts/list, usually starts with usr-).","t":"`$STRING`","key$":"contact_id","index$":0},"email":{"a":true,"h":"Email","n":"email","r":false,"sh":"Email of the contact.","t":"`$STRING`","key$":"email","index$":1}},"name":"contact_block","op":{"create":{"input":"data","name":"create","points":[{"a":true,"bf":["contact_id","email"],"co":{"id":"POST /v1/calendars/contacts/block","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/calendars/contacts/block","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"calendars"},{"lit":"contacts"},{"lit":"block"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"create"}},"relations":{"ancestors":[]},"fact":{"desc":{"cell":"","code":"","codecell":"","flat":"","inline":"","label":"","link":"","raw":"","text":"","vendor":true}},"key$":"contact_block","name__orig":"contact_block","Name":"ContactBlock","name_":"contact_block","name-":"contact-block","NAME":"CONTACT_BLOCK","index$":8}, {"active":true,"entity":"contact_block","key$":"BasicContactBlockFlow","kind":"basic","name":"BasicContactBlockFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"contact_block_ref01"},"m":{},"o":"create","s":[],"v":[],"index$":0}]}, 'ContactBlock', {"POST /v1/calendars/contacts/block":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"contact_id":{"description":"Contact ID (the `id` from contacts/list, usually starts with usr-). Provide this or email.","type":"string","key$":"contact_id"},"email":{"description":"Email of the contact. Provide this or contact_id.","type":"string","key$":"email"}}}}}},"parameters":[]}}, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? {"contact_block.create.0":"GET-only live run: needs POST /v1/calendars/contacts/block"} : {})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const contact_block_ref01_ent = client.ContactBlock()
    let contact_block_ref01_data = setup.data.new.contact_block['contact_block_ref01']

    contact_block_ref01_data = (await contact_block_ref01_ent.create(contact_block_ref01_data)).data()
    assert(null != contact_block_ref01_data)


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
      '../../../../.sdk/test/entity/contact_block/ContactBlockTestData.json')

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
    ['contact_block01','contact_block02','contact_block03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'LUMA_TEST_CONTACT_BLOCK_ENTID': idmap,
    'LUMA_TEST_LIVE': 'FALSE',
    'LUMA_TEST_EXPLAIN': 'FALSE',
    'LUMA_APIKEY': '',
  })

  idmap = env['LUMA_TEST_CONTACT_BLOCK_ENTID']

  const live = 'TRUE' === env.LUMA_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['LUMA_TEST_CONTACT_BLOCK_ENTID']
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
  
