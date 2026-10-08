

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


loadEnvLocal(__dirname + '/../../../.env.local')


describe('EventEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when LUMA_TEST_LIVE=TRUE.
  afterEach(liveDelay('LUMA_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = LumaSDK.test()
    const ent = testsdk.Event()
    assert(null != ent)
  })


  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = LumaSDK.test(undefined, { feature: { validate: { active: true } } })
    await assert.rejects(client.Event().load({"event_id":1} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.LUMA_TEST_LIVE
    for (const op of ['create', 'update', 'load', 'remove']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'event.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"can_register_for_multiple_tickets":{"a":true,"h":"Can Register For Multiple Tickets","n":"can_register_for_multiple_tickets","r":false,"sh":"Whether a guest can register for multiple tickets in one registration (Group Registration).","t":"`$BOOLEAN`","key$":"can_register_for_multiple_tickets","index$":0},"confirmation_email_md":{"a":true,"h":"Confirmation Email Md","n":"confirmation_email_md","r":false,"sh":"Your message in the confirmation email, sent when a registration is confirmed, including when you approve a guest.","t":"`$STRING`","key$":"confirmation_email_md","index$":1},"cover_url":{"a":true,"fo":"starts_with","h":"Cover Url","n":"cover_url","r":false,"sh":"Specify an image that has been uploaded to the Luma CDN.","t":"`$STRING`","key$":"cover_url","index$":2},"create_meeting":{"a":true,"h":"Create Meeting","n":"create_meeting","r":false,"sh":"Create a new Zoom meeting or Google Meet with the Zoom or Google account the user has connected to Luma, and use its join link as the event's `meeting_url`.","t":"`$STRING`","key$":"create_meeting","index$":3},"declined_email_md":{"a":true,"h":"Declined Email Md","n":"declined_email_md","r":false,"sh":"Your message in the email sent when you decline a guest's registration.","t":"`$STRING`","key$":"declined_email_md","index$":4},"description_md":{"a":true,"h":"Description Md","n":"description_md","r":false,"sh":"Format your text with Markdown.","t":"`$STRING`","key$":"description_md","index$":5},"end_at":{"a":true,"fo":"date-time","h":"End At","n":"end_at","r":false,"sh":"ISO 8601 Datetime.","t":"`$STRING`","key$":"end_at","index$":6},"event_id":{"a":true,"h":"Event Id","n":"event_id","r":true,"sh":"Event ID, this usually starts with evt-","t":"`$STRING`","key$":"event_id","index$":7},"feedback_email":{"a":true,"h":"Feedback Email","n":"feedback_email","r":true,"sh":"Settings for the post-event feedback email sent to guests.","t":"`$OBJECT`","key$":"feedback_email","index$":8},"font":{"a":true,"h":"Font","n":"font","r":false,"sh":"Font for the event name and headings on the event page.","t":"`$ANY`","key$":"font","index$":9},"geo_address_json":{"a":true,"h":"Geo Address Json","n":"geo_address_json","r":false,"sh":"In-person location.","t":"`$ANY`","union":{"branches":3,"count":1,"depth":0},"key$":"geo_address_json","index$":10},"id":{"a":true,"h":"Id","n":"id","r":true,"t":"`$STRING`","key$":"id","index$":11},"location_visibility":{"a":true,"h":"Location Visibility","n":"location_visibility","r":false,"sh":"Set to `guests-only` to hide the precise location from people who haven't been approved — they'll see only the city and approximate area.","t":"`$STRING`","key$":"location_visibility","index$":12},"max_capacity":{"a":true,"h":"Max Capacity","n":"max_capacity","r":false,"sh":"Once an event hits the max capacity, the event will be marked as sold out and registration will automatically be closed.","t":["`$ONE`",["`$NUMBER`","`$NULL`"]],"key$":"max_capacity","index$":13},"meeting_url":{"a":true,"h":"Meeting Url","n":"meeting_url","r":false,"sh":"Join link for online events (Zoom, Google Meet, etc.).","t":"`$STRING`","key$":"meeting_url","index$":14},"name":{"a":true,"h":"Name","n":"name","op":{"update":{"req":false,"type":"`$STRING`"}},"r":true,"t":"`$STRING`","key$":"name","index$":15},"name_requirement":{"a":true,"h":"Name Requirement","n":"name_requirement","r":false,"sh":"How to collect guest names: `full-name` uses a single field; `first-last` uses separate first and last name fields.","t":"`$STRING`","key$":"name_requirement","index$":16},"pending_approval_email_md":{"a":true,"h":"Pending Approval Email Md","n":"pending_approval_email_md","r":false,"sh":"Your message in the email sent to guests awaiting approval or joining the waitlist.","t":"`$STRING`","key$":"pending_approval_email_md","index$":17},"phone_number_requirement":{"a":true,"h":"Phone Number Requirement","n":"phone_number_requirement","r":false,"t":"`$ANY`","key$":"phone_number_requirement","index$":18},"registration_open":{"a":true,"h":"Registration Open","n":"registration_open","r":false,"sh":"Whether to accept registrations.","t":"`$BOOLEAN`","key$":"registration_open","index$":19},"registration_questions":{"a":true,"h":"Registration Questions","n":"registration_questions","r":false,"t":"`$ARRAY`","union":{"branches":13,"count":2,"depth":5},"key$":"registration_questions","index$":20},"reminders_disabled":{"a":true,"h":"Reminders Disabled","n":"reminders_disabled","r":false,"sh":"By default, Luma will send reminders before the event.","t":"`$BOOLEAN`","key$":"reminders_disabled","index$":21},"show_guest_list":{"a":true,"h":"Show Guest List","n":"show_guest_list","r":false,"sh":"When the guest list is shown, approved guests will be able to see who else is going to the event.","t":"`$BOOLEAN`","key$":"show_guest_list","index$":22},"slug":{"a":true,"h":"Slug","n":"slug","r":false,"sh":"The URL slug for the event.","t":"`$STRING`","key$":"slug","index$":23},"start_at":{"a":true,"fo":"date-time","h":"Start At","n":"start_at","op":{"update":{"req":false,"type":"`$STRING`"}},"r":true,"sh":"ISO 8601 Datetime.","t":"`$STRING`","key$":"start_at","index$":24},"suppress_email":{"a":true,"h":"Suppress Email","n":"suppress_email","r":false,"sh":"If true, Luma will not email guests when updating the event name, time, or location.","t":"`$BOOLEAN`","key$":"suppress_email","index$":25},"suppress_notifications":{"a":true,"de":true,"h":"Suppress Notifications","n":"suppress_notifications","r":false,"sh":"Use `suppress_email` instead.","t":"`$BOOLEAN`","key$":"suppress_notifications","index$":26},"tax_config":{"a":true,"h":"Tax Config","n":"tax_config","r":false,"sh":"Tax added on top of ticket prices for this event only, overriding the calendar’s tax setting.","t":"`$ANY`","key$":"tax_config","index$":27},"theme":{"a":true,"h":"Theme","n":"theme","r":false,"sh":"Theme for the event page.","t":"`$STRING`","key$":"theme","index$":28},"ticket_types":{"a":true,"h":"Ticket Types","n":"ticket_types","r":false,"sh":"Ticket types to create the event with.","t":"`$ARRAY`","union":{"branches":2,"count":2,"depth":5},"key$":"ticket_types","index$":29},"timezone":{"a":true,"h":"Timezone","n":"timezone","op":{"update":{"req":false,"type":"`$STRING`"}},"r":true,"sh":"IANA Timezone, e.g.","t":"`$STRING`","key$":"timezone","index$":30},"tint_color":{"a":true,"h":"Tint Color","n":"tint_color","r":false,"sh":"Accent color for the event page, as a 3 or 6-digit hex code like `#bb2dc7`.","t":"`$STRING`","key$":"tint_color","index$":31},"visibility":{"a":true,"h":"Visibility","n":"visibility","r":false,"t":"`$STRING`","key$":"visibility","index$":32},"waitlist_status":{"a":true,"h":"Waitlist Status","n":"waitlist_status","r":false,"sh":"`enabled` if the event has a waitlist.","t":"`$STRING`","key$":"waitlist_status","index$":33}},"id":{"field":"id","name":"id"},"name":"event","op":{"create":{"input":"data","name":"create","points":[{"a":true,"bf":["can_register_for_multiple_tickets","confirmation_email_md","cover_url","create_meeting","declined_email_md","description_md","end_at","feedback_email","font","geo_address_json","location_visibility","max_capacity","meeting_url","name","name_requirement","pending_approval_email_md","phone_number_requirement","registration_open","registration_questions","reminders_disabled","show_guest_list","slug","start_at","theme","ticket_types","timezone","tint_color","visibility","waitlist_status"],"co":{"id":"POST /v1/events/create","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/events/create","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"events"},{"lit":"create"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"create"},"load":{"input":"data","name":"load","points":[{"a":true,"co":{"id":"GET /v1/events/get","source":"openapi3","version":2},"g":{"query":[{"a":true,"k":"query","n":"event_id","or":"event_id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"GET","o":"/v1/events/get","q":{"exist":["event_id"]},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"events"},{"lit":"get"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"load"},"remove":{"input":"data","name":"remove","points":[{"a":true,"bf":["cancellation_token","event_id","should_refund"],"co":{"id":"POST /v1/events/cancel","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/events/cancel","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"events"},{"lit":"cancel"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"remove"},"update":{"input":"data","name":"update","points":[{"a":true,"bf":["can_register_for_multiple_tickets","confirmation_email_md","cover_url","create_meeting","declined_email_md","description_md","end_at","event_id","feedback_email","font","geo_address_json","location_visibility","max_capacity","meeting_url","name","name_requirement","pending_approval_email_md","phone_number_requirement","registration_open","registration_questions","reminders_disabled","show_guest_list","slug","start_at","suppress_email","suppress_notifications","tax_config","theme","timezone","tint_color","visibility","waitlist_status"],"co":{"id":"POST /v1/events/update","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/events/update","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"events"},{"lit":"update"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"update"}},"relations":{"ancestors":[]},"key$":"event","name__orig":"event","Name":"Event","name_":"event","name-":"event","NAME":"EVENT","index$":13}, {"active":true,"entity":"event","key$":"BasicEventFlow","kind":"basic","name":"BasicEventFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"event_ref01"},"m":{},"o":"create","s":[],"v":[],"index$":0},{"a":true,"d":{},"i":{"ref":"event_ref01","srcdatavar":"event_ref01_data","suffix":"_up0","textfield":"confirmation_email_md"},"m":{},"o":"update","s":[{"apply":"TextFieldMark","def":{"mark":"Mark01-event_ref01"}}],"v":[],"index$":1},{"a":true,"d":{},"i":{"ref":"event_ref01","srcdatavar":"event_ref01_data","suffix":"_dt0"},"m":{},"o":"load","s":[],"v":[{"apply":"TextFieldMark","def":{"mark":"Mark01-event_ref01"}}],"index$":2},{"a":true,"d":{},"i":{"ref":"event_ref01","suffix":"_rm0"},"m":{},"o":"remove","s":[],"v":[],"index$":3}]}, 'Event', {"POST /v1/events/create":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"type":"object","properties":{"confirmation_email_md":{"type":"string","description":"Your message in the confirmation email, sent when a registration is confirmed, including when you approve a guest. Supports Markdown formatting. Leave this field out to keep the current message or use the default email for a new event. To remove your message, use an empty string (`\"\"`). Guests will still receive the standard email.","key$":"confirmation_email_md"},"pending_approval_email_md":{"type":"string","description":"Your message in the email sent to guests awaiting approval or joining the waitlist. Supports Markdown formatting. Leave this field out to keep the current message or use the default email for a new event. To remove your message, use an empty string (`\"\"`). Guests will still receive the standard email.","key$":"pending_approval_email_md"},"declined_email_md":{"type":"string","description":"Your message in the email sent when you decline a guest's registration. Supports Markdown formatting. Leave this field out to keep the current message or use the default email for a new event. To remove your message, use an empty string (`\"\"`). Guests will still receive the standard email.","key$":"declined_email_md"},"can_register_for_multiple_tickets":{"description":"Whether a guest can register for multiple tickets in one registration (Group Registration). When `true`, each ticket counts toward `max_capacity`.","type":"boolean","key$":"can_register_for_multiple_tickets"},"cover_url":{"type":"string","format":"starts_with","pattern":"^https:\\/\\/images\\.lumacdn\\.com\\/.*","description":"Specify an image that has been uploaded to the Luma CDN. You can upload an image after getting an upload URL from the Luma API, or pick one from Luma’s cover gallery with `/v1/images/search`.","key$":"cover_url"},"create_meeting":{"description":"Create a new Zoom meeting or Google Meet with the Zoom or Google account the user has connected to Luma, and use its join link as the event's `meeting_url`. Fails if that account isn't connected. On update, replaces the current link; only the event's creator can create a Zoom meeting. Can't be combined with `meeting_url` or `geo_address_json`.","type":"string","enum":["zoom","google-meet"],"key$":"create_meeting"},"description_md":{"type":"string","description":"Format your text with Markdown. For images, request an upload URL from `/v1/images/create-upload-url`, upload the image, and use the returned `file_url` in `![alt](url)`. Image URLs must be hosted on images.lumacdn.com. To embed a YouTube, Vimeo, or Loom video, put its URL on a line of its own. Embedded Luma event cards aren't supported.","key$":"description_md"},"end_at":{"type":"string","format":"date-time","description":"ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z","key$":"end_at"},"font":{"description":"Font for the event name and headings on the event page. Setting a `theme` without a `font` applies the theme’s default font; pass `null` to clear the font and use the standard font. Fonts may be retired over time — a retired font stops being accepted here, and event pages still using one fall back to the standard font.","anyOf":[{"type":"string","enum":["alternate","alverata","avant-garde","beaufort","blithe","caslon","degular","departure","factoria","futura","garamond","geist-mono","google","ivy-mode","ivy-presto","museo","neuzeit","new-spirit","poster","roc-grotesk","season","snpro","strenuous","pearl"]},{"type":"null"}],"key$":"font"},"geo_address_json":{"description":"In-person location. Use `{ type: 'manual', address }` with a free-text address, `{ type: 'google', place_id }` with a Google Places ID, or `{ type: 'lookup', query }` to search Google Maps and use the top result. Leave out for online events.","oneOf":[{"type":"object","properties":{"type":{},"address":{}},"required":["type","address"],"description":"Stores the address text as-is, without geocoding."},{"type":"object","properties":{"type":{},"place_id":{},"description":{}},"required":["type","place_id"],"description":"Resolves a Google Maps Place ID into a full address."},{"type":"object","properties":{"type":{},"query":{},"description":{}},"required":["type","query"],"description":"Searches Google Maps for `query` and uses the top result. If nothing matches, the query is stored as a manual address."}],"key$":"geo_address_json"},"location_visibility":{"description":"Set to `guests-only` to hide the precise location from people who haven't been approved — they'll see only the city and approximate area. Defaults to `public`.","type":"string","enum":["public","guests-only"],"key$":"location_visibility"},"max_capacity":{"description":"Once an event hits the max capacity, the event will be marked as sold out and registration will automatically be closed.\n\nIf the event has a waitlist (`waitlist_status` is `enabled`), new registrations join the waitlist instead of being closed.\n\nIf `can_register_for_multiple_tickets` is `true`, each ticket will count towards the max capacity.","type":["number","null"],"key$":"max_capacity"},"meeting_url":{"description":"Join link for online events (Zoom, Google Meet, etc.). To have Luma create one, use `create_meeting` instead. Can't be combined with `geo_address_json`.","type":"string","key$":"meeting_url"},"name":{"type":"string","key$":"name"},"name_requirement":{"description":"How to collect guest names: `full-name` uses a single field; `first-last` uses separate first and last name fields. Enabling `first-last` requires Luma Plus on the event's calendar.","type":"string","enum":["full-name","first-last"],"key$":"name_requirement"},"phone_number_requirement":{"anyOf":[{"type":"string","enum":["optional","required"]},{"type":"null"}],"key$":"phone_number_requirement"},"registration_open":{"description":"Whether to accept registrations. Set to `false` to close registration so new guests can't sign up. Defaults to `true`.","type":"boolean","key$":"registration_open"},"registration_questions":{"type":"array","items":{"anyOf":[{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]}],"x-ref":"#/components/schemas/RegistrationQuestion"},"key$":"registration_questions"},"reminders_disabled":{"description":"By default, Luma will send reminders before the event. Turn off if you'd like more control over event communications.","type":"boolean","key$":"reminders_disabled"},"feedback_email":{"description":"Settings for the post-event feedback email sent to guests. If not specified on create, inherits from calendar defaults.","type":"object","properties":{"enabled":{"type":"boolean","description":"Whether to send the feedback email."},"delay":{"description":"How long after the event ends to send the feedback email. Defaults to PT0M (immediately). Maximum is P30D. A negative duration (e.g. -PT30M) sends it before the event ends — at most P1D before, and never before the event starts.","type":"string"}},"required":["enabled"],"key$":"feedback_email"},"show_guest_list":{"description":"When the guest list is shown, approved guests will be able to see who else is going to the event.","type":"boolean","key$":"show_guest_list"},"slug":{"description":"The URL slug for the event. If the slug is `aloha`, the URL will be `https://luma.com/aloha`. If the slug is not available, the event creation will fail.\n\nYou can use `/v1/entities/lookup` to check if a slug is available.","type":"string","minLength":3,"maxLength":50,"key$":"slug"},"start_at":{"type":"string","format":"date-time","description":"ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z","key$":"start_at"},"theme":{"type":"string","enum":["standard","cross","diamond","falling-leaves","fireworks","floral","grain-dark","grain-light","grid","bats","holiday-diwali","holiday-foliage","holiday-hanukkah","holiday-pie","holiday-santa","holiday-sweater","holiday-turkey","hypnotic","celebrate-dark","celebrate-light","clouds","impressionist","starry","aurora","rain-dark","rain-light","arcade","seaside-dark","seaside-light","paper-dark","paper-light","tiles-dark","tiles-light","rothko-dark","rothko-light","riso-dark","riso-light","pegboard-dark","pegboard-light","glass-dark","glass-light","life","matrix","particles-bokeh","particles-champagne","plus","iridescent-dark","iridescent-light","polkadot","pool-dark","pool-light","snake","blocks","snow-dark","snow-light","space-war","sunny-shades","tamagotchi","warp","wave","zigzag"],"description":"Theme for the event page. Themes may be retired over time — a retired theme stops being accepted here, and event pages still using one fall back to `standard`. Setting a theme also applies the theme’s default font unless you pass `font`.","key$":"theme"},"timezone":{"type":"string","description":"IANA Timezone, e.g. America/New_York. https://en.wikipedia.org/wiki/List_of_tz_database_time_zones","key$":"timezone"},"tint_color":{"description":"Accent color for the event page, as a 3 or 6-digit hex code like `#bb2dc7`. We adjust the shade as needed so text and buttons stay accessible against the background.","type":"string","key$":"tint_color"},"visibility":{"type":"string","enum":["public","members-only","private"],"key$":"visibility"},"waitlist_status":{"type":"string","enum":["disabled","enabled"],"description":"`enabled` if the event has a waitlist. New registrations join the waitlist once the event reaches capacity.","key$":"waitlist_status"},"ticket_types":{"description":"Ticket types to create the event with. When provided, these replace the default ticket — the event is created with exactly these ticket types. When omitted, the event gets a single free ticket named `Standard`. Paid ticket types require the calendar to have a connected Stripe account. To change ticket types after creation, use the ticket type endpoints.","minItems":1,"maxItems":200,"type":"array","items":{"type":"object","properties":{"name":{"type":"string","minLength":1,"maxLength":30,"key$":"name"},"require_approval":{"type":"boolean","key$":"require_approval"},"is_hidden":{"type":"boolean","key$":"is_hidden"},"description":{"anyOf":[],"key$":"description"},"valid_start_at":{"anyOf":[],"key$":"valid_start_at"},"valid_end_at":{"anyOf":[],"key$":"valid_end_at"},"max_capacity":{"type":[],"key$":"max_capacity"},"type":{"type":"string","enum":[],"key$":"type"},"cents":{"description":"Price in the currency's minor unit (e.g. 2500 for $25.00). Required for paid ticket types.","anyOf":[],"key$":"cents"},"currency":{"description":"ISO 4217 currency code like `usd`. Required for paid ticket types.","type":[],"key$":"currency"},"is_flexible":{"description":"Pay-what-you-want pricing: guests choose an amount of at least `min_cents`.","type":"boolean","key$":"is_flexible"},"min_cents":{"description":"Minimum amount for pay-what-you-want pricing, in the currency's minor unit.","anyOf":[],"key$":"min_cents"}},"required":["name","type"],"x-ref":"#/components/schemas/TicketTypeCreateInput"},"key$":"ticket_types"}},"required":["name","start_at","timezone"],"x-ref":"#/components/schemas/EventCreateRequest","index$":1}}}},"parameters":[]},"GET /v1/events/get":{"protocol":"http","parameters":[{"name":"event_id","in":"query","required":true,"schema":{"type":"string","description":"Event ID, this usually starts with evt-"},"description":"Event ID, this usually starts with evt-","index$":0}]},"POST /v1/events/cancel":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"event_id":{"type":"string","description":"Event ID, this usually starts with evt-"},"cancellation_token":{"type":"string","description":"The cancellation token returned from the request endpoint."},"should_refund":{"description":"Whether to refund paid guests. Required if the event has paid guests.","type":"boolean"}},"required":["event_id","cancellation_token"]}}}},"parameters":[]},"POST /v1/events/update":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"event_id":{"type":"string","description":"Event ID, this usually starts with evt-","key$":"event_id"},"suppress_email":{"description":"If true, Luma will not email guests when updating the event name, time, or location. Guests still get a push notification for a changed time or location.","type":"boolean","key$":"suppress_email"},"suppress_notifications":{"deprecated":true,"description":"Use `suppress_email` instead.","type":"boolean","key$":"suppress_notifications"},"tax_config":{"anyOf":[{"type":"object","properties":{"tax_percent":{},"tax_name":{}},"required":["tax_percent","tax_name"]},{"type":"null"}],"description":"Tax added on top of ticket prices for this event only, overriding the calendar’s tax setting. Pass `null` to go back to the calendar’s setting. Requires Luma Pro on the event’s calendar. Only affects new purchases.","x-ref":"#/components/schemas/EventTaxConfig","key$":"tax_config"},"confirmation_email_md":{"type":"string","description":"Your message in the confirmation email, sent when a registration is confirmed, including when you approve a guest. Supports Markdown formatting. Leave this field out to keep the current message or use the default email for a new event. To remove your message, use an empty string (`\"\"`). Guests will still receive the standard email.","key$":"confirmation_email_md"},"pending_approval_email_md":{"type":"string","description":"Your message in the email sent to guests awaiting approval or joining the waitlist. Supports Markdown formatting. Leave this field out to keep the current message or use the default email for a new event. To remove your message, use an empty string (`\"\"`). Guests will still receive the standard email.","key$":"pending_approval_email_md"},"declined_email_md":{"type":"string","description":"Your message in the email sent when you decline a guest's registration. Supports Markdown formatting. Leave this field out to keep the current message or use the default email for a new event. To remove your message, use an empty string (`\"\"`). Guests will still receive the standard email.","key$":"declined_email_md"},"can_register_for_multiple_tickets":{"description":"Whether a guest can register for multiple tickets in one registration (Group Registration). When `true`, each ticket counts toward `max_capacity`.","type":"boolean","key$":"can_register_for_multiple_tickets"},"cover_url":{"type":"string","format":"starts_with","pattern":"^https:\\/\\/images\\.lumacdn\\.com\\/.*","description":"Specify an image that has been uploaded to the Luma CDN. You can upload an image after getting an upload URL from the Luma API, or pick one from Luma’s cover gallery with `/v1/images/search`.","key$":"cover_url"},"create_meeting":{"description":"Create a new Zoom meeting or Google Meet with the Zoom or Google account the user has connected to Luma, and use its join link as the event's `meeting_url`. Fails if that account isn't connected. On update, replaces the current link; only the event's creator can create a Zoom meeting. Can't be combined with `meeting_url` or `geo_address_json`.","type":"string","enum":["zoom","google-meet"],"key$":"create_meeting"},"description_md":{"type":"string","description":"Format your text with Markdown. For images, request an upload URL from `/v1/images/create-upload-url`, upload the image, and use the returned `file_url` in `![alt](url)`. Image URLs must be hosted on images.lumacdn.com. To embed a YouTube, Vimeo, or Loom video, put its URL on a line of its own. Embedded Luma event cards aren't supported.","key$":"description_md"},"end_at":{"type":"string","format":"date-time","description":"ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z","key$":"end_at"},"font":{"description":"Font for the event name and headings on the event page. Setting a `theme` without a `font` applies the theme’s default font; pass `null` to clear the font and use the standard font. Fonts may be retired over time — a retired font stops being accepted here, and event pages still using one fall back to the standard font.","anyOf":[{"type":"string","enum":["alternate","alverata","avant-garde","beaufort","blithe","caslon","degular","departure","factoria","futura","garamond","geist-mono","google","ivy-mode","ivy-presto","museo","neuzeit","new-spirit","poster","roc-grotesk","season","snpro","strenuous","pearl"]},{"type":"null"}],"key$":"font"},"geo_address_json":{"description":"In-person location. Use `{ type: 'manual', address }` with a free-text address, `{ type: 'google', place_id }` with a Google Places ID, or `{ type: 'lookup', query }` to search Google Maps and use the top result. Leave out for online events.","oneOf":[{"type":"object","properties":{"type":{},"address":{}},"required":["type","address"],"description":"Stores the address text as-is, without geocoding."},{"type":"object","properties":{"type":{},"place_id":{},"description":{}},"required":["type","place_id"],"description":"Resolves a Google Maps Place ID into a full address."},{"type":"object","properties":{"type":{},"query":{},"description":{}},"required":["type","query"],"description":"Searches Google Maps for `query` and uses the top result. If nothing matches, the query is stored as a manual address."}],"key$":"geo_address_json"},"location_visibility":{"description":"Set to `guests-only` to hide the precise location from people who haven't been approved — they'll see only the city and approximate area. Defaults to `public`.","type":"string","enum":["public","guests-only"],"key$":"location_visibility"},"max_capacity":{"description":"Once an event hits the max capacity, the event will be marked as sold out and registration will automatically be closed.\n\nIf the event has a waitlist (`waitlist_status` is `enabled`), new registrations join the waitlist instead of being closed.\n\nIf `can_register_for_multiple_tickets` is `true`, each ticket will count towards the max capacity.","type":["number","null"],"key$":"max_capacity"},"meeting_url":{"description":"Join link for online events (Zoom, Google Meet, etc.). To have Luma create one, use `create_meeting` instead. Can't be combined with `geo_address_json`.","type":"string","key$":"meeting_url"},"name":{"type":"string","key$":"name"},"name_requirement":{"description":"How to collect guest names: `full-name` uses a single field; `first-last` uses separate first and last name fields. Enabling `first-last` requires Luma Plus on the event's calendar.","type":"string","enum":["full-name","first-last"],"key$":"name_requirement"},"phone_number_requirement":{"anyOf":[{"type":"string","enum":["optional","required"]},{"type":"null"}],"key$":"phone_number_requirement"},"registration_open":{"description":"Whether to accept registrations. Set to `false` to close registration so new guests can't sign up. Defaults to `true`.","type":"boolean","key$":"registration_open"},"registration_questions":{"type":"array","items":{"anyOf":[{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]},{"type":"object","properties":{},"required":[]}],"x-ref":"#/components/schemas/RegistrationQuestion"},"key$":"registration_questions"},"reminders_disabled":{"description":"By default, Luma will send reminders before the event. Turn off if you'd like more control over event communications.","type":"boolean","key$":"reminders_disabled"},"feedback_email":{"description":"Settings for the post-event feedback email sent to guests. If not specified on create, inherits from calendar defaults.","type":"object","properties":{"enabled":{"type":"boolean","description":"Whether to send the feedback email."},"delay":{"description":"How long after the event ends to send the feedback email. Defaults to PT0M (immediately). Maximum is P30D. A negative duration (e.g. -PT30M) sends it before the event ends — at most P1D before, and never before the event starts.","type":"string"}},"required":["enabled"],"key$":"feedback_email"},"show_guest_list":{"description":"When the guest list is shown, approved guests will be able to see who else is going to the event.","type":"boolean","key$":"show_guest_list"},"slug":{"description":"The URL slug for the event. If the slug is `aloha`, the URL will be `https://luma.com/aloha`. If the slug is not available, the event creation will fail.\n\nYou can use `/v1/entities/lookup` to check if a slug is available.","type":"string","minLength":3,"maxLength":50,"key$":"slug"},"start_at":{"type":"string","format":"date-time","description":"ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z","key$":"start_at"},"theme":{"type":"string","enum":["standard","cross","diamond","falling-leaves","fireworks","floral","grain-dark","grain-light","grid","bats","holiday-diwali","holiday-foliage","holiday-hanukkah","holiday-pie","holiday-santa","holiday-sweater","holiday-turkey","hypnotic","celebrate-dark","celebrate-light","clouds","impressionist","starry","aurora","rain-dark","rain-light","arcade","seaside-dark","seaside-light","paper-dark","paper-light","tiles-dark","tiles-light","rothko-dark","rothko-light","riso-dark","riso-light","pegboard-dark","pegboard-light","glass-dark","glass-light","life","matrix","particles-bokeh","particles-champagne","plus","iridescent-dark","iridescent-light","polkadot","pool-dark","pool-light","snake","blocks","snow-dark","snow-light","space-war","sunny-shades","tamagotchi","warp","wave","zigzag"],"description":"Theme for the event page. Themes may be retired over time — a retired theme stops being accepted here, and event pages still using one fall back to `standard`. Setting a theme also applies the theme’s default font unless you pass `font`.","key$":"theme"},"timezone":{"type":"string","description":"IANA Timezone, e.g. America/New_York. https://en.wikipedia.org/wiki/List_of_tz_database_time_zones","key$":"timezone"},"tint_color":{"description":"Accent color for the event page, as a 3 or 6-digit hex code like `#bb2dc7`. We adjust the shade as needed so text and buttons stay accessible against the background.","type":"string","key$":"tint_color"},"visibility":{"type":"string","enum":["public","members-only","private"],"key$":"visibility"},"waitlist_status":{"type":"string","enum":["disabled","enabled"],"description":"`enabled` if the event has a waitlist. New registrations join the waitlist once the event reaches capacity.","key$":"waitlist_status"}},"required":["event_id"],"index$":1}}}},"parameters":[]}}, { strict: LIVE_STRICT, t })
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const event_ref01_ent = client.Event()
    let event_ref01_data = setup.data.new.event['event_ref01']

    event_ref01_data = (await event_ref01_ent.create(event_ref01_data)).data()
    assert(null != event_ref01_data.id)


    // UPDATE
    const event_ref01_data_up0: any = {}
    event_ref01_data_up0.id = event_ref01_data.id

    const event_ref01_markdef_up0 = { name: 'confirmation_email_md', value: 'Mark01-event_ref01_' + setup.now }
    ;(event_ref01_data_up0 as any)[event_ref01_markdef_up0.name] = event_ref01_markdef_up0.value

    const event_ref01_resdata_up0 = (await event_ref01_ent.update(event_ref01_data_up0)).data()
    assert(event_ref01_resdata_up0.id === event_ref01_data_up0.id)

    assert((event_ref01_resdata_up0 as any)[event_ref01_markdef_up0.name] === event_ref01_markdef_up0.value)


    // LOAD
    const event_ref01_match_dt0: any = {}
    event_ref01_match_dt0.id = event_ref01_data.id
    const event_ref01_data_dt0 = (await event_ref01_ent.load(event_ref01_match_dt0)).data()
    assert(event_ref01_data_dt0.id === event_ref01_data.id)


    // REMOVE
    const event_ref01_match_rm0: any = { id: event_ref01_data.id }
    await event_ref01_ent.remove(event_ref01_match_rm0)
  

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
      '../../../../.sdk/test/entity/event/EventTestData.json')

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
    ['event01','event02','event03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'LUMA_TEST_EVENT_ENTID': idmap,
    'LUMA_TEST_LIVE': 'FALSE',
    'LUMA_TEST_EXPLAIN': 'FALSE',
    'LUMA_APIKEY': '',
  })

  idmap = env['LUMA_TEST_EVENT_ENTID']

  const live = 'TRUE' === env.LUMA_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['LUMA_TEST_EVENT_ENTID']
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
  
