# Luma Python SDK



The Python SDK for the Luma API — an entity-oriented client following Pythonic conventions.

The SDK exposes the API as capitalised, semantic **Entities** — for example `client.ApiKey()` — each
carrying a small, uniform set of operations (`list`, `load`, `create`, `update`, `remove`) instead of raw URL
paths and query strings. You work with named resources and verbs, which
keeps the cognitive load low.

> Other languages, the CLI, and MCP server live alongside this one — see
> the [top-level README](../README.md).


## Install
This package is not yet published to PyPI. Install it from the GitHub
release tag (`py/vX.Y.Z`, see [Tags](https://github.com/voxgig-sdk/luma-sdk/tags)) or
from a source checkout:

```bash
pip install -e .
```


## Tutorial: your first API call

This tutorial walks through creating a client and loading a specific record. The client sends the API key in the `x-luma-api-key` header.

### 1. Create a client

```python
import os
from luma_sdk import LumaSDK

client = LumaSDK({
    "apikey": os.environ.get("LUMA_APIKEY"),
})
```

### 2. Load an apikey

`load()` returns the ENTITY — call data_get() for the record — and raises on error.

```python
try:
    apikey = client.ApiKey().load({"id": "example_id"})
    print(apikey.data_get())
except Exception as err:
    print(f"load failed: {err}")
```


## Error handling

Entity operations raise on failure, so wrap them in `try` / `except`:

```python
try:
    calendaradmins = client.CalendarAdmin().list()
    print([item.data_get() for item in calendaradmins])
except Exception as err:
    print(f"list failed: {err}")
```

`direct()` does **not** raise — it returns the result envelope. Branch
on `ok`; on failure `status` holds the HTTP status (for error responses)
and `err` holds a transport error, so read both defensively:

```python
result = client.direct({
    "path": "/api/resource/{id}",
    "method": "GET",
    "params": {"id": "example_id"},
})

if not result["ok"]:
    print("request failed:", result.get("status"), result.get("err"))
```


## How-to guides

### Make a direct HTTP request

For endpoints not covered by entity methods:

```python
result = client.direct({
    "path": "/api/resource/{id}",
    "method": "GET",
    "params": {"id": "example"},
})

if result["ok"]:
    print(result["status"])  # 200
    print(result["data"])    # response body
else:
    # A non-2xx response carries status + data (the error body); a
    # transport-level failure carries err instead. Only one is present, so
    # read both with .get() rather than indexing a key that may be absent.
    print(result.get("status"), result.get("err"))
```

### Prepare a request without sending it

```python
# prepare() returns the fetch definition and raises on error.
fetchdef = client.prepare({
    "path": "/api/resource/{id}",
    "method": "GET",
    "params": {"id": "example"},
})

print(fetchdef["url"])
print(fetchdef["method"])
print(fetchdef["headers"])
```

### Use test mode

Create a mock client for unit testing — no server required:

```python
client = LumaSDK.test()

# Entity ops return the entity, and list one per record; they raise on error.
calendaradmin = client.CalendarAdmin().list()
# data_get() on an entity reads its mock response record
```

### Use a custom fetch function

Replace the HTTP transport with your own function:

```python
def mock_fetch(url, init):
    return {
        "status": 200,
        "statusText": "OK",
        "headers": {},
        "json": lambda: {"id": "mock01"},
    }, None

client = LumaSDK({
    "base": "http://localhost:8080",
    "system": {
        "fetch": mock_fetch,
    },
})
```

### Run live tests

Create a `.env.local` file at the project root:

```
LUMA_TEST_LIVE=TRUE
LUMA_APIKEY=<your-key>
```

Each entity's tests also read `LUMA_TEST_<ENTITY>_ENTID`, with the
entity's name in capitals: a JSON object of the ids of existing records, for
the tests that do not create their own.

Then run:

```bash
cd py && pytest test/
```


## Reference

### LumaSDK

```python
from luma_sdk import LumaSDK

client = LumaSDK(options)
```

Creates a new SDK client.

| Option | Type | Description |
| --- | --- | --- |
| `apikey` | `str` | API key for authentication. |
| `base` | `str` | Base URL of the API server. |
| `prefix` | `str` | URL path prefix prepended to all requests. |
| `suffix` | `str` | URL path suffix appended to all requests. |
| `headers` | `dict` | Headers sent with every request. |
| `feature` | `dict` | Feature activation flags. |
| `extend` | `list` | Additional feature instances to load. |
| `system` | `dict` | System overrides, such as a custom fetch function. |

### test

```python
client = LumaSDK.test(testopts, sdkopts)
```

Creates a test-mode client with mock transport. Both arguments may be `None`.

### LumaSDK methods

| Method | Signature | Description |
| --- | --- | --- |
| `options_map` | `() -> dict` | Deep copy of current SDK options. |
| `get_utility` | `() -> Utility` | Copy of the SDK utility object. |
| `prepare` | `(fetchargs) -> dict` | Build an HTTP request definition without sending. Raises on error. |
| `direct` | `(fetchargs) -> dict` | Build and send an HTTP request. Returns a result dict (branch on `ok`). |
| `ApiKey` | `(data) -> ApiKeyEntity` | Create an ApiKey entity instance. |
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

Each entity has only the operations its model declares; see its section below.

| Method | Signature | Description |
| --- | --- | --- |
| `load` | `(reqmatch, ctrl) -> any` | Load a single entity by match criteria, and return it. Raises on error. |
| `list` | `(reqmatch, ctrl) -> list` | List entities matching the criteria, one per record. Raises on error. |
| `create` | `(reqdata, ctrl) -> any` | Create a new entity, and return it. Raises on error. |
| `update` | `(reqdata, ctrl) -> any` | Update an existing entity, and return it. Raises on error. |
| `remove` | `(reqmatch, ctrl) -> any` | Remove an entity, and return it marked as deleted. Raises on error. |
| `data_get` | `() -> dict` | Get entity data. |
| `data_set` | `(data)` | Set entity data. |
| `match_get` | `() -> dict` | Get entity match criteria. |
| `match_set` | `(match)` | Set entity match criteria. |
| `make` | `() -> Entity` | Create a new instance with the same options. |
| `get_name` | `() -> str` | Return the entity name. |

### Result shape

Entity operations return the entity, and `list` a `list` of entities, one
per record; an entity's `data_get()` reads its record (a `dict`). They raise
on error, so wrap calls in `try`/`except` to handle failures.

The `direct()` escape hatch never raises — it returns a result `dict`
you branch on via `result["ok"]`:

| Key | Type | Description |
| --- | --- | --- |
| `ok` | `bool` | `True` if the HTTP status is 2xx. |
| `status` | `int` | HTTP status code. |
| `headers` | `dict` | Response headers. |
| `data` | `any` | Parsed JSON response body. |

On error, `ok` is `False` and `err` contains the error value.

### Entities

#### ApiKey

| Field | Description |
| --- | --- |
| `acting_user` | The user this key’s requests act as: the calendar owner, for a personal calendar’s key. |
| `calendar` | The calendar this request acts on: the key’s calendar, or for an organization key the calendar in the `x-luma-calendar-id` header. |
| `created_at` | ISO 8601 Datetime. |
| `id` | API key ID, this usually starts with apik- |
| `last_used_at` | When the key was last used, updated at most every 15 minutes. |
| `masked_key` | The key with all but its prefix (like `luma_sk_`) and last characters hidden. |
| `name` |  |
| `scope` | What the key can access: a single calendar, or every calendar in an organization. |

Operations: load.

API path: `/v1/api-keys/get-self`

#### Calendar

| Field | Description |
| --- | --- |
| `avatar_url` | Specify an image that has been uploaded to the Luma CDN. |
| `calendar_id` | Calendar ID, this usually starts with cal-. |
| `coordinate` | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` |  |
| `description` | Short description of the calendar. |
| `event_defaults` | Settings new events on this calendar start with. |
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

Operations: load, update.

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

Operations: list, create.

API path: `/v1/calendars/admins/list`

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
| `remaining_count` | Number of times the coupon can be used, up to 100000. |
| `valid_end_at` |  |
| `valid_start_at` |  |

Operations: list, create, update.

API path: `/v1/calendars/coupons/list`

#### CalendarEvent

| Field | Description |
| --- | --- |
| `id` |  |
| `status` |  |
| `submitted_by` | The user who submitted or added this event to the calendar. |
| `tags` |  |

Operations: list, load, create.

API path: `/v1/calendars/events/list`

#### CalendarEventApproval

| Field | Description |
| --- | --- |
| `calendar_event_id` | Calendar event ID (starts with `calev-`). |

Operations: create.

API path: `/v1/calendars/events/approve`

#### CalendarEventRejection

| Field | Description |
| --- | --- |
| `calendar_event_id` | Calendar event ID (starts with `calev-`). |
| `message` | Optional message to email the submitter explaining the rejection. |
| `notify_submitter` | Email the submitter that their event wasn’t included. |

Operations: create.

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

Operations: list, create, remove.

API path: `/v1/calendars/contacts/list`

#### ContactBlock

| Field | Description |
| --- | --- |
| `contact_id` | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | Email of the contact. |

Operations: create.

API path: `/v1/calendars/contacts/block`

#### ContactRestore

| Field | Description |
| --- | --- |
| `contact_id` | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | Email of the contact. |

Operations: create.

API path: `/v1/calendars/contacts/restore`

#### ContactTag

| Field | Description |
| --- | --- |
| `color` |  |
| `id` | Tag ID, this usually starts with tag- |
| `name` |  |
| `tag_id` | Tag ID, this usually starts with tag- |

Operations: list, create, update, remove.

API path: `/v1/calendars/contact-tags/list`

#### ContactTagAssignment

| Field | Description |
| --- | --- |
| `applied_count` | Number of contacts the tag was successfully applied to |
| `emails` | Array of email addresses to apply the tag to |
| `skipped_count` | Number of users skipped because they are not calendar contacts |
| `tag` | Tag ID (e.g., 'tag-123') or tag name |
| `user_ids` | Array of user IDs to apply the tag to |

Operations: create, remove.

API path: `/v1/calendars/contact-tags/apply`

#### CoverImage

| Field | Description |
| --- | --- |
| `colors` | Dominant colors of the image as hex strings. |
| `description` |  |
| `id` |  |
| `image_url` | Pass this as `cover_url` when creating or updating an event. |
| `tags` |  |

Operations: list.

API path: `/v1/images/search`

#### EntityLookup


Operations: load.

API path: `/v1/entities/lookup`

#### Event

| Field | Description |
| --- | --- |
| `can_register_for_multiple_tickets` | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `confirmation_email_md` | Your message in the confirmation email, sent when a registration is confirmed, including when you approve a guest. |
| `cover_url` | Specify an image that has been uploaded to the Luma CDN. |
| `create_meeting` | Create a new Zoom meeting or Google Meet with a connected Zoom or Google account and use its join link as the event's `meeting_url`. |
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
| `meeting_owner_email` | Whose connected Zoom or Google account creates the meeting for `create_meeting`. |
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

Operations: load, create, update, remove.

API path: `/v1/events/get`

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

Operations: list, load, create, update, remove.

API path: `/v1/events/blasts/list`

#### EventCancelRequest

| Field | Description |
| --- | --- |
| `cancellation_token` | A short-lived token to confirm the cancellation. |
| `event_id` | Event ID, this usually starts with evt- |
| `guest_count` | The number of approved guests for this event. |
| `is_paid` | Whether the event has paid guests. |

Operations: create.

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
| `remaining_count` | Number of times the coupon can be used, up to 100000. |
| `valid_end_at` |  |
| `valid_start_at` |  |

Operations: list, create, update.

API path: `/v1/events/coupons/list`

#### EventTag

| Field | Description |
| --- | --- |
| `color` |  |
| `id` | Tag ID, this usually starts with tag- |
| `name` |  |
| `tag_id` | Tag ID, this usually starts with tag- |

Operations: list, create, update, remove.

API path: `/v1/calendars/event-tags/list`

#### EventTagAssignment

| Field | Description |
| --- | --- |
| `applied_count` | Number of events the tag was successfully applied to |
| `event_ids` | Array of event IDs to apply the tag to |
| `skipped_count` | Number of events skipped because they are not on this calendar |
| `tag` | Tag ID (e.g., 'tag-123') or tag name |

Operations: create, remove.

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
| `is_ticket_key_invalidated` | True when `id` is a ticket key whose ticket has been removed, transferred or refunded. |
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
| `utm_source` | Use `attribution_params.utm_source` instead. |

Operations: list, load, create, update.

API path: `/v1/events/guests/list`

#### GuestInvite

| Field | Description |
| --- | --- |
| `event_id` | Event ID, this usually starts with evt- |
| `guests` | Information about the guests you want to invite to the event. |
| `message` | Personalize the message that will be included in the invite. |
| `skipped` | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |

Operations: create.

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

Operations: update.

API path: `/v1/events/guests/update-tickets`

#### Host

| Field | Description |
| --- | --- |
| `access_level` | Defaults to manager. |
| `email` | Email of the host to update. |
| `event_id` | Event ID, this usually starts with evt- |
| `is_visible` | Whether the host is shown on the event page. |
| `name` | Name of the host you are adding. |

Operations: create, update, remove.

API path: `/v1/events/hosts/add`

#### ImageUpload

| Field | Description |
| --- | --- |
| `content_type` |  |
| `file_url` |  |
| `upload_url` | You'll upload your image here using a PUT request. |

Operations: create.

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

Operations: create, update.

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

Operations: list.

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

Operations: list.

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

Operations: list, create.

API path: `/v1/organizations/calendars/list`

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
| `created_by_api_key_id` | The API key that created the event. |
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
| `user_id` | The user who created the event. |
| `visibility` |  |
| `waitlist_status` | `enabled` if the event has a waitlist. |
| `zoom_meeting_url` | Use `meeting_url` instead. |

Operations: list.

API path: `/v1/organizations/events/list`

#### OrganizationEventTransfer

| Field | Description |
| --- | --- |
| `calendar_id` | Destination calendar ID, this usually starts with cal-. |
| `event_id` | Event ID, this usually starts with evt- |

Operations: create.

API path: `/v1/organizations/events/transfer-calendar`

#### Place

| Field | Description |
| --- | --- |
| `coordinate` |  |
| `full_address` |  |
| `name` |  |
| `place_id` | Google Maps Place ID. |

Operations: list.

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
| `max_per_guest` | Luma Pro calendars only. |
| `min_cents` | Minimum amount for pay-what-you-want pricing, in the currency's minor unit. |
| `name` |  |
| `require_approval` |  |
| `tint_color` | Color for this ticket type, as a 3 or 6-digit hex code like `#bb2dc7`. |
| `type` |  |
| `valid_end_at` |  |
| `valid_start_at` |  |

Operations: list, load, create, update, remove.

API path: `/v1/events/ticket-types/list`

#### User

| Field | Description |
| --- | --- |
| `avatar_url` |  |
| `email` |  |
| `first_name` |  |
| `id` |  |
| `last_name` |  |
| `name` |  |

Operations: load.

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

Operations: list, load, create, update, remove.

API path: `/v1/webhooks/list`



## Entities


### ApiKey

Create an instance: `api_key = client.ApiKey()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `acting_user` | `Any` | The user this key’s requests act as: the calendar owner, for a personal calendar’s key. |
| `calendar` | `Any` | The calendar this request acts on: the key’s calendar, or for an organization key the calendar in the `x-luma-calendar-id` header. |
| `created_at` | `str` | ISO 8601 Datetime. |
| `id` | `str` | API key ID, this usually starts with apik- |
| `last_used_at` | `Any` | When the key was last used, updated at most every 15 minutes. |
| `masked_key` | `str` | The key with all but its prefix (like `luma_sk_`) and last characters hidden. |
| `name` | `str \| None` |  |
| `scope` | `Any` | What the key can access: a single calendar, or every calendar in an organization. |

#### Example: Load

```python
api_key = client.ApiKey().load({"id": "api_key_id"})
```


### Calendar

Create an instance: `calendar = client.Calendar()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `str \| None` | Specify an image that has been uploaded to the Luma CDN. |
| `calendar_id` | `str` | Calendar ID, this usually starts with cal-. |
| `coordinate` | `Any` | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `str \| None` |  |
| `description` | `str \| None` | Short description of the calendar. |
| `event_defaults` | `dict` | Settings new events on this calendar start with. |
| `id` | `str` |  |
| `instagram_handle` | `str \| None` | Instagram handle or profile URL (e.g. |
| `is_personal` | `bool` |  |
| `launch_status` | `str` | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `str \| None` | LinkedIn path, e.g. |
| `location` | `Any` | City the calendar is based in (e.g. |
| `name` | `str` | Name of the calendar. |
| `slug` | `str \| None` | URL slug for the calendar page (e.g. |
| `social_image_url` | `str \| None` |  |
| `tiktok_handle` | `str \| None` | TikTok handle or profile URL (e.g. |
| `tint_color` | `Any` | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `str \| None` | X (Twitter) handle or profile URL (e.g. |
| `url` | `str` |  |
| `website` | `str \| None` | Website URL. |
| `youtube_handle` | `str \| None` | YouTube handle or channel URL (e.g. |

#### Example: Load

```python
calendar = client.Calendar().load({"id": "calendar_id"})
```


### CalendarAdmin

Create an instance: `calendar_admin = client.CalendarAdmin()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `str` |  |
| `email` | `str` |  |
| `emails` | `list` | Emails of the people to make admins. |
| `entries` | `list` | All of the calendar's admins after the add. |
| `first_name` | `str \| None` |  |
| `id` | `str` |  |
| `last_name` | `str \| None` |  |
| `name` | `str \| None` |  |

#### Example: List

```python
calendar_admins = client.CalendarAdmin().list()
```

#### Example: Create

```python
calendar_admin = client.CalendarAdmin().create({
    "emails": [],  # list
})
```


### CalendarCoupon

Create an instance: `calendar_coupon = client.CalendarCoupon()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cents_off` | `float \| None` |  |
| `code` | `str` | This code is case insensitive. |
| `currency` | `Any` |  |
| `discount` | `Any` |  |
| `event_ticket_type_id` | `str \| None` | The ticket type this coupon is restricted to, if any. |
| `id` | `str` |  |
| `percent_off` | `float \| None` |  |
| `remaining_count` | `int` | Number of times the coupon can be used, up to 100000. |
| `valid_end_at` | `Any` |  |
| `valid_start_at` | `Any` |  |

#### Example: List

```python
calendar_coupons = client.CalendarCoupon().list()
```

#### Example: Create

```python
calendar_coupon = client.CalendarCoupon().create({
    "code": "example_code",  # str
    "discount": "example_discount",  # Any
})
```


### CalendarEvent

Create an instance: `calendar_event = client.CalendarEvent()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `str` |  |
| `status` | `str` |  |
| `submitted_by` | `Any` | The user who submitted or added this event to the calendar. |
| `tags` | `list` |  |

#### Example: Load

```python
calendar_event = client.CalendarEvent().load()
```

#### Example: List

```python
calendar_events = client.CalendarEvent().list()
```

#### Example: Create

```python
calendar_event = client.CalendarEvent().create({
})
```


### CalendarEventApproval

Create an instance: `calendar_event_approval = client.CalendarEventApproval()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `calendar_event_id` | `str` | Calendar event ID (starts with `calev-`). |

#### Example: Create

```python
calendar_event_approval = client.CalendarEventApproval().create({
    "calendar_event_id": "example_calendar_event_id",  # str
})
```


### CalendarEventRejection

Create an instance: `calendar_event_rejection = client.CalendarEventRejection()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `calendar_event_id` | `str` | Calendar event ID (starts with `calev-`). |
| `message` | `str` | Optional message to email the submitter explaining the rejection. |
| `notify_submitter` | `bool` | Email the submitter that their event wasn’t included. |

#### Example: Create

```python
calendar_event_rejection = client.CalendarEventRejection().create({
    "calendar_event_id": "example_calendar_event_id",  # str
})
```


### Contact

Create an instance: `contact = client.Contact()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |
| `create(data)` | Create a new entity with the given data. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `str` |  |
| `contacts` | `list` | Information about the contacts you want to import. |
| `created_at` | `str` | ISO 8601 Datetime. |
| `email` | `str` |  |
| `event_approved_count` | `float` |  |
| `event_checked_in_count` | `float` |  |
| `first_name` | `str \| None` |  |
| `id` | `str` |  |
| `last_name` | `str \| None` |  |
| `membership` | `Any` |  |
| `name` | `str \| None` |  |
| `revenue_usd_cents` | `float` |  |
| `tags` | `Any` | Tag IDs or tag names to apply to the contacts. |
| `user_id` | `str` |  |

#### Example: List

```python
contacts = client.Contact().list()
```

#### Example: Create

```python
contact = client.Contact().create({
    "contacts": [],  # list
})
```


### ContactBlock

Create an instance: `contact_block = client.ContactBlock()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `contact_id` | `str` | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | `str` | Email of the contact. |

#### Example: Create

```python
contact_block = client.ContactBlock().create({
})
```


### ContactRestore

Create an instance: `contact_restore = client.ContactRestore()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `contact_id` | `str` | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | `str` | Email of the contact. |

#### Example: Create

```python
contact_restore = client.ContactRestore().create({
})
```


### ContactTag

Create an instance: `contact_tag = client.ContactTag()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `color` | `Any` |  |
| `id` | `str` | Tag ID, this usually starts with tag- |
| `name` | `str` |  |
| `tag_id` | `str` | Tag ID, this usually starts with tag- |

#### Example: List

```python
contact_tags = client.ContactTag().list()
```

#### Example: Create

```python
contact_tag = client.ContactTag().create({
    "name": "example_name",  # str
})
```


### ContactTagAssignment

Create an instance: `contact_tag_assignment = client.ContactTagAssignment()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `applied_count` | `float` | Number of contacts the tag was successfully applied to |
| `emails` | `list` | Array of email addresses to apply the tag to |
| `skipped_count` | `float` | Number of users skipped because they are not calendar contacts |
| `tag` | `str` | Tag ID (e.g., 'tag-123') or tag name |
| `user_ids` | `list` | Array of user IDs to apply the tag to |

#### Example: Create

```python
contact_tag_assignment = client.ContactTagAssignment().create({
    "tag": "example_tag",  # str
})
```


### CoverImage

Create an instance: `cover_image = client.CoverImage()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `colors` | `Any` | Dominant colors of the image as hex strings. |
| `description` | `str \| None` |  |
| `id` | `str` |  |
| `image_url` | `str` | Pass this as `cover_url` when creating or updating an event. |
| `tags` | `list` |  |

#### Example: List

```python
cover_images = client.CoverImage().list({"query": "example"})
```


### EntityLookup

Create an instance: `entity_lookup = client.EntityLookup()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Example: Load

```python
entity_lookup = client.EntityLookup().load({"slug": "slug"})
```


### Event

Create an instance: `event = client.Event()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `can_register_for_multiple_tickets` | `bool` | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `confirmation_email_md` | `str` | Your message in the confirmation email, sent when a registration is confirmed, including when you approve a guest. |
| `cover_url` | `str` | Specify an image that has been uploaded to the Luma CDN. |
| `create_meeting` | `str` | Create a new Zoom meeting or Google Meet with a connected Zoom or Google account and use its join link as the event's `meeting_url`. |
| `declined_email_md` | `str` | Your message in the email sent when you decline a guest's registration. |
| `description_md` | `str` | Format your text with Markdown. |
| `end_at` | `str` | ISO 8601 Datetime. |
| `event_id` | `str` | Event ID, this usually starts with evt- |
| `feedback_email` | `dict` | Settings for the post-event feedback email sent to guests. |
| `font` | `Any` | Font for the event name and headings on the event page. |
| `geo_address_json` | `Any` | In-person location. |
| `id` | `str` |  |
| `location_visibility` | `str` | Set to `guests-only` to hide the precise location from people who haven't been approved — they'll see only the city and approximate area. |
| `max_capacity` | `float \| None` | Once an event hits the max capacity, the event will be marked as sold out and registration will automatically be closed. |
| `meeting_owner_email` | `str` | Whose connected Zoom or Google account creates the meeting for `create_meeting`. |
| `meeting_url` | `str` | Join link for online events (Zoom, Google Meet, etc.). |
| `name` | `str` |  |
| `name_requirement` | `str` | How to collect guest names: `full-name` uses a single field; `first-last` uses separate first and last name fields. |
| `pending_approval_email_md` | `str` | Your message in the email sent to guests awaiting approval or joining the waitlist. |
| `phone_number_requirement` | `Any` |  |
| `registration_open` | `bool` | Whether to accept registrations. |
| `registration_questions` | `list` |  |
| `reminders_disabled` | `bool` | By default, Luma will send reminders before the event. |
| `show_guest_list` | `bool` | When the guest list is shown, approved guests will be able to see who else is going to the event. |
| `slug` | `str` | The URL slug for the event. |
| `start_at` | `str` | ISO 8601 Datetime. |
| `suppress_email` | `bool` | If true, Luma will not email guests when updating the event name, time, or location. |
| `suppress_notifications` | `bool` | Use `suppress_email` instead. |
| `tax_config` | `Any` | Tax added on top of ticket prices for this event only, overriding the calendar’s tax setting. |
| `theme` | `str` | Theme for the event page. |
| `ticket_types` | `list` | Ticket types to create the event with. |
| `timezone` | `str` | IANA Timezone, e.g. |
| `tint_color` | `str` | Accent color for the event page, as a 3 or 6-digit hex code like `#bb2dc7`. |
| `visibility` | `str` |  |
| `waitlist_status` | `str` | `enabled` if the event has a waitlist. |

#### Example: Load

```python
event = client.Event().load({"event_id": "event_id"})
```

#### Example: Create

```python
event = client.Event().create({
    "name": "example_name",  # str
    "start_at": "example_start_at",  # str
    "timezone": "example_timezone",  # str
})
```


### EventBlast

Create an instance: `event_blast = client.EventBlast()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `blast_id` | `str` | Blast ID, this usually starts with ep- |
| `can_edit` | `bool` |  |
| `can_reschedule` | `bool` | True until the blast is sent. |
| `content_md` | `str` | The message, in markdown. |
| `email_open_count` | `float` |  |
| `event_id` | `str` | Event ID, this usually starts with evt- |
| `id` | `str` |  |
| `recipient_count` | `float` | Guests emailed. |
| `recipient_groups` | `list` | Who gets the blast. |
| `scheduled_for` | `str` | ISO 8601 Datetime. |
| `sender` | `dict` |  |
| `sent_at` | `Any` |  |
| `status` | `str` | `scheduled` until the send finishes, then `sent`. |
| `subject` | `str \| None` | Email subject line. |

#### Example: Load

```python
event_blast = client.EventBlast().load({"blast_id": "blast_id"})
```

#### Example: List

```python
event_blasts = client.EventBlast().list({"event_id": "example"})
```

#### Example: Create

```python
event_blast = client.EventBlast().create({
    "content_md": "example_content_md",  # str
    "event_id": "example_event_id",  # str
})
```


### EventCancelRequest

Create an instance: `event_cancel_request = client.EventCancelRequest()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cancellation_token` | `str` | A short-lived token to confirm the cancellation. |
| `event_id` | `str` | Event ID, this usually starts with evt- |
| `guest_count` | `float` | The number of approved guests for this event. |
| `is_paid` | `bool` | Whether the event has paid guests. |

#### Example: Create

```python
event_cancel_request = client.EventCancelRequest().create({
    "event_id": "example_event_id",  # str
})
```


### EventCoupon

Create an instance: `event_coupon = client.EventCoupon()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cents_off` | `float \| None` |  |
| `code` | `str` | This code is case insensitive. |
| `currency` | `Any` |  |
| `discount` | `Any` |  |
| `event_id` | `str` | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `str \| None` | The ticket type this coupon is restricted to, if any. |
| `id` | `str` |  |
| `percent_off` | `float \| None` |  |
| `remaining_count` | `int` | Number of times the coupon can be used, up to 100000. |
| `valid_end_at` | `Any` |  |
| `valid_start_at` | `Any` |  |

#### Example: List

```python
event_coupons = client.EventCoupon().list({"event_id": "example"})
```

#### Example: Create

```python
event_coupon = client.EventCoupon().create({
    "code": "example_code",  # str
    "discount": "example_discount",  # Any
    "event_id": "example_event_id",  # str
})
```


### EventTag

Create an instance: `event_tag = client.EventTag()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `color` | `Any` |  |
| `id` | `str` | Tag ID, this usually starts with tag- |
| `name` | `str` |  |
| `tag_id` | `str` | Tag ID, this usually starts with tag- |

#### Example: List

```python
event_tags = client.EventTag().list()
```

#### Example: Create

```python
event_tag = client.EventTag().create({
    "name": "example_name",  # str
})
```


### EventTagAssignment

Create an instance: `event_tag_assignment = client.EventTagAssignment()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `applied_count` | `float` | Number of events the tag was successfully applied to |
| `event_ids` | `list` | Array of event IDs to apply the tag to |
| `skipped_count` | `float` | Number of events skipped because they are not on this calendar |
| `tag` | `str` | Tag ID (e.g., 'tag-123') or tag name |

#### Example: Create

```python
event_tag_assignment = client.EventTagAssignment().create({
    "event_ids": [],  # list
    "tag": "example_tag",  # str
})
```


### Guest

Create an instance: `guest = client.Guest()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `approval_status` | `str` | Optional. |
| `attribution_params` | `Any` | Marketing parameters captured from the URL when the guest registered: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and ad click IDs such as `gclid` or `fbclid`. |
| `check_in_qr_code` | `str` |  |
| `eth_address` | `Any` |  |
| `event_id` | `str` | Event ID, this usually starts with evt- |
| `event_ticket_orders` | `list` | Detailed ticket orders for this guest. |
| `event_tickets` | `list` |  |
| `guest_id` | `str` | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `guests` | `list` |  |
| `id` | `str` |  |
| `invited_at` | `Any` | When the guest was invited to the event. |
| `is_ticket_key_invalidated` | `bool` | True when `id` is a ticket key whose ticket has been removed, transferred or refunded. |
| `joined_at` | `Any` | When the guest first clicked the virtual join link (luma.com/join/...). |
| `message` | `Any` | Optional. |
| `phone_number` | `str \| None` |  |
| `registered_at` | `Any` | When the guest registered for the event. |
| `registration_answers` | `Any` |  |
| `send_email` | `bool \| None` | Optional. |
| `should_refund` | `bool` | If you are moving a guest who has paid to `declined`, `waitlist`, or `pending_approval`, should we refund their payment? |
| `skipped` | `list` | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |
| `solana_address` | `Any` |  |
| `status` | `str` |  |
| `ticket` | `Any` | Optional. |
| `tickets` | `Any` | Optional. |
| `user_email` | `str` |  |
| `user_first_name` | `str \| None` |  |
| `user_id` | `str` |  |
| `user_last_name` | `str \| None` |  |
| `user_name` | `str \| None` |  |
| `utm_source` | `str \| None` | Use `attribution_params.utm_source` instead. |

#### Example: Load

```python
guest = client.Guest().load({"id": "guest_id", "event_id": "event_id"})
```

#### Example: List

```python
guests = client.Guest().list({"event_id": "example"})
```

#### Example: Create

```python
guest = client.Guest().create({
    "event_id": "example_event_id",  # str
    "guests": [],  # list
})
```


### GuestInvite

Create an instance: `guest_invite = client.GuestInvite()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `event_id` | `str` | Event ID, this usually starts with evt- |
| `guests` | `list` | Information about the guests you want to invite to the event. |
| `message` | `Any` | Personalize the message that will be included in the invite. |
| `skipped` | `list` | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |

#### Example: Create

```python
guest_invite = client.GuestInvite().create({
    "event_id": "example_event_id",  # str
    "guests": [],  # list
})
```


### GuestTicket

Create an instance: `guest_ticket = client.GuestTicket()`

#### Operations

| Method | Description |
| --- | --- |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `event_id` | `str` | Event ID, this usually starts with evt- |
| `guest_id` | `str` | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `refunds` | `list` | Refunds issued for the removed tickets, one per ticket order. |
| `send_email` | `bool \| None` | Optional. |
| `should_refund` | `bool \| None` | Optional. |
| `ticket_ids_to_remove` | `list` | Existing ticket IDs to invalidate. |
| `tickets_to_add` | `list` | Complimentary tickets to grant. |


### Host

Create an instance: `host = client.Host()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `access_level` | `Any` | Defaults to manager. |
| `email` | `str` | Email of the host to update. |
| `event_id` | `str` | Event ID, this usually starts with evt- |
| `is_visible` | `bool` | Whether the host is shown on the event page. |
| `name` | `str` | Name of the host you are adding. |

#### Example: Create

```python
host = client.Host().create({
    "email": "example_email",  # str
    "event_id": "example_event_id",  # str
})
```


### ImageUpload

Create an instance: `image_upload = client.ImageUpload()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `content_type` | `Any` |  |
| `file_url` | `str` |  |
| `upload_url` | `str` | You'll upload your image here using a PUT request. |

#### Example: Create

```python
image_upload = client.ImageUpload().create({
})
```


### Member

Create an instance: `member = client.Member()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `email` | `str` |  |
| `membership_id` | `str` |  |
| `membership_tier_id` | `str` |  |
| `registration_answers` | `list` |  |
| `skip_payment` | `bool` | Set to true for paid tiers when handling payment externally. |
| `status` | `str` |  |
| `user_id` | `str` | User ID (e.g., 'usr-xxx') or email address |

#### Example: Create

```python
member = client.Member().create({
    "email": "example_email",  # str
    "membership_tier_id": "example_membership_tier_id",  # str
})
```


### MembershipTier

Create an instance: `membership_tier = client.MembershipTier()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `access_info` | `Any` |  |
| `description` | `str \| None` |  |
| `id` | `str` |  |
| `is_hidden` | `bool` | Hidden tiers aren't shown on the calendar page and can't be joined by visitors, but members can still be added via the API. |
| `name` | `str` |  |
| `registration_questions` | `list` | Questions members answer when joining this tier. |
| `tint_color` | `str` | A hex color like '#bb2dc7'. |

#### Example: List

```python
membership_tiers = client.MembershipTier().list()
```


### OrganizationAdmin

Create an instance: `organization_admin = client.OrganizationAdmin()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `api_id` | `str` | Use `id` instead. |
| `avatar_url` | `str` |  |
| `email` | `str` |  |
| `first_name` | `str \| None` |  |
| `id` | `str` |  |
| `last_name` | `str \| None` |  |
| `name` | `str \| None` |  |

#### Example: List

```python
organization_admins = client.OrganizationAdmin().list()
```


### OrganizationCalendar

Create an instance: `organization_calendar = client.OrganizationCalendar()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `str \| None` | Specify an image that has been uploaded to the Luma CDN. |
| `coordinate` | `Any` | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `str \| None` |  |
| `description` | `str \| None` | Short description of the calendar. |
| `id` | `str` |  |
| `instagram_handle` | `str \| None` | Instagram handle or profile URL (e.g. |
| `is_personal` | `bool` |  |
| `launch_status` | `str` | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `str \| None` | LinkedIn path, e.g. |
| `location` | `Any` | City the calendar is based in (e.g. |
| `name` | `str` | Name of the calendar. |
| `slug` | `str \| None` | URL slug for the calendar page (e.g. |
| `social_image_url` | `str \| None` |  |
| `tiktok_handle` | `str \| None` | TikTok handle or profile URL (e.g. |
| `tint_color` | `Any` | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `str \| None` | X (Twitter) handle or profile URL (e.g. |
| `url` | `str` |  |
| `website` | `str \| None` | Website URL. |
| `youtube_handle` | `str \| None` | YouTube handle or channel URL (e.g. |

#### Example: List

```python
organization_calendars = client.OrganizationCalendar().list()
```

#### Example: Create

```python
organization_calendar = client.OrganizationCalendar().create({
    "name": "example_name",  # str
})
```


### OrganizationEvent

Create an instance: `organization_event = client.OrganizationEvent()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `api_id` | `str` | Use `id` instead. |
| `calendar_api_id` | `str` | Use `calendar_id` instead. |
| `calendar_id` | `str` |  |
| `can_register_for_multiple_tickets` | `bool` | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `coordinate` | `Any` | Latitude and longitude of the event location. |
| `cover_url` | `str` |  |
| `created_at` | `str` | ISO 8601 Datetime. |
| `created_by_api_key_id` | `str \| None` | The API key that created the event. |
| `display_price` | `Any` | The starting ticket price shown on the event card. |
| `duration_interval` | `str` | ISO 8601 Duration. |
| `end_at` | `str` | ISO 8601 Datetime. |
| `feedback_email` | `dict` | Settings for the post-event feedback email sent to guests. |
| `geo_address_json` | `Any` |  |
| `geo_latitude` | `str \| None` | Use `coordinate.latitude` instead. |
| `geo_longitude` | `str \| None` | Use `coordinate.longitude` instead. |
| `id` | `str` |  |
| `location_type` | `str` | `offline` for in-person events. |
| `location_visibility` | `str` | Whether the event's address is shown to everyone or only to approved guests. |
| `managing_calendars` | `list` | Calendars with manage access to this event, with the event's status on each. |
| `max_capacity` | `float \| None` | The maximum number of approved tickets allowed across all ticket types, as configured by the host. |
| `meeting_url` | `str \| None` |  |
| `name` | `str` |  |
| `platform` | `str` |  |
| `registration_open` | `bool` | Whether the host is accepting registrations. |
| `registration_questions` | `list` |  |
| `require_approval` | `bool` | `true` if registering requires host approval — i.e. |
| `spots_remaining` | `float \| None` | Spots left before the event hits its max capacity. |
| `start_at` | `str` | ISO 8601 Datetime. |
| `timezone` | `str` | IANA Timezone, e.g. |
| `url` | `str` |  |
| `user_api_id` | `str \| None` | Use `user_id` instead. |
| `user_id` | `str \| None` | The user who created the event. |
| `visibility` | `str` |  |
| `waitlist_status` | `str` | `enabled` if the event has a waitlist. |
| `zoom_meeting_url` | `str \| None` | Use `meeting_url` instead. |

#### Example: List

```python
organization_events = client.OrganizationEvent().list()
```


### OrganizationEventTransfer

Create an instance: `organization_event_transfer = client.OrganizationEventTransfer()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `calendar_id` | `str` | Destination calendar ID, this usually starts with cal-. |
| `event_id` | `str` | Event ID, this usually starts with evt- |

#### Example: Create

```python
organization_event_transfer = client.OrganizationEventTransfer().create({
    "calendar_id": "example_calendar_id",  # str
    "event_id": "example_event_id",  # str
})
```


### Place

Create an instance: `place = client.Place()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `coordinate` | `Any` |  |
| `full_address` | `str \| None` |  |
| `name` | `str \| None` |  |
| `place_id` | `str` | Google Maps Place ID. |

#### Example: List

```python
places = client.Place().list({"query": "example"})
```


### TicketType

Create an instance: `ticket_type = client.TicketType()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cents` | `Any` | Price in the currency's minor unit (e.g. |
| `currency` | `str \| None` | ISO 4217 currency code like `usd`. |
| `description` | `str` |  |
| `event_id` | `str` | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `str` | Ticket type ID, this usually starts with ttype- |
| `id` | `str` |  |
| `is_flexible` | `bool` | Pay-what-you-want pricing: guests choose an amount of at least `min_cents`. |
| `is_hidden` | `bool` |  |
| `max_capacity` | `float \| None` |  |
| `max_per_guest` | `float \| None` | Luma Pro calendars only. |
| `min_cents` | `Any` | Minimum amount for pay-what-you-want pricing, in the currency's minor unit. |
| `name` | `str` |  |
| `require_approval` | `bool` |  |
| `tint_color` | `Any` | Color for this ticket type, as a 3 or 6-digit hex code like `#bb2dc7`. |
| `type` | `str` |  |
| `valid_end_at` | `Any` |  |
| `valid_start_at` | `Any` |  |

#### Example: Load

```python
ticket_type = client.TicketType().load({"event_ticket_type_id": "event_ticket_type_id"})
```

#### Example: List

```python
ticket_types = client.TicketType().list({"event_id": "example"})
```

#### Example: Create

```python
ticket_type = client.TicketType().create({
    "event_id": "example_event_id",  # str
    "name": "example_name",  # str
    "type": "example_type",  # str
})
```


### User

Create an instance: `user = client.User()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `str` |  |
| `email` | `str` |  |
| `first_name` | `str \| None` |  |
| `id` | `str` |  |
| `last_name` | `str \| None` |  |
| `name` | `str \| None` |  |

#### Example: Load

```python
user = client.User().load({"id": "user_id"})
```


### Webhook

Create an instance: `webhook = client.Webhook()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `created_at` | `str` | ISO 8601 Datetime. |
| `event_types` | `list` |  |
| `id` | `str` |  |
| `secret` | `str` |  |
| `status` | `str` |  |
| `url` | `str` |  |

#### Example: Load

```python
webhook = client.Webhook().load({"id": "webhook_id"})
```

#### Example: List

```python
webhooks = client.Webhook().list()
```

#### Example: Create

```python
webhook = client.Webhook().create({
    "event_types": [],  # list
    "url": "example_url",  # str
})
```

## Features

This SDK ships 9 optional features.
Each is **inactive until you switch it on**, so an SDK you have not
configured behaves exactly as if none of them existed, with no measurable overhead.

Activate a feature by name in the `feature` client option:

| Feature | What it does |
|---|---|
| [`debug`](#debug) | Debug capture |
| [`idempotency`](#idempotency) | Idempotency |
| [`metrics`](#metrics) | Metrics |
| [`paging`](#paging) | Paging |
| [`ratelimit`](#ratelimit) | Rate limiting |
| [`retry`](#retry) | Retry |
| [`secrets`](#secrets) | Secrets |
| [`test`](#test) | Test transport |
| [`timeout`](#timeout) | Timeout |

> **Order matters for `ratelimit`, `retry`, `secrets`, `timeout`.** These wrap the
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

### secrets

Secrets.

| Option | Default |
|---|---|
| `active` | `false` |
| `cache` | `true` |
| `exchange` | `{active: false, method: 'POST', path: 'auth/token', refresh: '', request: 'refresh_token', response: 'access_token', retries: 1, statuses: [401]}` |
| `name` | `'apikey'` |
| `providers` | `[]` |

Set `feature.secrets.active` to enable it, then override any of the options above.

`secrets` wraps the transport, so its position among the other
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

- **PrePoint**: Resolves which API endpoint to call based on the operation name and entity configuration.
- **PreSpec**: Builds the HTTP spec — URL, method, headers, body — from the resolved point and the caller's parameters.
- **PreRequest**: Sends the HTTP request. Features can intercept here to replace the transport.
- **PreResponse**: Parses the raw HTTP response.
- **PreResult**: Extracts the business data from the parsed response.
- **PreDone**: Final stage before returning to the caller. Entity state (match, data) is updated here.

If any stage errors, the pipeline short-circuits and the error surfaces
to the caller — see [Error handling](#error-handling) for how that looks
in this language.

### Features and hooks

Features are the extension mechanism. A feature is a Python class
with hook methods named after pipeline stages (e.g. `PrePoint`,
`PreSpec`). Each method receives the context.

The SDK ships with built-in features:

- **DebugFeature**: Debug capture
- **IdempotencyFeature**: Idempotency
- **MetricsFeature**: Metrics
- **PagingFeature**: Paging
- **RatelimitFeature**: Rate limiting
- **RetryFeature**: Retry
- **SecretsFeature**: Secrets
- **TestFeature**: Test transport
- **TimeoutFeature**: Timeout

Features are initialized in order. Hooks fire in the order features
were added, so later features can override earlier ones.

### Data as dicts

The Python SDK uses plain dicts throughout rather than typed
objects. This mirrors the dynamic nature of the API and keeps the
SDK flexible: code that works with the dicts needs no regeneration
when the API schema changes. The typed models in
`luma_sdk/luma_types.py` follow the schema only when the
SDK is regenerated.

Use `helpers.to_map()` to safely validate that a value is a dict.

### Module structure

```
py/
├── luma_sdk/          -- Main SDK package
│   ├── __init__.py    -- The SDK class
│   ├── config.py      -- Configuration
│   ├── schema.py      -- Generated option + entity specs
│   ├── features.py    -- Feature factory
│   ├── luma_types.py  -- Typed models (TypedDict)
│   ├── core/          -- Core types and context
│   ├── entity/        -- Entity implementations
│   ├── feature/       -- Feature implementations
│   └── utility/       -- Utility functions and struct library
└── test/              -- Test suites
```

The main module is the package `luma_sdk`: its `__init__.py` exports the
SDK class. Import entity or utility modules directly only when needed.

### Entity state

Entity instances are stateful. After a successful `list`, the entity
stores the returned data and match criteria internally.

```python
calendaradmin = client.CalendarAdmin()
calendaradmin.list()

# calendaradmin.data_get() now returns the calendaradmin data from the last list
# calendaradmin.match_get() returns the last match criteria
```

Call `make()` to create a fresh instance with the same configuration
but no stored state.

### Direct vs entity access

The entity interface handles URL construction, parameter placement,
and response parsing automatically. Use it for the operations each
entity declares.

`direct()` gives full control over the HTTP request. Use it for
non-standard endpoints, bulk operations, or any path not modelled as
an entity. `prepare()` builds the request without sending it — useful
for debugging or custom transport.


## Full Reference

See [REFERENCE.md](REFERENCE.md) for complete API reference
documentation including all method signatures, entity field schemas,
and detailed usage examples.
