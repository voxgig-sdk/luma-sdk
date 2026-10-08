# Luma Lua SDK



The Lua SDK for the Luma API — an entity-oriented client using Lua conventions.

It exposes the API as capitalised, semantic **Entities** — e.g. `client:Calendar()` — each with the same small set of operations (`list`, `load`, `create`, `update`, `remove`) instead of raw URL paths and query strings. You call meaning, not endpoints, which keeps the cognitive load low.

> Other languages, the CLI, and MCP server live alongside this one — see
> the [top-level README](../README.md).


## Install
This package is not yet published to LuaRocks. Install it from the
GitHub release tag (`lua/vX.Y.Z`, see [Tags](https://github.com/voxgig-sdk/luma-sdk/tags)),
or add the source directory to your `LUA_PATH`:

```bash
export LUA_PATH="path/to/lua/?.lua;path/to/lua/?/init.lua;;"
```


## Tutorial: your first API call

This tutorial walks through creating a client, listing entities, and
loading a specific record. The client sends the API key in the `x-luma-api-key` header.

### 1. Create a client

```lua
local sdk = require("luma_sdk")

local client = sdk.new({
  apikey = os.getenv("LUMA_APIKEY"),
})
```

### 3. Load a calendar

`load` returns the entity; `data_get()` reads its record.

```lua
local calendar, err = client:Calendar():load({ id = "example_id" })
if err then error(err) end
local rec = calendar:data_get()
print(rec["id"])
```

### 4. Create, update, and remove

```lua
-- Update
client:Calendar():update({ id = "example_id", avatar_url = "example_avatar_url", calendar_id = "example_calendar_id" })

```


## Error handling

Entity operations return `(value, err)`. Check `err` before using
the value:

```lua
local calendaradmins, err = client:CalendarAdmin():list()
if err then error(err) end
```

`direct` follows the same `(value, err)` convention:

```lua
local result, err = client:direct({
  path = "/api/resource/{id}",
  method = "GET",
  params = { id = "example_id" },
})
if err then error(err) end
```


## How-to guides

### Make a direct HTTP request

For endpoints not covered by entity methods:

```lua
local result, err = client:direct({
  path = "/api/resource/{id}",
  method = "GET",
  params = { id = "example" },
})
if err then error(err) end

if result["ok"] then
  print(result["status"])  -- 200
  print(result["data"])    -- response body
end
```

### Prepare a request without sending it

```lua
local fetchdef, err = client:prepare({
  path = "/api/resource/{id}",
  method = "DELETE",
  params = { id = "example" },
})
if err then error(err) end

print(fetchdef["url"])
print(fetchdef["method"])
print(fetchdef["headers"])
```

### Use test mode

Create a mock client for unit testing — no server required:

```lua
local client = sdk.test()

local result, err = client:CalendarAdmin():list()
-- result is an array of entities, one per mock record; err is set on failure
```

### Use a custom fetch function

Replace the HTTP transport with your own function:

```lua
local function mock_fetch(url, init)
  return {
    status = 200,
    statusText = "OK",
    headers = {},
    json = function()
      return { id = "mock01" }
    end,
  }, nil
end

local client = sdk.new({
  base = "http://localhost:8080",
  system = {
    fetch = mock_fetch,
  },
})
```

### Run live tests

Create a `.env.local` file at the project root:

```
LUMA_TEST_LIVE=TRUE
LUMA_APIKEY=<your-key>
```

Then run:

```bash
cd lua && busted test/
```


## Reference

### LumaSDK

```lua
local sdk = require("luma_sdk")
local client = sdk.new(options)
```

Creates a new SDK client.

| Option | Type | Description |
| --- | --- | --- |
| `apikey` | `string` | API key for authentication. |
| `base` | `string` | Base URL of the API server. |
| `prefix` | `string` | URL path prefix prepended to all requests. |
| `suffix` | `string` | URL path suffix appended to all requests. |
| `feature` | `table` | Feature activation flags. |
| `extend` | `table` | Additional Feature instances to load. |
| `system` | `table` | System overrides (e.g. custom `fetch` function). |

### test

```lua
local client = sdk.test(testopts, sdkopts)
```

Creates a test-mode client with mock transport. Both arguments may be `nil`.

### LumaSDK methods

| Method | Signature | Description |
| --- | --- | --- |
| `options_map` | `() -> table` | Deep copy of current SDK options. |
| `get_utility` | `() -> Utility` | Copy of the SDK utility object. |
| `prepare` | `(fetchargs) -> table, err` | Build an HTTP request definition without sending. |
| `direct` | `(fetchargs) -> table, err` | Build and send an HTTP request. |
| `Calendar` | `(data) -> CalendarEntity` | Create a Calendar entity instance. |
| `CalendarAdmin` | `(data) -> CalendarAdminEntity` | Create a CalendarAdmin entity instance. |
| `CalendarCoupon` | `(data) -> CalendarCouponEntity` | Create a CalendarCoupon entity instance. |
| `CalendarEvent` | `(data) -> CalendarEventEntity` | Create a CalendarEvent entity instance. |
| `CalendarEventApproval` | `(data) -> CalendarEventApprovalEntity` | Create a CalendarEventApproval entity instance. |
| `CalendarEventRejection` | `(data) -> CalendarEventRejectionEntity` | Create a CalendarEventRejection entity instance. |
| `Contact` | `(data) -> ContactEntity` | Create a Contact entity instance. |
| `ContactBlock` | `(data) -> ContactBlockEntity` | Create a ContactBlock entity instance. |
| `ContactRestore` | `(data) -> ContactRestoreEntity` | Create a ContactRestore entity instance. |
| `ContactTag` | `(data) -> ContactTagEntity` | Create a ContactTag entity instance. |
| `ContactTagAssignment` | `(data) -> ContactTagAssignmentEntity` | Create a ContactTagAssignment entity instance. |
| `CoverImage` | `(data) -> CoverImageEntity` | Create a CoverImage entity instance. |
| `EntityLookup` | `(data) -> EntityLookupEntity` | Create an EntityLookup entity instance. |
| `Event` | `(data) -> EventEntity` | Create an Event entity instance. |
| `EventBlast` | `(data) -> EventBlastEntity` | Create an EventBlast entity instance. |
| `EventCancelRequest` | `(data) -> EventCancelRequestEntity` | Create an EventCancelRequest entity instance. |
| `EventCoupon` | `(data) -> EventCouponEntity` | Create an EventCoupon entity instance. |
| `EventTag` | `(data) -> EventTagEntity` | Create an EventTag entity instance. |
| `EventTagAssignment` | `(data) -> EventTagAssignmentEntity` | Create an EventTagAssignment entity instance. |
| `Guest` | `(data) -> GuestEntity` | Create a Guest entity instance. |
| `GuestInvite` | `(data) -> GuestInviteEntity` | Create a GuestInvite entity instance. |
| `GuestTicket` | `(data) -> GuestTicketEntity` | Create a GuestTicket entity instance. |
| `Host` | `(data) -> HostEntity` | Create a Host entity instance. |
| `ImageUpload` | `(data) -> ImageUploadEntity` | Create an ImageUpload entity instance. |
| `Member` | `(data) -> MemberEntity` | Create a Member entity instance. |
| `MembershipTier` | `(data) -> MembershipTierEntity` | Create a MembershipTier entity instance. |
| `OrganizationAdmin` | `(data) -> OrganizationAdminEntity` | Create an OrganizationAdmin entity instance. |
| `OrganizationCalendar` | `(data) -> OrganizationCalendarEntity` | Create an OrganizationCalendar entity instance. |
| `OrganizationEvent` | `(data) -> OrganizationEventEntity` | Create an OrganizationEvent entity instance. |
| `OrganizationEventTransfer` | `(data) -> OrganizationEventTransferEntity` | Create an OrganizationEventTransfer entity instance. |
| `Place` | `(data) -> PlaceEntity` | Create a Place entity instance. |
| `TicketType` | `(data) -> TicketTypeEntity` | Create a TicketType entity instance. |
| `User` | `(data) -> UserEntity` | Create an User entity instance. |
| `Webhook` | `(data) -> WebhookEntity` | Create a Webhook entity instance. |

### Entity interface

All entities share the same interface.

| Method | Signature | Description |
| --- | --- | --- |
| `load` | `(reqmatch, ctrl) -> any, err` | Load a single entity by match criteria, and return it. |
| `list` | `(reqmatch, ctrl) -> any, err` | List entities matching the criteria, one per record. |
| `create` | `(reqdata, ctrl) -> any, err` | Create a new entity, and return it. |
| `update` | `(reqdata, ctrl) -> any, err` | Update an existing entity, and return it. |
| `remove` | `(reqmatch, ctrl) -> any, err` | Remove an entity, and return it marked as deleted. |
| `data_get` | `() -> table` | Get entity data. |
| `data_set` | `(data)` | Set entity data. |
| `match_get` | `() -> table` | Get entity match criteria. |
| `match_set` | `(match)` | Set entity match criteria. |
| `make` | `() -> Entity` | Create a new instance with the same options. |
| `get_name` | `() -> string` | Return the entity name. |

### Result shape

Entity operations return `(value, err)`. The `value` is the entity
itself — there is no wrapper:

| Operation | `value` |
| --- | --- |
| `load` / `create` / `update` / `remove` | the entity, whose `data_get()` reads its record (a `table`) |
| `list` | an array (`table`) of entities, one per record |

Check `err` first (it is non-`nil` on failure), then use `value`:

    local calendar, err = client:Calendar():load({ id = "example_id" })
    if err then error(err) end
    -- calendar is the loaded entity

Only `direct()` returns a response envelope — a `table` with `ok`,
`status`, `headers`, and `data` keys.

### Entities

#### Calendar

| Field | Description |
| --- | --- |
| `avatar_url` | Specify an image that has been uploaded to the Luma CDN. |
| `calendar_id` | Calendar ID, this usually starts with cal-. |
| `coordinate` | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` |  |
| `description` | Short description of the calendar. |
| `id` |  |
| `instagram_handle` | Instagram handle or profile URL (e.g. |
| `is_personal` |  |
| `launch_status` | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | LinkedIn path, e.g. |
| `location` | City the calendar is based in (e.g. |
| `name` | Name of the calendar. |
| `slug` | URL slug for the calendar page (e.g. |
| `social_image_url` |  |
| `tiktok_handle` | TikTok handle or profile URL (e.g. |
| `tint_color` | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | X (Twitter) handle or profile URL (e.g. |
| `url` |  |
| `website` | Website URL. |
| `youtube_handle` | YouTube handle or channel URL (e.g. |

Operations: Load, Update.

API path: `/v1/calendars/get`

#### CalendarAdmin

| Field | Description |
| --- | --- |
| `avatar_url` |  |
| `email` |  |
| `emails` | Emails of the people to make admins. |
| `entries` | All of the calendar's admins after the add. |
| `first_name` |  |
| `id` |  |
| `last_name` |  |
| `name` |  |

Operations: Create, List.

API path: `/v1/calendars/admins/add`

#### CalendarCoupon

| Field | Description |
| --- | --- |
| `cents_off` |  |
| `code` | This code is case insensitive. |
| `currency` |  |
| `discount` |  |
| `event_ticket_type_id` | The ticket type this coupon is restricted to, if any. |
| `id` |  |
| `percent_off` |  |
| `remaining_count` | Number of times the coupon can be used. |
| `valid_end_at` |  |
| `valid_start_at` |  |

Operations: Create, List, Update.

API path: `/v1/calendars/coupons/create`

#### CalendarEvent

| Field | Description |
| --- | --- |
| `id` |  |
| `status` |  |
| `submitted_by` | The user who submitted or added this event to the calendar. |
| `tags` |  |

Operations: Create, List, Load.

API path: `/v1/calendars/events/add`

#### CalendarEventApproval

| Field | Description |
| --- | --- |
| `calendar_event_id` | Calendar event ID (starts with `calev-`). |

Operations: Create.

API path: `/v1/calendars/events/approve`

#### CalendarEventRejection

| Field | Description |
| --- | --- |
| `calendar_event_id` | Calendar event ID (starts with `calev-`). |
| `message` | Optional message to email the submitter explaining the rejection. |
| `notify_submitter` | Email the submitter that their event wasn’t included. |

Operations: Create.

API path: `/v1/calendars/events/reject`

#### Contact

| Field | Description |
| --- | --- |
| `avatar_url` |  |
| `contacts` | Information about the contacts you want to import. |
| `created_at` | ISO 8601 Datetime. |
| `email` |  |
| `event_approved_count` |  |
| `event_checked_in_count` |  |
| `first_name` |  |
| `id` |  |
| `last_name` |  |
| `membership` |  |
| `name` |  |
| `revenue_usd_cents` |  |
| `tags` | Tag IDs or tag names to apply to the contacts. |
| `user_id` |  |

Operations: Create, List, Remove.

API path: `/v1/calendars/contacts/import`

#### ContactBlock

| Field | Description |
| --- | --- |
| `contact_id` | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | Email of the contact. |

Operations: Create.

API path: `/v1/calendars/contacts/block`

#### ContactRestore

| Field | Description |
| --- | --- |
| `contact_id` | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | Email of the contact. |

Operations: Create.

API path: `/v1/calendars/contacts/restore`

#### ContactTag

| Field | Description |
| --- | --- |
| `color` |  |
| `id` | Tag ID, this usually starts with tag- |
| `name` |  |
| `tag_id` | Tag ID, this usually starts with tag- |

Operations: Create, List, Remove, Update.

API path: `/v1/calendars/contact-tags/create`

#### ContactTagAssignment

| Field | Description |
| --- | --- |
| `applied_count` | Number of contacts the tag was successfully applied to |
| `emails` | Array of email addresses to apply the tag to |
| `skipped_count` | Number of users skipped because they are not calendar contacts |
| `tag` | Tag ID (e.g., 'tag-123') or tag name |
| `user_ids` | Array of user IDs to apply the tag to |

Operations: Create, Remove.

API path: `/v1/calendars/contact-tags/apply`

#### CoverImage

| Field | Description |
| --- | --- |
| `colors` | Dominant colors of the image as hex strings. |
| `description` |  |
| `id` |  |
| `image_url` | Pass this as `cover_url` when creating or updating an event. |
| `tags` |  |

Operations: List.

API path: `/v1/images/search`

#### EntityLookup

| Field | Description |
| --- | --- |

Operations: Load.

API path: `/v1/entities/lookup`

#### Event

| Field | Description |
| --- | --- |
| `can_register_for_multiple_tickets` | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `confirmation_email_md` | Your message in the confirmation email, sent when a registration is confirmed, including when you approve a guest. |
| `cover_url` | Specify an image that has been uploaded to the Luma CDN. |
| `create_meeting` | Create a new Zoom meeting or Google Meet with the Zoom or Google account the user has connected to Luma, and use its join link as the event's `meeting_url`. |
| `declined_email_md` | Your message in the email sent when you decline a guest's registration. |
| `description_md` | Format your text with Markdown. |
| `end_at` | ISO 8601 Datetime. |
| `event_id` | Event ID, this usually starts with evt- |
| `feedback_email` | Settings for the post-event feedback email sent to guests. |
| `font` | Font for the event name and headings on the event page. |
| `geo_address_json` | In-person location. |
| `id` |  |
| `location_visibility` | Set to `guests-only` to hide the precise location from people who haven't been approved — they'll see only the city and approximate area. |
| `max_capacity` | Once an event hits the max capacity, the event will be marked as sold out and registration will automatically be closed. |
| `meeting_url` | Join link for online events (Zoom, Google Meet, etc.). |
| `name` |  |
| `name_requirement` | How to collect guest names: `full-name` uses a single field; `first-last` uses separate first and last name fields. |
| `pending_approval_email_md` | Your message in the email sent to guests awaiting approval or joining the waitlist. |
| `phone_number_requirement` |  |
| `registration_open` | Whether to accept registrations. |
| `registration_questions` |  |
| `reminders_disabled` | By default, Luma will send reminders before the event. |
| `show_guest_list` | When the guest list is shown, approved guests will be able to see who else is going to the event. |
| `slug` | The URL slug for the event. |
| `start_at` | ISO 8601 Datetime. |
| `suppress_email` | If true, Luma will not email guests when updating the event name, time, or location. |
| `suppress_notifications` | Use `suppress_email` instead. |
| `tax_config` | Tax added on top of ticket prices for this event only, overriding the calendar’s tax setting. |
| `theme` | Theme for the event page. |
| `ticket_types` | Ticket types to create the event with. |
| `timezone` | IANA Timezone, e.g. |
| `tint_color` | Accent color for the event page, as a 3 or 6-digit hex code like `#bb2dc7`. |
| `visibility` |  |
| `waitlist_status` | `enabled` if the event has a waitlist. |

Operations: Create, Load, Remove, Update.

API path: `/v1/events/create`

#### EventBlast

| Field | Description |
| --- | --- |
| `blast_id` | Blast ID, this usually starts with ep- |
| `can_edit` |  |
| `can_reschedule` | True until the blast is sent. |
| `content_md` | The message, in markdown. |
| `email_open_count` |  |
| `event_id` | Event ID, this usually starts with evt- |
| `id` |  |
| `recipient_count` | Guests emailed. |
| `recipient_groups` | Who gets the blast. |
| `scheduled_for` | ISO 8601 Datetime. |
| `sender` |  |
| `sent_at` |  |
| `status` | `scheduled` until the send finishes, then `sent`. |
| `subject` | Email subject line. |

Operations: Create, List, Load, Remove, Update.

API path: `/v1/events/blasts/create`

#### EventCancelRequest

| Field | Description |
| --- | --- |
| `cancellation_token` | A short-lived token to confirm the cancellation. |
| `event_id` | Event ID, this usually starts with evt- |
| `guest_count` | The number of approved guests for this event. |
| `is_paid` | Whether the event has paid guests. |

Operations: Create.

API path: `/v1/events/cancel/request`

#### EventCoupon

| Field | Description |
| --- | --- |
| `cents_off` |  |
| `code` | This code is case insensitive. |
| `currency` |  |
| `discount` |  |
| `event_id` | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | The ticket type this coupon is restricted to, if any. |
| `id` |  |
| `percent_off` |  |
| `remaining_count` | Number of times the coupon can be used. |
| `valid_end_at` |  |
| `valid_start_at` |  |

Operations: Create, List, Update.

API path: `/v1/events/coupons/create`

#### EventTag

| Field | Description |
| --- | --- |
| `color` |  |
| `id` | Tag ID, this usually starts with tag- |
| `name` |  |
| `tag_id` | Tag ID, this usually starts with tag- |

Operations: Create, List, Remove, Update.

API path: `/v1/calendars/event-tags/create`

#### EventTagAssignment

| Field | Description |
| --- | --- |
| `applied_count` | Number of events the tag was successfully applied to |
| `event_ids` | Array of event IDs to apply the tag to |
| `skipped_count` | Number of events skipped because they are not on this calendar |
| `tag` | Tag ID (e.g., 'tag-123') or tag name |

Operations: Create, Remove.

API path: `/v1/calendars/event-tags/apply`

#### Guest

| Field | Description |
| --- | --- |
| `approval_status` | Optional. |
| `attribution_params` | Marketing parameters captured from the URL when the guest registered: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and ad click IDs such as `gclid` or `fbclid`. |
| `check_in_qr_code` |  |
| `eth_address` |  |
| `event_id` | Event ID, this usually starts with evt- |
| `event_ticket_orders` | Detailed ticket orders for this guest. |
| `event_tickets` |  |
| `guest_id` | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `guests` |  |
| `id` |  |
| `invited_at` | When the guest was invited to the event. |
| `joined_at` | When the guest first clicked the virtual join link (luma.com/join/...). |
| `message` | Optional. |
| `phone_number` |  |
| `registered_at` | When the guest registered for the event. |
| `registration_answers` |  |
| `send_email` | Optional. |
| `should_refund` | If you are moving a guest who has paid to `declined`, `waitlist`, or `pending_approval`, should we refund their payment? |
| `skipped` | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |
| `solana_address` |  |
| `status` |  |
| `ticket` | Optional. |
| `tickets` | Optional. |
| `user_email` |  |
| `user_first_name` |  |
| `user_id` |  |
| `user_last_name` |  |
| `user_name` |  |
| `utm_source` | The UTM source parameter captured when the guest registered (from the `?utm_source=` query parameter). |

Operations: Create, List, Load, Update.

API path: `/v1/events/guests/add`

#### GuestInvite

| Field | Description |
| --- | --- |
| `event_id` | Event ID, this usually starts with evt- |
| `guests` | Information about the guests you want to invite to the event. |
| `message` | Personalize the message that will be included in the invite. |
| `skipped` | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |

Operations: Create.

API path: `/v1/events/guests/send-invites`

#### GuestTicket

| Field | Description |
| --- | --- |
| `event_id` | Event ID, this usually starts with evt- |
| `guest_id` | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `refunds` | Refunds issued for the removed tickets, one per ticket order. |
| `send_email` | Optional. |
| `should_refund` | Optional. |
| `ticket_ids_to_remove` | Existing ticket IDs to invalidate. |
| `tickets_to_add` | Complimentary tickets to grant. |

Operations: Update.

API path: `/v1/events/guests/update-tickets`

#### Host

| Field | Description |
| --- | --- |
| `access_level` | Defaults to manager. |
| `email` | Email of the host to update. |
| `event_id` | Event ID, this usually starts with evt- |
| `is_visible` | Whether the host is shown on the event page. |
| `name` | Name of the host you are adding. |

Operations: Create, Remove, Update.

API path: `/v1/events/hosts/add`

#### ImageUpload

| Field | Description |
| --- | --- |
| `content_type` |  |
| `file_url` |  |
| `upload_url` | You'll upload your image here using a PUT request. |

Operations: Create.

API path: `/v1/images/create-upload-url`

#### Member

| Field | Description |
| --- | --- |
| `email` |  |
| `membership_id` |  |
| `membership_tier_id` |  |
| `registration_answers` |  |
| `skip_payment` | Set to true for paid tiers when handling payment externally. |
| `status` |  |
| `user_id` | User ID (e.g., 'usr-xxx') or email address |

Operations: Create, Update.

API path: `/v1/memberships/members/add`

#### MembershipTier

| Field | Description |
| --- | --- |
| `access_info` |  |
| `description` |  |
| `id` |  |
| `is_hidden` | Hidden tiers aren't shown on the calendar page and can't be joined by visitors, but members can still be added via the API. |
| `name` |  |
| `registration_questions` | Questions members answer when joining this tier. |
| `tint_color` | A hex color like '#bb2dc7'. |

Operations: List.

API path: `/v1/memberships/tiers/list`

#### OrganizationAdmin

| Field | Description |
| --- | --- |
| `api_id` | Use `id` instead. |
| `avatar_url` |  |
| `email` |  |
| `first_name` |  |
| `id` |  |
| `last_name` |  |
| `name` |  |

Operations: List.

API path: `/v1/organizations/admins/list`

#### OrganizationCalendar

| Field | Description |
| --- | --- |
| `avatar_url` | Specify an image that has been uploaded to the Luma CDN. |
| `coordinate` | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` |  |
| `description` | Short description of the calendar. |
| `id` |  |
| `instagram_handle` | Instagram handle or profile URL (e.g. |
| `is_personal` |  |
| `launch_status` | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | LinkedIn path, e.g. |
| `location` | City the calendar is based in (e.g. |
| `name` | Name of the calendar. |
| `slug` | URL slug for the calendar page (e.g. |
| `social_image_url` |  |
| `tiktok_handle` | TikTok handle or profile URL (e.g. |
| `tint_color` | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | X (Twitter) handle or profile URL (e.g. |
| `url` |  |
| `website` | Website URL. |
| `youtube_handle` | YouTube handle or channel URL (e.g. |

Operations: Create, List.

API path: `/v2/organizations/calendars/create`

#### OrganizationEvent

| Field | Description |
| --- | --- |
| `api_id` | Use `id` instead. |
| `calendar_api_id` | Use `calendar_id` instead. |
| `calendar_id` |  |
| `can_register_for_multiple_tickets` | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `coordinate` | Latitude and longitude of the event location. |
| `cover_url` |  |
| `created_at` | ISO 8601 Datetime. |
| `display_price` | The starting ticket price shown on the event card. |
| `duration_interval` | ISO 8601 Duration. |
| `end_at` | ISO 8601 Datetime. |
| `feedback_email` | Settings for the post-event feedback email sent to guests. |
| `geo_address_json` |  |
| `geo_latitude` | Use `coordinate.latitude` instead. |
| `geo_longitude` | Use `coordinate.longitude` instead. |
| `id` |  |
| `location_type` | `offline` for in-person events. |
| `location_visibility` | Whether the event's address is shown to everyone or only to approved guests. |
| `managing_calendars` | Calendars with manage access to this event, with the event's status on each. |
| `max_capacity` | The maximum number of approved tickets allowed across all ticket types, as configured by the host. |
| `meeting_url` |  |
| `name` |  |
| `platform` |  |
| `registration_open` | Whether the host is accepting registrations. |
| `registration_questions` |  |
| `require_approval` | `true` if registering requires host approval — i.e. |
| `spots_remaining` | Spots left before the event hits its max capacity. |
| `start_at` | ISO 8601 Datetime. |
| `timezone` | IANA Timezone, e.g. |
| `url` |  |
| `user_api_id` | Use `user_id` instead. |
| `user_id` |  |
| `visibility` |  |
| `waitlist_status` | `enabled` if the event has a waitlist. |
| `zoom_meeting_url` | Use `meeting_url` instead. |

Operations: List.

API path: `/v1/organizations/events/list`

#### OrganizationEventTransfer

| Field | Description |
| --- | --- |
| `calendar_id` | Destination calendar ID, this usually starts with cal-. |
| `event_id` | Event ID, this usually starts with evt- |

Operations: Create.

API path: `/v1/organizations/events/transfer-calendar`

#### Place

| Field | Description |
| --- | --- |
| `coordinate` |  |
| `full_address` |  |
| `name` |  |
| `place_id` | Google Maps Place ID. |

Operations: List.

API path: `/v1/places/search`

#### TicketType

| Field | Description |
| --- | --- |
| `cents` | Price in the currency's minor unit (e.g. |
| `currency` | ISO 4217 currency code like `usd`. |
| `description` |  |
| `event_id` | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | Ticket type ID, this usually starts with ttype- |
| `id` |  |
| `is_flexible` | Pay-what-you-want pricing: guests choose an amount of at least `min_cents`. |
| `is_hidden` |  |
| `max_capacity` |  |
| `min_cents` | Minimum amount for pay-what-you-want pricing, in the currency's minor unit. |
| `name` |  |
| `require_approval` |  |
| `type` |  |
| `valid_end_at` |  |
| `valid_start_at` |  |

Operations: Create, List, Load, Remove, Update.

API path: `/v1/events/ticket-types/create`

#### User

| Field | Description |
| --- | --- |
| `avatar_url` |  |
| `email` |  |
| `first_name` |  |
| `id` |  |
| `last_name` |  |
| `name` |  |

Operations: Load.

API path: `/v1/users/get-self`

#### Webhook

| Field | Description |
| --- | --- |
| `created_at` | ISO 8601 Datetime. |
| `event_types` |  |
| `id` |  |
| `secret` |  |
| `status` |  |
| `url` |  |

Operations: Create, List, Load, Remove, Update.

API path: `/v2/webhooks/create`



## Entities


### Calendar

Create an instance: `local calendar = client:Calendar(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `string|nil` | Specify an image that has been uploaded to the Luma CDN. |
| `calendar_id` | `string` | Calendar ID, this usually starts with cal-. |
| `coordinate` | `any` | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `string|nil` |  |
| `description` | `string|nil` | Short description of the calendar. |
| `id` | `string` |  |
| `instagram_handle` | `string|nil` | Instagram handle or profile URL (e.g. |
| `is_personal` | `boolean` |  |
| `launch_status` | `string` | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `string|nil` | LinkedIn path, e.g. |
| `location` | `any` | City the calendar is based in (e.g. |
| `name` | `string` | Name of the calendar. |
| `slug` | `string|nil` | URL slug for the calendar page (e.g. |
| `social_image_url` | `string|nil` |  |
| `tiktok_handle` | `string|nil` | TikTok handle or profile URL (e.g. |
| `tint_color` | `any` | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `string|nil` | X (Twitter) handle or profile URL (e.g. |
| `url` | `string` |  |
| `website` | `string|nil` | Website URL. |
| `youtube_handle` | `string|nil` | YouTube handle or channel URL (e.g. |

#### Example: Load

```lua
local calendar, err = client:Calendar():load({ id = "calendar_id" })
```


### CalendarAdmin

Create an instance: `local calendar_admin = client:CalendarAdmin(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `string` |  |
| `email` | `string` |  |
| `emails` | `table` | Emails of the people to make admins. |
| `entries` | `table` | All of the calendar's admins after the add. |
| `first_name` | `string|nil` |  |
| `id` | `string` |  |
| `last_name` | `string|nil` |  |
| `name` | `string|nil` |  |

#### Example: List

```lua
local calendar_admins, err = client:CalendarAdmin():list()
```

#### Example: Create

```lua
local calendar_admin, err = client:CalendarAdmin():create({
  avatar_url = "example_avatar_url", -- string
  email = "example_email", -- string
  emails = {}, -- table
  entries = {}, -- table
  first_name = "example_first_name", -- string|nil
  id = "example_id", -- string
  last_name = "example_last_name", -- string|nil
  name = "example_name", -- string|nil
})
```


### CalendarCoupon

Create an instance: `local calendar_coupon = client:CalendarCoupon(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cents_off` | `number|nil` |  |
| `code` | `string` | This code is case insensitive. |
| `currency` | `any` |  |
| `discount` | `any` |  |
| `event_ticket_type_id` | `string|nil` | The ticket type this coupon is restricted to, if any. |
| `id` | `string` |  |
| `percent_off` | `number|nil` |  |
| `remaining_count` | `number` | Number of times the coupon can be used. |
| `valid_end_at` | `any` |  |
| `valid_start_at` | `any` |  |

#### Example: List

```lua
local calendar_coupons, err = client:CalendarCoupon():list()
```

#### Example: Create

```lua
local calendar_coupon, err = client:CalendarCoupon():create({
  cents_off = 1, -- number|nil
  code = "example_code", -- string
  currency = "example_currency", -- any
  discount = "example_discount", -- any
  id = "example_id", -- string
  percent_off = 1, -- number|nil
  remaining_count = 1, -- number
  valid_end_at = "example_valid_end_at", -- any
  valid_start_at = "example_valid_start_at", -- any
})
```


### CalendarEvent

Create an instance: `local calendar_event = client:CalendarEvent(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` |  |
| `status` | `string` |  |
| `submitted_by` | `any` | The user who submitted or added this event to the calendar. |
| `tags` | `table` |  |

#### Example: Load

```lua
local calendar_event, err = client:CalendarEvent():load()
```

#### Example: List

```lua
local calendar_events, err = client:CalendarEvent():list()
```

#### Example: Create

```lua
local calendar_event, err = client:CalendarEvent():create({
  id = "example_id", -- string
  status = "example_status", -- string
  submitted_by = "example_submitted_by", -- any
  tags = {}, -- table
})
```


### CalendarEventApproval

Create an instance: `local calendar_event_approval = client:CalendarEventApproval(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `calendar_event_id` | `string` | Calendar event ID (starts with `calev-`). |

#### Example: Create

```lua
local calendar_event_approval, err = client:CalendarEventApproval():create({
  calendar_event_id = "example_calendar_event_id", -- string
})
```


### CalendarEventRejection

Create an instance: `local calendar_event_rejection = client:CalendarEventRejection(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `calendar_event_id` | `string` | Calendar event ID (starts with `calev-`). |
| `message` | `string` | Optional message to email the submitter explaining the rejection. |
| `notify_submitter` | `boolean` | Email the submitter that their event wasn’t included. |

#### Example: Create

```lua
local calendar_event_rejection, err = client:CalendarEventRejection():create({
  calendar_event_id = "example_calendar_event_id", -- string
})
```


### Contact

Create an instance: `local contact = client:Contact(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `string` |  |
| `contacts` | `table` | Information about the contacts you want to import. |
| `created_at` | `string` | ISO 8601 Datetime. |
| `email` | `string` |  |
| `event_approved_count` | `number` |  |
| `event_checked_in_count` | `number` |  |
| `first_name` | `string|nil` |  |
| `id` | `string` |  |
| `last_name` | `string|nil` |  |
| `membership` | `any` |  |
| `name` | `string|nil` |  |
| `revenue_usd_cents` | `number` |  |
| `tags` | `any` | Tag IDs or tag names to apply to the contacts. |
| `user_id` | `string` |  |

#### Example: List

```lua
local contacts, err = client:Contact():list()
```

#### Example: Create

```lua
local contact, err = client:Contact():create({
  avatar_url = "example_avatar_url", -- string
  contacts = {}, -- table
  created_at = "example_created_at", -- string
  email = "example_email", -- string
  event_approved_count = 1, -- number
  event_checked_in_count = 1, -- number
  first_name = "example_first_name", -- string|nil
  id = "example_id", -- string
  last_name = "example_last_name", -- string|nil
  membership = "example_membership", -- any
  name = "example_name", -- string|nil
  revenue_usd_cents = 1, -- number
  user_id = "example_user_id", -- string
})
```


### ContactBlock

Create an instance: `local contact_block = client:ContactBlock(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `contact_id` | `string` | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | `string` | Email of the contact. |

#### Example: Create

```lua
local contact_block, err = client:ContactBlock():create({
})
```


### ContactRestore

Create an instance: `local contact_restore = client:ContactRestore(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `contact_id` | `string` | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | `string` | Email of the contact. |

#### Example: Create

```lua
local contact_restore, err = client:ContactRestore():create({
})
```


### ContactTag

Create an instance: `local contact_tag = client:ContactTag(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `color` | `any` |  |
| `id` | `string` | Tag ID, this usually starts with tag- |
| `name` | `string` |  |
| `tag_id` | `string` | Tag ID, this usually starts with tag- |

#### Example: List

```lua
local contact_tags, err = client:ContactTag():list()
```

#### Example: Create

```lua
local contact_tag, err = client:ContactTag():create({
  id = "example_id", -- string
  name = "example_name", -- string
  tag_id = "example_tag_id", -- string
})
```


### ContactTagAssignment

Create an instance: `local contact_tag_assignment = client:ContactTagAssignment(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `applied_count` | `number` | Number of contacts the tag was successfully applied to |
| `emails` | `table` | Array of email addresses to apply the tag to |
| `skipped_count` | `number` | Number of users skipped because they are not calendar contacts |
| `tag` | `string` | Tag ID (e.g., 'tag-123') or tag name |
| `user_ids` | `table` | Array of user IDs to apply the tag to |

#### Example: Create

```lua
local contact_tag_assignment, err = client:ContactTagAssignment():create({
  applied_count = 1, -- number
  skipped_count = 1, -- number
  tag = "example_tag", -- string
})
```


### CoverImage

Create an instance: `local cover_image = client:CoverImage(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `colors` | `any` | Dominant colors of the image as hex strings. |
| `description` | `string|nil` |  |
| `id` | `string` |  |
| `image_url` | `string` | Pass this as `cover_url` when creating or updating an event. |
| `tags` | `table` |  |

#### Example: List

```lua
local cover_images, err = client:CoverImage():list({ query = "example" })
```


### EntityLookup

Create an instance: `local entity_lookup = client:EntityLookup(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Example: Load

```lua
local entity_lookup, err = client:EntityLookup():load({ slug = "slug" })
```


### Event

Create an instance: `local event = client:Event(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `can_register_for_multiple_tickets` | `boolean` | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `confirmation_email_md` | `string` | Your message in the confirmation email, sent when a registration is confirmed, including when you approve a guest. |
| `cover_url` | `string` | Specify an image that has been uploaded to the Luma CDN. |
| `create_meeting` | `string` | Create a new Zoom meeting or Google Meet with the Zoom or Google account the user has connected to Luma, and use its join link as the event's `meeting_url`. |
| `declined_email_md` | `string` | Your message in the email sent when you decline a guest's registration. |
| `description_md` | `string` | Format your text with Markdown. |
| `end_at` | `string` | ISO 8601 Datetime. |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `feedback_email` | `table` | Settings for the post-event feedback email sent to guests. |
| `font` | `any` | Font for the event name and headings on the event page. |
| `geo_address_json` | `any` | In-person location. |
| `id` | `string` |  |
| `location_visibility` | `string` | Set to `guests-only` to hide the precise location from people who haven't been approved — they'll see only the city and approximate area. |
| `max_capacity` | `number|nil` | Once an event hits the max capacity, the event will be marked as sold out and registration will automatically be closed. |
| `meeting_url` | `string` | Join link for online events (Zoom, Google Meet, etc.). |
| `name` | `string` |  |
| `name_requirement` | `string` | How to collect guest names: `full-name` uses a single field; `first-last` uses separate first and last name fields. |
| `pending_approval_email_md` | `string` | Your message in the email sent to guests awaiting approval or joining the waitlist. |
| `phone_number_requirement` | `any` |  |
| `registration_open` | `boolean` | Whether to accept registrations. |
| `registration_questions` | `table` |  |
| `reminders_disabled` | `boolean` | By default, Luma will send reminders before the event. |
| `show_guest_list` | `boolean` | When the guest list is shown, approved guests will be able to see who else is going to the event. |
| `slug` | `string` | The URL slug for the event. |
| `start_at` | `string` | ISO 8601 Datetime. |
| `suppress_email` | `boolean` | If true, Luma will not email guests when updating the event name, time, or location. |
| `suppress_notifications` | `boolean` | Use `suppress_email` instead. |
| `tax_config` | `any` | Tax added on top of ticket prices for this event only, overriding the calendar’s tax setting. |
| `theme` | `string` | Theme for the event page. |
| `ticket_types` | `table` | Ticket types to create the event with. |
| `timezone` | `string` | IANA Timezone, e.g. |
| `tint_color` | `string` | Accent color for the event page, as a 3 or 6-digit hex code like `#bb2dc7`. |
| `visibility` | `string` |  |
| `waitlist_status` | `string` | `enabled` if the event has a waitlist. |

#### Example: Load

```lua
local event, err = client:Event():load({ event_id = "event_id" })
```

#### Example: Create

```lua
local event, err = client:Event():create({
  event_id = "example_event_id", -- string
  feedback_email = {}, -- table
  id = "example_id", -- string
  name = "example_name", -- string
  start_at = "example_start_at", -- string
  timezone = "example_timezone", -- string
})
```


### EventBlast

Create an instance: `local event_blast = client:EventBlast(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `blast_id` | `string` | Blast ID, this usually starts with ep- |
| `can_edit` | `boolean` |  |
| `can_reschedule` | `boolean` | True until the blast is sent. |
| `content_md` | `string` | The message, in markdown. |
| `email_open_count` | `number` |  |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `id` | `string` |  |
| `recipient_count` | `number` | Guests emailed. |
| `recipient_groups` | `table` | Who gets the blast. |
| `scheduled_for` | `string` | ISO 8601 Datetime. |
| `sender` | `table` |  |
| `sent_at` | `any` |  |
| `status` | `string` | `scheduled` until the send finishes, then `sent`. |
| `subject` | `string|nil` | Email subject line. |

#### Example: Load

```lua
local event_blast, err = client:EventBlast():load({ blast_id = "blast_id" })
```

#### Example: List

```lua
local event_blasts, err = client:EventBlast():list({ event_id = "example" })
```

#### Example: Create

```lua
local event_blast, err = client:EventBlast():create({
  blast_id = "example_blast_id", -- string
  can_edit = true, -- boolean
  can_reschedule = true, -- boolean
  content_md = "example_content_md", -- string
  email_open_count = 1, -- number
  event_id = "example_event_id", -- string
  id = "example_id", -- string
  recipient_count = 1, -- number
  recipient_groups = {}, -- table
  scheduled_for = "example_scheduled_for", -- string
  sender = {}, -- table
  sent_at = "example_sent_at", -- any
  status = "example_status", -- string
  subject = "example_subject", -- string|nil
})
```


### EventCancelRequest

Create an instance: `local event_cancel_request = client:EventCancelRequest(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cancellation_token` | `string` | A short-lived token to confirm the cancellation. |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `guest_count` | `number` | The number of approved guests for this event. |
| `is_paid` | `boolean` | Whether the event has paid guests. |

#### Example: Create

```lua
local event_cancel_request, err = client:EventCancelRequest():create({
  cancellation_token = "example_cancellation_token", -- string
  event_id = "example_event_id", -- string
  guest_count = 1, -- number
  is_paid = true, -- boolean
})
```


### EventCoupon

Create an instance: `local event_coupon = client:EventCoupon(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cents_off` | `number|nil` |  |
| `code` | `string` | This code is case insensitive. |
| `currency` | `any` |  |
| `discount` | `any` |  |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `string|nil` | The ticket type this coupon is restricted to, if any. |
| `id` | `string` |  |
| `percent_off` | `number|nil` |  |
| `remaining_count` | `number` | Number of times the coupon can be used. |
| `valid_end_at` | `any` |  |
| `valid_start_at` | `any` |  |

#### Example: List

```lua
local event_coupons, err = client:EventCoupon():list({ event_id = "example" })
```

#### Example: Create

```lua
local event_coupon, err = client:EventCoupon():create({
  cents_off = 1, -- number|nil
  code = "example_code", -- string
  currency = "example_currency", -- any
  discount = "example_discount", -- any
  event_id = "example_event_id", -- string
  id = "example_id", -- string
  percent_off = 1, -- number|nil
  remaining_count = 1, -- number
  valid_end_at = "example_valid_end_at", -- any
  valid_start_at = "example_valid_start_at", -- any
})
```


### EventTag

Create an instance: `local event_tag = client:EventTag(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `color` | `any` |  |
| `id` | `string` | Tag ID, this usually starts with tag- |
| `name` | `string` |  |
| `tag_id` | `string` | Tag ID, this usually starts with tag- |

#### Example: List

```lua
local event_tags, err = client:EventTag():list()
```

#### Example: Create

```lua
local event_tag, err = client:EventTag():create({
  id = "example_id", -- string
  name = "example_name", -- string
  tag_id = "example_tag_id", -- string
})
```


### EventTagAssignment

Create an instance: `local event_tag_assignment = client:EventTagAssignment(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `applied_count` | `number` | Number of events the tag was successfully applied to |
| `event_ids` | `table` | Array of event IDs to apply the tag to |
| `skipped_count` | `number` | Number of events skipped because they are not on this calendar |
| `tag` | `string` | Tag ID (e.g., 'tag-123') or tag name |

#### Example: Create

```lua
local event_tag_assignment, err = client:EventTagAssignment():create({
  applied_count = 1, -- number
  event_ids = {}, -- table
  skipped_count = 1, -- number
  tag = "example_tag", -- string
})
```


### Guest

Create an instance: `local guest = client:Guest(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `approval_status` | `string` | Optional. |
| `attribution_params` | `any` | Marketing parameters captured from the URL when the guest registered: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and ad click IDs such as `gclid` or `fbclid`. |
| `check_in_qr_code` | `string` |  |
| `eth_address` | `any` |  |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `event_ticket_orders` | `table` | Detailed ticket orders for this guest. |
| `event_tickets` | `table` |  |
| `guest_id` | `string` | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `guests` | `table` |  |
| `id` | `string` |  |
| `invited_at` | `any` | When the guest was invited to the event. |
| `joined_at` | `any` | When the guest first clicked the virtual join link (luma.com/join/...). |
| `message` | `any` | Optional. |
| `phone_number` | `string|nil` |  |
| `registered_at` | `any` | When the guest registered for the event. |
| `registration_answers` | `any` |  |
| `send_email` | `boolean|nil` | Optional. |
| `should_refund` | `boolean` | If you are moving a guest who has paid to `declined`, `waitlist`, or `pending_approval`, should we refund their payment? |
| `skipped` | `table` | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |
| `solana_address` | `any` |  |
| `status` | `string` |  |
| `ticket` | `any` | Optional. |
| `tickets` | `any` | Optional. |
| `user_email` | `string` |  |
| `user_first_name` | `string|nil` |  |
| `user_id` | `string` |  |
| `user_last_name` | `string|nil` |  |
| `user_name` | `string|nil` |  |
| `utm_source` | `string|nil` | The UTM source parameter captured when the guest registered (from the `?utm_source=` query parameter). |

#### Example: Load

```lua
local guest, err = client:Guest():load({ id = "guest_id", event_id = "event_id" })
```

#### Example: List

```lua
local guests, err = client:Guest():list({ event_id = "example" })
```

#### Example: Create

```lua
local guest, err = client:Guest():create({
  approval_status = "example_approval_status", -- string
  attribution_params = "example_attribution_params", -- any
  check_in_qr_code = "example_check_in_qr_code", -- string
  eth_address = "example_eth_address", -- any
  event_id = "example_event_id", -- string
  event_ticket_orders = {}, -- table
  event_tickets = {}, -- table
  guest_id = "example_guest_id", -- string
  guests = {}, -- table
  id = "example_id", -- string
  invited_at = "example_invited_at", -- any
  joined_at = "example_joined_at", -- any
  phone_number = "example_phone_number", -- string|nil
  registered_at = "example_registered_at", -- any
  registration_answers = "example_registration_answers", -- any
  skipped = {}, -- table
  solana_address = "example_solana_address", -- any
  status = "example_status", -- string
  user_email = "example_user_email", -- string
  user_first_name = "example_user_first_name", -- string|nil
  user_id = "example_user_id", -- string
  user_last_name = "example_user_last_name", -- string|nil
  user_name = "example_user_name", -- string|nil
  utm_source = "example_utm_source", -- string|nil
})
```


### GuestInvite

Create an instance: `local guest_invite = client:GuestInvite(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `guests` | `table` | Information about the guests you want to invite to the event. |
| `message` | `any` | Personalize the message that will be included in the invite. |
| `skipped` | `table` | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |

#### Example: Create

```lua
local guest_invite, err = client:GuestInvite():create({
  event_id = "example_event_id", -- string
  guests = {}, -- table
  skipped = {}, -- table
})
```


### GuestTicket

Create an instance: `local guest_ticket = client:GuestTicket(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `guest_id` | `string` | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `refunds` | `table` | Refunds issued for the removed tickets, one per ticket order. |
| `send_email` | `boolean|nil` | Optional. |
| `should_refund` | `boolean|nil` | Optional. |
| `ticket_ids_to_remove` | `table` | Existing ticket IDs to invalidate. |
| `tickets_to_add` | `table` | Complimentary tickets to grant. |


### Host

Create an instance: `local host = client:Host(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `access_level` | `any` | Defaults to manager. |
| `email` | `string` | Email of the host to update. |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `is_visible` | `boolean` | Whether the host is shown on the event page. |
| `name` | `string` | Name of the host you are adding. |

#### Example: Create

```lua
local host, err = client:Host():create({
  email = "example_email", -- string
  event_id = "example_event_id", -- string
})
```


### ImageUpload

Create an instance: `local image_upload = client:ImageUpload(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `content_type` | `any` |  |
| `file_url` | `string` |  |
| `upload_url` | `string` | You'll upload your image here using a PUT request. |

#### Example: Create

```lua
local image_upload, err = client:ImageUpload():create({
  file_url = "example_file_url", -- string
  upload_url = "example_upload_url", -- string
})
```


### Member

Create an instance: `local member = client:Member(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `email` | `string` |  |
| `membership_id` | `string` |  |
| `membership_tier_id` | `string` |  |
| `registration_answers` | `table` |  |
| `skip_payment` | `boolean` | Set to true for paid tiers when handling payment externally. |
| `status` | `string` |  |
| `user_id` | `string` | User ID (e.g., 'usr-xxx') or email address |

#### Example: Create

```lua
local member, err = client:Member():create({
  email = "example_email", -- string
  membership_id = "example_membership_id", -- string
  membership_tier_id = "example_membership_tier_id", -- string
  status = "example_status", -- string
  user_id = "example_user_id", -- string
})
```


### MembershipTier

Create an instance: `local membership_tier = client:MembershipTier(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `access_info` | `any` |  |
| `description` | `string|nil` |  |
| `id` | `string` |  |
| `is_hidden` | `boolean` | Hidden tiers aren't shown on the calendar page and can't be joined by visitors, but members can still be added via the API. |
| `name` | `string` |  |
| `registration_questions` | `table` | Questions members answer when joining this tier. |
| `tint_color` | `string` | A hex color like '#bb2dc7'. |

#### Example: List

```lua
local membership_tiers, err = client:MembershipTier():list()
```


### OrganizationAdmin

Create an instance: `local organization_admin = client:OrganizationAdmin(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `api_id` | `string` | Use `id` instead. |
| `avatar_url` | `string` |  |
| `email` | `string` |  |
| `first_name` | `string|nil` |  |
| `id` | `string` |  |
| `last_name` | `string|nil` |  |
| `name` | `string|nil` |  |

#### Example: List

```lua
local organization_admins, err = client:OrganizationAdmin():list()
```


### OrganizationCalendar

Create an instance: `local organization_calendar = client:OrganizationCalendar(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `string|nil` | Specify an image that has been uploaded to the Luma CDN. |
| `coordinate` | `any` | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `string|nil` |  |
| `description` | `string|nil` | Short description of the calendar. |
| `id` | `string` |  |
| `instagram_handle` | `string|nil` | Instagram handle or profile URL (e.g. |
| `is_personal` | `boolean` |  |
| `launch_status` | `string` | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `string|nil` | LinkedIn path, e.g. |
| `location` | `any` | City the calendar is based in (e.g. |
| `name` | `string` | Name of the calendar. |
| `slug` | `string|nil` | URL slug for the calendar page (e.g. |
| `social_image_url` | `string|nil` |  |
| `tiktok_handle` | `string|nil` | TikTok handle or profile URL (e.g. |
| `tint_color` | `any` | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `string|nil` | X (Twitter) handle or profile URL (e.g. |
| `url` | `string` |  |
| `website` | `string|nil` | Website URL. |
| `youtube_handle` | `string|nil` | YouTube handle or channel URL (e.g. |

#### Example: List

```lua
local organization_calendars, err = client:OrganizationCalendar():list()
```

#### Example: Create

```lua
local organization_calendar, err = client:OrganizationCalendar():create({
  avatar_url = "example_avatar_url", -- string|nil
  coordinate = "example_coordinate", -- any
  cover_image_url = "example_cover_image_url", -- string|nil
  description = "example_description", -- string|nil
  id = "example_id", -- string
  instagram_handle = "example_instagram_handle", -- string|nil
  is_personal = true, -- boolean
  launch_status = "example_launch_status", -- string
  linkedin_handle = "example_linkedin_handle", -- string|nil
  location = "example_location", -- any
  name = "example_name", -- string
  slug = "example_slug", -- string|nil
  social_image_url = "example_social_image_url", -- string|nil
  tiktok_handle = "example_tiktok_handle", -- string|nil
  tint_color = "example_tint_color", -- any
  twitter_handle = "example_twitter_handle", -- string|nil
  url = "example_url", -- string
  website = "example_website", -- string|nil
  youtube_handle = "example_youtube_handle", -- string|nil
})
```


### OrganizationEvent

Create an instance: `local organization_event = client:OrganizationEvent(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `api_id` | `string` | Use `id` instead. |
| `calendar_api_id` | `string` | Use `calendar_id` instead. |
| `calendar_id` | `string` |  |
| `can_register_for_multiple_tickets` | `boolean` | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `coordinate` | `any` | Latitude and longitude of the event location. |
| `cover_url` | `string` |  |
| `created_at` | `string` | ISO 8601 Datetime. |
| `display_price` | `any` | The starting ticket price shown on the event card. |
| `duration_interval` | `string` | ISO 8601 Duration. |
| `end_at` | `string` | ISO 8601 Datetime. |
| `feedback_email` | `table` | Settings for the post-event feedback email sent to guests. |
| `geo_address_json` | `any` |  |
| `geo_latitude` | `string|nil` | Use `coordinate.latitude` instead. |
| `geo_longitude` | `string|nil` | Use `coordinate.longitude` instead. |
| `id` | `string` |  |
| `location_type` | `string` | `offline` for in-person events. |
| `location_visibility` | `string` | Whether the event's address is shown to everyone or only to approved guests. |
| `managing_calendars` | `table` | Calendars with manage access to this event, with the event's status on each. |
| `max_capacity` | `number|nil` | The maximum number of approved tickets allowed across all ticket types, as configured by the host. |
| `meeting_url` | `string|nil` |  |
| `name` | `string` |  |
| `platform` | `string` |  |
| `registration_open` | `boolean` | Whether the host is accepting registrations. |
| `registration_questions` | `table` |  |
| `require_approval` | `boolean` | `true` if registering requires host approval — i.e. |
| `spots_remaining` | `number|nil` | Spots left before the event hits its max capacity. |
| `start_at` | `string` | ISO 8601 Datetime. |
| `timezone` | `string` | IANA Timezone, e.g. |
| `url` | `string` |  |
| `user_api_id` | `string` | Use `user_id` instead. |
| `user_id` | `string` |  |
| `visibility` | `string` |  |
| `waitlist_status` | `string` | `enabled` if the event has a waitlist. |
| `zoom_meeting_url` | `string|nil` | Use `meeting_url` instead. |

#### Example: List

```lua
local organization_events, err = client:OrganizationEvent():list()
```


### OrganizationEventTransfer

Create an instance: `local organization_event_transfer = client:OrganizationEventTransfer(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `calendar_id` | `string` | Destination calendar ID, this usually starts with cal-. |
| `event_id` | `string` | Event ID, this usually starts with evt- |

#### Example: Create

```lua
local organization_event_transfer, err = client:OrganizationEventTransfer():create({
  calendar_id = "example_calendar_id", -- string
  event_id = "example_event_id", -- string
})
```


### Place

Create an instance: `local place = client:Place(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `coordinate` | `any` |  |
| `full_address` | `string|nil` |  |
| `name` | `string|nil` |  |
| `place_id` | `string` | Google Maps Place ID. |

#### Example: List

```lua
local places, err = client:Place():list({ query = "example" })
```


### TicketType

Create an instance: `local ticket_type = client:TicketType(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cents` | `any` | Price in the currency's minor unit (e.g. |
| `currency` | `string|nil` | ISO 4217 currency code like `usd`. |
| `description` | `string` |  |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `string` | Ticket type ID, this usually starts with ttype- |
| `id` | `string` |  |
| `is_flexible` | `boolean` | Pay-what-you-want pricing: guests choose an amount of at least `min_cents`. |
| `is_hidden` | `boolean` |  |
| `max_capacity` | `number|nil` |  |
| `min_cents` | `any` | Minimum amount for pay-what-you-want pricing, in the currency's minor unit. |
| `name` | `string` |  |
| `require_approval` | `boolean` |  |
| `type` | `string` |  |
| `valid_end_at` | `any` |  |
| `valid_start_at` | `any` |  |

#### Example: Load

```lua
local ticket_type, err = client:TicketType():load({ event_ticket_type_id = "event_ticket_type_id" })
```

#### Example: List

```lua
local ticket_types, err = client:TicketType():list({ event_id = "example" })
```

#### Example: Create

```lua
local ticket_type, err = client:TicketType():create({
  event_id = "example_event_id", -- string
  event_ticket_type_id = "example_event_ticket_type_id", -- string
  id = "example_id", -- string
  name = "example_name", -- string
  type = "example_type", -- string
})
```


### User

Create an instance: `local user = client:User(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `string` |  |
| `email` | `string` |  |
| `first_name` | `string|nil` |  |
| `id` | `string` |  |
| `last_name` | `string|nil` |  |
| `name` | `string|nil` |  |

#### Example: Load

```lua
local user, err = client:User():load({ id = "user_id" })
```


### Webhook

Create an instance: `local webhook = client:Webhook(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `created_at` | `string` | ISO 8601 Datetime. |
| `event_types` | `table` |  |
| `id` | `string` |  |
| `secret` | `string` |  |
| `status` | `string` |  |
| `url` | `string` |  |

#### Example: Load

```lua
local webhook, err = client:Webhook():load({ id = "webhook_id" })
```

#### Example: List

```lua
local webhooks, err = client:Webhook():list()
```

#### Example: Create

```lua
local webhook, err = client:Webhook():create({
  created_at = "example_created_at", -- string
  event_types = {}, -- table
  id = "example_id", -- string
  secret = "example_secret", -- string
  status = "example_status", -- string
  url = "example_url", -- string
})
```

## Features

This SDK ships 8 optional features. Each is **inactive until you
switch it on**, so an SDK you have not configured behaves exactly as if none of
them existed — no retries, no cache, no logging, no measurable overhead.

Activate a feature by name in the client options, alongside the options shown
above:

| Feature | What it does |
|---|---|
| [`debug`](#debug) | Debug capture |
| [`idempotency`](#idempotency) | Idempotency |
| [`metrics`](#metrics) | Metrics |
| [`paging`](#paging) | Paging |
| [`ratelimit`](#ratelimit) | Rate limiting |
| [`retry`](#retry) | Retry |
| [`test`](#test) | Test transport |
| [`timeout`](#timeout) | Timeout |

> **Order matters for `ratelimit`, `retry`, `timeout`.** These wrap the
> transport, so each one wraps whatever is already installed: the order you
> activate them in IS the nesting order. Activating them as an ordered list
> rather than a map is what fixes that order.

### debug

Debug capture.

| Option | Default |
|---|---|
| `active` | `false` |
| `max` | `100` |
| `redact` | `['authorization', 'cookie', 'set-cookie', 'api-key', 'apikey', 'x-api-key', 'idempotency-key']` |

Set `feature.debug.active` to enable it, then override any of the options above.

### idempotency

Idempotency.

| Option | Default |
|---|---|
| `active` | `false` |
| `header` | `'Idempotency-Key'` |
| `methods` | `['POST', 'PUT', 'PATCH', 'DELETE']` |
| `ops` | `['create', 'update', 'remove']` |

Set `feature.idempotency.active` to enable it, then override any of the options above.

### metrics

Metrics.

| Option | Default |
|---|---|
| `active` | `false` |

Set `feature.metrics.active` to enable it, then override any of the options above.

### paging

Paging.

| Option | Default |
|---|---|
| `active` | `false` |
| `afterVar` | `'after'` |
| `cursorParam` | `'cursor'` |
| `firstVar` | `'first'` |
| `limitParam` | `'limit'` |
| `pageParam` | `'page'` |
| `startPage` | `1` |

Set `feature.paging.active` to enable it, then override any of the options above.

### ratelimit

Rate limiting.

| Option | Default |
|---|---|
| `active` | `false` |
| `burst` | `5` |
| `rate` | `5` |

Set `feature.ratelimit.active` to enable it, then override any of the options above.

`ratelimit` wraps the transport, so its position among the other
transport features decides what it sees. A feature activated later wraps one
activated earlier.

### retry

Retry.

| Option | Default |
|---|---|
| `active` | `false` |
| `factor` | `2` |
| `maxDelay` | `2000` |
| `minDelay` | `50` |
| `retries` | `2` |
| `statuses` | `[408, 425, 429, 500, 502, 503, 504]` |

Set `feature.retry.active` to enable it, then override any of the options above.

`retry` wraps the transport, so its position among the other
transport features decides what it sees. A feature activated later wraps one
activated earlier.

### test

Test transport.

| Option | Default |
|---|---|
| `active` | `false` |

Set `feature.test.active` to enable it, then override any of the options above.

### timeout

Timeout.

| Option | Default |
|---|---|
| `active` | `false` |
| `ms` | `30000` |

Set `feature.timeout.active` to enable it, then override any of the options above.

`timeout` wraps the transport, so its position among the other
transport features decides what it sees. A feature activated later wraps one
activated earlier.


## Open types

9 fields are carried as open values rather than typed structures.
This follows from the API definition, not from a gap in this SDK: the
definition describes them with untagged unions —
`oneOf`/`anyOf` branches with no `discriminator` — so it never states which
variant a given value is. Nothing can select a branch reliably, so the SDK
passes the value through unchanged rather than assert a shape the API does not
guarantee.

| Entity | Field | Variants | Nesting |
| --- | --- | --- | --- |
| `event` | `registration_questions` | 13 | 5 levels |
| `membership_tier` | `registration_questions` | 13 | 5 levels |
| `organization_event` | `registration_questions` | 13 | 5 levels |
| `contact` | `membership` | 8 | 11 levels |
| `guest` | `registration_answers` | 8 | 9 levels |
| `member` | `registration_answers` | 8 | 7 levels |
| `guest` | `guests` | 4 | 8 levels |
| `event` | `geo_address_json` | 3 | 0 levels |
| `membership_tier` | `access_info` | 3 | 0 levels |

These values round-trip unchanged — read them, modify them, send them back. If
the API adds a `discriminator` to the definition, regenerating will type them.
Every other field is typed normally.

## Advanced

> The sections above cover everyday use. The material below explains the
> SDK's internals — useful when extending it with custom features, but not
> needed for normal use.

### The operation pipeline

Every entity operation follows a six-stage pipeline. Each stage fires a
feature hook before executing:

```
PrePoint → PreSpec → PreRequest → PreResponse → PreResult → PreDone
```

- **PrePoint**: Resolves which API endpoint to call based on the
  operation name and entity configuration.
- **PreSpec**: Builds the HTTP spec — URL, method, headers, body —
  from the resolved point and the caller's parameters.
- **PreRequest**: Sends the HTTP request. Features can intercept here
  to replace the transport (as TestFeature does with mocks).
- **PreResponse**: Parses the raw HTTP response.
- **PreResult**: Extracts the business data from the parsed response.
- **PreDone**: Final stage before returning to the caller. Entity
  state (match, data) is updated here.

If any stage errors, the pipeline short-circuits and the error surfaces
to the caller — see [Error handling](#error-handling) for how that looks
in this language.

### Features and hooks

Features are the extension mechanism. A feature is a Lua table
with hook methods named after pipeline stages (e.g. `PrePoint`,
`PreSpec`). Each method receives the context.

The SDK ships with built-in features:

- **DebugFeature**: Debug capture
- **IdempotencyFeature**: Idempotency
- **MetricsFeature**: Metrics
- **PagingFeature**: Paging
- **RatelimitFeature**: Rate limiting
- **RetryFeature**: Retry
- **TestFeature**: Test transport
- **TimeoutFeature**: Timeout

Features are initialized in order. Hooks fire in the order features
were added, so later features can override earlier ones.

### Data as tables

The Lua SDK uses plain Lua tables throughout rather than typed
objects. This mirrors the dynamic nature of the API and keeps the
SDK flexible — no code generation is needed when the API schema
changes.

Use `helpers.to_map()` to safely validate that a value is a table.

### Module structure

```
lua/
├── luma_sdk.lua    -- Main SDK module
├── config.lua               -- Configuration
├── schema.lua               -- Generated option + entity specs
├── features.lua             -- Feature factory
├── core/                    -- Core types and context
├── entity/                  -- Entity implementations
├── feature/                 -- Built-in features (Base, Test, Log)
├── utility/                 -- Utility functions and struct library
└── test/                    -- Test suites
```

The main module (`luma_sdk`) exports the SDK constructor
and test helper. Import entity or utility modules directly only
when needed.

### Entity state

Entity instances are stateful. After a successful `list`, the entity
stores the returned data and match criteria internally.

```lua
local calendaradmin = client:CalendarAdmin()
calendaradmin:list()

-- calendaradmin:data_get() now returns the calendaradmin data from the last list
-- calendaradmin:match_get() returns the last match criteria
```

Call `make()` to create a fresh instance with the same configuration
but no stored state.

### Direct vs entity access

The entity interface handles URL construction, parameter placement,
and response parsing automatically. Use it for standard CRUD operations.

`direct()` gives full control over the HTTP request. Use it for
non-standard endpoints, bulk operations, or any path not modelled as
an entity. `prepare()` builds the request without sending it — useful
for debugging or custom transport.


## Full Reference

See [REFERENCE.md](REFERENCE.md) for complete API reference
documentation including all method signatures, entity field schemas,
and detailed usage examples.
