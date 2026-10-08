# Luma Golang SDK Reference

Complete API reference for the Luma Golang SDK.


## LumaSDK

### Constructor

```go
func NewLumaSDK(options map[string]any) *LumaSDK
```

Create a new SDK client instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `options` | `map[string]any` | SDK configuration options. |
| `options["apikey"]` | `string` | API key for authentication. |
| `options["base"]` | `string` | Base URL for API requests. |
| `options["prefix"]` | `string` | URL prefix appended after base. |
| `options["suffix"]` | `string` | URL suffix appended after path. |
| `options["headers"]` | `map[string]any` | Custom headers for all requests. |
| `options["feature"]` | `map[string]any` | Feature configuration. |
| `options["system"]` | `map[string]any` | System overrides (e.g. custom fetch). |


### Static Methods

#### `Test() *LumaSDK`

No-arg convenience constructor for the common no-options test case.

```go
client := sdk.Test()
```

#### `TestSDK(testopts, sdkopts map[string]any) *LumaSDK`

Test client with options. Both arguments may be `nil`.

```go
client := sdk.TestSDK(testopts, sdkopts)
```


### Instance Methods

#### `Calendar(data map[string]any) LumaEntity`

Create a new `Calendar` entity instance. Pass `nil` for no initial data.

#### `CalendarAdmin(data map[string]any) LumaEntity`

Create a new `CalendarAdmin` entity instance. Pass `nil` for no initial data.

#### `CalendarCoupon(data map[string]any) LumaEntity`

Create a new `CalendarCoupon` entity instance. Pass `nil` for no initial data.

#### `CalendarEvent(data map[string]any) LumaEntity`

Create a new `CalendarEvent` entity instance. Pass `nil` for no initial data.

#### `CalendarEventApproval(data map[string]any) LumaEntity`

Create a new `CalendarEventApproval` entity instance. Pass `nil` for no initial data.

#### `CalendarEventRejection(data map[string]any) LumaEntity`

Create a new `CalendarEventRejection` entity instance. Pass `nil` for no initial data.

#### `Contact(data map[string]any) LumaEntity`

Create a new `Contact` entity instance. Pass `nil` for no initial data.

#### `ContactBlock(data map[string]any) LumaEntity`

Create a new `ContactBlock` entity instance. Pass `nil` for no initial data.

#### `ContactRestore(data map[string]any) LumaEntity`

Create a new `ContactRestore` entity instance. Pass `nil` for no initial data.

#### `ContactTag(data map[string]any) LumaEntity`

Create a new `ContactTag` entity instance. Pass `nil` for no initial data.

#### `ContactTagAssignment(data map[string]any) LumaEntity`

Create a new `ContactTagAssignment` entity instance. Pass `nil` for no initial data.

#### `CoverImage(data map[string]any) LumaEntity`

Create a new `CoverImage` entity instance. Pass `nil` for no initial data.

#### `EntityLookup(data map[string]any) LumaEntity`

Create a new `EntityLookup` entity instance. Pass `nil` for no initial data.

#### `Event(data map[string]any) LumaEntity`

Create a new `Event` entity instance. Pass `nil` for no initial data.

#### `EventBlast(data map[string]any) LumaEntity`

Create a new `EventBlast` entity instance. Pass `nil` for no initial data.

#### `EventCancelRequest(data map[string]any) LumaEntity`

Create a new `EventCancelRequest` entity instance. Pass `nil` for no initial data.

#### `EventCoupon(data map[string]any) LumaEntity`

Create a new `EventCoupon` entity instance. Pass `nil` for no initial data.

#### `EventTag(data map[string]any) LumaEntity`

Create a new `EventTag` entity instance. Pass `nil` for no initial data.

#### `EventTagAssignment(data map[string]any) LumaEntity`

Create a new `EventTagAssignment` entity instance. Pass `nil` for no initial data.

#### `Guest(data map[string]any) LumaEntity`

Create a new `Guest` entity instance. Pass `nil` for no initial data.

#### `GuestInvite(data map[string]any) LumaEntity`

Create a new `GuestInvite` entity instance. Pass `nil` for no initial data.

#### `GuestTicket(data map[string]any) LumaEntity`

Create a new `GuestTicket` entity instance. Pass `nil` for no initial data.

#### `Host(data map[string]any) LumaEntity`

Create a new `Host` entity instance. Pass `nil` for no initial data.

#### `ImageUpload(data map[string]any) LumaEntity`

Create a new `ImageUpload` entity instance. Pass `nil` for no initial data.

#### `Member(data map[string]any) LumaEntity`

Create a new `Member` entity instance. Pass `nil` for no initial data.

#### `MembershipTier(data map[string]any) LumaEntity`

Create a new `MembershipTier` entity instance. Pass `nil` for no initial data.

#### `OrganizationAdmin(data map[string]any) LumaEntity`

Create a new `OrganizationAdmin` entity instance. Pass `nil` for no initial data.

#### `OrganizationCalendar(data map[string]any) LumaEntity`

Create a new `OrganizationCalendar` entity instance. Pass `nil` for no initial data.

#### `OrganizationEvent(data map[string]any) LumaEntity`

Create a new `OrganizationEvent` entity instance. Pass `nil` for no initial data.

#### `OrganizationEventTransfer(data map[string]any) LumaEntity`

Create a new `OrganizationEventTransfer` entity instance. Pass `nil` for no initial data.

#### `Place(data map[string]any) LumaEntity`

Create a new `Place` entity instance. Pass `nil` for no initial data.

#### `TicketType(data map[string]any) LumaEntity`

Create a new `TicketType` entity instance. Pass `nil` for no initial data.

#### `User(data map[string]any) LumaEntity`

Create a new `User` entity instance. Pass `nil` for no initial data.

#### `Webhook(data map[string]any) LumaEntity`

Create a new `Webhook` entity instance. Pass `nil` for no initial data.

#### `OptionsMap() map[string]any`

Return a deep copy of the current SDK options.

#### `GetUtility() *Utility`

Return a copy of the SDK utility object.

#### `Direct(fetchargs map[string]any) (map[string]any, error)`

Make a direct HTTP request to any API endpoint.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `fetchargs["path"]` | `string` | URL path with optional `{param}` placeholders. |
| `fetchargs["method"]` | `string` | HTTP method (default: `"GET"`). |
| `fetchargs["params"]` | `map[string]any` | Path parameter values for `{param}` substitution. |
| `fetchargs["query"]` | `map[string]any` | Query string parameters. |
| `fetchargs["headers"]` | `map[string]any` | Request headers (merged with defaults). |
| `fetchargs["body"]` | `any` | Request body (maps are JSON-serialized). |
| `fetchargs["ctrl"]` | `map[string]any` | Control options (e.g. `map[string]any{"explain": true}`). |

**Returns:** `(map[string]any, error)`

#### `Prepare(fetchargs map[string]any) (map[string]any, error)`

Prepare a fetch definition without sending the request. Accepts the
same parameters as `Direct()`.

**Returns:** `(map[string]any, error)`


---

## CalendarEntity

```go
calendar := client.Calendar(nil)
fmt.Println(calendar.GetName()) // "calendar"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `any` | Yes | Specify an image that has been uploaded to the Luma CDN. |
| `calendar_id` | `string` | Yes | Calendar ID, this usually starts with cal-. |
| `coordinate` | `any` | Yes | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `any` | Yes |  |
| `description` | `any` | Yes | Short description of the calendar. |
| `id` | `string` | Yes |  |
| `instagram_handle` | `any` | Yes | Instagram handle or profile URL (e.g. |
| `is_personal` | `bool` | Yes |  |
| `launch_status` | `string` | Yes | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `any` | Yes | LinkedIn path, e.g. |
| `location` | `any` | Yes | City the calendar is based in (e.g. |
| `name` | `string` | Yes | Name of the calendar. |
| `slug` | `any` | Yes | URL slug for the calendar page (e.g. |
| `social_image_url` | `any` | Yes |  |
| `tiktok_handle` | `any` | Yes | TikTok handle or profile URL (e.g. |
| `tint_color` | `any` | Yes | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `any` | Yes | X (Twitter) handle or profile URL (e.g. |
| `url` | `string` | Yes |  |
| `website` | `any` | Yes | Website URL. |
| `youtube_handle` | `any` | Yes | YouTube handle or channel URL (e.g. |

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

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria. Returns the entity, whose record `Data()` reads; `err` is non-nil on failure.

```go
result, err := client.Calendar(nil).Load(map[string]any{"id": "calendar_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`. Returns the updated entity; `err` is non-nil on failure.

```go
result, err := client.Calendar(nil).Update(map[string]any{
    "id": "calendar_id",
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `CalendarEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## CalendarAdminEntity

```go
calendarAdmin := client.CalendarAdmin(nil)
fmt.Println(calendarAdmin.GetName()) // "calendar_admin"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `string` | Yes |  |
| `email` | `string` | Yes |  |
| `emails` | `[]any` | Yes | Emails of the people to make admins. |
| `entries` | `[]any` | Yes | All of the calendar's admins after the add. |
| `first_name` | `any` | Yes |  |
| `id` | `string` | Yes |  |
| `last_name` | `any` | Yes |  |
| `name` | `any` | Yes |  |

### Operations

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns a `[]any` of entities, one per record; `err` is non-nil on failure.

```go
results, err := client.CalendarAdmin(nil).List(nil, nil)
if err != nil {
    panic(err)
}
for _, item := range results.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.CalendarAdmin(nil).Create(map[string]any{
    "avatar_url": "example_avatar_url",
    "email": "example_email",
    "emails": []any{},
    "entries": []any{},
    "first_name": "example_first_name",
    "id": "example_id",
    "last_name": "example_last_name",
    "name": "example_name",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `CalendarAdminEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## CalendarCouponEntity

```go
calendarCoupon := client.CalendarCoupon(nil)
fmt.Println(calendarCoupon.GetName()) // "calendar_coupon"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents_off` | `any` | Yes |  |
| `code` | `string` | Yes | This code is case insensitive. |
| `currency` | `any` | Yes |  |
| `discount` | `any` | Yes |  |
| `event_ticket_type_id` | `any` | No | The ticket type this coupon is restricted to, if any. |
| `id` | `string` | Yes |  |
| `percent_off` | `any` | Yes |  |
| `remaining_count` | `int` | Yes | Number of times the coupon can be used. |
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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns a `[]any` of entities, one per record; `err` is non-nil on failure.

```go
results, err := client.CalendarCoupon(nil).List(nil, nil)
if err != nil {
    panic(err)
}
for _, item := range results.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.CalendarCoupon(nil).Create(map[string]any{
    "cents_off": 1,
    "code": "example_code",
    "currency": "example_currency",
    "discount": "example_discount",
    "id": "example_id",
    "percent_off": 1,
    "remaining_count": 1,
    "valid_end_at": "example_valid_end_at",
    "valid_start_at": "example_valid_start_at",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`. Returns the updated entity; `err` is non-nil on failure.

```go
result, err := client.CalendarCoupon(nil).Update(map[string]any{
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `CalendarCouponEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## CalendarEventEntity

```go
calendarEvent := client.CalendarEvent(nil)
fmt.Println(calendarEvent.GetName()) // "calendar_event"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes |  |
| `status` | `string` | Yes |  |
| `submitted_by` | `any` | Yes | The user who submitted or added this event to the calendar. |
| `tags` | `[]any` | Yes |  |

### Operations

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns a `[]any` of entities, one per record; `err` is non-nil on failure.

```go
results, err := client.CalendarEvent(nil).List(nil, nil)
if err != nil {
    panic(err)
}
for _, item := range results.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria. Returns the entity, whose record `Data()` reads; `err` is non-nil on failure.

```go
result, err := client.CalendarEvent(nil).Load(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.CalendarEvent(nil).Create(map[string]any{
    "id": "example_id",
    "status": "example_status",
    "submitted_by": "example_submitted_by",
    "tags": []any{},
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `CalendarEventEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## CalendarEventApprovalEntity

```go
calendarEventApproval := client.CalendarEventApproval(nil)
fmt.Println(calendarEventApproval.GetName()) // "calendar_event_approval"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `calendar_event_id` | `string` | Yes | Calendar event ID (starts with `calev-`). |

### Operations

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.CalendarEventApproval(nil).Create(map[string]any{
    "calendar_event_id": "example_calendar_event_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `CalendarEventApprovalEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## CalendarEventRejectionEntity

```go
calendarEventRejection := client.CalendarEventRejection(nil)
fmt.Println(calendarEventRejection.GetName()) // "calendar_event_rejection"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `calendar_event_id` | `string` | Yes | Calendar event ID (starts with `calev-`). |
| `message` | `string` | No | Optional message to email the submitter explaining the rejection. |
| `notify_submitter` | `bool` | No | Email the submitter that their event wasn’t included. |

### Operations

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.CalendarEventRejection(nil).Create(map[string]any{
    "calendar_event_id": "example_calendar_event_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `CalendarEventRejectionEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## ContactEntity

```go
contact := client.Contact(nil)
fmt.Println(contact.GetName()) // "contact"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `string` | Yes |  |
| `contacts` | `[]any` | Yes | Information about the contacts you want to import. |
| `created_at` | `string` | Yes | ISO 8601 Datetime. |
| `email` | `string` | Yes |  |
| `event_approved_count` | `float64` | Yes |  |
| `event_checked_in_count` | `float64` | Yes |  |
| `first_name` | `any` | Yes |  |
| `id` | `string` | Yes |  |
| `last_name` | `any` | Yes |  |
| `membership` | `any` | Yes |  |
| `name` | `any` | Yes |  |
| `revenue_usd_cents` | `float64` | Yes |  |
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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns a `[]any` of entities, one per record; `err` is non-nil on failure.

```go
results, err := client.Contact(nil).List(nil, nil)
if err != nil {
    panic(err)
}
for _, item := range results.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.Contact(nil).Create(map[string]any{
    "avatar_url": "example_avatar_url",
    "contacts": []any{},
    "created_at": "example_created_at",
    "email": "example_email",
    "event_approved_count": 1,
    "event_checked_in_count": 1,
    "first_name": "example_first_name",
    "id": "example_id",
    "last_name": "example_last_name",
    "membership": "example_membership",
    "name": "example_name",
    "revenue_usd_cents": 1,
    "user_id": "example_user_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria. Returns the entity, marked as deleted; `err` is non-nil on failure.

```go
result, err := client.Contact(nil).Remove(map[string]any{"id": "id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `ContactEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## ContactBlockEntity

```go
contactBlock := client.ContactBlock(nil)
fmt.Println(contactBlock.GetName()) // "contact_block"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `contact_id` | `string` | No | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | `string` | No | Email of the contact. |

### Operations

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.ContactBlock(nil).Create(map[string]any{
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `ContactBlockEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## ContactRestoreEntity

```go
contactRestore := client.ContactRestore(nil)
fmt.Println(contactRestore.GetName()) // "contact_restore"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `contact_id` | `string` | No | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | `string` | No | Email of the contact. |

### Operations

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.ContactRestore(nil).Create(map[string]any{
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `ContactRestoreEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## ContactTagEntity

```go
contactTag := client.ContactTag(nil)
fmt.Println(contactTag.GetName()) // "contact_tag"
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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns a `[]any` of entities, one per record; `err` is non-nil on failure.

```go
results, err := client.ContactTag(nil).List(nil, nil)
if err != nil {
    panic(err)
}
for _, item := range results.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.ContactTag(nil).Create(map[string]any{
    "id": "example_id",
    "name": "example_name",
    "tag_id": "example_tag_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`. Returns the updated entity; `err` is non-nil on failure.

```go
result, err := client.ContactTag(nil).Update(map[string]any{
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria. Returns the entity, marked as deleted; `err` is non-nil on failure.

```go
result, err := client.ContactTag(nil).Remove(map[string]any{"id": "id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `ContactTagEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## ContactTagAssignmentEntity

```go
contactTagAssignment := client.ContactTagAssignment(nil)
fmt.Println(contactTagAssignment.GetName()) // "contact_tag_assignment"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `applied_count` | `float64` | Yes | Number of contacts the tag was successfully applied to |
| `emails` | `[]any` | No | Array of email addresses to apply the tag to |
| `skipped_count` | `float64` | Yes | Number of users skipped because they are not calendar contacts |
| `tag` | `string` | Yes | Tag ID (e.g., 'tag-123') or tag name |
| `user_ids` | `[]any` | No | Array of user IDs to apply the tag to |

### Operations

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.ContactTagAssignment(nil).Create(map[string]any{
    "applied_count": 1,
    "skipped_count": 1,
    "tag": "example_tag",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria. Returns the entity, marked as deleted; `err` is non-nil on failure.

```go
result, err := client.ContactTagAssignment(nil).Remove(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `ContactTagAssignmentEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## CoverImageEntity

```go
coverImage := client.CoverImage(nil)
fmt.Println(coverImage.GetName()) // "cover_image"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `colors` | `any` | Yes | Dominant colors of the image as hex strings. |
| `description` | `any` | Yes |  |
| `id` | `string` | Yes |  |
| `image_url` | `string` | Yes | Pass this as `cover_url` when creating or updating an event. |
| `tags` | `[]any` | Yes |  |

### Operations

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns a `[]any` of entities, one per record; `err` is non-nil on failure.

```go
results, err := client.CoverImage(nil).List(map[string]any{"query": "example"}, nil)
if err != nil {
    panic(err)
}
for _, item := range results.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `CoverImageEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## EntityLookupEntity

```go
entityLookup := client.EntityLookup(nil)
fmt.Println(entityLookup.GetName()) // "entity_lookup"
```

### Operations

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria. Returns the entity, whose record `Data()` reads; `err` is non-nil on failure.

```go
result, err := client.EntityLookup(nil).Load(map[string]any{"slug": "slug"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `EntityLookupEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## EventEntity

```go
event := client.Event(nil)
fmt.Println(event.GetName()) // "event"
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
| `feedback_email` | `map[string]any` | Yes | Settings for the post-event feedback email sent to guests. |
| `font` | `any` | No | Font for the event name and headings on the event page. |
| `geo_address_json` | `any` | No | In-person location. |
| `id` | `string` | Yes |  |
| `location_visibility` | `string` | No | Set to `guests-only` to hide the precise location from people who haven't been approved — they'll see only the city and approximate area. |
| `max_capacity` | `any` | No | Once an event hits the max capacity, the event will be marked as sold out and registration will automatically be closed. |
| `meeting_url` | `string` | No | Join link for online events (Zoom, Google Meet, etc.). |
| `name` | `string` | Yes |  |
| `name_requirement` | `string` | No | How to collect guest names: `full-name` uses a single field; `first-last` uses separate first and last name fields. |
| `pending_approval_email_md` | `string` | No | Your message in the email sent to guests awaiting approval or joining the waitlist. |
| `phone_number_requirement` | `any` | No |  |
| `registration_open` | `bool` | No | Whether to accept registrations. |
| `registration_questions` | `[]any` | No |  |
| `reminders_disabled` | `bool` | No | By default, Luma will send reminders before the event. |
| `show_guest_list` | `bool` | No | When the guest list is shown, approved guests will be able to see who else is going to the event. |
| `slug` | `string` | No | The URL slug for the event. |
| `start_at` | `string` | Yes | ISO 8601 Datetime. |
| `suppress_email` | `bool` | No | If true, Luma will not email guests when updating the event name, time, or location. |
| `suppress_notifications` | `bool` | No | Use `suppress_email` instead. |
| `tax_config` | `any` | No | Tax added on top of ticket prices for this event only, overriding the calendar’s tax setting. |
| `theme` | `string` | No | Theme for the event page. |
| `ticket_types` | `[]any` | No | Ticket types to create the event with. |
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

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria. Returns the entity, whose record `Data()` reads; `err` is non-nil on failure.

```go
result, err := client.Event(nil).Load(map[string]any{"event_id": "event_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.Event(nil).Create(map[string]any{
    "event_id": "example_event_id",
    "feedback_email": map[string]any{},
    "id": "example_id",
    "name": "example_name",
    "start_at": "example_start_at",
    "timezone": "example_timezone",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`. Returns the updated entity; `err` is non-nil on failure.

```go
result, err := client.Event(nil).Update(map[string]any{
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria. Returns the entity, marked as deleted; `err` is non-nil on failure.

```go
result, err := client.Event(nil).Remove(map[string]any{"id": "id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `EventEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## EventBlastEntity

```go
eventBlast := client.EventBlast(nil)
fmt.Println(eventBlast.GetName()) // "event_blast"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `blast_id` | `string` | Yes | Blast ID, this usually starts with ep- |
| `can_edit` | `bool` | Yes |  |
| `can_reschedule` | `bool` | Yes | True until the blast is sent. |
| `content_md` | `string` | Yes | The message, in markdown. |
| `email_open_count` | `float64` | Yes |  |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `id` | `string` | Yes |  |
| `recipient_count` | `float64` | Yes | Guests emailed. |
| `recipient_groups` | `[]any` | Yes | Who gets the blast. |
| `scheduled_for` | `string` | Yes | ISO 8601 Datetime. |
| `sender` | `map[string]any` | Yes |  |
| `sent_at` | `any` | Yes |  |
| `status` | `string` | Yes | `scheduled` until the send finishes, then `sent`. |
| `subject` | `any` | Yes | Email subject line. |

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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns a `[]any` of entities, one per record; `err` is non-nil on failure.

```go
results, err := client.EventBlast(nil).List(map[string]any{"event_id": "example"}, nil)
if err != nil {
    panic(err)
}
for _, item := range results.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria. Returns the entity, whose record `Data()` reads; `err` is non-nil on failure.

```go
result, err := client.EventBlast(nil).Load(map[string]any{"blast_id": "blast_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.EventBlast(nil).Create(map[string]any{
    "blast_id": "example_blast_id",
    "can_edit": true,
    "can_reschedule": true,
    "content_md": "example_content_md",
    "email_open_count": 1,
    "event_id": "example_event_id",
    "id": "example_id",
    "recipient_count": 1,
    "recipient_groups": []any{},
    "scheduled_for": "example_scheduled_for",
    "sender": map[string]any{},
    "sent_at": "example_sent_at",
    "status": "example_status",
    "subject": "example_subject",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`. Returns the updated entity; `err` is non-nil on failure.

```go
result, err := client.EventBlast(nil).Update(map[string]any{
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria. Returns the entity, marked as deleted; `err` is non-nil on failure.

```go
result, err := client.EventBlast(nil).Remove(map[string]any{"id": "id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `EventBlastEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## EventCancelRequestEntity

```go
eventCancelRequest := client.EventCancelRequest(nil)
fmt.Println(eventCancelRequest.GetName()) // "event_cancel_request"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cancellation_token` | `string` | Yes | A short-lived token to confirm the cancellation. |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `guest_count` | `float64` | Yes | The number of approved guests for this event. |
| `is_paid` | `bool` | Yes | Whether the event has paid guests. |

### Operations

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.EventCancelRequest(nil).Create(map[string]any{
    "cancellation_token": "example_cancellation_token",
    "event_id": "example_event_id",
    "guest_count": 1,
    "is_paid": true,
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `EventCancelRequestEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## EventCouponEntity

```go
eventCoupon := client.EventCoupon(nil)
fmt.Println(eventCoupon.GetName()) // "event_coupon"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents_off` | `any` | Yes |  |
| `code` | `string` | Yes | This code is case insensitive. |
| `currency` | `any` | Yes |  |
| `discount` | `any` | Yes |  |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `any` | No | The ticket type this coupon is restricted to, if any. |
| `id` | `string` | Yes |  |
| `percent_off` | `any` | Yes |  |
| `remaining_count` | `int` | Yes | Number of times the coupon can be used. |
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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns a `[]any` of entities, one per record; `err` is non-nil on failure.

```go
results, err := client.EventCoupon(nil).List(map[string]any{"event_id": "example"}, nil)
if err != nil {
    panic(err)
}
for _, item := range results.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.EventCoupon(nil).Create(map[string]any{
    "cents_off": 1,
    "code": "example_code",
    "currency": "example_currency",
    "discount": "example_discount",
    "event_id": "example_event_id",
    "id": "example_id",
    "percent_off": 1,
    "remaining_count": 1,
    "valid_end_at": "example_valid_end_at",
    "valid_start_at": "example_valid_start_at",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`. Returns the updated entity; `err` is non-nil on failure.

```go
result, err := client.EventCoupon(nil).Update(map[string]any{
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `EventCouponEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## EventTagEntity

```go
eventTag := client.EventTag(nil)
fmt.Println(eventTag.GetName()) // "event_tag"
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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns a `[]any` of entities, one per record; `err` is non-nil on failure.

```go
results, err := client.EventTag(nil).List(nil, nil)
if err != nil {
    panic(err)
}
for _, item := range results.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.EventTag(nil).Create(map[string]any{
    "id": "example_id",
    "name": "example_name",
    "tag_id": "example_tag_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`. Returns the updated entity; `err` is non-nil on failure.

```go
result, err := client.EventTag(nil).Update(map[string]any{
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria. Returns the entity, marked as deleted; `err` is non-nil on failure.

```go
result, err := client.EventTag(nil).Remove(map[string]any{"id": "id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `EventTagEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## EventTagAssignmentEntity

```go
eventTagAssignment := client.EventTagAssignment(nil)
fmt.Println(eventTagAssignment.GetName()) // "event_tag_assignment"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `applied_count` | `float64` | Yes | Number of events the tag was successfully applied to |
| `event_ids` | `[]any` | Yes | Array of event IDs to apply the tag to |
| `skipped_count` | `float64` | Yes | Number of events skipped because they are not on this calendar |
| `tag` | `string` | Yes | Tag ID (e.g., 'tag-123') or tag name |

### Operations

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.EventTagAssignment(nil).Create(map[string]any{
    "applied_count": 1,
    "event_ids": []any{},
    "skipped_count": 1,
    "tag": "example_tag",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria. Returns the entity, marked as deleted; `err` is non-nil on failure.

```go
result, err := client.EventTagAssignment(nil).Remove(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `EventTagAssignmentEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## GuestEntity

```go
guest := client.Guest(nil)
fmt.Println(guest.GetName()) // "guest"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `approval_status` | `string` | Yes | Optional. |
| `attribution_params` | `any` | Yes | Marketing parameters captured from the URL when the guest registered: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and ad click IDs such as `gclid` or `fbclid`. |
| `check_in_qr_code` | `string` | Yes |  |
| `eth_address` | `any` | Yes |  |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `event_ticket_orders` | `[]any` | Yes | Detailed ticket orders for this guest. |
| `event_tickets` | `[]any` | Yes |  |
| `guest_id` | `string` | Yes | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `guests` | `[]any` | Yes |  |
| `id` | `string` | Yes |  |
| `invited_at` | `any` | Yes | When the guest was invited to the event. |
| `joined_at` | `any` | Yes | When the guest first clicked the virtual join link (luma.com/join/...). |
| `message` | `any` | No | Optional. |
| `phone_number` | `any` | Yes |  |
| `registered_at` | `any` | Yes | When the guest registered for the event. |
| `registration_answers` | `any` | Yes |  |
| `send_email` | `any` | No | Optional. |
| `should_refund` | `bool` | No | If you are moving a guest who has paid to `declined`, `waitlist`, or `pending_approval`, should we refund their payment? |
| `skipped` | `[]any` | Yes | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |
| `solana_address` | `any` | Yes |  |
| `status` | `string` | Yes |  |
| `ticket` | `any` | No | Optional. |
| `tickets` | `any` | No | Optional. |
| `user_email` | `string` | Yes |  |
| `user_first_name` | `any` | Yes |  |
| `user_id` | `string` | Yes |  |
| `user_last_name` | `any` | Yes |  |
| `user_name` | `any` | Yes |  |
| `utm_source` | `any` | Yes | The UTM source parameter captured when the guest registered (from the `?utm_source=` query parameter). |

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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns a `[]any` of entities, one per record; `err` is non-nil on failure.

```go
results, err := client.Guest(nil).List(map[string]any{"event_id": "example"}, nil)
if err != nil {
    panic(err)
}
for _, item := range results.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria. Returns the entity, whose record `Data()` reads; `err` is non-nil on failure.

```go
result, err := client.Guest(nil).Load(map[string]any{"id": "guest_id", "event_id": "event_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.Guest(nil).Create(map[string]any{
    "approval_status": "example_approval_status",
    "attribution_params": "example_attribution_params",
    "check_in_qr_code": "example_check_in_qr_code",
    "eth_address": "example_eth_address",
    "event_id": "example_event_id",
    "event_ticket_orders": []any{},
    "event_tickets": []any{},
    "guest_id": "example_guest_id",
    "guests": []any{},
    "id": "example_id",
    "invited_at": "example_invited_at",
    "joined_at": "example_joined_at",
    "phone_number": "example_phone_number",
    "registered_at": "example_registered_at",
    "registration_answers": "example_registration_answers",
    "skipped": []any{},
    "solana_address": "example_solana_address",
    "status": "example_status",
    "user_email": "example_user_email",
    "user_first_name": "example_user_first_name",
    "user_id": "example_user_id",
    "user_last_name": "example_user_last_name",
    "user_name": "example_user_name",
    "utm_source": "example_utm_source",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`. Returns the updated entity; `err` is non-nil on failure.

```go
result, err := client.Guest(nil).Update(map[string]any{
    "id": "guest_id",
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `GuestEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## GuestInviteEntity

```go
guestInvite := client.GuestInvite(nil)
fmt.Println(guestInvite.GetName()) // "guest_invite"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `guests` | `[]any` | Yes | Information about the guests you want to invite to the event. |
| `message` | `any` | No | Personalize the message that will be included in the invite. |
| `skipped` | `[]any` | Yes | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |

### Operations

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.GuestInvite(nil).Create(map[string]any{
    "event_id": "example_event_id",
    "guests": []any{},
    "skipped": []any{},
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `GuestInviteEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## GuestTicketEntity

```go
guestTicket := client.GuestTicket(nil)
fmt.Println(guestTicket.GetName()) // "guest_ticket"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `guest_id` | `string` | Yes | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `refunds` | `[]any` | Yes | Refunds issued for the removed tickets, one per ticket order. |
| `send_email` | `any` | No | Optional. |
| `should_refund` | `any` | No | Optional. |
| `ticket_ids_to_remove` | `[]any` | No | Existing ticket IDs to invalidate. |
| `tickets_to_add` | `[]any` | No | Complimentary tickets to grant. |

### Operations

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`. Returns the updated entity; `err` is non-nil on failure.

```go
result, err := client.GuestTicket(nil).Update(map[string]any{
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `GuestTicketEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## HostEntity

```go
host := client.Host(nil)
fmt.Println(host.GetName()) // "host"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `access_level` | `any` | No | Defaults to manager. |
| `email` | `string` | Yes | Email of the host to update. |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `is_visible` | `bool` | No | Whether the host is shown on the event page. |
| `name` | `string` | No | Name of the host you are adding. |

### Operations

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.Host(nil).Create(map[string]any{
    "email": "example_email",
    "event_id": "example_event_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`. Returns the updated entity; `err` is non-nil on failure.

```go
result, err := client.Host(nil).Update(map[string]any{
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria. Returns the entity, marked as deleted; `err` is non-nil on failure.

```go
result, err := client.Host(nil).Remove(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `HostEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## ImageUploadEntity

```go
imageUpload := client.ImageUpload(nil)
fmt.Println(imageUpload.GetName()) // "image_upload"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `content_type` | `any` | No |  |
| `file_url` | `string` | Yes |  |
| `upload_url` | `string` | Yes | You'll upload your image here using a PUT request. |

### Operations

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.ImageUpload(nil).Create(map[string]any{
    "file_url": "example_file_url",
    "upload_url": "example_upload_url",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `ImageUploadEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## MemberEntity

```go
member := client.Member(nil)
fmt.Println(member.GetName()) // "member"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `email` | `string` | Yes |  |
| `membership_id` | `string` | Yes |  |
| `membership_tier_id` | `string` | Yes |  |
| `registration_answers` | `[]any` | No |  |
| `skip_payment` | `bool` | No | Set to true for paid tiers when handling payment externally. |
| `status` | `string` | Yes |  |
| `user_id` | `string` | Yes | User ID (e.g., 'usr-xxx') or email address |

### Operations

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.Member(nil).Create(map[string]any{
    "email": "example_email",
    "membership_id": "example_membership_id",
    "membership_tier_id": "example_membership_tier_id",
    "status": "example_status",
    "user_id": "example_user_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`. Returns the updated entity; `err` is non-nil on failure.

```go
result, err := client.Member(nil).Update(map[string]any{
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `MemberEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## MembershipTierEntity

```go
membershipTier := client.MembershipTier(nil)
fmt.Println(membershipTier.GetName()) // "membership_tier"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `access_info` | `any` | Yes |  |
| `description` | `any` | Yes |  |
| `id` | `string` | Yes |  |
| `is_hidden` | `bool` | Yes | Hidden tiers aren't shown on the calendar page and can't be joined by visitors, but members can still be added via the API. |
| `name` | `string` | Yes |  |
| `registration_questions` | `[]any` | Yes | Questions members answer when joining this tier. |
| `tint_color` | `string` | Yes | A hex color like '#bb2dc7'. |

### Operations

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns a `[]any` of entities, one per record; `err` is non-nil on failure.

```go
results, err := client.MembershipTier(nil).List(nil, nil)
if err != nil {
    panic(err)
}
for _, item := range results.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `MembershipTierEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## OrganizationAdminEntity

```go
organizationAdmin := client.OrganizationAdmin(nil)
fmt.Println(organizationAdmin.GetName()) // "organization_admin"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `api_id` | `string` | Yes | Use `id` instead. |
| `avatar_url` | `string` | Yes |  |
| `email` | `string` | Yes |  |
| `first_name` | `any` | Yes |  |
| `id` | `string` | Yes |  |
| `last_name` | `any` | Yes |  |
| `name` | `any` | Yes |  |

### Operations

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns a `[]any` of entities, one per record; `err` is non-nil on failure.

```go
results, err := client.OrganizationAdmin(nil).List(nil, nil)
if err != nil {
    panic(err)
}
for _, item := range results.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `OrganizationAdminEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## OrganizationCalendarEntity

```go
organizationCalendar := client.OrganizationCalendar(nil)
fmt.Println(organizationCalendar.GetName()) // "organization_calendar"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `any` | Yes | Specify an image that has been uploaded to the Luma CDN. |
| `coordinate` | `any` | Yes | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `any` | Yes |  |
| `description` | `any` | Yes | Short description of the calendar. |
| `id` | `string` | Yes |  |
| `instagram_handle` | `any` | Yes | Instagram handle or profile URL (e.g. |
| `is_personal` | `bool` | Yes |  |
| `launch_status` | `string` | Yes | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `any` | Yes | LinkedIn path, e.g. |
| `location` | `any` | Yes | City the calendar is based in (e.g. |
| `name` | `string` | Yes | Name of the calendar. |
| `slug` | `any` | Yes | URL slug for the calendar page (e.g. |
| `social_image_url` | `any` | Yes |  |
| `tiktok_handle` | `any` | Yes | TikTok handle or profile URL (e.g. |
| `tint_color` | `any` | Yes | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `any` | Yes | X (Twitter) handle or profile URL (e.g. |
| `url` | `string` | Yes |  |
| `website` | `any` | Yes | Website URL. |
| `youtube_handle` | `any` | Yes | YouTube handle or channel URL (e.g. |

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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns a `[]any` of entities, one per record; `err` is non-nil on failure.

```go
results, err := client.OrganizationCalendar(nil).List(nil, nil)
if err != nil {
    panic(err)
}
for _, item := range results.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.OrganizationCalendar(nil).Create(map[string]any{
    "avatar_url": "example_avatar_url",
    "coordinate": "example_coordinate",
    "cover_image_url": "example_cover_image_url",
    "description": "example_description",
    "id": "example_id",
    "instagram_handle": "example_instagram_handle",
    "is_personal": true,
    "launch_status": "example_launch_status",
    "linkedin_handle": "example_linkedin_handle",
    "location": "example_location",
    "name": "example_name",
    "slug": "example_slug",
    "social_image_url": "example_social_image_url",
    "tiktok_handle": "example_tiktok_handle",
    "tint_color": "example_tint_color",
    "twitter_handle": "example_twitter_handle",
    "url": "example_url",
    "website": "example_website",
    "youtube_handle": "example_youtube_handle",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `OrganizationCalendarEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## OrganizationEventEntity

```go
organizationEvent := client.OrganizationEvent(nil)
fmt.Println(organizationEvent.GetName()) // "organization_event"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `api_id` | `string` | Yes | Use `id` instead. |
| `calendar_api_id` | `string` | Yes | Use `calendar_id` instead. |
| `calendar_id` | `string` | Yes |  |
| `can_register_for_multiple_tickets` | `bool` | Yes | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `coordinate` | `any` | Yes | Latitude and longitude of the event location. |
| `cover_url` | `string` | Yes |  |
| `created_at` | `string` | Yes | ISO 8601 Datetime. |
| `display_price` | `any` | Yes | The starting ticket price shown on the event card. |
| `duration_interval` | `string` | Yes | ISO 8601 Duration. |
| `end_at` | `string` | Yes | ISO 8601 Datetime. |
| `feedback_email` | `map[string]any` | Yes | Settings for the post-event feedback email sent to guests. |
| `geo_address_json` | `any` | Yes |  |
| `geo_latitude` | `any` | Yes | Use `coordinate.latitude` instead. |
| `geo_longitude` | `any` | Yes | Use `coordinate.longitude` instead. |
| `id` | `string` | Yes |  |
| `location_type` | `string` | Yes | `offline` for in-person events. |
| `location_visibility` | `string` | Yes | Whether the event's address is shown to everyone or only to approved guests. |
| `managing_calendars` | `[]any` | Yes | Calendars with manage access to this event, with the event's status on each. |
| `max_capacity` | `any` | Yes | The maximum number of approved tickets allowed across all ticket types, as configured by the host. |
| `meeting_url` | `any` | Yes |  |
| `name` | `string` | Yes |  |
| `platform` | `string` | Yes |  |
| `registration_open` | `bool` | Yes | Whether the host is accepting registrations. |
| `registration_questions` | `[]any` | No |  |
| `require_approval` | `bool` | Yes | `true` if registering requires host approval — i.e. |
| `spots_remaining` | `any` | Yes | Spots left before the event hits its max capacity. |
| `start_at` | `string` | Yes | ISO 8601 Datetime. |
| `timezone` | `string` | Yes | IANA Timezone, e.g. |
| `url` | `string` | Yes |  |
| `user_api_id` | `string` | Yes | Use `user_id` instead. |
| `user_id` | `string` | Yes |  |
| `visibility` | `string` | Yes |  |
| `waitlist_status` | `string` | Yes | `enabled` if the event has a waitlist. |
| `zoom_meeting_url` | `any` | Yes | Use `meeting_url` instead. |

### Operations

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns a `[]any` of entities, one per record; `err` is non-nil on failure.

```go
results, err := client.OrganizationEvent(nil).List(nil, nil)
if err != nil {
    panic(err)
}
for _, item := range results.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `OrganizationEventEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## OrganizationEventTransferEntity

```go
organizationEventTransfer := client.OrganizationEventTransfer(nil)
fmt.Println(organizationEventTransfer.GetName()) // "organization_event_transfer"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `calendar_id` | `string` | Yes | Destination calendar ID, this usually starts with cal-. |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |

### Operations

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.OrganizationEventTransfer(nil).Create(map[string]any{
    "calendar_id": "example_calendar_id",
    "event_id": "example_event_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `OrganizationEventTransferEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## PlaceEntity

```go
place := client.Place(nil)
fmt.Println(place.GetName()) // "place"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `coordinate` | `any` | Yes |  |
| `full_address` | `any` | Yes |  |
| `name` | `any` | Yes |  |
| `place_id` | `string` | Yes | Google Maps Place ID. |

### Operations

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns a `[]any` of entities, one per record; `err` is non-nil on failure.

```go
results, err := client.Place(nil).List(map[string]any{"query": "example"}, nil)
if err != nil {
    panic(err)
}
for _, item := range results.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `PlaceEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## TicketTypeEntity

```go
ticketType := client.TicketType(nil)
fmt.Println(ticketType.GetName()) // "ticket_type"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents` | `any` | No | Price in the currency's minor unit (e.g. |
| `currency` | `any` | No | ISO 4217 currency code like `usd`. |
| `description` | `string` | No |  |
| `event_id` | `string` | Yes | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `string` | Yes | Ticket type ID, this usually starts with ttype- |
| `id` | `string` | Yes |  |
| `is_flexible` | `bool` | No | Pay-what-you-want pricing: guests choose an amount of at least `min_cents`. |
| `is_hidden` | `bool` | No |  |
| `max_capacity` | `any` | No |  |
| `min_cents` | `any` | No | Minimum amount for pay-what-you-want pricing, in the currency's minor unit. |
| `name` | `string` | Yes |  |
| `require_approval` | `bool` | No |  |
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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns a `[]any` of entities, one per record; `err` is non-nil on failure.

```go
results, err := client.TicketType(nil).List(map[string]any{"event_id": "example"}, nil)
if err != nil {
    panic(err)
}
for _, item := range results.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria. Returns the entity, whose record `Data()` reads; `err` is non-nil on failure.

```go
result, err := client.TicketType(nil).Load(map[string]any{"event_ticket_type_id": "event_ticket_type_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.TicketType(nil).Create(map[string]any{
    "event_id": "example_event_id",
    "event_ticket_type_id": "example_event_ticket_type_id",
    "id": "example_id",
    "name": "example_name",
    "type": "example_type",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`. Returns the updated entity; `err` is non-nil on failure.

```go
result, err := client.TicketType(nil).Update(map[string]any{
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria. Returns the entity, marked as deleted; `err` is non-nil on failure.

```go
result, err := client.TicketType(nil).Remove(map[string]any{"id": "id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `TicketTypeEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## UserEntity

```go
user := client.User(nil)
fmt.Println(user.GetName()) // "user"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `string` | Yes |  |
| `email` | `string` | Yes |  |
| `first_name` | `any` | Yes |  |
| `id` | `string` | Yes |  |
| `last_name` | `any` | Yes |  |
| `name` | `any` | Yes |  |

### Operations

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria. Returns the entity, whose record `Data()` reads; `err` is non-nil on failure.

```go
result, err := client.User(nil).Load(map[string]any{"id": "user_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `UserEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

Return the entity name.


---

## WebhookEntity

```go
webhook := client.Webhook(nil)
fmt.Println(webhook.GetName()) // "webhook"
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `created_at` | `string` | Yes | ISO 8601 Datetime. |
| `event_types` | `[]any` | Yes |  |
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

#### `List(reqmatch, ctrl map[string]any) (any, error)`

List entities matching the given criteria. Returns a `[]any` of entities, one per record; `err` is non-nil on failure.

```go
results, err := client.Webhook(nil).List(nil, nil)
if err != nil {
    panic(err)
}
for _, item := range results.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### `Load(reqmatch, ctrl map[string]any) (any, error)`

Load a single entity matching the given criteria. Returns the entity, whose record `Data()` reads; `err` is non-nil on failure.

```go
result, err := client.Webhook(nil).Load(map[string]any{"id": "webhook_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Create(reqdata, ctrl map[string]any) (any, error)`

Create a new entity with the given data. Returns the created entity; `err` is non-nil on failure.

```go
result, err := client.Webhook(nil).Create(map[string]any{
    "created_at": "example_created_at",
    "event_types": []any{},
    "id": "example_id",
    "secret": "example_secret",
    "status": "example_status",
    "url": "example_url",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Update(reqdata, ctrl map[string]any) (any, error)`

Update an existing entity. The data must include the entity `id`. Returns the updated entity; `err` is non-nil on failure.

```go
result, err := client.Webhook(nil).Update(map[string]any{
    "id": "webhook_id",
    // Fields to update
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

#### `Remove(reqmatch, ctrl map[string]any) (any, error)`

Remove the entity matching the given criteria. Returns the entity, marked as deleted; `err` is non-nil on failure.

```go
result, err := client.Webhook(nil).Remove(map[string]any{"id": "webhook_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data())
```

### Common Methods

#### `Data(args ...any) any`

Get or set the entity data. When called with data, sets the entity's
internal data and returns the current data. When called without
arguments, returns a copy of the current data.

#### `Match(args ...any) any`

Get or set the entity match criteria. Works the same as `Data()`.

#### `Make() Entity`

Create a new `WebhookEntity` instance with the same client and
options.

#### `Stream(action string, args map[string]any, callopts map[string]any) <-chan StreamItem`

Run an operation through the pipeline and send its result items on the
returned channel, which closes when the stream ends. A `StreamItem` holds
one item in `Item`, or in `Err` the error that ended the stream: the
error the operation itself would return, sent as the last value. Under
`throw: false` in `callopts["ctrl"]`, no error is sent.

#### `GetName() string`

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

```go
client := sdk.NewLumaSDK(map[string]any{
    "feature": map[string]any{
        "debug": map[string]any{"active": true},
        "idempotency": map[string]any{"active": true},
        "metrics": map[string]any{"active": true},
        "paging": map[string]any{"active": true},
        "ratelimit": map[string]any{"active": true},
        "retry": map[string]any{"active": true},
        "test": map[string]any{"active": true},
        "timeout": map[string]any{"active": true},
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

