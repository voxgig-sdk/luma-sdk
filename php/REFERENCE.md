# Luma PHP SDK Reference

Complete API reference for the Luma PHP SDK.


## LumaSDK

### Constructor

```php
require_once __DIR__ . '/luma_sdk.php';

$client = new LumaSDK($options);
```

Create a new SDK client instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `$options` | `array` | SDK configuration options. |
| `$options["apikey"]` | `string` | API key for authentication. |
| `$options["base"]` | `string` | Base URL for API requests. |
| `$options["prefix"]` | `string` | URL prefix appended after base. |
| `$options["suffix"]` | `string` | URL suffix appended after path. |
| `$options["headers"]` | `array` | Custom headers for all requests. |
| `$options["feature"]` | `array` | Feature configuration. |
| `$options["system"]` | `array` | System overrides (e.g. custom fetch). |


### Static Methods

#### `LumaSDK::test($testopts = null, $sdkopts = null)`

Create a test client with mock features active. Both arguments may be `null`.

```php
$client = LumaSDK::test();
```


### Instance Methods

#### `Calendar($data = null)`

Create a new `CalendarEntity` instance. Pass `null` for no initial data.

#### `CalendarAdmin($data = null)`

Create a new `CalendarAdminEntity` instance. Pass `null` for no initial data.

#### `CalendarCoupon($data = null)`

Create a new `CalendarCouponEntity` instance. Pass `null` for no initial data.

#### `CalendarEvent($data = null)`

Create a new `CalendarEventEntity` instance. Pass `null` for no initial data.

#### `CalendarEventApproval($data = null)`

Create a new `CalendarEventApprovalEntity` instance. Pass `null` for no initial data.

#### `CalendarEventRejection($data = null)`

Create a new `CalendarEventRejectionEntity` instance. Pass `null` for no initial data.

#### `Contact($data = null)`

Create a new `ContactEntity` instance. Pass `null` for no initial data.

#### `ContactBlock($data = null)`

Create a new `ContactBlockEntity` instance. Pass `null` for no initial data.

#### `ContactRestore($data = null)`

Create a new `ContactRestoreEntity` instance. Pass `null` for no initial data.

#### `ContactTag($data = null)`

Create a new `ContactTagEntity` instance. Pass `null` for no initial data.

#### `ContactTagAssignment($data = null)`

Create a new `ContactTagAssignmentEntity` instance. Pass `null` for no initial data.

#### `CoverImage($data = null)`

Create a new `CoverImageEntity` instance. Pass `null` for no initial data.

#### `EntityLookup($data = null)`

Create a new `EntityLookupEntity` instance. Pass `null` for no initial data.

#### `Event($data = null)`

Create a new `EventEntity` instance. Pass `null` for no initial data.

#### `EventBlast($data = null)`

Create a new `EventBlastEntity` instance. Pass `null` for no initial data.

#### `EventCancelRequest($data = null)`

Create a new `EventCancelRequestEntity` instance. Pass `null` for no initial data.

#### `EventCoupon($data = null)`

Create a new `EventCouponEntity` instance. Pass `null` for no initial data.

#### `EventTag($data = null)`

Create a new `EventTagEntity` instance. Pass `null` for no initial data.

#### `EventTagAssignment($data = null)`

Create a new `EventTagAssignmentEntity` instance. Pass `null` for no initial data.

#### `Guest($data = null)`

Create a new `GuestEntity` instance. Pass `null` for no initial data.

#### `GuestInvite($data = null)`

Create a new `GuestInviteEntity` instance. Pass `null` for no initial data.

#### `GuestTicket($data = null)`

Create a new `GuestTicketEntity` instance. Pass `null` for no initial data.

#### `Host($data = null)`

Create a new `HostEntity` instance. Pass `null` for no initial data.

#### `ImageUpload($data = null)`

Create a new `ImageUploadEntity` instance. Pass `null` for no initial data.

#### `Member($data = null)`

Create a new `MemberEntity` instance. Pass `null` for no initial data.

#### `MembershipTier($data = null)`

Create a new `MembershipTierEntity` instance. Pass `null` for no initial data.

#### `OrganizationAdmin($data = null)`

Create a new `OrganizationAdminEntity` instance. Pass `null` for no initial data.

#### `OrganizationCalendar($data = null)`

Create a new `OrganizationCalendarEntity` instance. Pass `null` for no initial data.

#### `OrganizationEvent($data = null)`

Create a new `OrganizationEventEntity` instance. Pass `null` for no initial data.

#### `OrganizationEventTransfer($data = null)`

Create a new `OrganizationEventTransferEntity` instance. Pass `null` for no initial data.

#### `Place($data = null)`

Create a new `PlaceEntity` instance. Pass `null` for no initial data.

#### `TicketType($data = null)`

Create a new `TicketTypeEntity` instance. Pass `null` for no initial data.

#### `User($data = null)`

Create a new `UserEntity` instance. Pass `null` for no initial data.

#### `Webhook($data = null)`

Create a new `WebhookEntity` instance. Pass `null` for no initial data.

#### `options_map(): array`

Return a deep copy of the current SDK options.

#### `get_utility(): LumaUtility`

Return a copy of the SDK utility object.

#### `direct(array $fetchargs = []): array`

Make a direct HTTP request to any API endpoint. This is the raw-HTTP escape
hatch: it does **not** throw. It returns a result array
`["ok" => bool, "status" => int, "headers" => array, "data" => mixed]`, or
`["ok" => false, "err" => \Exception]` on failure. Branch on `$result["ok"]`.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `$fetchargs["path"]` | `string` | URL path with optional `{param}` placeholders. |
| `$fetchargs["method"]` | `string` | HTTP method (default: `"GET"`). |
| `$fetchargs["params"]` | `array` | Path parameter values for `{param}` substitution. |
| `$fetchargs["query"]` | `array` | Query string parameters. |
| `$fetchargs["headers"]` | `array` | Request headers (merged with defaults). |
| `$fetchargs["body"]` | `mixed` | Request body (arrays are JSON-serialized). |
| `$fetchargs["ctrl"]` | `array` | Control options. |

**Returns:** `array` — the result dict (see above); never throws.

#### `prepare(array $fetchargs = []): mixed`

Prepare a fetch definition without sending the request. Returns the
`$fetchdef` array. Throws on error.


---

## CalendarEntity

```php
$calendar = $client->Calendar();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `mixed` | Yes | Specify an image that has been uploaded to the Luma CDN. |
| `calendar_id` | `string` | Yes | Calendar ID, this usually starts with cal-. |
| `coordinate` | `mixed` | Yes | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `mixed` | Yes |  |
| `description` | `mixed` | Yes | Short description of the calendar. |
| `id` | `string` | Yes |  |
| `instagram_handle` | `mixed` | Yes | Instagram handle or profile URL (e.g. |
| `is_personal` | `bool` | Yes |  |
| `launch_status` | `string` | Yes | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `mixed` | Yes | LinkedIn path, e.g. |
| `location` | `mixed` | Yes | City the calendar is based in (e.g. |
| `name` | `string` | Yes | Name of the calendar. |
| `slug` | `mixed` | Yes | URL slug for the calendar page (e.g. |
| `social_image_url` | `mixed` | Yes |  |
| `tiktok_handle` | `mixed` | Yes | TikTok handle or profile URL (e.g. |
| `tint_color` | `mixed` | Yes | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `mixed` | Yes | X (Twitter) handle or profile URL (e.g. |
| `url` | `string` | Yes |  |
| `website` | `mixed` | Yes | Website URL. |
| `youtube_handle` | `mixed` | Yes | YouTube handle or channel URL (e.g. |

### Field Usage by Operation

| Field | load | update |
| --- | --- | --- |
| `avatar_url` | - | Yes |
| `calendar_id` | - | - |
| `coordinate` | - | - |
| `cover_image_url` | - | - |
| `description` | - | Yes |
| `id` | - | - |
| `instagram_handle` | - | Yes |
| `is_personal` | - | - |
| `launch_status` | - | Yes |
| `linkedin_handle` | - | Yes |
| `location` | - | Yes |
| `name` | - | Yes |
| `slug` | - | Yes |
| `social_image_url` | - | - |
| `tiktok_handle` | - | Yes |
| `tint_color` | - | Yes |
| `twitter_handle` | - | Yes |
| `url` | - | - |
| `website` | - | Yes |
| `youtube_handle` | - | Yes |

### Operations

#### `load(array $reqmatch, ?array $ctrl = null): mixed`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and throws on error.

```php
$result = $client->Calendar()->load(["id" => "calendar_id"]);
```

#### `update(array $reqdata, ?array $ctrl = null): mixed`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and throws on error.

```php
$result = $client->Calendar()->update([
  "id" => "calendar_id",
  // Fields to update
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): CalendarEntity`

Create a new `CalendarEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## CalendarAdminEntity

```php
$calendar_admin = $client->CalendarAdmin();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `string` | Yes |  |
| `email` | `string` | Yes |  |
| `emails` | `array` | Yes | Emails of the people to make admins. |
| `entries` | `array` | Yes | All of the calendar's admins after the add. |
| `first_name` | `mixed` | Yes |  |
| `id` | `string` | Yes |  |
| `last_name` | `mixed` | Yes |  |
| `name` | `mixed` | Yes |  |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->CalendarAdmin()->create([
  "avatar_url" => null, // string
  "email" => null, // string
  "emails" => null, // array
  "entries" => null, // array
  "first_name" => null, // mixed
  "id" => null, // string
  "last_name" => null, // mixed
  "name" => null, // mixed
]);
```

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->CalendarAdmin()->list();
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): CalendarAdminEntity`

Create a new `CalendarAdminEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## CalendarCouponEntity

```php
$calendar_coupon = $client->CalendarCoupon();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents_off` | `mixed` | Yes |  |
| `code` | `string` | Yes | This code is case insensitive. |
| `currency` | `mixed` | Yes |  |
| `discount` | `mixed` | Yes |  |
| `event_ticket_type_id` | `mixed` | No | The ticket type this coupon is restricted to, if any. |
| `id` | `string` | Yes |  |
| `percent_off` | `mixed` | Yes |  |
| `remaining_count` | `int` | Yes | Number of times the coupon can be used. |
| `valid_end_at` | `mixed` | Yes |  |
| `valid_start_at` | `mixed` | Yes |  |

### Field Usage by Operation

| Field | list | create | update |
| --- | --- | --- | --- |
| `cents_off` | - | - | - |
| `code` | - | - | - |
| `currency` | - | - | - |
| `discount` | - | - | - |
| `event_ticket_type_id` | - | - | - |
| `id` | - | - | - |
| `percent_off` | - | - | - |
| `remaining_count` | - | Yes | Yes |
| `valid_end_at` | - | Yes | Yes |
| `valid_start_at` | - | Yes | Yes |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->CalendarCoupon()->create([
  "cents_off" => null, // mixed
  "code" => null, // string
  "currency" => null, // mixed
  "discount" => null, // mixed
  "id" => null, // string
  "percent_off" => null, // mixed
  "remaining_count" => null, // int
  "valid_end_at" => null, // mixed
  "valid_start_at" => null, // mixed
]);
```

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->CalendarCoupon()->list();
```

#### `update(array $reqdata, ?array $ctrl = null): mixed`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and throws on error.

```php
$result = $client->CalendarCoupon()->update([
  // Fields to update
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): CalendarCouponEntity`

Create a new `CalendarCouponEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## CalendarEventEntity

```php
$calendar_event = $client->CalendarEvent();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes |  |
| `status` | `string` | Yes |  |
| `submitted_by` | `mixed` | Yes | The user who submitted or added this event to the calendar. |
| `tags` | `array` | Yes |  |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->CalendarEvent()->create([
  "id" => null, // string
  "status" => null, // string
  "submitted_by" => null, // mixed
  "tags" => null, // array
]);
```

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->CalendarEvent()->list();
```

#### `load(array $reqmatch, ?array $ctrl = null): mixed`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and throws on error.

```php
$result = $client->CalendarEvent()->load();
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): CalendarEventEntity`

Create a new `CalendarEventEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## CalendarEventApprovalEntity

```php
$calendar_event_approval = $client->CalendarEventApproval();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `calendar_event_id` | `string` | Yes | Calendar event ID (starts with `calev-`). |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->CalendarEventApproval()->create([
  "calendar_event_id" => null, // string
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): CalendarEventApprovalEntity`

Create a new `CalendarEventApprovalEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## CalendarEventRejectionEntity

```php
$calendar_event_rejection = $client->CalendarEventRejection();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `calendar_event_id` | `string` | Yes | Calendar event ID (starts with `calev-`). |
| `message` | `string` | No | Optional message to email the submitter explaining the rejection. |
| `notify_submitter` | `bool` | No | Email the submitter that their event wasn’t included. |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->CalendarEventRejection()->create([
  "calendar_event_id" => null, // string
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): CalendarEventRejectionEntity`

Create a new `CalendarEventRejectionEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## ContactEntity

```php
$contact = $client->Contact();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `string` | Yes |  |
| `contacts` | `array` | Yes | Information about the contacts you want to import. |
| `created_at` | `string` | Yes | ISO 8601 Datetime. |
| `email` | `string` | Yes |  |
| `event_approved_count` | `float` | Yes |  |
| `event_checked_in_count` | `float` | Yes |  |
| `first_name` | `mixed` | Yes |  |
| `id` | `string` | Yes |  |
| `last_name` | `mixed` | Yes |  |
| `membership` | `mixed` | Yes |  |
| `name` | `mixed` | Yes |  |
| `revenue_usd_cents` | `float` | Yes |  |
| `tags` | `mixed` | No | Tag IDs or tag names to apply to the contacts. |
| `user_id` | `string` | Yes |  |

### Field Usage by Operation

| Field | list | create | remove |
| --- | --- | --- | --- |
| `avatar_url` | - | - | - |
| `contacts` | - | - | - |
| `created_at` | - | - | - |
| `email` | - | - | - |
| `event_approved_count` | - | - | - |
| `event_checked_in_count` | - | - | - |
| `first_name` | - | - | - |
| `id` | - | - | - |
| `last_name` | - | - | - |
| `membership` | - | - | - |
| `name` | - | - | - |
| `revenue_usd_cents` | - | - | - |
| `tags` | Yes | - | - |
| `user_id` | - | - | - |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->Contact()->create([
  "avatar_url" => null, // string
  "contacts" => null, // array
  "created_at" => null, // string
  "email" => null, // string
  "event_approved_count" => null, // float
  "event_checked_in_count" => null, // float
  "first_name" => null, // mixed
  "id" => null, // string
  "last_name" => null, // mixed
  "membership" => null, // mixed
  "name" => null, // mixed
  "revenue_usd_cents" => null, // float
  "user_id" => null, // string
]);
```

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->Contact()->list();
```

#### `remove(array $reqmatch, ?array $ctrl = null): mixed`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and throws on error.

```php
$result = $client->Contact()->remove(["id" => "id"]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): ContactEntity`

Create a new `ContactEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## ContactBlockEntity

```php
$contact_block = $client->ContactBlock();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `contact_id` | `string` | No | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | `string` | No | Email of the contact. |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->ContactBlock()->create([
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): ContactBlockEntity`

Create a new `ContactBlockEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## ContactRestoreEntity

```php
$contact_restore = $client->ContactRestore();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `contact_id` | `string` | No | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | `string` | No | Email of the contact. |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->ContactRestore()->create([
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): ContactRestoreEntity`

Create a new `ContactRestoreEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## ContactTagEntity

```php
$contact_tag = $client->ContactTag();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `color` | `mixed` | No |  |
| `id` | `string` | Yes | Tag ID, this usually starts with tag- |
| `name` | `string` | Yes |  |
| `tag_id` | `string` | Yes | Tag ID, this usually starts with tag- |

### Field Usage by Operation

| Field | list | create | update | remove |
| --- | --- | --- | --- | --- |
| `color` | Yes | - | - | - |
| `id` | - | - | - | - |
| `name` | - | - | Yes | - |
| `tag_id` | - | - | - | - |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->ContactTag()->create([
  "id" => null, // string
  "name" => null, // string
  "tag_id" => null, // string
]);
```

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->ContactTag()->list();
```

#### `remove(array $reqmatch, ?array $ctrl = null): mixed`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and throws on error.

```php
$result = $client->ContactTag()->remove(["id" => "id"]);
```

#### `update(array $reqdata, ?array $ctrl = null): mixed`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and throws on error.

```php
$result = $client->ContactTag()->update([
  // Fields to update
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): ContactTagEntity`

Create a new `ContactTagEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## ContactTagAssignmentEntity

```php
$contact_tag_assignment = $client->ContactTagAssignment();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `applied_count` | `float` | Yes | Number of contacts the tag was successfully applied to |
| `emails` | `array` | No | Array of email addresses to apply the tag to |
| `skipped_count` | `float` | Yes | Number of users skipped because they are not calendar contacts |
| `tag` | `string` | Yes | Tag ID (e.g., 'tag-123') or tag name |
| `user_ids` | `array` | No | Array of user IDs to apply the tag to |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->ContactTagAssignment()->create([
  "applied_count" => null, // float
  "skipped_count" => null, // float
  "tag" => null, // string
]);
```

#### `remove(array $reqmatch, ?array $ctrl = null): mixed`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and throws on error.

```php
$result = $client->ContactTagAssignment()->remove();
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): ContactTagAssignmentEntity`

Create a new `ContactTagAssignmentEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## CoverImageEntity

```php
$cover_image = $client->CoverImage();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `colors` | `mixed` | Yes | Dominant colors of the image as hex strings. |
| `description` | `mixed` | Yes |  |
| `id` | `string` | Yes |  |
| `image_url` | `string` | Yes | Pass this as `cover_url` when creating or updating an event. |
| `tags` | `array` | Yes |  |

### Operations

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->CoverImage()->list(["query" => "example"]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): CoverImageEntity`

Create a new `CoverImageEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## EntityLookupEntity

```php
$entity_lookup = $client->EntityLookup();
```

### Operations

#### `load(array $reqmatch, ?array $ctrl = null): mixed`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and throws on error.

```php
$result = $client->EntityLookup()->load(["slug" => "slug"]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): EntityLookupEntity`

Create a new `EntityLookupEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## EventEntity

```php
$event = $client->Event();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `can_register_for_multiple_tickets` | `bool` | No | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `confirmation_email_md` | `string` | No | Your message in the confirmation email, sent when a registration is confirmed, including when you approve a guest. |
| `cover_url` | `string` | No | Specify an image that has been uploaded to the Luma CDN. |
| `create_meeting` | `string` | No | Create a new Zoom meeting or Google Meet with the Zoom or Google account the user has connected to Luma, and use its join link as the event's `meeting_url`. |
| `declined_email_md` | `string` | No | Your message in the email sent when you decline a guest's registration. |
| `description_md` | `string` | No | Format your text with Markdown. |
| `end_at` | `string` | No | ISO 8601 Datetime. |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `feedback_email` | `array` | Yes | Settings for the post-event feedback email sent to guests. |
| `font` | `mixed` | No | Font for the event name and headings on the event page. |
| `geo_address_json` | `mixed` | No | In-person location. |
| `id` | `string` | Yes |  |
| `location_visibility` | `string` | No | Set to `guests-only` to hide the precise location from people who haven't been approved — they'll see only the city and approximate area. |
| `max_capacity` | `mixed` | No | Once an event hits the max capacity, the event will be marked as sold out and registration will automatically be closed. |
| `meeting_url` | `string` | No | Join link for online events (Zoom, Google Meet, etc.). |
| `name` | `string` | Yes |  |
| `name_requirement` | `string` | No | How to collect guest names: `full-name` uses a single field; `first-last` uses separate first and last name fields. |
| `pending_approval_email_md` | `string` | No | Your message in the email sent to guests awaiting approval or joining the waitlist. |
| `phone_number_requirement` | `mixed` | No |  |
| `registration_open` | `bool` | No | Whether to accept registrations. |
| `registration_questions` | `array` | No |  |
| `reminders_disabled` | `bool` | No | By default, Luma will send reminders before the event. |
| `show_guest_list` | `bool` | No | When the guest list is shown, approved guests will be able to see who else is going to the event. |
| `slug` | `string` | No | The URL slug for the event. |
| `start_at` | `string` | Yes | ISO 8601 Datetime. |
| `suppress_email` | `bool` | No | If true, Luma will not email guests when updating the event name, time, or location. |
| `suppress_notifications` | `bool` | No | Use `suppress_email` instead. |
| `tax_config` | `mixed` | No | Tax added on top of ticket prices for this event only, overriding the calendar’s tax setting. |
| `theme` | `string` | No | Theme for the event page. |
| `ticket_types` | `array` | No | Ticket types to create the event with. |
| `timezone` | `string` | Yes | IANA Timezone, e.g. |
| `tint_color` | `string` | No | Accent color for the event page, as a 3 or 6-digit hex code like `#bb2dc7`. |
| `visibility` | `string` | No |  |
| `waitlist_status` | `string` | No | `enabled` if the event has a waitlist. |

### Field Usage by Operation

| Field | load | create | update | remove |
| --- | --- | --- | --- | --- |
| `can_register_for_multiple_tickets` | - | - | - | - |
| `confirmation_email_md` | - | - | - | - |
| `cover_url` | - | - | - | - |
| `create_meeting` | - | - | - | - |
| `declined_email_md` | - | - | - | - |
| `description_md` | - | - | - | - |
| `end_at` | - | - | - | - |
| `event_id` | - | - | - | - |
| `feedback_email` | - | - | - | - |
| `font` | - | - | - | - |
| `geo_address_json` | - | - | - | - |
| `id` | - | - | - | - |
| `location_visibility` | - | - | - | - |
| `max_capacity` | - | - | - | - |
| `meeting_url` | - | - | - | - |
| `name` | - | - | Yes | - |
| `name_requirement` | - | - | - | - |
| `pending_approval_email_md` | - | - | - | - |
| `phone_number_requirement` | - | - | - | - |
| `registration_open` | - | - | - | - |
| `registration_questions` | - | - | - | - |
| `reminders_disabled` | - | - | - | - |
| `show_guest_list` | - | - | - | - |
| `slug` | - | - | - | - |
| `start_at` | - | - | Yes | - |
| `suppress_email` | - | - | - | - |
| `suppress_notifications` | - | - | - | - |
| `tax_config` | - | - | - | - |
| `theme` | - | - | - | - |
| `ticket_types` | - | - | - | - |
| `timezone` | - | - | Yes | - |
| `tint_color` | - | - | - | - |
| `visibility` | - | - | - | - |
| `waitlist_status` | - | - | - | - |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->Event()->create([
  "event_id" => null, // string
  "feedback_email" => null, // array
  "id" => null, // string
  "name" => null, // string
  "start_at" => null, // string
  "timezone" => null, // string
]);
```

#### `load(array $reqmatch, ?array $ctrl = null): mixed`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and throws on error.

```php
$result = $client->Event()->load(["event_id" => "event_id"]);
```

#### `remove(array $reqmatch, ?array $ctrl = null): mixed`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and throws on error.

```php
$result = $client->Event()->remove(["id" => "id"]);
```

#### `update(array $reqdata, ?array $ctrl = null): mixed`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and throws on error.

```php
$result = $client->Event()->update([
  // Fields to update
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): EventEntity`

Create a new `EventEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## EventBlastEntity

```php
$event_blast = $client->EventBlast();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `blast_id` | `string` | Yes | Blast ID, this usually starts with ep- |
| `can_edit` | `bool` | Yes |  |
| `can_reschedule` | `bool` | Yes | True until the blast is sent. |
| `content_md` | `string` | Yes | The message, in markdown. |
| `email_open_count` | `float` | Yes |  |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `id` | `string` | Yes |  |
| `recipient_count` | `float` | Yes | Guests emailed. |
| `recipient_groups` | `array` | Yes | Who gets the blast. |
| `scheduled_for` | `string` | Yes | ISO 8601 Datetime. |
| `sender` | `array` | Yes |  |
| `sent_at` | `mixed` | Yes |  |
| `status` | `string` | Yes | `scheduled` until the send finishes, then `sent`. |
| `subject` | `mixed` | Yes | Email subject line. |

### Field Usage by Operation

| Field | load | list | create | update | remove |
| --- | --- | --- | --- | --- | --- |
| `blast_id` | - | - | - | - | - |
| `can_edit` | - | - | - | - | - |
| `can_reschedule` | - | - | - | - | - |
| `content_md` | - | - | - | Yes | - |
| `email_open_count` | - | - | - | - | - |
| `event_id` | - | - | - | - | - |
| `id` | - | - | - | - | - |
| `recipient_count` | - | - | - | - | - |
| `recipient_groups` | - | - | Yes | Yes | - |
| `scheduled_for` | - | - | Yes | Yes | - |
| `sender` | - | - | - | - | - |
| `sent_at` | - | - | - | - | - |
| `status` | - | - | - | - | - |
| `subject` | - | - | Yes | Yes | - |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->EventBlast()->create([
  "blast_id" => null, // string
  "can_edit" => null, // bool
  "can_reschedule" => null, // bool
  "content_md" => null, // string
  "email_open_count" => null, // float
  "event_id" => null, // string
  "id" => null, // string
  "recipient_count" => null, // float
  "recipient_groups" => null, // array
  "scheduled_for" => null, // string
  "sender" => null, // array
  "sent_at" => null, // mixed
  "status" => null, // string
  "subject" => null, // mixed
]);
```

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->EventBlast()->list(["event_id" => "example"]);
```

#### `load(array $reqmatch, ?array $ctrl = null): mixed`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and throws on error.

```php
$result = $client->EventBlast()->load(["blast_id" => "blast_id"]);
```

#### `remove(array $reqmatch, ?array $ctrl = null): mixed`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and throws on error.

```php
$result = $client->EventBlast()->remove(["id" => "id"]);
```

#### `update(array $reqdata, ?array $ctrl = null): mixed`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and throws on error.

```php
$result = $client->EventBlast()->update([
  // Fields to update
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): EventBlastEntity`

Create a new `EventBlastEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## EventCancelRequestEntity

```php
$event_cancel_request = $client->EventCancelRequest();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cancellation_token` | `string` | Yes | A short-lived token to confirm the cancellation. |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `guest_count` | `float` | Yes | The number of approved guests for this event. |
| `is_paid` | `bool` | Yes | Whether the event has paid guests. |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->EventCancelRequest()->create([
  "cancellation_token" => null, // string
  "event_id" => null, // string
  "guest_count" => null, // float
  "is_paid" => null, // bool
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): EventCancelRequestEntity`

Create a new `EventCancelRequestEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## EventCouponEntity

```php
$event_coupon = $client->EventCoupon();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents_off` | `mixed` | Yes |  |
| `code` | `string` | Yes | This code is case insensitive. |
| `currency` | `mixed` | Yes |  |
| `discount` | `mixed` | Yes |  |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `mixed` | No | The ticket type this coupon is restricted to, if any. |
| `id` | `string` | Yes |  |
| `percent_off` | `mixed` | Yes |  |
| `remaining_count` | `int` | Yes | Number of times the coupon can be used. |
| `valid_end_at` | `mixed` | Yes |  |
| `valid_start_at` | `mixed` | Yes |  |

### Field Usage by Operation

| Field | list | create | update |
| --- | --- | --- | --- |
| `cents_off` | - | - | - |
| `code` | - | - | - |
| `currency` | - | - | - |
| `discount` | - | - | - |
| `event_id` | - | - | - |
| `event_ticket_type_id` | - | - | - |
| `id` | - | - | - |
| `percent_off` | - | - | - |
| `remaining_count` | - | Yes | Yes |
| `valid_end_at` | - | Yes | Yes |
| `valid_start_at` | - | Yes | Yes |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->EventCoupon()->create([
  "cents_off" => null, // mixed
  "code" => null, // string
  "currency" => null, // mixed
  "discount" => null, // mixed
  "event_id" => null, // string
  "id" => null, // string
  "percent_off" => null, // mixed
  "remaining_count" => null, // int
  "valid_end_at" => null, // mixed
  "valid_start_at" => null, // mixed
]);
```

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->EventCoupon()->list(["event_id" => "example"]);
```

#### `update(array $reqdata, ?array $ctrl = null): mixed`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and throws on error.

```php
$result = $client->EventCoupon()->update([
  // Fields to update
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): EventCouponEntity`

Create a new `EventCouponEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## EventTagEntity

```php
$event_tag = $client->EventTag();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `color` | `mixed` | No |  |
| `id` | `string` | Yes | Tag ID, this usually starts with tag- |
| `name` | `string` | Yes |  |
| `tag_id` | `string` | Yes | Tag ID, this usually starts with tag- |

### Field Usage by Operation

| Field | list | create | update | remove |
| --- | --- | --- | --- | --- |
| `color` | Yes | - | - | - |
| `id` | - | - | - | - |
| `name` | - | - | Yes | - |
| `tag_id` | - | - | - | - |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->EventTag()->create([
  "id" => null, // string
  "name" => null, // string
  "tag_id" => null, // string
]);
```

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->EventTag()->list();
```

#### `remove(array $reqmatch, ?array $ctrl = null): mixed`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and throws on error.

```php
$result = $client->EventTag()->remove(["id" => "id"]);
```

#### `update(array $reqdata, ?array $ctrl = null): mixed`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and throws on error.

```php
$result = $client->EventTag()->update([
  // Fields to update
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): EventTagEntity`

Create a new `EventTagEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## EventTagAssignmentEntity

```php
$event_tag_assignment = $client->EventTagAssignment();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `applied_count` | `float` | Yes | Number of events the tag was successfully applied to |
| `event_ids` | `array` | Yes | Array of event IDs to apply the tag to |
| `skipped_count` | `float` | Yes | Number of events skipped because they are not on this calendar |
| `tag` | `string` | Yes | Tag ID (e.g., 'tag-123') or tag name |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->EventTagAssignment()->create([
  "applied_count" => null, // float
  "event_ids" => null, // array
  "skipped_count" => null, // float
  "tag" => null, // string
]);
```

#### `remove(array $reqmatch, ?array $ctrl = null): mixed`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and throws on error.

```php
$result = $client->EventTagAssignment()->remove();
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): EventTagAssignmentEntity`

Create a new `EventTagAssignmentEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## GuestEntity

```php
$guest = $client->Guest();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `approval_status` | `string` | Yes | Optional. |
| `attribution_params` | `mixed` | Yes | Marketing parameters captured from the URL when the guest registered: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and ad click IDs such as `gclid` or `fbclid`. |
| `check_in_qr_code` | `string` | Yes |  |
| `eth_address` | `mixed` | Yes |  |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `event_ticket_orders` | `array` | Yes | Detailed ticket orders for this guest. |
| `event_tickets` | `array` | Yes |  |
| `guest_id` | `string` | Yes | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `guests` | `array` | Yes |  |
| `id` | `string` | Yes |  |
| `invited_at` | `mixed` | Yes | When the guest was invited to the event. |
| `joined_at` | `mixed` | Yes | When the guest first clicked the virtual join link (luma.com/join/...). |
| `message` | `mixed` | No | Optional. |
| `phone_number` | `mixed` | Yes |  |
| `registered_at` | `mixed` | Yes | When the guest registered for the event. |
| `registration_answers` | `mixed` | Yes |  |
| `send_email` | `mixed` | No | Optional. |
| `should_refund` | `bool` | No | If you are moving a guest who has paid to `declined`, `waitlist`, or `pending_approval`, should we refund their payment? |
| `skipped` | `array` | Yes | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |
| `solana_address` | `mixed` | Yes |  |
| `status` | `string` | Yes |  |
| `ticket` | `mixed` | No | Optional. |
| `tickets` | `mixed` | No | Optional. |
| `user_email` | `string` | Yes |  |
| `user_first_name` | `mixed` | Yes |  |
| `user_id` | `string` | Yes |  |
| `user_last_name` | `mixed` | Yes |  |
| `user_name` | `mixed` | Yes |  |
| `utm_source` | `mixed` | Yes | The UTM source parameter captured when the guest registered (from the `?utm_source=` query parameter). |

### Field Usage by Operation

| Field | load | list | create | update |
| --- | --- | --- | --- | --- |
| `approval_status` | - | - | Yes | - |
| `attribution_params` | - | - | - | - |
| `check_in_qr_code` | - | - | - | - |
| `eth_address` | - | - | - | - |
| `event_id` | - | - | - | - |
| `event_ticket_orders` | - | - | - | - |
| `event_tickets` | - | - | - | - |
| `guest_id` | - | - | - | - |
| `guests` | - | - | - | - |
| `id` | - | - | - | - |
| `invited_at` | - | - | - | - |
| `joined_at` | - | - | - | - |
| `message` | - | - | - | - |
| `phone_number` | - | - | - | - |
| `registered_at` | - | - | - | - |
| `registration_answers` | - | - | - | - |
| `send_email` | - | - | - | - |
| `should_refund` | - | - | - | - |
| `skipped` | - | - | - | - |
| `solana_address` | - | - | - | - |
| `status` | - | - | - | - |
| `ticket` | - | - | - | - |
| `tickets` | - | - | - | - |
| `user_email` | - | - | - | - |
| `user_first_name` | - | - | - | - |
| `user_id` | - | - | - | - |
| `user_last_name` | - | - | - | - |
| `user_name` | - | - | - | - |
| `utm_source` | - | - | - | - |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->Guest()->create([
  "approval_status" => null, // string
  "attribution_params" => null, // mixed
  "check_in_qr_code" => null, // string
  "eth_address" => null, // mixed
  "event_id" => null, // string
  "event_ticket_orders" => null, // array
  "event_tickets" => null, // array
  "guest_id" => null, // string
  "guests" => null, // array
  "id" => null, // string
  "invited_at" => null, // mixed
  "joined_at" => null, // mixed
  "phone_number" => null, // mixed
  "registered_at" => null, // mixed
  "registration_answers" => null, // mixed
  "skipped" => null, // array
  "solana_address" => null, // mixed
  "status" => null, // string
  "user_email" => null, // string
  "user_first_name" => null, // mixed
  "user_id" => null, // string
  "user_last_name" => null, // mixed
  "user_name" => null, // mixed
  "utm_source" => null, // mixed
]);
```

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->Guest()->list(["event_id" => "example"]);
```

#### `load(array $reqmatch, ?array $ctrl = null): mixed`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and throws on error.

```php
$result = $client->Guest()->load(["id" => "guest_id", "event_id" => "event_id"]);
```

#### `update(array $reqdata, ?array $ctrl = null): mixed`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and throws on error.

```php
$result = $client->Guest()->update([
  "id" => "guest_id",
  // Fields to update
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): GuestEntity`

Create a new `GuestEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## GuestInviteEntity

```php
$guest_invite = $client->GuestInvite();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `guests` | `array` | Yes | Information about the guests you want to invite to the event. |
| `message` | `mixed` | No | Personalize the message that will be included in the invite. |
| `skipped` | `array` | Yes | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->GuestInvite()->create([
  "event_id" => null, // string
  "guests" => null, // array
  "skipped" => null, // array
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): GuestInviteEntity`

Create a new `GuestInviteEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## GuestTicketEntity

```php
$guest_ticket = $client->GuestTicket();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `guest_id` | `string` | Yes | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `refunds` | `array` | Yes | Refunds issued for the removed tickets, one per ticket order. |
| `send_email` | `mixed` | No | Optional. |
| `should_refund` | `mixed` | No | Optional. |
| `ticket_ids_to_remove` | `array` | No | Existing ticket IDs to invalidate. |
| `tickets_to_add` | `array` | No | Complimentary tickets to grant. |

### Operations

#### `update(array $reqdata, ?array $ctrl = null): mixed`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and throws on error.

```php
$result = $client->GuestTicket()->update([
  // Fields to update
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): GuestTicketEntity`

Create a new `GuestTicketEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## HostEntity

```php
$host = $client->Host();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `access_level` | `mixed` | No | Defaults to manager. |
| `email` | `string` | Yes | Email of the host to update. |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `is_visible` | `bool` | No | Whether the host is shown on the event page. |
| `name` | `string` | No | Name of the host you are adding. |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->Host()->create([
  "email" => null, // string
  "event_id" => null, // string
]);
```

#### `remove(array $reqmatch, ?array $ctrl = null): mixed`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and throws on error.

```php
$result = $client->Host()->remove();
```

#### `update(array $reqdata, ?array $ctrl = null): mixed`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and throws on error.

```php
$result = $client->Host()->update([
  // Fields to update
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): HostEntity`

Create a new `HostEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## ImageUploadEntity

```php
$image_upload = $client->ImageUpload();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `content_type` | `mixed` | No |  |
| `file_url` | `string` | Yes |  |
| `upload_url` | `string` | Yes | You'll upload your image here using a PUT request. |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->ImageUpload()->create([
  "file_url" => null, // string
  "upload_url" => null, // string
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): ImageUploadEntity`

Create a new `ImageUploadEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## MemberEntity

```php
$member = $client->Member();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `email` | `string` | Yes |  |
| `membership_id` | `string` | Yes |  |
| `membership_tier_id` | `string` | Yes |  |
| `registration_answers` | `array` | No |  |
| `skip_payment` | `bool` | No | Set to true for paid tiers when handling payment externally. |
| `status` | `string` | Yes |  |
| `user_id` | `string` | Yes | User ID (e.g., 'usr-xxx') or email address |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->Member()->create([
  "email" => null, // string
  "membership_id" => null, // string
  "membership_tier_id" => null, // string
  "status" => null, // string
  "user_id" => null, // string
]);
```

#### `update(array $reqdata, ?array $ctrl = null): mixed`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and throws on error.

```php
$result = $client->Member()->update([
  // Fields to update
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): MemberEntity`

Create a new `MemberEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## MembershipTierEntity

```php
$membership_tier = $client->MembershipTier();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `access_info` | `mixed` | Yes |  |
| `description` | `mixed` | Yes |  |
| `id` | `string` | Yes |  |
| `is_hidden` | `bool` | Yes | Hidden tiers aren't shown on the calendar page and can't be joined by visitors, but members can still be added via the API. |
| `name` | `string` | Yes |  |
| `registration_questions` | `array` | Yes | Questions members answer when joining this tier. |
| `tint_color` | `string` | Yes | A hex color like '#bb2dc7'. |

### Operations

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->MembershipTier()->list();
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): MembershipTierEntity`

Create a new `MembershipTierEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## OrganizationAdminEntity

```php
$organization_admin = $client->OrganizationAdmin();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `api_id` | `string` | Yes | Use `id` instead. |
| `avatar_url` | `string` | Yes |  |
| `email` | `string` | Yes |  |
| `first_name` | `mixed` | Yes |  |
| `id` | `string` | Yes |  |
| `last_name` | `mixed` | Yes |  |
| `name` | `mixed` | Yes |  |

### Operations

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->OrganizationAdmin()->list();
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): OrganizationAdminEntity`

Create a new `OrganizationAdminEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## OrganizationCalendarEntity

```php
$organization_calendar = $client->OrganizationCalendar();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `mixed` | Yes | Specify an image that has been uploaded to the Luma CDN. |
| `coordinate` | `mixed` | Yes | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `mixed` | Yes |  |
| `description` | `mixed` | Yes | Short description of the calendar. |
| `id` | `string` | Yes |  |
| `instagram_handle` | `mixed` | Yes | Instagram handle or profile URL (e.g. |
| `is_personal` | `bool` | Yes |  |
| `launch_status` | `string` | Yes | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `mixed` | Yes | LinkedIn path, e.g. |
| `location` | `mixed` | Yes | City the calendar is based in (e.g. |
| `name` | `string` | Yes | Name of the calendar. |
| `slug` | `mixed` | Yes | URL slug for the calendar page (e.g. |
| `social_image_url` | `mixed` | Yes |  |
| `tiktok_handle` | `mixed` | Yes | TikTok handle or profile URL (e.g. |
| `tint_color` | `mixed` | Yes | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `mixed` | Yes | X (Twitter) handle or profile URL (e.g. |
| `url` | `string` | Yes |  |
| `website` | `mixed` | Yes | Website URL. |
| `youtube_handle` | `mixed` | Yes | YouTube handle or channel URL (e.g. |

### Field Usage by Operation

| Field | list | create |
| --- | --- | --- |
| `avatar_url` | - | Yes |
| `coordinate` | - | - |
| `cover_image_url` | - | - |
| `description` | - | Yes |
| `id` | - | - |
| `instagram_handle` | - | Yes |
| `is_personal` | - | - |
| `launch_status` | - | Yes |
| `linkedin_handle` | - | Yes |
| `location` | - | Yes |
| `name` | - | - |
| `slug` | - | Yes |
| `social_image_url` | - | - |
| `tiktok_handle` | - | Yes |
| `tint_color` | - | Yes |
| `twitter_handle` | - | Yes |
| `url` | - | - |
| `website` | - | Yes |
| `youtube_handle` | - | Yes |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->OrganizationCalendar()->create([
  "avatar_url" => null, // mixed
  "coordinate" => null, // mixed
  "cover_image_url" => null, // mixed
  "description" => null, // mixed
  "id" => null, // string
  "instagram_handle" => null, // mixed
  "is_personal" => null, // bool
  "launch_status" => null, // string
  "linkedin_handle" => null, // mixed
  "location" => null, // mixed
  "name" => null, // string
  "slug" => null, // mixed
  "social_image_url" => null, // mixed
  "tiktok_handle" => null, // mixed
  "tint_color" => null, // mixed
  "twitter_handle" => null, // mixed
  "url" => null, // string
  "website" => null, // mixed
  "youtube_handle" => null, // mixed
]);
```

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->OrganizationCalendar()->list();
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): OrganizationCalendarEntity`

Create a new `OrganizationCalendarEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## OrganizationEventEntity

```php
$organization_event = $client->OrganizationEvent();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `api_id` | `string` | Yes | Use `id` instead. |
| `calendar_api_id` | `string` | Yes | Use `calendar_id` instead. |
| `calendar_id` | `string` | Yes |  |
| `can_register_for_multiple_tickets` | `bool` | Yes | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `coordinate` | `mixed` | Yes | Latitude and longitude of the event location. |
| `cover_url` | `string` | Yes |  |
| `created_at` | `string` | Yes | ISO 8601 Datetime. |
| `display_price` | `mixed` | Yes | The starting ticket price shown on the event card. |
| `duration_interval` | `string` | Yes | ISO 8601 Duration. |
| `end_at` | `string` | Yes | ISO 8601 Datetime. |
| `feedback_email` | `array` | Yes | Settings for the post-event feedback email sent to guests. |
| `geo_address_json` | `mixed` | Yes |  |
| `geo_latitude` | `mixed` | Yes | Use `coordinate.latitude` instead. |
| `geo_longitude` | `mixed` | Yes | Use `coordinate.longitude` instead. |
| `id` | `string` | Yes |  |
| `location_type` | `string` | Yes | `offline` for in-person events. |
| `location_visibility` | `string` | Yes | Whether the event's address is shown to everyone or only to approved guests. |
| `managing_calendars` | `array` | Yes | Calendars with manage access to this event, with the event's status on each. |
| `max_capacity` | `mixed` | Yes | The maximum number of approved tickets allowed across all ticket types, as configured by the host. |
| `meeting_url` | `mixed` | Yes |  |
| `name` | `string` | Yes |  |
| `platform` | `string` | Yes |  |
| `registration_open` | `bool` | Yes | Whether the host is accepting registrations. |
| `registration_questions` | `array` | No |  |
| `require_approval` | `bool` | Yes | `true` if registering requires host approval — i.e. |
| `spots_remaining` | `mixed` | Yes | Spots left before the event hits its max capacity. |
| `start_at` | `string` | Yes | ISO 8601 Datetime. |
| `timezone` | `string` | Yes | IANA Timezone, e.g. |
| `url` | `string` | Yes |  |
| `user_api_id` | `string` | Yes | Use `user_id` instead. |
| `user_id` | `string` | Yes |  |
| `visibility` | `string` | Yes |  |
| `waitlist_status` | `string` | Yes | `enabled` if the event has a waitlist. |
| `zoom_meeting_url` | `mixed` | Yes | Use `meeting_url` instead. |

### Operations

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->OrganizationEvent()->list();
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): OrganizationEventEntity`

Create a new `OrganizationEventEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## OrganizationEventTransferEntity

```php
$organization_event_transfer = $client->OrganizationEventTransfer();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `calendar_id` | `string` | Yes | Destination calendar ID, this usually starts with cal-. |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->OrganizationEventTransfer()->create([
  "calendar_id" => null, // string
  "event_id" => null, // string
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): OrganizationEventTransferEntity`

Create a new `OrganizationEventTransferEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## PlaceEntity

```php
$place = $client->Place();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `coordinate` | `mixed` | Yes |  |
| `full_address` | `mixed` | Yes |  |
| `name` | `mixed` | Yes |  |
| `place_id` | `string` | Yes | Google Maps Place ID. |

### Operations

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->Place()->list(["query" => "example"]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): PlaceEntity`

Create a new `PlaceEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## TicketTypeEntity

```php
$ticket_type = $client->TicketType();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents` | `mixed` | No | Price in the currency's minor unit (e.g. |
| `currency` | `mixed` | No | ISO 4217 currency code like `usd`. |
| `description` | `string` | No |  |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `string` | Yes | Ticket type ID, this usually starts with ttype- |
| `id` | `string` | Yes |  |
| `is_flexible` | `bool` | No | Pay-what-you-want pricing: guests choose an amount of at least `min_cents`. |
| `is_hidden` | `bool` | No |  |
| `max_capacity` | `mixed` | No |  |
| `min_cents` | `mixed` | No | Minimum amount for pay-what-you-want pricing, in the currency's minor unit. |
| `name` | `string` | Yes |  |
| `require_approval` | `bool` | No |  |
| `type` | `string` | Yes |  |
| `valid_end_at` | `mixed` | No |  |
| `valid_start_at` | `mixed` | No |  |

### Field Usage by Operation

| Field | load | list | create | update | remove |
| --- | --- | --- | --- | --- | --- |
| `cents` | - | - | - | - | - |
| `currency` | - | - | - | - | - |
| `description` | - | - | - | - | - |
| `event_id` | - | - | - | - | - |
| `event_ticket_type_id` | - | - | - | - | - |
| `id` | - | - | - | - | - |
| `is_flexible` | - | - | - | - | - |
| `is_hidden` | - | - | - | - | - |
| `max_capacity` | - | - | - | - | - |
| `min_cents` | - | - | - | - | - |
| `name` | - | - | - | Yes | - |
| `require_approval` | - | - | - | - | - |
| `type` | - | - | - | Yes | - |
| `valid_end_at` | - | - | - | - | - |
| `valid_start_at` | - | - | - | - | - |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->TicketType()->create([
  "event_id" => null, // string
  "event_ticket_type_id" => null, // string
  "id" => null, // string
  "name" => null, // string
  "type" => null, // string
]);
```

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->TicketType()->list(["event_id" => "example"]);
```

#### `load(array $reqmatch, ?array $ctrl = null): mixed`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and throws on error.

```php
$result = $client->TicketType()->load(["event_ticket_type_id" => "event_ticket_type_id"]);
```

#### `remove(array $reqmatch, ?array $ctrl = null): mixed`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and throws on error.

```php
$result = $client->TicketType()->remove(["id" => "id"]);
```

#### `update(array $reqdata, ?array $ctrl = null): mixed`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and throws on error.

```php
$result = $client->TicketType()->update([
  // Fields to update
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): TicketTypeEntity`

Create a new `TicketTypeEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## UserEntity

```php
$user = $client->User();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `string` | Yes |  |
| `email` | `string` | Yes |  |
| `first_name` | `mixed` | Yes |  |
| `id` | `string` | Yes |  |
| `last_name` | `mixed` | Yes |  |
| `name` | `mixed` | Yes |  |

### Operations

#### `load(array $reqmatch, ?array $ctrl = null): mixed`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and throws on error.

```php
$result = $client->User()->load(["id" => "user_id"]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): UserEntity`

Create a new `UserEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## WebhookEntity

```php
$webhook = $client->Webhook();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `created_at` | `string` | Yes | ISO 8601 Datetime. |
| `event_types` | `array` | Yes |  |
| `id` | `string` | Yes |  |
| `secret` | `string` | Yes |  |
| `status` | `string` | Yes |  |
| `url` | `string` | Yes |  |

### Field Usage by Operation

| Field | load | list | create | update | remove |
| --- | --- | --- | --- | --- | --- |
| `created_at` | - | - | - | - | - |
| `event_types` | - | - | - | Yes | - |
| `id` | - | - | - | - | - |
| `secret` | - | - | - | - | - |
| `status` | - | - | - | Yes | - |
| `url` | - | - | - | - | - |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->Webhook()->create([
  "created_at" => null, // string
  "event_types" => null, // array
  "id" => null, // string
  "secret" => null, // string
  "status" => null, // string
  "url" => null, // string
]);
```

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->Webhook()->list();
```

#### `load(array $reqmatch, ?array $ctrl = null): mixed`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and throws on error.

```php
$result = $client->Webhook()->load(["id" => "webhook_id"]);
```

#### `remove(array $reqmatch, ?array $ctrl = null): mixed`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and throws on error.

```php
$result = $client->Webhook()->remove(["id" => "webhook_id"]);
```

#### `update(array $reqdata, ?array $ctrl = null): mixed`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and throws on error.

```php
$result = $client->Webhook()->update([
  "id" => "webhook_id",
  // Fields to update
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): WebhookEntity`

Create a new `WebhookEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## Features

| Feature | Version | Description |
| --- | --- | --- |
| `debug` | 0.0.1 | Debug capture |
| `idempotency` | 0.0.1 | Idempotency |
| `metrics` | 0.0.1 | Metrics |
| `paging` | 0.0.1 | Paging |
| `ratelimit` | 0.0.1 | Rate limiting |
| `retry` | 0.0.1 | Retry |
| `test` | 0.0.1 | Test transport |
| `timeout` | 0.0.1 | Timeout |


Features are activated via the `feature` option:

```php
$client = new LumaSDK([
  "feature" => [
    "debug" => ["active" => true],
    "idempotency" => ["active" => true],
    "metrics" => ["active" => true],
    "paging" => ["active" => true],
    "ratelimit" => ["active" => true],
    "retry" => ["active" => true],
    "test" => ["active" => true],
    "timeout" => ["active" => true],
  ],
]);
```


### Configuring features

Each feature is inactive until switched on, and an SDK with no feature
configured does no feature work at all. Every option below keeps its default
unless you name it.

The array form of \`feature\` is significant: several features wrap the
transport, and the order you list them in is the order they nest.

#### Ordering

`ratelimit`, `retry`, `timeout` wrap the transport. Each
wraps whatever is already installed, so **activation order is nesting order**:
a feature activated later sits OUTSIDE one activated earlier, and sees the call
first.

That decides behaviour, not just sequence: a feature that short-circuits the
call, such as a cache serving a hit, stops every feature nested inside it from
ever seeing that call.

`debug`, `idempotency`, `metrics`, `paging`, `test` attach to pipeline hooks
rather than the transport, so their order does not affect what they observe.

#### `debug`

Debug capture.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `max` | `100` |
| `redact` | `['authorization', 'cookie', 'set-cookie', 'api-key', 'apikey', 'x-api-key', 'idempotency-key']` |

| Option | Type |
|---|---|
| `now` | function |
| `onEntry` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.debug.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `idempotency`

Idempotency.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `header` | `'Idempotency-Key'` |
| `methods` | `['POST', 'PUT', 'PATCH', 'DELETE']` |
| `ops` | `['create', 'update', 'remove']` |

| Option | Type |
|---|---|
| `keygen` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.idempotency.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `metrics`

Metrics.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |

| Option | Type |
|---|---|
| `now` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.metrics.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `paging`

Paging.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `afterVar` | `'after'` |
| `cursorParam` | `'cursor'` |
| `firstVar` | `'first'` |
| `limitParam` | `'limit'` |
| `pageParam` | `'page'` |
| `startPage` | `1` |

| Option | Type |
|---|---|
| `limit` | number |
| `ops` | list |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.paging.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `ratelimit`

Rate limiting.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `burst` | `5` |
| `rate` | `5` |

| Option | Type |
|---|---|
| `now` | function |
| `sleep` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.ratelimit.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Inactive by default: leaving it out costs nothing at runtime.

#### `retry`

Retry.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `factor` | `2` |
| `maxDelay` | `2000` |
| `minDelay` | `50` |
| `retries` | `2` |
| `statuses` | `[408, 425, 429, 500, 502, 503, 504]` |

| Option | Type |
|---|---|
| `jitter` | boolean |
| `sleep` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.retry.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Inactive by default: leaving it out costs nothing at runtime.

#### `test`

Test transport.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |

| Option | Type |
|---|---|
| `entity` | map |
| `net` | map |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.test.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Installs the BASE transport that the wrapping features wrap, so it must be
  activated before them.
- Inactive by default: leaving it out costs nothing at runtime.

#### `timeout`

Timeout.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `ms` | `30000` |

| Option | Type |
|---|---|
| `clearTimer` | function |
| `now` | function |
| `setTimer` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.timeout.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Inactive by default: leaving it out costs nothing at runtime.

