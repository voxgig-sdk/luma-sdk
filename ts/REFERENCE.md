# Luma TypeScript SDK Reference

Complete API reference for the Luma TypeScript SDK.


## LumaSDK

### Constructor

```ts
new LumaSDK(options?: object)
```

Create a new SDK client instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `options` | `object` | SDK configuration options. |
| `options.apikey` | `string` | API key for authentication. |
| `options.base` | `string` | Base URL for API requests. |
| `options.prefix` | `string` | URL prefix appended after base. |
| `options.suffix` | `string` | URL suffix appended after path. |
| `options.headers` | `object` | Custom headers for all requests. |
| `options.feature` | `object` | Feature configuration. |
| `options.system` | `object` | System overrides (e.g. custom fetch). |


### Static Methods

#### `LumaSDK.test(testopts?, sdkopts?)`

Create a test client with mock features active.

```ts
const client = LumaSDK.test()
```

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `testopts` | `object` | Test feature options. |
| `sdkopts` | `object` | Additional SDK options merged with test defaults. |

**Returns:** `LumaSDK` instance in test mode.


### Instance Methods

#### `Calendar(data?: object)`

Create a new `Calendar` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `CalendarEntity` instance.

#### `CalendarAdmin(data?: object)`

Create a new `CalendarAdmin` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `CalendarAdminEntity` instance.

#### `CalendarCoupon(data?: object)`

Create a new `CalendarCoupon` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `CalendarCouponEntity` instance.

#### `CalendarEvent(data?: object)`

Create a new `CalendarEvent` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `CalendarEventEntity` instance.

#### `CalendarEventApproval(data?: object)`

Create a new `CalendarEventApproval` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `CalendarEventApprovalEntity` instance.

#### `CalendarEventRejection(data?: object)`

Create a new `CalendarEventRejection` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `CalendarEventRejectionEntity` instance.

#### `Contact(data?: object)`

Create a new `Contact` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `ContactEntity` instance.

#### `ContactBlock(data?: object)`

Create a new `ContactBlock` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `ContactBlockEntity` instance.

#### `ContactRestore(data?: object)`

Create a new `ContactRestore` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `ContactRestoreEntity` instance.

#### `ContactTag(data?: object)`

Create a new `ContactTag` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `ContactTagEntity` instance.

#### `ContactTagAssignment(data?: object)`

Create a new `ContactTagAssignment` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `ContactTagAssignmentEntity` instance.

#### `CoverImage(data?: object)`

Create a new `CoverImage` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `CoverImageEntity` instance.

#### `EntityLookup(data?: object)`

Create a new `EntityLookup` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `EntityLookupEntity` instance.

#### `Event(data?: object)`

Create a new `Event` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `EventEntity` instance.

#### `EventBlast(data?: object)`

Create a new `EventBlast` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `EventBlastEntity` instance.

#### `EventCancelRequest(data?: object)`

Create a new `EventCancelRequest` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `EventCancelRequestEntity` instance.

#### `EventCoupon(data?: object)`

Create a new `EventCoupon` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `EventCouponEntity` instance.

#### `EventTag(data?: object)`

Create a new `EventTag` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `EventTagEntity` instance.

#### `EventTagAssignment(data?: object)`

Create a new `EventTagAssignment` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `EventTagAssignmentEntity` instance.

#### `Guest(data?: object)`

Create a new `Guest` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `GuestEntity` instance.

#### `GuestInvite(data?: object)`

Create a new `GuestInvite` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `GuestInviteEntity` instance.

#### `GuestTicket(data?: object)`

Create a new `GuestTicket` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `GuestTicketEntity` instance.

#### `Host(data?: object)`

Create a new `Host` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `HostEntity` instance.

#### `ImageUpload(data?: object)`

Create a new `ImageUpload` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `ImageUploadEntity` instance.

#### `Member(data?: object)`

Create a new `Member` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `MemberEntity` instance.

#### `MembershipTier(data?: object)`

Create a new `MembershipTier` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `MembershipTierEntity` instance.

#### `OrganizationAdmin(data?: object)`

Create a new `OrganizationAdmin` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `OrganizationAdminEntity` instance.

#### `OrganizationCalendar(data?: object)`

Create a new `OrganizationCalendar` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `OrganizationCalendarEntity` instance.

#### `OrganizationEvent(data?: object)`

Create a new `OrganizationEvent` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `OrganizationEventEntity` instance.

#### `OrganizationEventTransfer(data?: object)`

Create a new `OrganizationEventTransfer` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `OrganizationEventTransferEntity` instance.

#### `Place(data?: object)`

Create a new `Place` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `PlaceEntity` instance.

#### `TicketType(data?: object)`

Create a new `TicketType` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `TicketTypeEntity` instance.

#### `User(data?: object)`

Create a new `User` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `UserEntity` instance.

#### `Webhook(data?: object)`

Create a new `Webhook` entity instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `data` | `object` | Initial entity data. |

**Returns:** `WebhookEntity` instance.

#### `options()`

Return a deep copy of the current SDK options.

**Returns:** `object`

#### `utility()`

Return a copy of the SDK utility object.

**Returns:** `object`

#### `direct(fetchargs?: object)`

Make a direct HTTP request to any API endpoint.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `fetchargs.path` | `string` | URL path with optional `{param}` placeholders. |
| `fetchargs.method` | `string` | HTTP method (default: `GET`). |
| `fetchargs.params` | `object` | Path parameter values for `{param}` substitution. |
| `fetchargs.query` | `object` | Query string parameters. |
| `fetchargs.headers` | `object` | Request headers (merged with defaults). |
| `fetchargs.body` | `any` | Request body (objects are JSON-serialized). |
| `fetchargs.ctrl` | `object` | Control options (e.g. `{ explain: true }`). |
| `fetchargs.ctrl.signal` | `AbortSignal` | Aborts the request in flight: `ok` is then `false` and `err.code` is `request_aborted`. |

**Returns:** `Promise<{ ok, status, headers, data }>`. On a failure
`ok` is `false` and `err` holds the error.

#### `prepare(fetchargs?: object)`

Prepare a fetch definition without sending the request. Accepts the
same parameters as `direct()`.

**Returns:** `Promise<{ url, method, headers, body } | Error>`

#### `tester(testopts?, sdkopts?)`

Alias for `LumaSDK.test()`.

**Returns:** `LumaSDK` instance in test mode.

#### Cancelling a call

Every entity operation takes an optional `ctrl` object after its match or
data, and an `AbortSignal` in `ctrl.signal` cancels the request in flight.
The operation then rejects with an error whose `code` is
`request_aborted` and whose `cause` is the signal's reason. A request
whose signal has already aborted is not sent. `stream()` takes the signal
as `callopts.signal`, and ends when it aborts.


---

## CalendarEntity

```ts
const calendar = client.Calendar()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `string | null` | Yes | Specify an image that has been uploaded to the Luma CDN. |
| `calendar_id` | `string` | Yes | Calendar ID, this usually starts with cal-. |
| `coordinate` | `any` | Yes | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `string | null` | Yes |  |
| `description` | `string | null` | Yes | Short description of the calendar. |
| `id` | `string` | Yes |  |
| `instagram_handle` | `string | null` | Yes | Instagram handle or profile URL (e.g. |
| `is_personal` | `boolean` | Yes |  |
| `launch_status` | `string` | Yes | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `string | null` | Yes | LinkedIn path, e.g. |
| `location` | `any` | Yes | City the calendar is based in (e.g. |
| `name` | `string` | Yes | Name of the calendar. |
| `slug` | `string | null` | Yes | URL slug for the calendar page (e.g. |
| `social_image_url` | `string | null` | Yes |  |
| `tiktok_handle` | `string | null` | Yes | TikTok handle or profile URL (e.g. |
| `tint_color` | `any` | Yes | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `string | null` | Yes | X (Twitter) handle or profile URL (e.g. |
| `url` | `string` | Yes |  |
| `website` | `string | null` | Yes | Website URL. |
| `youtube_handle` | `string | null` | Yes | YouTube handle or channel URL (e.g. |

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

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria. Resolves to the entity, whose record `data()` reads.

```ts
const result = await client.Calendar().load({ id: 'calendar_id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`. Resolves to the updated entity.

```ts
const result = await client.Calendar().update({
  id: 'calendar_id',
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `CalendarEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## CalendarAdminEntity

```ts
const calendar_admin = client.CalendarAdmin()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `string` | Yes |  |
| `email` | `string` | Yes |  |
| `emails` | `any[]` | Yes | Emails of the people to make admins. |
| `entries` | `any[]` | Yes | All of the calendar's admins after the add. |
| `first_name` | `string | null` | Yes |  |
| `id` | `string` | Yes |  |
| `last_name` | `string | null` | Yes |  |
| `name` | `string | null` | Yes |  |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.CalendarAdmin().create({
  avatar_url: 'example_avatar_url',
  email: 'example_email',
  emails: [],
  entries: [],
  first_name: 'example_first_name',
  id: 'example_id',
  last_name: 'example_last_name',
  name: 'example_name',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Resolves to an array of entities, one per record.

```ts
const results = await client.CalendarAdmin().list()
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `CalendarAdminEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## CalendarCouponEntity

```ts
const calendar_coupon = client.CalendarCoupon()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents_off` | `number | null` | Yes |  |
| `code` | `string` | Yes | This code is case insensitive. |
| `currency` | `any` | Yes |  |
| `discount` | `any` | Yes |  |
| `event_ticket_type_id` | `string | null` | No | The ticket type this coupon is restricted to, if any. |
| `id` | `string` | Yes |  |
| `percent_off` | `number | null` | Yes |  |
| `remaining_count` | `number` | Yes | Number of times the coupon can be used. |
| `valid_end_at` | `any` | Yes |  |
| `valid_start_at` | `any` | Yes |  |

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

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.CalendarCoupon().create({
  cents_off: 1,
  code: 'example_code',
  currency: 'example_currency',
  discount: 'example_discount',
  id: 'example_id',
  percent_off: 1,
  remaining_count: 1,
  valid_end_at: 'example_valid_end_at',
  valid_start_at: 'example_valid_start_at',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Resolves to an array of entities, one per record.

```ts
const results = await client.CalendarCoupon().list()
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`. Resolves to the updated entity.

```ts
const result = await client.CalendarCoupon().update({
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `CalendarCouponEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## CalendarEventEntity

```ts
const calendar_event = client.CalendarEvent()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes |  |
| `status` | `string` | Yes |  |
| `submitted_by` | `any` | Yes | The user who submitted or added this event to the calendar. |
| `tags` | `any[]` | Yes |  |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.CalendarEvent().create({
  id: 'example_id',
  status: 'example_status',
  submitted_by: 'example_submitted_by',
  tags: [],
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Resolves to an array of entities, one per record.

```ts
const results = await client.CalendarEvent().list()
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria. Resolves to the entity, whose record `data()` reads.

```ts
const result = await client.CalendarEvent().load()
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `CalendarEventEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## CalendarEventApprovalEntity

```ts
const calendar_event_approval = client.CalendarEventApproval()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `calendar_event_id` | `string` | Yes | Calendar event ID (starts with `calev-`). |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.CalendarEventApproval().create({
  calendar_event_id: 'example_calendar_event_id',
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `CalendarEventApprovalEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## CalendarEventRejectionEntity

```ts
const calendar_event_rejection = client.CalendarEventRejection()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `calendar_event_id` | `string` | Yes | Calendar event ID (starts with `calev-`). |
| `message` | `string` | No | Optional message to email the submitter explaining the rejection. |
| `notify_submitter` | `boolean` | No | Email the submitter that their event wasn’t included. |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.CalendarEventRejection().create({
  calendar_event_id: 'example_calendar_event_id',
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `CalendarEventRejectionEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## ContactEntity

```ts
const contact = client.Contact()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `string` | Yes |  |
| `contacts` | `any[]` | Yes | Information about the contacts you want to import. |
| `created_at` | `string` | Yes | ISO 8601 Datetime. |
| `email` | `string` | Yes |  |
| `event_approved_count` | `number` | Yes |  |
| `event_checked_in_count` | `number` | Yes |  |
| `first_name` | `string | null` | Yes |  |
| `id` | `string` | Yes |  |
| `last_name` | `string | null` | Yes |  |
| `membership` | `any` | Yes |  |
| `name` | `string | null` | Yes |  |
| `revenue_usd_cents` | `number` | Yes |  |
| `tags` | `any` | No | Tag IDs or tag names to apply to the contacts. |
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

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.Contact().create({
  avatar_url: 'example_avatar_url',
  contacts: [],
  created_at: 'example_created_at',
  email: 'example_email',
  event_approved_count: 1,
  event_checked_in_count: 1,
  first_name: 'example_first_name',
  id: 'example_id',
  last_name: 'example_last_name',
  membership: 'example_membership',
  name: 'example_name',
  revenue_usd_cents: 1,
  user_id: 'example_user_id',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Resolves to an array of entities, one per record.

```ts
const results = await client.Contact().list()
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria. Resolves to the entity, marked as deleted.

```ts
const result = await client.Contact().remove({ id: 'id' })
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `ContactEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## ContactBlockEntity

```ts
const contact_block = client.ContactBlock()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `contact_id` | `string` | No | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | `string` | No | Email of the contact. |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.ContactBlock().create({
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `ContactBlockEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## ContactRestoreEntity

```ts
const contact_restore = client.ContactRestore()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `contact_id` | `string` | No | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | `string` | No | Email of the contact. |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.ContactRestore().create({
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `ContactRestoreEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## ContactTagEntity

```ts
const contact_tag = client.ContactTag()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `color` | `any` | No |  |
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

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.ContactTag().create({
  id: 'example_id',
  name: 'example_name',
  tag_id: 'example_tag_id',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Resolves to an array of entities, one per record.

```ts
const results = await client.ContactTag().list()
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria. Resolves to the entity, marked as deleted.

```ts
const result = await client.ContactTag().remove({ id: 'id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`. Resolves to the updated entity.

```ts
const result = await client.ContactTag().update({
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `ContactTagEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## ContactTagAssignmentEntity

```ts
const contact_tag_assignment = client.ContactTagAssignment()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `applied_count` | `number` | Yes | Number of contacts the tag was successfully applied to |
| `emails` | `any[]` | No | Array of email addresses to apply the tag to |
| `skipped_count` | `number` | Yes | Number of users skipped because they are not calendar contacts |
| `tag` | `string` | Yes | Tag ID (e.g., 'tag-123') or tag name |
| `user_ids` | `any[]` | No | Array of user IDs to apply the tag to |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.ContactTagAssignment().create({
  applied_count: 1,
  skipped_count: 1,
  tag: 'example_tag',
})
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria. Resolves to the entity, marked as deleted.

```ts
const result = await client.ContactTagAssignment().remove()
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `ContactTagAssignmentEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## CoverImageEntity

```ts
const cover_image = client.CoverImage()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `colors` | `any` | Yes | Dominant colors of the image as hex strings. |
| `description` | `string | null` | Yes |  |
| `id` | `string` | Yes |  |
| `image_url` | `string` | Yes | Pass this as `cover_url` when creating or updating an event. |
| `tags` | `any[]` | Yes |  |

### Operations

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Resolves to an array of entities, one per record.

```ts
const results = await client.CoverImage().list({ query: "example" })
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `CoverImageEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## EntityLookupEntity

```ts
const entity_lookup = client.EntityLookup()
```

### Operations

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria. Resolves to the entity, whose record `data()` reads.

```ts
const result = await client.EntityLookup().load({ slug: 'slug' })
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `EntityLookupEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## EventEntity

```ts
const event = client.Event()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `can_register_for_multiple_tickets` | `boolean` | No | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `confirmation_email_md` | `string` | No | Your message in the confirmation email, sent when a registration is confirmed, including when you approve a guest. |
| `cover_url` | `string` | No | Specify an image that has been uploaded to the Luma CDN. |
| `create_meeting` | `string` | No | Create a new Zoom meeting or Google Meet with the Zoom or Google account the user has connected to Luma, and use its join link as the event's `meeting_url`. |
| `declined_email_md` | `string` | No | Your message in the email sent when you decline a guest's registration. |
| `description_md` | `string` | No | Format your text with Markdown. |
| `end_at` | `string` | No | ISO 8601 Datetime. |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `feedback_email` | `Record<string, any>` | Yes | Settings for the post-event feedback email sent to guests. |
| `font` | `any` | No | Font for the event name and headings on the event page. |
| `geo_address_json` | `any` | No | In-person location. |
| `id` | `string` | Yes |  |
| `location_visibility` | `string` | No | Set to `guests-only` to hide the precise location from people who haven't been approved — they'll see only the city and approximate area. |
| `max_capacity` | `number | null` | No | Once an event hits the max capacity, the event will be marked as sold out and registration will automatically be closed. |
| `meeting_url` | `string` | No | Join link for online events (Zoom, Google Meet, etc.). |
| `name` | `string` | Yes |  |
| `name_requirement` | `string` | No | How to collect guest names: `full-name` uses a single field; `first-last` uses separate first and last name fields. |
| `pending_approval_email_md` | `string` | No | Your message in the email sent to guests awaiting approval or joining the waitlist. |
| `phone_number_requirement` | `any` | No |  |
| `registration_open` | `boolean` | No | Whether to accept registrations. |
| `registration_questions` | `any[]` | No |  |
| `reminders_disabled` | `boolean` | No | By default, Luma will send reminders before the event. |
| `show_guest_list` | `boolean` | No | When the guest list is shown, approved guests will be able to see who else is going to the event. |
| `slug` | `string` | No | The URL slug for the event. |
| `start_at` | `string` | Yes | ISO 8601 Datetime. |
| `suppress_email` | `boolean` | No | If true, Luma will not email guests when updating the event name, time, or location. |
| `suppress_notifications` | `boolean` | No | Use `suppress_email` instead. |
| `tax_config` | `any` | No | Tax added on top of ticket prices for this event only, overriding the calendar’s tax setting. |
| `theme` | `string` | No | Theme for the event page. |
| `ticket_types` | `any[]` | No | Ticket types to create the event with. |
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

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.Event().create({
  event_id: 'example_event_id',
  feedback_email: {},
  id: 'example_id',
  name: 'example_name',
  start_at: 'example_start_at',
  timezone: 'example_timezone',
})
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria. Resolves to the entity, whose record `data()` reads.

```ts
const result = await client.Event().load({ event_id: 'event_id' })
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria. Resolves to the entity, marked as deleted.

```ts
const result = await client.Event().remove({ id: 'id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`. Resolves to the updated entity.

```ts
const result = await client.Event().update({
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `EventEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## EventBlastEntity

```ts
const event_blast = client.EventBlast()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `blast_id` | `string` | Yes | Blast ID, this usually starts with ep- |
| `can_edit` | `boolean` | Yes |  |
| `can_reschedule` | `boolean` | Yes | True until the blast is sent. |
| `content_md` | `string` | Yes | The message, in markdown. |
| `email_open_count` | `number` | Yes |  |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `id` | `string` | Yes |  |
| `recipient_count` | `number` | Yes | Guests emailed. |
| `recipient_groups` | `any[]` | Yes | Who gets the blast. |
| `scheduled_for` | `string` | Yes | ISO 8601 Datetime. |
| `sender` | `Record<string, any>` | Yes |  |
| `sent_at` | `any` | Yes |  |
| `status` | `string` | Yes | `scheduled` until the send finishes, then `sent`. |
| `subject` | `string | null` | Yes | Email subject line. |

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

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.EventBlast().create({
  blast_id: 'example_blast_id',
  can_edit: true,
  can_reschedule: true,
  content_md: 'example_content_md',
  email_open_count: 1,
  event_id: 'example_event_id',
  id: 'example_id',
  recipient_count: 1,
  recipient_groups: [],
  scheduled_for: 'example_scheduled_for',
  sender: {},
  sent_at: 'example_sent_at',
  status: 'example_status',
  subject: 'example_subject',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Resolves to an array of entities, one per record.

```ts
const results = await client.EventBlast().list({ event_id: "example" })
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria. Resolves to the entity, whose record `data()` reads.

```ts
const result = await client.EventBlast().load({ blast_id: 'blast_id' })
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria. Resolves to the entity, marked as deleted.

```ts
const result = await client.EventBlast().remove({ id: 'id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`. Resolves to the updated entity.

```ts
const result = await client.EventBlast().update({
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `EventBlastEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## EventCancelRequestEntity

```ts
const event_cancel_request = client.EventCancelRequest()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cancellation_token` | `string` | Yes | A short-lived token to confirm the cancellation. |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `guest_count` | `number` | Yes | The number of approved guests for this event. |
| `is_paid` | `boolean` | Yes | Whether the event has paid guests. |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.EventCancelRequest().create({
  cancellation_token: 'example_cancellation_token',
  event_id: 'example_event_id',
  guest_count: 1,
  is_paid: true,
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `EventCancelRequestEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## EventCouponEntity

```ts
const event_coupon = client.EventCoupon()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents_off` | `number | null` | Yes |  |
| `code` | `string` | Yes | This code is case insensitive. |
| `currency` | `any` | Yes |  |
| `discount` | `any` | Yes |  |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `string | null` | No | The ticket type this coupon is restricted to, if any. |
| `id` | `string` | Yes |  |
| `percent_off` | `number | null` | Yes |  |
| `remaining_count` | `number` | Yes | Number of times the coupon can be used. |
| `valid_end_at` | `any` | Yes |  |
| `valid_start_at` | `any` | Yes |  |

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

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.EventCoupon().create({
  cents_off: 1,
  code: 'example_code',
  currency: 'example_currency',
  discount: 'example_discount',
  event_id: 'example_event_id',
  id: 'example_id',
  percent_off: 1,
  remaining_count: 1,
  valid_end_at: 'example_valid_end_at',
  valid_start_at: 'example_valid_start_at',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Resolves to an array of entities, one per record.

```ts
const results = await client.EventCoupon().list({ event_id: "example" })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`. Resolves to the updated entity.

```ts
const result = await client.EventCoupon().update({
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `EventCouponEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## EventTagEntity

```ts
const event_tag = client.EventTag()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `color` | `any` | No |  |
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

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.EventTag().create({
  id: 'example_id',
  name: 'example_name',
  tag_id: 'example_tag_id',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Resolves to an array of entities, one per record.

```ts
const results = await client.EventTag().list()
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria. Resolves to the entity, marked as deleted.

```ts
const result = await client.EventTag().remove({ id: 'id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`. Resolves to the updated entity.

```ts
const result = await client.EventTag().update({
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `EventTagEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## EventTagAssignmentEntity

```ts
const event_tag_assignment = client.EventTagAssignment()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `applied_count` | `number` | Yes | Number of events the tag was successfully applied to |
| `event_ids` | `any[]` | Yes | Array of event IDs to apply the tag to |
| `skipped_count` | `number` | Yes | Number of events skipped because they are not on this calendar |
| `tag` | `string` | Yes | Tag ID (e.g., 'tag-123') or tag name |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.EventTagAssignment().create({
  applied_count: 1,
  event_ids: [],
  skipped_count: 1,
  tag: 'example_tag',
})
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria. Resolves to the entity, marked as deleted.

```ts
const result = await client.EventTagAssignment().remove()
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `EventTagAssignmentEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## GuestEntity

```ts
const guest = client.Guest()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `approval_status` | `string` | Yes | Optional. |
| `attribution_params` | `any` | Yes | Marketing parameters captured from the URL when the guest registered: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and ad click IDs such as `gclid` or `fbclid`. |
| `check_in_qr_code` | `string` | Yes |  |
| `eth_address` | `any` | Yes |  |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `event_ticket_orders` | `any[]` | Yes | Detailed ticket orders for this guest. |
| `event_tickets` | `any[]` | Yes |  |
| `guest_id` | `string` | Yes | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `guests` | `any[]` | Yes |  |
| `id` | `string` | Yes |  |
| `invited_at` | `any` | Yes | When the guest was invited to the event. |
| `joined_at` | `any` | Yes | When the guest first clicked the virtual join link (luma.com/join/...). |
| `message` | `any` | No | Optional. |
| `phone_number` | `string | null` | Yes |  |
| `registered_at` | `any` | Yes | When the guest registered for the event. |
| `registration_answers` | `any` | Yes |  |
| `send_email` | `boolean | null` | No | Optional. |
| `should_refund` | `boolean` | No | If you are moving a guest who has paid to `declined`, `waitlist`, or `pending_approval`, should we refund their payment? |
| `skipped` | `any[]` | Yes | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |
| `solana_address` | `any` | Yes |  |
| `status` | `string` | Yes |  |
| `ticket` | `any` | No | Optional. |
| `tickets` | `any` | No | Optional. |
| `user_email` | `string` | Yes |  |
| `user_first_name` | `string | null` | Yes |  |
| `user_id` | `string` | Yes |  |
| `user_last_name` | `string | null` | Yes |  |
| `user_name` | `string | null` | Yes |  |
| `utm_source` | `string | null` | Yes | The UTM source parameter captured when the guest registered (from the `?utm_source=` query parameter). |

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

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.Guest().create({
  approval_status: 'example_approval_status',
  attribution_params: 'example_attribution_params',
  check_in_qr_code: 'example_check_in_qr_code',
  eth_address: 'example_eth_address',
  event_id: 'example_event_id',
  event_ticket_orders: [],
  event_tickets: [],
  guest_id: 'example_guest_id',
  guests: [],
  id: 'example_id',
  invited_at: 'example_invited_at',
  joined_at: 'example_joined_at',
  phone_number: 'example_phone_number',
  registered_at: 'example_registered_at',
  registration_answers: 'example_registration_answers',
  skipped: [],
  solana_address: 'example_solana_address',
  status: 'example_status',
  user_email: 'example_user_email',
  user_first_name: 'example_user_first_name',
  user_id: 'example_user_id',
  user_last_name: 'example_user_last_name',
  user_name: 'example_user_name',
  utm_source: 'example_utm_source',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Resolves to an array of entities, one per record.

```ts
const results = await client.Guest().list({ event_id: "example" })
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria. Resolves to the entity, whose record `data()` reads.

```ts
const result = await client.Guest().load({ id: 'guest_id', event_id: 'event_id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`. Resolves to the updated entity.

```ts
const result = await client.Guest().update({
  id: 'guest_id',
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `GuestEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## GuestInviteEntity

```ts
const guest_invite = client.GuestInvite()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `guests` | `any[]` | Yes | Information about the guests you want to invite to the event. |
| `message` | `any` | No | Personalize the message that will be included in the invite. |
| `skipped` | `any[]` | Yes | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.GuestInvite().create({
  event_id: 'example_event_id',
  guests: [],
  skipped: [],
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `GuestInviteEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## GuestTicketEntity

```ts
const guest_ticket = client.GuestTicket()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `guest_id` | `string` | Yes | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `refunds` | `any[]` | Yes | Refunds issued for the removed tickets, one per ticket order. |
| `send_email` | `boolean | null` | No | Optional. |
| `should_refund` | `boolean | null` | No | Optional. |
| `ticket_ids_to_remove` | `any[]` | No | Existing ticket IDs to invalidate. |
| `tickets_to_add` | `any[]` | No | Complimentary tickets to grant. |

### Operations

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`. Resolves to the updated entity.

```ts
const result = await client.GuestTicket().update({
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `GuestTicketEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## HostEntity

```ts
const host = client.Host()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `access_level` | `any` | No | Defaults to manager. |
| `email` | `string` | Yes | Email of the host to update. |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `is_visible` | `boolean` | No | Whether the host is shown on the event page. |
| `name` | `string` | No | Name of the host you are adding. |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.Host().create({
  email: 'example_email',
  event_id: 'example_event_id',
})
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria. Resolves to the entity, marked as deleted.

```ts
const result = await client.Host().remove()
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`. Resolves to the updated entity.

```ts
const result = await client.Host().update({
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `HostEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## ImageUploadEntity

```ts
const image_upload = client.ImageUpload()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `content_type` | `any` | No |  |
| `file_url` | `string` | Yes |  |
| `upload_url` | `string` | Yes | You'll upload your image here using a PUT request. |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.ImageUpload().create({
  file_url: 'example_file_url',
  upload_url: 'example_upload_url',
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `ImageUploadEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## MemberEntity

```ts
const member = client.Member()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `email` | `string` | Yes |  |
| `membership_id` | `string` | Yes |  |
| `membership_tier_id` | `string` | Yes |  |
| `registration_answers` | `any[]` | No |  |
| `skip_payment` | `boolean` | No | Set to true for paid tiers when handling payment externally. |
| `status` | `string` | Yes |  |
| `user_id` | `string` | Yes | User ID (e.g., 'usr-xxx') or email address |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.Member().create({
  email: 'example_email',
  membership_id: 'example_membership_id',
  membership_tier_id: 'example_membership_tier_id',
  status: 'example_status',
  user_id: 'example_user_id',
})
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`. Resolves to the updated entity.

```ts
const result = await client.Member().update({
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `MemberEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## MembershipTierEntity

```ts
const membership_tier = client.MembershipTier()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `access_info` | `any` | Yes |  |
| `description` | `string | null` | Yes |  |
| `id` | `string` | Yes |  |
| `is_hidden` | `boolean` | Yes | Hidden tiers aren't shown on the calendar page and can't be joined by visitors, but members can still be added via the API. |
| `name` | `string` | Yes |  |
| `registration_questions` | `any[]` | Yes | Questions members answer when joining this tier. |
| `tint_color` | `string` | Yes | A hex color like '#bb2dc7'. |

### Operations

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Resolves to an array of entities, one per record.

```ts
const results = await client.MembershipTier().list()
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `MembershipTierEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## OrganizationAdminEntity

```ts
const organization_admin = client.OrganizationAdmin()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `api_id` | `string` | Yes | Use `id` instead. |
| `avatar_url` | `string` | Yes |  |
| `email` | `string` | Yes |  |
| `first_name` | `string | null` | Yes |  |
| `id` | `string` | Yes |  |
| `last_name` | `string | null` | Yes |  |
| `name` | `string | null` | Yes |  |

### Operations

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Resolves to an array of entities, one per record.

```ts
const results = await client.OrganizationAdmin().list()
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `OrganizationAdminEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## OrganizationCalendarEntity

```ts
const organization_calendar = client.OrganizationCalendar()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `string | null` | Yes | Specify an image that has been uploaded to the Luma CDN. |
| `coordinate` | `any` | Yes | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `string | null` | Yes |  |
| `description` | `string | null` | Yes | Short description of the calendar. |
| `id` | `string` | Yes |  |
| `instagram_handle` | `string | null` | Yes | Instagram handle or profile URL (e.g. |
| `is_personal` | `boolean` | Yes |  |
| `launch_status` | `string` | Yes | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `string | null` | Yes | LinkedIn path, e.g. |
| `location` | `any` | Yes | City the calendar is based in (e.g. |
| `name` | `string` | Yes | Name of the calendar. |
| `slug` | `string | null` | Yes | URL slug for the calendar page (e.g. |
| `social_image_url` | `string | null` | Yes |  |
| `tiktok_handle` | `string | null` | Yes | TikTok handle or profile URL (e.g. |
| `tint_color` | `any` | Yes | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `string | null` | Yes | X (Twitter) handle or profile URL (e.g. |
| `url` | `string` | Yes |  |
| `website` | `string | null` | Yes | Website URL. |
| `youtube_handle` | `string | null` | Yes | YouTube handle or channel URL (e.g. |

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

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.OrganizationCalendar().create({
  avatar_url: 'example_avatar_url',
  coordinate: 'example_coordinate',
  cover_image_url: 'example_cover_image_url',
  description: 'example_description',
  id: 'example_id',
  instagram_handle: 'example_instagram_handle',
  is_personal: true,
  launch_status: 'example_launch_status',
  linkedin_handle: 'example_linkedin_handle',
  location: 'example_location',
  name: 'example_name',
  slug: 'example_slug',
  social_image_url: 'example_social_image_url',
  tiktok_handle: 'example_tiktok_handle',
  tint_color: 'example_tint_color',
  twitter_handle: 'example_twitter_handle',
  url: 'example_url',
  website: 'example_website',
  youtube_handle: 'example_youtube_handle',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Resolves to an array of entities, one per record.

```ts
const results = await client.OrganizationCalendar().list()
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `OrganizationCalendarEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## OrganizationEventEntity

```ts
const organization_event = client.OrganizationEvent()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `api_id` | `string` | Yes | Use `id` instead. |
| `calendar_api_id` | `string` | Yes | Use `calendar_id` instead. |
| `calendar_id` | `string` | Yes |  |
| `can_register_for_multiple_tickets` | `boolean` | Yes | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `coordinate` | `any` | Yes | Latitude and longitude of the event location. |
| `cover_url` | `string` | Yes |  |
| `created_at` | `string` | Yes | ISO 8601 Datetime. |
| `display_price` | `any` | Yes | The starting ticket price shown on the event card. |
| `duration_interval` | `string` | Yes | ISO 8601 Duration. |
| `end_at` | `string` | Yes | ISO 8601 Datetime. |
| `feedback_email` | `Record<string, any>` | Yes | Settings for the post-event feedback email sent to guests. |
| `geo_address_json` | `any` | Yes |  |
| `geo_latitude` | `string | null` | Yes | Use `coordinate.latitude` instead. |
| `geo_longitude` | `string | null` | Yes | Use `coordinate.longitude` instead. |
| `id` | `string` | Yes |  |
| `location_type` | `string` | Yes | `offline` for in-person events. |
| `location_visibility` | `string` | Yes | Whether the event's address is shown to everyone or only to approved guests. |
| `managing_calendars` | `any[]` | Yes | Calendars with manage access to this event, with the event's status on each. |
| `max_capacity` | `number | null` | Yes | The maximum number of approved tickets allowed across all ticket types, as configured by the host. |
| `meeting_url` | `string | null` | Yes |  |
| `name` | `string` | Yes |  |
| `platform` | `string` | Yes |  |
| `registration_open` | `boolean` | Yes | Whether the host is accepting registrations. |
| `registration_questions` | `any[]` | No |  |
| `require_approval` | `boolean` | Yes | `true` if registering requires host approval — i.e. |
| `spots_remaining` | `number | null` | Yes | Spots left before the event hits its max capacity. |
| `start_at` | `string` | Yes | ISO 8601 Datetime. |
| `timezone` | `string` | Yes | IANA Timezone, e.g. |
| `url` | `string` | Yes |  |
| `user_api_id` | `string` | Yes | Use `user_id` instead. |
| `user_id` | `string` | Yes |  |
| `visibility` | `string` | Yes |  |
| `waitlist_status` | `string` | Yes | `enabled` if the event has a waitlist. |
| `zoom_meeting_url` | `string | null` | Yes | Use `meeting_url` instead. |

### Operations

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Resolves to an array of entities, one per record.

```ts
const results = await client.OrganizationEvent().list()
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `OrganizationEventEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## OrganizationEventTransferEntity

```ts
const organization_event_transfer = client.OrganizationEventTransfer()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `calendar_id` | `string` | Yes | Destination calendar ID, this usually starts with cal-. |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |

### Operations

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.OrganizationEventTransfer().create({
  calendar_id: 'example_calendar_id',
  event_id: 'example_event_id',
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `OrganizationEventTransferEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## PlaceEntity

```ts
const place = client.Place()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `coordinate` | `any` | Yes |  |
| `full_address` | `string | null` | Yes |  |
| `name` | `string | null` | Yes |  |
| `place_id` | `string` | Yes | Google Maps Place ID. |

### Operations

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Resolves to an array of entities, one per record.

```ts
const results = await client.Place().list({ query: "example" })
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `PlaceEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## TicketTypeEntity

```ts
const ticket_type = client.TicketType()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents` | `any` | No | Price in the currency's minor unit (e.g. |
| `currency` | `string | null` | No | ISO 4217 currency code like `usd`. |
| `description` | `string` | No |  |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `string` | Yes | Ticket type ID, this usually starts with ttype- |
| `id` | `string` | Yes |  |
| `is_flexible` | `boolean` | No | Pay-what-you-want pricing: guests choose an amount of at least `min_cents`. |
| `is_hidden` | `boolean` | No |  |
| `max_capacity` | `number | null` | No |  |
| `min_cents` | `any` | No | Minimum amount for pay-what-you-want pricing, in the currency's minor unit. |
| `name` | `string` | Yes |  |
| `require_approval` | `boolean` | No |  |
| `type` | `string` | Yes |  |
| `valid_end_at` | `any` | No |  |
| `valid_start_at` | `any` | No |  |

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

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.TicketType().create({
  event_id: 'example_event_id',
  event_ticket_type_id: 'example_event_ticket_type_id',
  id: 'example_id',
  name: 'example_name',
  type: 'example_type',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Resolves to an array of entities, one per record.

```ts
const results = await client.TicketType().list({ event_id: "example" })
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria. Resolves to the entity, whose record `data()` reads.

```ts
const result = await client.TicketType().load({ event_ticket_type_id: 'event_ticket_type_id' })
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria. Resolves to the entity, marked as deleted.

```ts
const result = await client.TicketType().remove({ id: 'id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`. Resolves to the updated entity.

```ts
const result = await client.TicketType().update({
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `TicketTypeEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## UserEntity

```ts
const user = client.User()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `string` | Yes |  |
| `email` | `string` | Yes |  |
| `first_name` | `string | null` | Yes |  |
| `id` | `string` | Yes |  |
| `last_name` | `string | null` | Yes |  |
| `name` | `string | null` | Yes |  |

### Operations

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria. Resolves to the entity, whose record `data()` reads.

```ts
const result = await client.User().load({ id: 'user_id' })
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `UserEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


---

## WebhookEntity

```ts
const webhook = client.Webhook()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `created_at` | `string` | Yes | ISO 8601 Datetime. |
| `event_types` | `any[]` | Yes |  |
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

#### `create(data: object, ctrl?: object)`

Create a new entity with the given data. Resolves to the created entity.

```ts
const result = await client.Webhook().create({
  created_at: 'example_created_at',
  event_types: [],
  id: 'example_id',
  secret: 'example_secret',
  status: 'example_status',
  url: 'example_url',
})
```

#### `list(match: object, ctrl?: object)`

List entities matching the given criteria. Resolves to an array of entities, one per record.

```ts
const results = await client.Webhook().list()
```

#### `load(match: object, ctrl?: object)`

Load a single entity matching the given criteria. Resolves to the entity, whose record `data()` reads.

```ts
const result = await client.Webhook().load({ id: 'webhook_id' })
```

#### `remove(match: object, ctrl?: object)`

Remove the entity matching the given criteria. Resolves to the entity, marked as deleted.

```ts
const result = await client.Webhook().remove({ id: 'webhook_id' })
```

#### `update(data: object, ctrl?: object)`

Update an existing entity. The data must include the entity `id`. Resolves to the updated entity.

```ts
const result = await client.Webhook().update({
  id: 'webhook_id',
  // Fields to update
})
```

### Common Methods

#### `data(data?: object)`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `match(match?: object)`

Get or set the entity match criteria. Works the same as `data()`.

#### `make()`

Create a new `WebhookEntity` instance with the same client and
options.

#### `client()`

Return the parent `LumaSDK` instance.

#### `entopts()`

Return a copy of the entity options.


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

```ts
const client = new LumaSDK({
  feature: {
    debug: { active: true },
    idempotency: { active: true },
    metrics: { active: true },
    paging: { active: true },
    ratelimit: { active: true },
    retry: { active: true },
    test: { active: true },
    timeout: { active: true },
  }
})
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

