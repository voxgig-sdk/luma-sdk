# Luma PHP SDK



The PHP SDK for the Luma API — an entity-oriented client using PHP conventions.

The SDK exposes the API as capitalised, semantic **Entities** — for example `$client->ApiKey()` — with named operations (`list`/`load`/`create`/`update`/`remove`) instead of raw URL paths and query strings. Working with resources and verbs keeps call sites self-describing and reduces cognitive load.

> Other languages, the CLI, and MCP server live alongside this one — see
> the [top-level README](../README.md).


## Install
This package is not yet published to Packagist. Install it from the
GitHub release tag (`php/vX.Y.Z`, see [Tags](https://github.com/voxgig-sdk/luma-sdk/tags)), or
from a clone as a Composer path repository:

```bash
git clone https://github.com/voxgig-sdk/luma-sdk
composer config repositories.luma-sdk path ./luma-sdk/php
composer require voxgig-sdk/luma-sdk:@dev
```


## Tutorial: your first API call

This tutorial walks through creating a client and loading a specific record. The client sends the API key in the `x-luma-api-key` header.

### 1. Create a client

```php
<?php
require_once 'luma_sdk.php';

$client = new LumaSDK([
    "apikey" => getenv("LUMA_APIKEY"),
]);
```

### 2. Load an apikey

```php
try {
    // load() returns the ENTITY — call data_get() for the ApiKey record (throws on error).
    $apikey = $client->ApiKey()->load(["id" => "example_id"]);
    print_r($apikey->data_get());
} catch (\Throwable $err) {
    echo "Error: " . $err->getMessage();
}
```


## Error handling

Entity operations throw a `\Throwable` on failure, so wrap them in
`try` / `catch`:

```php
try {
    $calendaradmins = $client->CalendarAdmin()->list();
} catch (\Throwable $err) {
    echo "Error: " . $err->getMessage();
}
```

`direct()` does **not** throw — it returns the result array. Branch on
`ok`; on failure `status` holds the HTTP status (for error responses) and
`err` holds a transport error, so read both defensively:

```php
$result = $client->direct([
    "path" => "/api/resource/{id}",
    "method" => "GET",
    "params" => ["id" => "example_id"],
]);

if (! $result["ok"]) {
    $err = $result["err"] ?? null;
    echo "request failed: " . ($err ? $err->getMessage() : "HTTP " . $result["status"]);
}
```


## How-to guides

### Make a direct HTTP request

For endpoints not covered by entity methods:

```php
// direct() is the raw-HTTP escape hatch: it returns a result array
// (it does not throw). Branch on $result["ok"].
$result = $client->direct([
    "path" => "/api/resource/{id}",
    "method" => "GET",
    "params" => ["id" => "example"],
]);

if ($result["ok"]) {
    echo $result["status"];  // 200
    print_r($result["data"]);  // response body
} else {
    // On an HTTP error status there is no err (only a transport failure sets
    // it), so fall back to the status code.
    $err = $result["err"] ?? null;
    echo "Error: " . ($err ? $err->getMessage() : "HTTP " . $result["status"]);
}
```

### Prepare a request without sending it

```php
// prepare() throws on error and returns the fetch definition.
$fetchdef = $client->prepare([
    "path" => "/api/resource/{id}",
    "method" => "GET",
    "params" => ["id" => "example"],
]);

echo $fetchdef["url"];
echo $fetchdef["method"];
print_r($fetchdef["headers"]);
```

### Use test mode

Create a mock client for unit testing — no server required. Seed fixture
data via the `entity` option so offline calls resolve without a live server:

```php
$client = LumaSDK::test([
    "entity" => ["api_key" => ["test01" => ["id" => "test01"]]],
]);

// Entity ops return the ENTITY (throws on error);
// call data_get() for the mock record.
$apikey = $client->ApiKey()->load(["id" => "test01"]);
print_r($apikey->data_get());
```

### Use a custom fetch function

Replace the HTTP transport with your own function:

```php
$mock_fetch = function ($url, $init) {
    return [
        [
            "status" => 200,
            "statusText" => "OK",
            "headers" => [],
            "json" => function () { return ["id" => "mock01"]; },
        ],
        null,
    ];
};

$client = new LumaSDK([
    "base" => "http://localhost:8080",
    "system" => [
        "fetch" => $mock_fetch,
    ],
]);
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
cd php && ./vendor/bin/phpunit test/
```


## Reference

### LumaSDK

```php
require_once 'luma_sdk.php';
$client = new LumaSDK($options);
```

Creates a new SDK client.

| Option | Type | Description |
| --- | --- | --- |
| `apikey` | `string` | API key for authentication. |
| `base` | `string` | Base URL of the API server. |
| `prefix` | `string` | URL path prefix prepended to all requests. |
| `suffix` | `string` | URL path suffix appended to all requests. |
| `headers` | `array` | Headers sent with every request. |
| `feature` | `array` | Feature activation flags. |
| `extend` | `array` | Additional feature instances to load. |
| `system` | `array` | System overrides, such as a custom fetch function. |

### test

```php
$client = LumaSDK::test($testopts, $sdkopts);
```

Creates a test-mode client with mock transport. Both arguments may be `null`.

### LumaSDK methods

| Method | Signature | Description |
| --- | --- | --- |
| `options_map` | `(): array` | Deep copy of current SDK options. |
| `get_utility` | `(): Utility` | Copy of the SDK utility object. |
| `prepare` | `(array $fetchargs): array` | Build an HTTP request definition without sending. |
| `direct` | `(array $fetchargs): array` | Build and send an HTTP request. |
| `ApiKey` | `($data): ApiKeyEntity` | Create an ApiKey entity instance. |
| `Calendar` | `($data): CalendarEntity` | Create a Calendar entity instance. |
| `CalendarAdmin` | `($data): CalendarAdminEntity` | Create a CalendarAdmin entity instance. |
| `CalendarCoupon` | `($data): CalendarCouponEntity` | Create a CalendarCoupon entity instance. |
| `CalendarEvent` | `($data): CalendarEventEntity` | Create a CalendarEvent entity instance. |
| `CalendarEventApproval` | `($data): CalendarEventApprovalEntity` | Create a CalendarEventApproval entity instance. |
| `CalendarEventRejection` | `($data): CalendarEventRejectionEntity` | Create a CalendarEventRejection entity instance. |
| `Contact` | `($data): ContactEntity` | Create a Contact entity instance. |
| `ContactBlock` | `($data): ContactBlockEntity` | Create a ContactBlock entity instance. |
| `ContactRestore` | `($data): ContactRestoreEntity` | Create a ContactRestore entity instance. |
| `ContactTag` | `($data): ContactTagEntity` | Create a ContactTag entity instance. |
| `ContactTagAssignment` | `($data): ContactTagAssignmentEntity` | Create a ContactTagAssignment entity instance. |
| `CoverImage` | `($data): CoverImageEntity` | Create a CoverImage entity instance. |
| `EntityLookup` | `($data): EntityLookupEntity` | Create an EntityLookup entity instance. |
| `Event` | `($data): EventEntity` | Create an Event entity instance. |
| `EventBlast` | `($data): EventBlastEntity` | Create an EventBlast entity instance. |
| `EventCancelRequest` | `($data): EventCancelRequestEntity` | Create an EventCancelRequest entity instance. |
| `EventCoupon` | `($data): EventCouponEntity` | Create an EventCoupon entity instance. |
| `EventTag` | `($data): EventTagEntity` | Create an EventTag entity instance. |
| `EventTagAssignment` | `($data): EventTagAssignmentEntity` | Create an EventTagAssignment entity instance. |
| `Guest` | `($data): GuestEntity` | Create a Guest entity instance. |
| `GuestInvite` | `($data): GuestInviteEntity` | Create a GuestInvite entity instance. |
| `GuestTicket` | `($data): GuestTicketEntity` | Create a GuestTicket entity instance. |
| `Host` | `($data): HostEntity` | Create a Host entity instance. |
| `ImageUpload` | `($data): ImageUploadEntity` | Create an ImageUpload entity instance. |
| `Member` | `($data): MemberEntity` | Create a Member entity instance. |
| `MembershipTier` | `($data): MembershipTierEntity` | Create a MembershipTier entity instance. |
| `OrganizationAdmin` | `($data): OrganizationAdminEntity` | Create an OrganizationAdmin entity instance. |
| `OrganizationCalendar` | `($data): OrganizationCalendarEntity` | Create an OrganizationCalendar entity instance. |
| `OrganizationEvent` | `($data): OrganizationEventEntity` | Create an OrganizationEvent entity instance. |
| `OrganizationEventTransfer` | `($data): OrganizationEventTransferEntity` | Create an OrganizationEventTransfer entity instance. |
| `Place` | `($data): PlaceEntity` | Create a Place entity instance. |
| `TicketType` | `($data): TicketTypeEntity` | Create a TicketType entity instance. |
| `User` | `($data): UserEntity` | Create an User entity instance. |
| `Webhook` | `($data): WebhookEntity` | Create a Webhook entity instance. |

### Entity interface

Each entity has only the operations its model declares; see its section below.

| Method | Signature | Description |
| --- | --- | --- |
| `load` | `($reqmatch, $ctrl): mixed` | Load a single entity by match criteria, and return it. |
| `list` | `(?array $reqmatch = null, $ctrl): mixed` | List entities matching the criteria, one per record. |
| `create` | `($reqdata, $ctrl): mixed` | Create a new entity, and return it. |
| `update` | `($reqdata, $ctrl): mixed` | Update an existing entity, and return it. |
| `remove` | `($reqmatch, $ctrl): mixed` | Remove an entity, and return it marked as deleted. |
| `data_get` | `(): array` | Get entity data. |
| `data_set` | `($data): void` | Set entity data. |
| `match_get` | `(): array` | Get entity match criteria. |
| `match_set` | `($match): void` | Set entity match criteria. |
| `make` | `(): Entity` | Create a new instance with the same options. |
| `get_name` | `(): string` | Return the entity name. |

### Result shape

Entity operations return the entity, and `list` an `array` of entities, one
per record; an entity's `data_get()` reads its record (an `array`). They
throw on error, so wrap calls in `try`/`catch` to handle failures.

The `direct()` escape hatch never throws — it returns a result `array`
you branch on via `$result["ok"]`:

| Key | Type | Description |
| --- | --- | --- |
| `ok` | `bool` | `true` if the HTTP status is 2xx. |
| `status` | `int` | HTTP status code. |
| `headers` | `array` | Response headers. |
| `data` | `mixed` | Parsed JSON response body. |

On error, `ok` is `false` and `$err` contains the error value.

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

Create an instance: `$api_key = $client->ApiKey();`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `acting_user` | `mixed` | The user this key’s requests act as: the calendar owner, for a personal calendar’s key. |
| `calendar` | `mixed` | The calendar this request acts on: the key’s calendar, or for an organization key the calendar in the `x-luma-calendar-id` header. |
| `created_at` | `string` | ISO 8601 Datetime. |
| `id` | `string` | API key ID, this usually starts with apik- |
| `last_used_at` | `mixed` | When the key was last used, updated at most every 15 minutes. |
| `masked_key` | `string` | The key with all but its prefix (like `luma_sk_`) and last characters hidden. |
| `name` | `mixed` |  |
| `scope` | `mixed` | What the key can access: a single calendar, or every calendar in an organization. |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the ApiKey record (throws on error).
$api_key = $client->ApiKey()->load(["id" => "api_key_id"]);
```


### Calendar

Create an instance: `$calendar = $client->Calendar();`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `mixed` | Specify an image that has been uploaded to the Luma CDN. |
| `calendar_id` | `string` | Calendar ID, this usually starts with cal-. |
| `coordinate` | `mixed` | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `mixed` |  |
| `description` | `mixed` | Short description of the calendar. |
| `event_defaults` | `array` | Settings new events on this calendar start with. |
| `id` | `string` |  |
| `instagram_handle` | `mixed` | Instagram handle or profile URL (e.g. |
| `is_personal` | `bool` |  |
| `launch_status` | `string` | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `mixed` | LinkedIn path, e.g. |
| `location` | `mixed` | City the calendar is based in (e.g. |
| `name` | `string` | Name of the calendar. |
| `slug` | `mixed` | URL slug for the calendar page (e.g. |
| `social_image_url` | `mixed` |  |
| `tiktok_handle` | `mixed` | TikTok handle or profile URL (e.g. |
| `tint_color` | `mixed` | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `mixed` | X (Twitter) handle or profile URL (e.g. |
| `url` | `string` |  |
| `website` | `mixed` | Website URL. |
| `youtube_handle` | `mixed` | YouTube handle or channel URL (e.g. |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the Calendar record (throws on error).
$calendar = $client->Calendar()->load(["id" => "calendar_id"]);
```


### CalendarAdmin

Create an instance: `$calendar_admin = $client->CalendarAdmin();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `string` |  |
| `email` | `string` |  |
| `emails` | `array` | Emails of the people to make admins. |
| `entries` | `array` | All of the calendar's admins after the add. |
| `first_name` | `mixed` |  |
| `id` | `string` |  |
| `last_name` | `mixed` |  |
| `name` | `mixed` |  |

#### Example: List

```php
// list() returns an array of CalendarAdmin entities, one per record (throws on error).
$calendar_admins = $client->CalendarAdmin()->list();
```

#### Example: Create

```php
$calendar_admin = $client->CalendarAdmin()->create([
    "emails" => null, // array
]);
```


### CalendarCoupon

Create an instance: `$calendar_coupon = $client->CalendarCoupon();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cents_off` | `mixed` |  |
| `code` | `string` | This code is case insensitive. |
| `currency` | `mixed` |  |
| `discount` | `mixed` |  |
| `event_ticket_type_id` | `mixed` | The ticket type this coupon is restricted to, if any. |
| `id` | `string` |  |
| `percent_off` | `mixed` |  |
| `remaining_count` | `int` | Number of times the coupon can be used, up to 100000. |
| `valid_end_at` | `mixed` |  |
| `valid_start_at` | `mixed` |  |

#### Example: List

```php
// list() returns an array of CalendarCoupon entities, one per record (throws on error).
$calendar_coupons = $client->CalendarCoupon()->list();
```

#### Example: Create

```php
$calendar_coupon = $client->CalendarCoupon()->create([
    "code" => null, // string
    "discount" => null, // mixed
]);
```


### CalendarEvent

Create an instance: `$calendar_event = $client->CalendarEvent();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` |  |
| `status` | `string` |  |
| `submitted_by` | `mixed` | The user who submitted or added this event to the calendar. |
| `tags` | `array` |  |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the CalendarEvent record (throws on error).
$calendar_event = $client->CalendarEvent()->load();
```

#### Example: List

```php
// list() returns an array of CalendarEvent entities, one per record (throws on error).
$calendar_events = $client->CalendarEvent()->list();
```

#### Example: Create

```php
$calendar_event = $client->CalendarEvent()->create([
]);
```


### CalendarEventApproval

Create an instance: `$calendar_event_approval = $client->CalendarEventApproval();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `calendar_event_id` | `string` | Calendar event ID (starts with `calev-`). |

#### Example: Create

```php
$calendar_event_approval = $client->CalendarEventApproval()->create([
    "calendar_event_id" => null, // string
]);
```


### CalendarEventRejection

Create an instance: `$calendar_event_rejection = $client->CalendarEventRejection();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `calendar_event_id` | `string` | Calendar event ID (starts with `calev-`). |
| `message` | `string` | Optional message to email the submitter explaining the rejection. |
| `notify_submitter` | `bool` | Email the submitter that their event wasn’t included. |

#### Example: Create

```php
$calendar_event_rejection = $client->CalendarEventRejection()->create([
    "calendar_event_id" => null, // string
]);
```


### Contact

Create an instance: `$contact = $client->Contact();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |
| `create(data)` | Create a new entity with the given data. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `string` |  |
| `contacts` | `array` | Information about the contacts you want to import. |
| `created_at` | `string` | ISO 8601 Datetime. |
| `email` | `string` |  |
| `event_approved_count` | `float` |  |
| `event_checked_in_count` | `float` |  |
| `first_name` | `mixed` |  |
| `id` | `string` |  |
| `last_name` | `mixed` |  |
| `membership` | `mixed` |  |
| `name` | `mixed` |  |
| `revenue_usd_cents` | `float` |  |
| `tags` | `mixed` | Tag IDs or tag names to apply to the contacts. |
| `user_id` | `string` |  |

#### Example: List

```php
// list() returns an array of Contact entities, one per record (throws on error).
$contacts = $client->Contact()->list();
```

#### Example: Create

```php
$contact = $client->Contact()->create([
    "contacts" => null, // array
]);
```


### ContactBlock

Create an instance: `$contact_block = $client->ContactBlock();`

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

```php
$contact_block = $client->ContactBlock()->create([
]);
```


### ContactRestore

Create an instance: `$contact_restore = $client->ContactRestore();`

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

```php
$contact_restore = $client->ContactRestore()->create([
]);
```


### ContactTag

Create an instance: `$contact_tag = $client->ContactTag();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `color` | `mixed` |  |
| `id` | `string` | Tag ID, this usually starts with tag- |
| `name` | `string` |  |
| `tag_id` | `string` | Tag ID, this usually starts with tag- |

#### Example: List

```php
// list() returns an array of ContactTag entities, one per record (throws on error).
$contact_tags = $client->ContactTag()->list();
```

#### Example: Create

```php
$contact_tag = $client->ContactTag()->create([
    "name" => null, // string
]);
```


### ContactTagAssignment

Create an instance: `$contact_tag_assignment = $client->ContactTagAssignment();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `applied_count` | `float` | Number of contacts the tag was successfully applied to |
| `emails` | `array` | Array of email addresses to apply the tag to |
| `skipped_count` | `float` | Number of users skipped because they are not calendar contacts |
| `tag` | `string` | Tag ID (e.g., 'tag-123') or tag name |
| `user_ids` | `array` | Array of user IDs to apply the tag to |

#### Example: Create

```php
$contact_tag_assignment = $client->ContactTagAssignment()->create([
    "tag" => null, // string
]);
```


### CoverImage

Create an instance: `$cover_image = $client->CoverImage();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `colors` | `mixed` | Dominant colors of the image as hex strings. |
| `description` | `mixed` |  |
| `id` | `string` |  |
| `image_url` | `string` | Pass this as `cover_url` when creating or updating an event. |
| `tags` | `array` |  |

#### Example: List

```php
// list() returns an array of CoverImage entities, one per record (throws on error).
$cover_images = $client->CoverImage()->list(["query" => "example"]);
```


### EntityLookup

Create an instance: `$entity_lookup = $client->EntityLookup();`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the EntityLookup record (throws on error).
$entity_lookup = $client->EntityLookup()->load(["slug" => "slug"]);
```


### Event

Create an instance: `$event = $client->Event();`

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
| `confirmation_email_md` | `string` | Your message in the confirmation email, sent when a registration is confirmed, including when you approve a guest. |
| `cover_url` | `string` | Specify an image that has been uploaded to the Luma CDN. |
| `create_meeting` | `string` | Create a new Zoom meeting or Google Meet with a connected Zoom or Google account and use its join link as the event's `meeting_url`. |
| `declined_email_md` | `string` | Your message in the email sent when you decline a guest's registration. |
| `description_md` | `string` | Format your text with Markdown. |
| `end_at` | `string` | ISO 8601 Datetime. |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `feedback_email` | `array` | Settings for the post-event feedback email sent to guests. |
| `font` | `mixed` | Font for the event name and headings on the event page. |
| `geo_address_json` | `mixed` | In-person location. |
| `id` | `string` |  |
| `location_visibility` | `string` | Set to `guests-only` to hide the precise location from people who haven't been approved — they'll see only the city and approximate area. |
| `max_capacity` | `mixed` | Once an event hits the max capacity, the event will be marked as sold out and registration will automatically be closed. |
| `meeting_owner_email` | `string` | Whose connected Zoom or Google account creates the meeting for `create_meeting`. |
| `meeting_url` | `string` | Join link for online events (Zoom, Google Meet, etc.). |
| `name` | `string` |  |
| `name_requirement` | `string` | How to collect guest names: `full-name` uses a single field; `first-last` uses separate first and last name fields. |
| `pending_approval_email_md` | `string` | Your message in the email sent to guests awaiting approval or joining the waitlist. |
| `phone_number_requirement` | `mixed` |  |
| `registration_open` | `bool` | Whether to accept registrations. |
| `registration_questions` | `array` |  |
| `reminders_disabled` | `bool` | By default, Luma will send reminders before the event. |
| `show_guest_list` | `bool` | When the guest list is shown, approved guests will be able to see who else is going to the event. |
| `slug` | `string` | The URL slug for the event. |
| `start_at` | `string` | ISO 8601 Datetime. |
| `suppress_email` | `bool` | If true, Luma will not email guests when updating the event name, time, or location. |
| `suppress_notifications` | `bool` | Use `suppress_email` instead. |
| `tax_config` | `mixed` | Tax added on top of ticket prices for this event only, overriding the calendar’s tax setting. |
| `theme` | `string` | Theme for the event page. |
| `ticket_types` | `array` | Ticket types to create the event with. |
| `timezone` | `string` | IANA Timezone, e.g. |
| `tint_color` | `string` | Accent color for the event page, as a 3 or 6-digit hex code like `#bb2dc7`. |
| `visibility` | `string` |  |
| `waitlist_status` | `string` | `enabled` if the event has a waitlist. |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the Event record (throws on error).
$event = $client->Event()->load(["event_id" => "event_id"]);
```

#### Example: Create

```php
$event = $client->Event()->create([
    "name" => null, // string
    "start_at" => null, // string
    "timezone" => null, // string
]);
```


### EventBlast

Create an instance: `$event_blast = $client->EventBlast();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `blast_id` | `string` | Blast ID, this usually starts with ep- |
| `can_edit` | `bool` |  |
| `can_reschedule` | `bool` | True until the blast is sent. |
| `content_md` | `string` | The message, in markdown. |
| `email_open_count` | `float` |  |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `id` | `string` |  |
| `recipient_count` | `float` | Guests emailed. |
| `recipient_groups` | `array` | Who gets the blast. |
| `scheduled_for` | `string` | ISO 8601 Datetime. |
| `sender` | `array` |  |
| `sent_at` | `mixed` |  |
| `status` | `string` | `scheduled` until the send finishes, then `sent`. |
| `subject` | `mixed` | Email subject line. |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the EventBlast record (throws on error).
$event_blast = $client->EventBlast()->load(["blast_id" => "blast_id"]);
```

#### Example: List

```php
// list() returns an array of EventBlast entities, one per record (throws on error).
$event_blasts = $client->EventBlast()->list(["event_id" => "example"]);
```

#### Example: Create

```php
$event_blast = $client->EventBlast()->create([
    "content_md" => null, // string
    "event_id" => null, // string
]);
```


### EventCancelRequest

Create an instance: `$event_cancel_request = $client->EventCancelRequest();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cancellation_token` | `string` | A short-lived token to confirm the cancellation. |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `guest_count` | `float` | The number of approved guests for this event. |
| `is_paid` | `bool` | Whether the event has paid guests. |

#### Example: Create

```php
$event_cancel_request = $client->EventCancelRequest()->create([
    "event_id" => null, // string
]);
```


### EventCoupon

Create an instance: `$event_coupon = $client->EventCoupon();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cents_off` | `mixed` |  |
| `code` | `string` | This code is case insensitive. |
| `currency` | `mixed` |  |
| `discount` | `mixed` |  |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `mixed` | The ticket type this coupon is restricted to, if any. |
| `id` | `string` |  |
| `percent_off` | `mixed` |  |
| `remaining_count` | `int` | Number of times the coupon can be used, up to 100000. |
| `valid_end_at` | `mixed` |  |
| `valid_start_at` | `mixed` |  |

#### Example: List

```php
// list() returns an array of EventCoupon entities, one per record (throws on error).
$event_coupons = $client->EventCoupon()->list(["event_id" => "example"]);
```

#### Example: Create

```php
$event_coupon = $client->EventCoupon()->create([
    "code" => null, // string
    "discount" => null, // mixed
    "event_id" => null, // string
]);
```


### EventTag

Create an instance: `$event_tag = $client->EventTag();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `color` | `mixed` |  |
| `id` | `string` | Tag ID, this usually starts with tag- |
| `name` | `string` |  |
| `tag_id` | `string` | Tag ID, this usually starts with tag- |

#### Example: List

```php
// list() returns an array of EventTag entities, one per record (throws on error).
$event_tags = $client->EventTag()->list();
```

#### Example: Create

```php
$event_tag = $client->EventTag()->create([
    "name" => null, // string
]);
```


### EventTagAssignment

Create an instance: `$event_tag_assignment = $client->EventTagAssignment();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `applied_count` | `float` | Number of events the tag was successfully applied to |
| `event_ids` | `array` | Array of event IDs to apply the tag to |
| `skipped_count` | `float` | Number of events skipped because they are not on this calendar |
| `tag` | `string` | Tag ID (e.g., 'tag-123') or tag name |

#### Example: Create

```php
$event_tag_assignment = $client->EventTagAssignment()->create([
    "event_ids" => null, // array
    "tag" => null, // string
]);
```


### Guest

Create an instance: `$guest = $client->Guest();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `approval_status` | `string` | Optional. |
| `attribution_params` | `mixed` | Marketing parameters captured from the URL when the guest registered: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and ad click IDs such as `gclid` or `fbclid`. |
| `check_in_qr_code` | `string` |  |
| `eth_address` | `mixed` |  |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `event_ticket_orders` | `array` | Detailed ticket orders for this guest. |
| `event_tickets` | `array` |  |
| `guest_id` | `string` | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `guests` | `array` |  |
| `id` | `string` |  |
| `invited_at` | `mixed` | When the guest was invited to the event. |
| `is_ticket_key_invalidated` | `bool` | True when `id` is a ticket key whose ticket has been removed, transferred or refunded. |
| `joined_at` | `mixed` | When the guest first clicked the virtual join link (luma.com/join/...). |
| `message` | `mixed` | Optional. |
| `phone_number` | `mixed` |  |
| `registered_at` | `mixed` | When the guest registered for the event. |
| `registration_answers` | `mixed` |  |
| `send_email` | `mixed` | Optional. |
| `should_refund` | `bool` | If you are moving a guest who has paid to `declined`, `waitlist`, or `pending_approval`, should we refund their payment? |
| `skipped` | `array` | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |
| `solana_address` | `mixed` |  |
| `status` | `string` |  |
| `ticket` | `mixed` | Optional. |
| `tickets` | `mixed` | Optional. |
| `user_email` | `string` |  |
| `user_first_name` | `mixed` |  |
| `user_id` | `string` |  |
| `user_last_name` | `mixed` |  |
| `user_name` | `mixed` |  |
| `utm_source` | `mixed` | Use `attribution_params.utm_source` instead. |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the Guest record (throws on error).
$guest = $client->Guest()->load(["id" => "guest_id", "event_id" => "event_id"]);
```

#### Example: List

```php
// list() returns an array of Guest entities, one per record (throws on error).
$guests = $client->Guest()->list(["event_id" => "example"]);
```

#### Example: Create

```php
$guest = $client->Guest()->create([
    "event_id" => null, // string
    "guests" => null, // array
]);
```


### GuestInvite

Create an instance: `$guest_invite = $client->GuestInvite();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `guests` | `array` | Information about the guests you want to invite to the event. |
| `message` | `mixed` | Personalize the message that will be included in the invite. |
| `skipped` | `array` | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |

#### Example: Create

```php
$guest_invite = $client->GuestInvite()->create([
    "event_id" => null, // string
    "guests" => null, // array
]);
```


### GuestTicket

Create an instance: `$guest_ticket = $client->GuestTicket();`

#### Operations

| Method | Description |
| --- | --- |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `guest_id` | `string` | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `refunds` | `array` | Refunds issued for the removed tickets, one per ticket order. |
| `send_email` | `mixed` | Optional. |
| `should_refund` | `mixed` | Optional. |
| `ticket_ids_to_remove` | `array` | Existing ticket IDs to invalidate. |
| `tickets_to_add` | `array` | Complimentary tickets to grant. |


### Host

Create an instance: `$host = $client->Host();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `access_level` | `mixed` | Defaults to manager. |
| `email` | `string` | Email of the host to update. |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `is_visible` | `bool` | Whether the host is shown on the event page. |
| `name` | `string` | Name of the host you are adding. |

#### Example: Create

```php
$host = $client->Host()->create([
    "email" => null, // string
    "event_id" => null, // string
]);
```


### ImageUpload

Create an instance: `$image_upload = $client->ImageUpload();`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `content_type` | `mixed` |  |
| `file_url` | `string` |  |
| `upload_url` | `string` | You'll upload your image here using a PUT request. |

#### Example: Create

```php
$image_upload = $client->ImageUpload()->create([
]);
```


### Member

Create an instance: `$member = $client->Member();`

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
| `registration_answers` | `array` |  |
| `skip_payment` | `bool` | Set to true for paid tiers when handling payment externally. |
| `status` | `string` |  |
| `user_id` | `string` | User ID (e.g., 'usr-xxx') or email address |

#### Example: Create

```php
$member = $client->Member()->create([
    "email" => null, // string
    "membership_tier_id" => null, // string
]);
```


### MembershipTier

Create an instance: `$membership_tier = $client->MembershipTier();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `access_info` | `mixed` |  |
| `description` | `mixed` |  |
| `id` | `string` |  |
| `is_hidden` | `bool` | Hidden tiers aren't shown on the calendar page and can't be joined by visitors, but members can still be added via the API. |
| `name` | `string` |  |
| `registration_questions` | `array` | Questions members answer when joining this tier. |
| `tint_color` | `string` | A hex color like '#bb2dc7'. |

#### Example: List

```php
// list() returns an array of MembershipTier entities, one per record (throws on error).
$membership_tiers = $client->MembershipTier()->list();
```


### OrganizationAdmin

Create an instance: `$organization_admin = $client->OrganizationAdmin();`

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
| `first_name` | `mixed` |  |
| `id` | `string` |  |
| `last_name` | `mixed` |  |
| `name` | `mixed` |  |

#### Example: List

```php
// list() returns an array of OrganizationAdmin entities, one per record (throws on error).
$organization_admins = $client->OrganizationAdmin()->list();
```


### OrganizationCalendar

Create an instance: `$organization_calendar = $client->OrganizationCalendar();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `mixed` | Specify an image that has been uploaded to the Luma CDN. |
| `coordinate` | `mixed` | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `mixed` |  |
| `description` | `mixed` | Short description of the calendar. |
| `id` | `string` |  |
| `instagram_handle` | `mixed` | Instagram handle or profile URL (e.g. |
| `is_personal` | `bool` |  |
| `launch_status` | `string` | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `mixed` | LinkedIn path, e.g. |
| `location` | `mixed` | City the calendar is based in (e.g. |
| `name` | `string` | Name of the calendar. |
| `slug` | `mixed` | URL slug for the calendar page (e.g. |
| `social_image_url` | `mixed` |  |
| `tiktok_handle` | `mixed` | TikTok handle or profile URL (e.g. |
| `tint_color` | `mixed` | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `mixed` | X (Twitter) handle or profile URL (e.g. |
| `url` | `string` |  |
| `website` | `mixed` | Website URL. |
| `youtube_handle` | `mixed` | YouTube handle or channel URL (e.g. |

#### Example: List

```php
// list() returns an array of OrganizationCalendar entities, one per record (throws on error).
$organization_calendars = $client->OrganizationCalendar()->list();
```

#### Example: Create

```php
$organization_calendar = $client->OrganizationCalendar()->create([
    "name" => null, // string
]);
```


### OrganizationEvent

Create an instance: `$organization_event = $client->OrganizationEvent();`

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
| `can_register_for_multiple_tickets` | `bool` | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `coordinate` | `mixed` | Latitude and longitude of the event location. |
| `cover_url` | `string` |  |
| `created_at` | `string` | ISO 8601 Datetime. |
| `created_by_api_key_id` | `mixed` | The API key that created the event. |
| `display_price` | `mixed` | The starting ticket price shown on the event card. |
| `duration_interval` | `string` | ISO 8601 Duration. |
| `end_at` | `string` | ISO 8601 Datetime. |
| `feedback_email` | `array` | Settings for the post-event feedback email sent to guests. |
| `geo_address_json` | `mixed` |  |
| `geo_latitude` | `mixed` | Use `coordinate.latitude` instead. |
| `geo_longitude` | `mixed` | Use `coordinate.longitude` instead. |
| `id` | `string` |  |
| `location_type` | `string` | `offline` for in-person events. |
| `location_visibility` | `string` | Whether the event's address is shown to everyone or only to approved guests. |
| `managing_calendars` | `array` | Calendars with manage access to this event, with the event's status on each. |
| `max_capacity` | `mixed` | The maximum number of approved tickets allowed across all ticket types, as configured by the host. |
| `meeting_url` | `mixed` |  |
| `name` | `string` |  |
| `platform` | `string` |  |
| `registration_open` | `bool` | Whether the host is accepting registrations. |
| `registration_questions` | `array` |  |
| `require_approval` | `bool` | `true` if registering requires host approval — i.e. |
| `spots_remaining` | `mixed` | Spots left before the event hits its max capacity. |
| `start_at` | `string` | ISO 8601 Datetime. |
| `timezone` | `string` | IANA Timezone, e.g. |
| `url` | `string` |  |
| `user_api_id` | `mixed` | Use `user_id` instead. |
| `user_id` | `mixed` | The user who created the event. |
| `visibility` | `string` |  |
| `waitlist_status` | `string` | `enabled` if the event has a waitlist. |
| `zoom_meeting_url` | `mixed` | Use `meeting_url` instead. |

#### Example: List

```php
// list() returns an array of OrganizationEvent entities, one per record (throws on error).
$organization_events = $client->OrganizationEvent()->list();
```


### OrganizationEventTransfer

Create an instance: `$organization_event_transfer = $client->OrganizationEventTransfer();`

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

```php
$organization_event_transfer = $client->OrganizationEventTransfer()->create([
    "calendar_id" => null, // string
    "event_id" => null, // string
]);
```


### Place

Create an instance: `$place = $client->Place();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `coordinate` | `mixed` |  |
| `full_address` | `mixed` |  |
| `name` | `mixed` |  |
| `place_id` | `string` | Google Maps Place ID. |

#### Example: List

```php
// list() returns an array of Place entities, one per record (throws on error).
$places = $client->Place()->list(["query" => "example"]);
```


### TicketType

Create an instance: `$ticket_type = $client->TicketType();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cents` | `mixed` | Price in the currency's minor unit (e.g. |
| `currency` | `mixed` | ISO 4217 currency code like `usd`. |
| `description` | `string` |  |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `string` | Ticket type ID, this usually starts with ttype- |
| `id` | `string` |  |
| `is_flexible` | `bool` | Pay-what-you-want pricing: guests choose an amount of at least `min_cents`. |
| `is_hidden` | `bool` |  |
| `max_capacity` | `mixed` |  |
| `max_per_guest` | `mixed` | Luma Pro calendars only. |
| `min_cents` | `mixed` | Minimum amount for pay-what-you-want pricing, in the currency's minor unit. |
| `name` | `string` |  |
| `require_approval` | `bool` |  |
| `tint_color` | `mixed` | Color for this ticket type, as a 3 or 6-digit hex code like `#bb2dc7`. |
| `type` | `string` |  |
| `valid_end_at` | `mixed` |  |
| `valid_start_at` | `mixed` |  |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the TicketType record (throws on error).
$ticket_type = $client->TicketType()->load(["event_ticket_type_id" => "event_ticket_type_id"]);
```

#### Example: List

```php
// list() returns an array of TicketType entities, one per record (throws on error).
$ticket_types = $client->TicketType()->list(["event_id" => "example"]);
```

#### Example: Create

```php
$ticket_type = $client->TicketType()->create([
    "event_id" => null, // string
    "name" => null, // string
    "type" => null, // string
]);
```


### User

Create an instance: `$user = $client->User();`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `string` |  |
| `email` | `string` |  |
| `first_name` | `mixed` |  |
| `id` | `string` |  |
| `last_name` | `mixed` |  |
| `name` | `mixed` |  |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the User record (throws on error).
$user = $client->User()->load(["id" => "user_id"]);
```


### Webhook

Create an instance: `$webhook = $client->Webhook();`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `create(data)` | Create a new entity with the given data. |
| `update(data)` | Update an existing entity. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `created_at` | `string` | ISO 8601 Datetime. |
| `event_types` | `array` |  |
| `id` | `string` |  |
| `secret` | `string` |  |
| `status` | `string` |  |
| `url` | `string` |  |

#### Example: Load

```php
// load() returns the ENTITY — call data_get() for the Webhook record (throws on error).
$webhook = $client->Webhook()->load(["id" => "webhook_id"]);
```

#### Example: List

```php
// list() returns an array of Webhook entities, one per record (throws on error).
$webhooks = $client->Webhook()->list();
```

#### Example: Create

```php
$webhook = $client->Webhook()->create([
    "event_types" => null, // array
    "url" => null, // string
]);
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
A field with two variants is an open value here too; every other field is
typed normally.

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

Features are the extension mechanism. A feature is a PHP class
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

### Data as arrays

The PHP SDK uses plain PHP associative arrays throughout rather than typed
objects. This mirrors the dynamic nature of the API and keeps the
SDK flexible: code that works with the arrays needs no regeneration
when the API schema changes. The typed models in
`types/LumaTypes.php` follow the schema only when the
SDK is regenerated.

Use `Helpers::to_map()` to safely validate that a value is an array.

### Directory structure

```
php/
├── luma_sdk.php          -- Main SDK class
├── config.php                     -- Configuration
├── schema.php                     -- Generated option + entity specs
├── features.php                   -- Feature factory
├── core/                          -- Core types and context
├── entity/                        -- Entity implementations
├── feature/                       -- Feature implementations
├── utility/                       -- Utility functions and struct library
└── test/                          -- Test suites
```

The main class (`luma_sdk.php`) exports the SDK class
and test helper. Import entity or utility modules directly only
when needed.

### Entity state

Entity instances are stateful. After a successful `list`, the entity
stores the returned data and match criteria internally.

```php
$calendaradmin = $client->CalendarAdmin();
$calendaradmin->list();

// $calendaradmin->data_get() now returns the calendaradmin data from the last list
// $calendaradmin->match_get() returns the last match criteria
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
