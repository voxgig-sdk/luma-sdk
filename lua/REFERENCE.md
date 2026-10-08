# Luma Lua SDK Reference

Complete API reference for the Luma Lua SDK.


## LumaSDK

### Constructor

```lua
local sdk = require("luma_sdk")
local client = sdk.new(options)
```

Create a new SDK client instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `options` | `table` | SDK configuration options. |
| `options.apikey` | `string` | API key for authentication. |
| `options.base` | `string` | Base URL for API requests. |
| `options.prefix` | `string` | URL prefix appended after base. |
| `options.suffix` | `string` | URL suffix appended after path. |
| `options.headers` | `table` | Custom headers for all requests. |
| `options.feature` | `table` | Feature configuration. |
| `options.system` | `table` | System overrides (e.g. custom fetch). |


### Static Methods

#### `sdk.test(testopts?, sdkopts?)`

Create a test client with mock features active. Both arguments are optional.

```lua
local client = sdk.test()
```


### Instance Methods

#### `Calendar(data)`

Create a new `Calendar` entity instance. Pass `nil` for no initial data.

#### `CalendarAdmin(data)`

Create a new `CalendarAdmin` entity instance. Pass `nil` for no initial data.

#### `CalendarCoupon(data)`

Create a new `CalendarCoupon` entity instance. Pass `nil` for no initial data.

#### `CalendarEvent(data)`

Create a new `CalendarEvent` entity instance. Pass `nil` for no initial data.

#### `CalendarEventApproval(data)`

Create a new `CalendarEventApproval` entity instance. Pass `nil` for no initial data.

#### `CalendarEventRejection(data)`

Create a new `CalendarEventRejection` entity instance. Pass `nil` for no initial data.

#### `Contact(data)`

Create a new `Contact` entity instance. Pass `nil` for no initial data.

#### `ContactBlock(data)`

Create a new `ContactBlock` entity instance. Pass `nil` for no initial data.

#### `ContactRestore(data)`

Create a new `ContactRestore` entity instance. Pass `nil` for no initial data.

#### `ContactTag(data)`

Create a new `ContactTag` entity instance. Pass `nil` for no initial data.

#### `ContactTagAssignment(data)`

Create a new `ContactTagAssignment` entity instance. Pass `nil` for no initial data.

#### `CoverImage(data)`

Create a new `CoverImage` entity instance. Pass `nil` for no initial data.

#### `EntityLookup(data)`

Create a new `EntityLookup` entity instance. Pass `nil` for no initial data.

#### `Event(data)`

Create a new `Event` entity instance. Pass `nil` for no initial data.

#### `EventBlast(data)`

Create a new `EventBlast` entity instance. Pass `nil` for no initial data.

#### `EventCancelRequest(data)`

Create a new `EventCancelRequest` entity instance. Pass `nil` for no initial data.

#### `EventCoupon(data)`

Create a new `EventCoupon` entity instance. Pass `nil` for no initial data.

#### `EventTag(data)`

Create a new `EventTag` entity instance. Pass `nil` for no initial data.

#### `EventTagAssignment(data)`

Create a new `EventTagAssignment` entity instance. Pass `nil` for no initial data.

#### `Guest(data)`

Create a new `Guest` entity instance. Pass `nil` for no initial data.

#### `GuestInvite(data)`

Create a new `GuestInvite` entity instance. Pass `nil` for no initial data.

#### `GuestTicket(data)`

Create a new `GuestTicket` entity instance. Pass `nil` for no initial data.

#### `Host(data)`

Create a new `Host` entity instance. Pass `nil` for no initial data.

#### `ImageUpload(data)`

Create a new `ImageUpload` entity instance. Pass `nil` for no initial data.

#### `Member(data)`

Create a new `Member` entity instance. Pass `nil` for no initial data.

#### `MembershipTier(data)`

Create a new `MembershipTier` entity instance. Pass `nil` for no initial data.

#### `OrganizationAdmin(data)`

Create a new `OrganizationAdmin` entity instance. Pass `nil` for no initial data.

#### `OrganizationCalendar(data)`

Create a new `OrganizationCalendar` entity instance. Pass `nil` for no initial data.

#### `OrganizationEvent(data)`

Create a new `OrganizationEvent` entity instance. Pass `nil` for no initial data.

#### `OrganizationEventTransfer(data)`

Create a new `OrganizationEventTransfer` entity instance. Pass `nil` for no initial data.

#### `Place(data)`

Create a new `Place` entity instance. Pass `nil` for no initial data.

#### `TicketType(data)`

Create a new `TicketType` entity instance. Pass `nil` for no initial data.

#### `User(data)`

Create a new `User` entity instance. Pass `nil` for no initial data.

#### `Webhook(data)`

Create a new `Webhook` entity instance. Pass `nil` for no initial data.

#### `options_map() -> table`

Return a deep copy of the current SDK options.

#### `get_utility() -> Utility`

Return a copy of the SDK utility object.

#### `direct(fetchargs) -> table, err`

Make a direct HTTP request to any API endpoint.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `fetchargs.path` | `string` | URL path with optional `{param}` placeholders. |
| `fetchargs.method` | `string` | HTTP method (default: `"GET"`). |
| `fetchargs.params` | `table` | Path parameter values for `{param}` substitution. |
| `fetchargs.query` | `table` | Query string parameters. |
| `fetchargs.headers` | `table` | Request headers (merged with defaults). |
| `fetchargs.body` | `any` | Request body (tables are JSON-serialized). |
| `fetchargs.ctrl` | `table` | Control options (e.g. `{ explain = true }`). |

**Returns:** `table, err`

#### `prepare(fetchargs) -> table, err`

Prepare a fetch definition without sending the request. Accepts the
same parameters as `direct()`.

**Returns:** `table, err`


---

## CalendarEntity

```lua
local calendar = client:Calendar(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `string|nil` | Yes | Specify an image that has been uploaded to the Luma CDN. |
| `calendar_id` | `string` | Yes | Calendar ID, this usually starts with cal-. |
| `coordinate` | `any` | Yes | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `string|nil` | Yes |  |
| `description` | `string|nil` | Yes | Short description of the calendar. |
| `id` | `string` | Yes |  |
| `instagram_handle` | `string|nil` | Yes | Instagram handle or profile URL (e.g. |
| `is_personal` | `boolean` | Yes |  |
| `launch_status` | `string` | Yes | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `string|nil` | Yes | LinkedIn path, e.g. |
| `location` | `any` | Yes | City the calendar is based in (e.g. |
| `name` | `string` | Yes | Name of the calendar. |
| `slug` | `string|nil` | Yes | URL slug for the calendar page (e.g. |
| `social_image_url` | `string|nil` | Yes |  |
| `tiktok_handle` | `string|nil` | Yes | TikTok handle or profile URL (e.g. |
| `tint_color` | `any` | Yes | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `string|nil` | Yes | X (Twitter) handle or profile URL (e.g. |
| `url` | `string` | Yes |  |
| `website` | `string|nil` | Yes | Website URL. |
| `youtube_handle` | `string|nil` | Yes | YouTube handle or channel URL (e.g. |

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

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, or `nil` and an error on failure.

```lua
local result, err = client:Calendar():load({ id = "calendar_id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`. Returns the updated entity, or `nil` and an error on failure.

```lua
local result, err = client:Calendar():update({
  id = "calendar_id",
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CalendarEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## CalendarAdminEntity

```lua
local calendar_admin = client:CalendarAdmin(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `string` | Yes |  |
| `email` | `string` | Yes |  |
| `emails` | `table` | Yes | Emails of the people to make admins. |
| `entries` | `table` | Yes | All of the calendar's admins after the add. |
| `first_name` | `string|nil` | Yes |  |
| `id` | `string` | Yes |  |
| `last_name` | `string|nil` | Yes |  |
| `name` | `string|nil` | Yes |  |

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:CalendarAdmin():create({
  avatar_url = --[[ string ]],
  email = --[[ string ]],
  emails = --[[ table ]],
  entries = --[[ table ]],
  first_name = --[[ string|nil ]],
  id = --[[ string ]],
  last_name = --[[ string|nil ]],
  name = --[[ string|nil ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array of entities, one per record, or `nil` and an error on failure.

```lua
local results, err = client:CalendarAdmin():list()
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CalendarAdminEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## CalendarCouponEntity

```lua
local calendar_coupon = client:CalendarCoupon(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents_off` | `number|nil` | Yes |  |
| `code` | `string` | Yes | This code is case insensitive. |
| `currency` | `any` | Yes |  |
| `discount` | `any` | Yes |  |
| `event_ticket_type_id` | `string|nil` | No | The ticket type this coupon is restricted to, if any. |
| `id` | `string` | Yes |  |
| `percent_off` | `number|nil` | Yes |  |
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

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:CalendarCoupon():create({
  cents_off = --[[ number|nil ]],
  code = --[[ string ]],
  currency = --[[ any ]],
  discount = --[[ any ]],
  id = --[[ string ]],
  percent_off = --[[ number|nil ]],
  remaining_count = --[[ number ]],
  valid_end_at = --[[ any ]],
  valid_start_at = --[[ any ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array of entities, one per record, or `nil` and an error on failure.

```lua
local results, err = client:CalendarCoupon():list()
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`. Returns the updated entity, or `nil` and an error on failure.

```lua
local result, err = client:CalendarCoupon():update({
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CalendarCouponEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## CalendarEventEntity

```lua
local calendar_event = client:CalendarEvent(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes |  |
| `status` | `string` | Yes |  |
| `submitted_by` | `any` | Yes | The user who submitted or added this event to the calendar. |
| `tags` | `table` | Yes |  |

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:CalendarEvent():create({
  id = --[[ string ]],
  status = --[[ string ]],
  submitted_by = --[[ any ]],
  tags = --[[ table ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array of entities, one per record, or `nil` and an error on failure.

```lua
local results, err = client:CalendarEvent():list()
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, or `nil` and an error on failure.

```lua
local result, err = client:CalendarEvent():load()
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CalendarEventEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## CalendarEventApprovalEntity

```lua
local calendar_event_approval = client:CalendarEventApproval(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `calendar_event_id` | `string` | Yes | Calendar event ID (starts with `calev-`). |

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:CalendarEventApproval():create({
  calendar_event_id = --[[ string ]],
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CalendarEventApprovalEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## CalendarEventRejectionEntity

```lua
local calendar_event_rejection = client:CalendarEventRejection(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `calendar_event_id` | `string` | Yes | Calendar event ID (starts with `calev-`). |
| `message` | `string` | No | Optional message to email the submitter explaining the rejection. |
| `notify_submitter` | `boolean` | No | Email the submitter that their event wasn’t included. |

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:CalendarEventRejection():create({
  calendar_event_id = --[[ string ]],
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CalendarEventRejectionEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## ContactEntity

```lua
local contact = client:Contact(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `string` | Yes |  |
| `contacts` | `table` | Yes | Information about the contacts you want to import. |
| `created_at` | `string` | Yes | ISO 8601 Datetime. |
| `email` | `string` | Yes |  |
| `event_approved_count` | `number` | Yes |  |
| `event_checked_in_count` | `number` | Yes |  |
| `first_name` | `string|nil` | Yes |  |
| `id` | `string` | Yes |  |
| `last_name` | `string|nil` | Yes |  |
| `membership` | `any` | Yes |  |
| `name` | `string|nil` | Yes |  |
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

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:Contact():create({
  avatar_url = --[[ string ]],
  contacts = --[[ table ]],
  created_at = --[[ string ]],
  email = --[[ string ]],
  event_approved_count = --[[ number ]],
  event_checked_in_count = --[[ number ]],
  first_name = --[[ string|nil ]],
  id = --[[ string ]],
  last_name = --[[ string|nil ]],
  membership = --[[ any ]],
  name = --[[ string|nil ]],
  revenue_usd_cents = --[[ number ]],
  user_id = --[[ string ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array of entities, one per record, or `nil` and an error on failure.

```lua
local results, err = client:Contact():list()
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, or `nil` and an error on failure.

```lua
local result, err = client:Contact():remove({ id = "id" })
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ContactEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## ContactBlockEntity

```lua
local contact_block = client:ContactBlock(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `contact_id` | `string` | No | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | `string` | No | Email of the contact. |

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:ContactBlock():create({
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ContactBlockEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## ContactRestoreEntity

```lua
local contact_restore = client:ContactRestore(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `contact_id` | `string` | No | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | `string` | No | Email of the contact. |

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:ContactRestore():create({
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ContactRestoreEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## ContactTagEntity

```lua
local contact_tag = client:ContactTag(nil)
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

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:ContactTag():create({
  id = --[[ string ]],
  name = --[[ string ]],
  tag_id = --[[ string ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array of entities, one per record, or `nil` and an error on failure.

```lua
local results, err = client:ContactTag():list()
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, or `nil` and an error on failure.

```lua
local result, err = client:ContactTag():remove({ id = "id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`. Returns the updated entity, or `nil` and an error on failure.

```lua
local result, err = client:ContactTag():update({
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ContactTagEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## ContactTagAssignmentEntity

```lua
local contact_tag_assignment = client:ContactTagAssignment(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `applied_count` | `number` | Yes | Number of contacts the tag was successfully applied to |
| `emails` | `table` | No | Array of email addresses to apply the tag to |
| `skipped_count` | `number` | Yes | Number of users skipped because they are not calendar contacts |
| `tag` | `string` | Yes | Tag ID (e.g., 'tag-123') or tag name |
| `user_ids` | `table` | No | Array of user IDs to apply the tag to |

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:ContactTagAssignment():create({
  applied_count = --[[ number ]],
  skipped_count = --[[ number ]],
  tag = --[[ string ]],
})
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, or `nil` and an error on failure.

```lua
local result, err = client:ContactTagAssignment():remove()
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ContactTagAssignmentEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## CoverImageEntity

```lua
local cover_image = client:CoverImage(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `colors` | `any` | Yes | Dominant colors of the image as hex strings. |
| `description` | `string|nil` | Yes |  |
| `id` | `string` | Yes |  |
| `image_url` | `string` | Yes | Pass this as `cover_url` when creating or updating an event. |
| `tags` | `table` | Yes |  |

### Operations

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array of entities, one per record, or `nil` and an error on failure.

```lua
local results, err = client:CoverImage():list({ query = "example" })
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CoverImageEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## EntityLookupEntity

```lua
local entity_lookup = client:EntityLookup(nil)
```

### Operations

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, or `nil` and an error on failure.

```lua
local result, err = client:EntityLookup():load({ slug = "slug" })
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `EntityLookupEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## EventEntity

```lua
local event = client:Event(nil)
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
| `feedback_email` | `table` | Yes | Settings for the post-event feedback email sent to guests. |
| `font` | `any` | No | Font for the event name and headings on the event page. |
| `geo_address_json` | `any` | No | In-person location. |
| `id` | `string` | Yes |  |
| `location_visibility` | `string` | No | Set to `guests-only` to hide the precise location from people who haven't been approved — they'll see only the city and approximate area. |
| `max_capacity` | `number|nil` | No | Once an event hits the max capacity, the event will be marked as sold out and registration will automatically be closed. |
| `meeting_url` | `string` | No | Join link for online events (Zoom, Google Meet, etc.). |
| `name` | `string` | Yes |  |
| `name_requirement` | `string` | No | How to collect guest names: `full-name` uses a single field; `first-last` uses separate first and last name fields. |
| `pending_approval_email_md` | `string` | No | Your message in the email sent to guests awaiting approval or joining the waitlist. |
| `phone_number_requirement` | `any` | No |  |
| `registration_open` | `boolean` | No | Whether to accept registrations. |
| `registration_questions` | `table` | No |  |
| `reminders_disabled` | `boolean` | No | By default, Luma will send reminders before the event. |
| `show_guest_list` | `boolean` | No | When the guest list is shown, approved guests will be able to see who else is going to the event. |
| `slug` | `string` | No | The URL slug for the event. |
| `start_at` | `string` | Yes | ISO 8601 Datetime. |
| `suppress_email` | `boolean` | No | If true, Luma will not email guests when updating the event name, time, or location. |
| `suppress_notifications` | `boolean` | No | Use `suppress_email` instead. |
| `tax_config` | `any` | No | Tax added on top of ticket prices for this event only, overriding the calendar’s tax setting. |
| `theme` | `string` | No | Theme for the event page. |
| `ticket_types` | `table` | No | Ticket types to create the event with. |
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

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:Event():create({
  event_id = --[[ string ]],
  feedback_email = --[[ table ]],
  id = --[[ string ]],
  name = --[[ string ]],
  start_at = --[[ string ]],
  timezone = --[[ string ]],
})
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, or `nil` and an error on failure.

```lua
local result, err = client:Event():load({ event_id = "event_id" })
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, or `nil` and an error on failure.

```lua
local result, err = client:Event():remove({ id = "id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`. Returns the updated entity, or `nil` and an error on failure.

```lua
local result, err = client:Event():update({
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `EventEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## EventBlastEntity

```lua
local event_blast = client:EventBlast(nil)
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
| `recipient_groups` | `table` | Yes | Who gets the blast. |
| `scheduled_for` | `string` | Yes | ISO 8601 Datetime. |
| `sender` | `table` | Yes |  |
| `sent_at` | `any` | Yes |  |
| `status` | `string` | Yes | `scheduled` until the send finishes, then `sent`. |
| `subject` | `string|nil` | Yes | Email subject line. |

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

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:EventBlast():create({
  blast_id = --[[ string ]],
  can_edit = --[[ boolean ]],
  can_reschedule = --[[ boolean ]],
  content_md = --[[ string ]],
  email_open_count = --[[ number ]],
  event_id = --[[ string ]],
  id = --[[ string ]],
  recipient_count = --[[ number ]],
  recipient_groups = --[[ table ]],
  scheduled_for = --[[ string ]],
  sender = --[[ table ]],
  sent_at = --[[ any ]],
  status = --[[ string ]],
  subject = --[[ string|nil ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array of entities, one per record, or `nil` and an error on failure.

```lua
local results, err = client:EventBlast():list({ event_id = "example" })
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, or `nil` and an error on failure.

```lua
local result, err = client:EventBlast():load({ blast_id = "blast_id" })
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, or `nil` and an error on failure.

```lua
local result, err = client:EventBlast():remove({ id = "id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`. Returns the updated entity, or `nil` and an error on failure.

```lua
local result, err = client:EventBlast():update({
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `EventBlastEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## EventCancelRequestEntity

```lua
local event_cancel_request = client:EventCancelRequest(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cancellation_token` | `string` | Yes | A short-lived token to confirm the cancellation. |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `guest_count` | `number` | Yes | The number of approved guests for this event. |
| `is_paid` | `boolean` | Yes | Whether the event has paid guests. |

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:EventCancelRequest():create({
  cancellation_token = --[[ string ]],
  event_id = --[[ string ]],
  guest_count = --[[ number ]],
  is_paid = --[[ boolean ]],
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `EventCancelRequestEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## EventCouponEntity

```lua
local event_coupon = client:EventCoupon(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents_off` | `number|nil` | Yes |  |
| `code` | `string` | Yes | This code is case insensitive. |
| `currency` | `any` | Yes |  |
| `discount` | `any` | Yes |  |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `string|nil` | No | The ticket type this coupon is restricted to, if any. |
| `id` | `string` | Yes |  |
| `percent_off` | `number|nil` | Yes |  |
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

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:EventCoupon():create({
  cents_off = --[[ number|nil ]],
  code = --[[ string ]],
  currency = --[[ any ]],
  discount = --[[ any ]],
  event_id = --[[ string ]],
  id = --[[ string ]],
  percent_off = --[[ number|nil ]],
  remaining_count = --[[ number ]],
  valid_end_at = --[[ any ]],
  valid_start_at = --[[ any ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array of entities, one per record, or `nil` and an error on failure.

```lua
local results, err = client:EventCoupon():list({ event_id = "example" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`. Returns the updated entity, or `nil` and an error on failure.

```lua
local result, err = client:EventCoupon():update({
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `EventCouponEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## EventTagEntity

```lua
local event_tag = client:EventTag(nil)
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

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:EventTag():create({
  id = --[[ string ]],
  name = --[[ string ]],
  tag_id = --[[ string ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array of entities, one per record, or `nil` and an error on failure.

```lua
local results, err = client:EventTag():list()
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, or `nil` and an error on failure.

```lua
local result, err = client:EventTag():remove({ id = "id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`. Returns the updated entity, or `nil` and an error on failure.

```lua
local result, err = client:EventTag():update({
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `EventTagEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## EventTagAssignmentEntity

```lua
local event_tag_assignment = client:EventTagAssignment(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `applied_count` | `number` | Yes | Number of events the tag was successfully applied to |
| `event_ids` | `table` | Yes | Array of event IDs to apply the tag to |
| `skipped_count` | `number` | Yes | Number of events skipped because they are not on this calendar |
| `tag` | `string` | Yes | Tag ID (e.g., 'tag-123') or tag name |

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:EventTagAssignment():create({
  applied_count = --[[ number ]],
  event_ids = --[[ table ]],
  skipped_count = --[[ number ]],
  tag = --[[ string ]],
})
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, or `nil` and an error on failure.

```lua
local result, err = client:EventTagAssignment():remove()
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `EventTagAssignmentEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## GuestEntity

```lua
local guest = client:Guest(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `approval_status` | `string` | Yes | Optional. |
| `attribution_params` | `any` | Yes | Marketing parameters captured from the URL when the guest registered: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and ad click IDs such as `gclid` or `fbclid`. |
| `check_in_qr_code` | `string` | Yes |  |
| `eth_address` | `any` | Yes |  |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `event_ticket_orders` | `table` | Yes | Detailed ticket orders for this guest. |
| `event_tickets` | `table` | Yes |  |
| `guest_id` | `string` | Yes | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `guests` | `table` | Yes |  |
| `id` | `string` | Yes |  |
| `invited_at` | `any` | Yes | When the guest was invited to the event. |
| `joined_at` | `any` | Yes | When the guest first clicked the virtual join link (luma.com/join/...). |
| `message` | `any` | No | Optional. |
| `phone_number` | `string|nil` | Yes |  |
| `registered_at` | `any` | Yes | When the guest registered for the event. |
| `registration_answers` | `any` | Yes |  |
| `send_email` | `boolean|nil` | No | Optional. |
| `should_refund` | `boolean` | No | If you are moving a guest who has paid to `declined`, `waitlist`, or `pending_approval`, should we refund their payment? |
| `skipped` | `table` | Yes | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |
| `solana_address` | `any` | Yes |  |
| `status` | `string` | Yes |  |
| `ticket` | `any` | No | Optional. |
| `tickets` | `any` | No | Optional. |
| `user_email` | `string` | Yes |  |
| `user_first_name` | `string|nil` | Yes |  |
| `user_id` | `string` | Yes |  |
| `user_last_name` | `string|nil` | Yes |  |
| `user_name` | `string|nil` | Yes |  |
| `utm_source` | `string|nil` | Yes | The UTM source parameter captured when the guest registered (from the `?utm_source=` query parameter). |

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

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:Guest():create({
  approval_status = --[[ string ]],
  attribution_params = --[[ any ]],
  check_in_qr_code = --[[ string ]],
  eth_address = --[[ any ]],
  event_id = --[[ string ]],
  event_ticket_orders = --[[ table ]],
  event_tickets = --[[ table ]],
  guest_id = --[[ string ]],
  guests = --[[ table ]],
  id = --[[ string ]],
  invited_at = --[[ any ]],
  joined_at = --[[ any ]],
  phone_number = --[[ string|nil ]],
  registered_at = --[[ any ]],
  registration_answers = --[[ any ]],
  skipped = --[[ table ]],
  solana_address = --[[ any ]],
  status = --[[ string ]],
  user_email = --[[ string ]],
  user_first_name = --[[ string|nil ]],
  user_id = --[[ string ]],
  user_last_name = --[[ string|nil ]],
  user_name = --[[ string|nil ]],
  utm_source = --[[ string|nil ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array of entities, one per record, or `nil` and an error on failure.

```lua
local results, err = client:Guest():list({ event_id = "example" })
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, or `nil` and an error on failure.

```lua
local result, err = client:Guest():load({ id = "guest_id", event_id = "event_id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`. Returns the updated entity, or `nil` and an error on failure.

```lua
local result, err = client:Guest():update({
  id = "guest_id",
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `GuestEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## GuestInviteEntity

```lua
local guest_invite = client:GuestInvite(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `guests` | `table` | Yes | Information about the guests you want to invite to the event. |
| `message` | `any` | No | Personalize the message that will be included in the invite. |
| `skipped` | `table` | Yes | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:GuestInvite():create({
  event_id = --[[ string ]],
  guests = --[[ table ]],
  skipped = --[[ table ]],
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `GuestInviteEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## GuestTicketEntity

```lua
local guest_ticket = client:GuestTicket(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `guest_id` | `string` | Yes | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `refunds` | `table` | Yes | Refunds issued for the removed tickets, one per ticket order. |
| `send_email` | `boolean|nil` | No | Optional. |
| `should_refund` | `boolean|nil` | No | Optional. |
| `ticket_ids_to_remove` | `table` | No | Existing ticket IDs to invalidate. |
| `tickets_to_add` | `table` | No | Complimentary tickets to grant. |

### Operations

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`. Returns the updated entity, or `nil` and an error on failure.

```lua
local result, err = client:GuestTicket():update({
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `GuestTicketEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## HostEntity

```lua
local host = client:Host(nil)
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

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:Host():create({
  email = --[[ string ]],
  event_id = --[[ string ]],
})
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, or `nil` and an error on failure.

```lua
local result, err = client:Host():remove()
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`. Returns the updated entity, or `nil` and an error on failure.

```lua
local result, err = client:Host():update({
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `HostEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## ImageUploadEntity

```lua
local image_upload = client:ImageUpload(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `content_type` | `any` | No |  |
| `file_url` | `string` | Yes |  |
| `upload_url` | `string` | Yes | You'll upload your image here using a PUT request. |

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:ImageUpload():create({
  file_url = --[[ string ]],
  upload_url = --[[ string ]],
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ImageUploadEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## MemberEntity

```lua
local member = client:Member(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `email` | `string` | Yes |  |
| `membership_id` | `string` | Yes |  |
| `membership_tier_id` | `string` | Yes |  |
| `registration_answers` | `table` | No |  |
| `skip_payment` | `boolean` | No | Set to true for paid tiers when handling payment externally. |
| `status` | `string` | Yes |  |
| `user_id` | `string` | Yes | User ID (e.g., 'usr-xxx') or email address |

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:Member():create({
  email = --[[ string ]],
  membership_id = --[[ string ]],
  membership_tier_id = --[[ string ]],
  status = --[[ string ]],
  user_id = --[[ string ]],
})
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`. Returns the updated entity, or `nil` and an error on failure.

```lua
local result, err = client:Member():update({
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `MemberEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## MembershipTierEntity

```lua
local membership_tier = client:MembershipTier(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `access_info` | `any` | Yes |  |
| `description` | `string|nil` | Yes |  |
| `id` | `string` | Yes |  |
| `is_hidden` | `boolean` | Yes | Hidden tiers aren't shown on the calendar page and can't be joined by visitors, but members can still be added via the API. |
| `name` | `string` | Yes |  |
| `registration_questions` | `table` | Yes | Questions members answer when joining this tier. |
| `tint_color` | `string` | Yes | A hex color like '#bb2dc7'. |

### Operations

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array of entities, one per record, or `nil` and an error on failure.

```lua
local results, err = client:MembershipTier():list()
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `MembershipTierEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## OrganizationAdminEntity

```lua
local organization_admin = client:OrganizationAdmin(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `api_id` | `string` | Yes | Use `id` instead. |
| `avatar_url` | `string` | Yes |  |
| `email` | `string` | Yes |  |
| `first_name` | `string|nil` | Yes |  |
| `id` | `string` | Yes |  |
| `last_name` | `string|nil` | Yes |  |
| `name` | `string|nil` | Yes |  |

### Operations

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array of entities, one per record, or `nil` and an error on failure.

```lua
local results, err = client:OrganizationAdmin():list()
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `OrganizationAdminEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## OrganizationCalendarEntity

```lua
local organization_calendar = client:OrganizationCalendar(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `string|nil` | Yes | Specify an image that has been uploaded to the Luma CDN. |
| `coordinate` | `any` | Yes | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `string|nil` | Yes |  |
| `description` | `string|nil` | Yes | Short description of the calendar. |
| `id` | `string` | Yes |  |
| `instagram_handle` | `string|nil` | Yes | Instagram handle or profile URL (e.g. |
| `is_personal` | `boolean` | Yes |  |
| `launch_status` | `string` | Yes | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `string|nil` | Yes | LinkedIn path, e.g. |
| `location` | `any` | Yes | City the calendar is based in (e.g. |
| `name` | `string` | Yes | Name of the calendar. |
| `slug` | `string|nil` | Yes | URL slug for the calendar page (e.g. |
| `social_image_url` | `string|nil` | Yes |  |
| `tiktok_handle` | `string|nil` | Yes | TikTok handle or profile URL (e.g. |
| `tint_color` | `any` | Yes | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `string|nil` | Yes | X (Twitter) handle or profile URL (e.g. |
| `url` | `string` | Yes |  |
| `website` | `string|nil` | Yes | Website URL. |
| `youtube_handle` | `string|nil` | Yes | YouTube handle or channel URL (e.g. |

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

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:OrganizationCalendar():create({
  avatar_url = --[[ string|nil ]],
  coordinate = --[[ any ]],
  cover_image_url = --[[ string|nil ]],
  description = --[[ string|nil ]],
  id = --[[ string ]],
  instagram_handle = --[[ string|nil ]],
  is_personal = --[[ boolean ]],
  launch_status = --[[ string ]],
  linkedin_handle = --[[ string|nil ]],
  location = --[[ any ]],
  name = --[[ string ]],
  slug = --[[ string|nil ]],
  social_image_url = --[[ string|nil ]],
  tiktok_handle = --[[ string|nil ]],
  tint_color = --[[ any ]],
  twitter_handle = --[[ string|nil ]],
  url = --[[ string ]],
  website = --[[ string|nil ]],
  youtube_handle = --[[ string|nil ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array of entities, one per record, or `nil` and an error on failure.

```lua
local results, err = client:OrganizationCalendar():list()
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `OrganizationCalendarEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## OrganizationEventEntity

```lua
local organization_event = client:OrganizationEvent(nil)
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
| `feedback_email` | `table` | Yes | Settings for the post-event feedback email sent to guests. |
| `geo_address_json` | `any` | Yes |  |
| `geo_latitude` | `string|nil` | Yes | Use `coordinate.latitude` instead. |
| `geo_longitude` | `string|nil` | Yes | Use `coordinate.longitude` instead. |
| `id` | `string` | Yes |  |
| `location_type` | `string` | Yes | `offline` for in-person events. |
| `location_visibility` | `string` | Yes | Whether the event's address is shown to everyone or only to approved guests. |
| `managing_calendars` | `table` | Yes | Calendars with manage access to this event, with the event's status on each. |
| `max_capacity` | `number|nil` | Yes | The maximum number of approved tickets allowed across all ticket types, as configured by the host. |
| `meeting_url` | `string|nil` | Yes |  |
| `name` | `string` | Yes |  |
| `platform` | `string` | Yes |  |
| `registration_open` | `boolean` | Yes | Whether the host is accepting registrations. |
| `registration_questions` | `table` | No |  |
| `require_approval` | `boolean` | Yes | `true` if registering requires host approval — i.e. |
| `spots_remaining` | `number|nil` | Yes | Spots left before the event hits its max capacity. |
| `start_at` | `string` | Yes | ISO 8601 Datetime. |
| `timezone` | `string` | Yes | IANA Timezone, e.g. |
| `url` | `string` | Yes |  |
| `user_api_id` | `string` | Yes | Use `user_id` instead. |
| `user_id` | `string` | Yes |  |
| `visibility` | `string` | Yes |  |
| `waitlist_status` | `string` | Yes | `enabled` if the event has a waitlist. |
| `zoom_meeting_url` | `string|nil` | Yes | Use `meeting_url` instead. |

### Operations

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array of entities, one per record, or `nil` and an error on failure.

```lua
local results, err = client:OrganizationEvent():list()
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `OrganizationEventEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## OrganizationEventTransferEntity

```lua
local organization_event_transfer = client:OrganizationEventTransfer(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `calendar_id` | `string` | Yes | Destination calendar ID, this usually starts with cal-. |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |

### Operations

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:OrganizationEventTransfer():create({
  calendar_id = --[[ string ]],
  event_id = --[[ string ]],
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `OrganizationEventTransferEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## PlaceEntity

```lua
local place = client:Place(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `coordinate` | `any` | Yes |  |
| `full_address` | `string|nil` | Yes |  |
| `name` | `string|nil` | Yes |  |
| `place_id` | `string` | Yes | Google Maps Place ID. |

### Operations

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array of entities, one per record, or `nil` and an error on failure.

```lua
local results, err = client:Place():list({ query = "example" })
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `PlaceEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## TicketTypeEntity

```lua
local ticket_type = client:TicketType(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents` | `any` | No | Price in the currency's minor unit (e.g. |
| `currency` | `string|nil` | No | ISO 4217 currency code like `usd`. |
| `description` | `string` | No |  |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `string` | Yes | Ticket type ID, this usually starts with ttype- |
| `id` | `string` | Yes |  |
| `is_flexible` | `boolean` | No | Pay-what-you-want pricing: guests choose an amount of at least `min_cents`. |
| `is_hidden` | `boolean` | No |  |
| `max_capacity` | `number|nil` | No |  |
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

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:TicketType():create({
  event_id = --[[ string ]],
  event_ticket_type_id = --[[ string ]],
  id = --[[ string ]],
  name = --[[ string ]],
  type = --[[ string ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array of entities, one per record, or `nil` and an error on failure.

```lua
local results, err = client:TicketType():list({ event_id = "example" })
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, or `nil` and an error on failure.

```lua
local result, err = client:TicketType():load({ event_ticket_type_id = "event_ticket_type_id" })
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, or `nil` and an error on failure.

```lua
local result, err = client:TicketType():remove({ id = "id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`. Returns the updated entity, or `nil` and an error on failure.

```lua
local result, err = client:TicketType():update({
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `TicketTypeEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## UserEntity

```lua
local user = client:User(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `string` | Yes |  |
| `email` | `string` | Yes |  |
| `first_name` | `string|nil` | Yes |  |
| `id` | `string` | Yes |  |
| `last_name` | `string|nil` | Yes |  |
| `name` | `string|nil` | Yes |  |

### Operations

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, or `nil` and an error on failure.

```lua
local result, err = client:User():load({ id = "user_id" })
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `UserEntity` instance with the same client and
options.

#### `get_name() -> string`

Return the entity name.


---

## WebhookEntity

```lua
local webhook = client:Webhook(nil)
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `created_at` | `string` | Yes | ISO 8601 Datetime. |
| `event_types` | `table` | Yes |  |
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

#### `create(reqdata, ctrl) -> any, err`

Create a new entity with the given data. Returns the created entity, or `nil` and an error on failure.

```lua
local result, err = client:Webhook():create({
  created_at = --[[ string ]],
  event_types = --[[ table ]],
  id = --[[ string ]],
  secret = --[[ string ]],
  status = --[[ string ]],
  url = --[[ string ]],
})
```

#### `list(reqmatch, ctrl) -> any, err`

List entities matching the given criteria. Returns an array of entities, one per record, or `nil` and an error on failure.

```lua
local results, err = client:Webhook():list()
```

#### `load(reqmatch, ctrl) -> any, err`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, or `nil` and an error on failure.

```lua
local result, err = client:Webhook():load({ id = "webhook_id" })
```

#### `remove(reqmatch, ctrl) -> any, err`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, or `nil` and an error on failure.

```lua
local result, err = client:Webhook():remove({ id = "webhook_id" })
```

#### `update(reqdata, ctrl) -> any, err`

Update an existing entity. The data must include the entity `id`. Returns the updated entity, or `nil` and an error on failure.

```lua
local result, err = client:Webhook():update({
  id = "webhook_id",
  -- Fields to update
})
```

### Common Methods

#### `data_get() -> table`

Get the entity data. Returns a copy of the current data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> table`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `WebhookEntity` instance with the same client and
options.

#### `get_name() -> string`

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

```lua
local client = sdk.new({
  feature = {
    debug = { active = true },
    idempotency = { active = true },
    metrics = { active = true },
    paging = { active = true },
    ratelimit = { active = true },
    retry = { active = true },
    test = { active = true },
    timeout = { active = true },
  },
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

