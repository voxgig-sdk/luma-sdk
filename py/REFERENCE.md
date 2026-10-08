# Luma Python SDK Reference

Complete API reference for the Luma Python SDK.


## LumaSDK

### Constructor

```python
from luma_sdk import LumaSDK

client = LumaSDK(options)
```

Create a new SDK client instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `options` | `dict` | SDK configuration options. |
| `options["apikey"]` | `str` | API key for authentication. |
| `options["base"]` | `str` | Base URL for API requests. |
| `options["prefix"]` | `str` | URL prefix appended after base. |
| `options["suffix"]` | `str` | URL suffix appended after path. |
| `options["headers"]` | `dict` | Custom headers for all requests. |
| `options["feature"]` | `dict` | Feature configuration. |
| `options["system"]` | `dict` | System overrides (e.g. custom fetch). |


### Static Methods

#### `LumaSDK.test(testopts=None, sdkopts=None)`

Create a test client with mock features active. Both arguments may be `None`.

```python
client = LumaSDK.test()
```


### Instance Methods

#### `Calendar(data=None)`

Create a new `CalendarEntity` instance. Pass `None` for no initial data.

#### `CalendarAdmin(data=None)`

Create a new `CalendarAdminEntity` instance. Pass `None` for no initial data.

#### `CalendarCoupon(data=None)`

Create a new `CalendarCouponEntity` instance. Pass `None` for no initial data.

#### `CalendarEvent(data=None)`

Create a new `CalendarEventEntity` instance. Pass `None` for no initial data.

#### `CalendarEventApproval(data=None)`

Create a new `CalendarEventApprovalEntity` instance. Pass `None` for no initial data.

#### `CalendarEventRejection(data=None)`

Create a new `CalendarEventRejectionEntity` instance. Pass `None` for no initial data.

#### `Contact(data=None)`

Create a new `ContactEntity` instance. Pass `None` for no initial data.

#### `ContactBlock(data=None)`

Create a new `ContactBlockEntity` instance. Pass `None` for no initial data.

#### `ContactRestore(data=None)`

Create a new `ContactRestoreEntity` instance. Pass `None` for no initial data.

#### `ContactTag(data=None)`

Create a new `ContactTagEntity` instance. Pass `None` for no initial data.

#### `ContactTagAssignment(data=None)`

Create a new `ContactTagAssignmentEntity` instance. Pass `None` for no initial data.

#### `CoverImage(data=None)`

Create a new `CoverImageEntity` instance. Pass `None` for no initial data.

#### `EntityLookup(data=None)`

Create a new `EntityLookupEntity` instance. Pass `None` for no initial data.

#### `Event(data=None)`

Create a new `EventEntity` instance. Pass `None` for no initial data.

#### `EventBlast(data=None)`

Create a new `EventBlastEntity` instance. Pass `None` for no initial data.

#### `EventCancelRequest(data=None)`

Create a new `EventCancelRequestEntity` instance. Pass `None` for no initial data.

#### `EventCoupon(data=None)`

Create a new `EventCouponEntity` instance. Pass `None` for no initial data.

#### `EventTag(data=None)`

Create a new `EventTagEntity` instance. Pass `None` for no initial data.

#### `EventTagAssignment(data=None)`

Create a new `EventTagAssignmentEntity` instance. Pass `None` for no initial data.

#### `Guest(data=None)`

Create a new `GuestEntity` instance. Pass `None` for no initial data.

#### `GuestInvite(data=None)`

Create a new `GuestInviteEntity` instance. Pass `None` for no initial data.

#### `GuestTicket(data=None)`

Create a new `GuestTicketEntity` instance. Pass `None` for no initial data.

#### `Host(data=None)`

Create a new `HostEntity` instance. Pass `None` for no initial data.

#### `ImageUpload(data=None)`

Create a new `ImageUploadEntity` instance. Pass `None` for no initial data.

#### `Member(data=None)`

Create a new `MemberEntity` instance. Pass `None` for no initial data.

#### `MembershipTier(data=None)`

Create a new `MembershipTierEntity` instance. Pass `None` for no initial data.

#### `OrganizationAdmin(data=None)`

Create a new `OrganizationAdminEntity` instance. Pass `None` for no initial data.

#### `OrganizationCalendar(data=None)`

Create a new `OrganizationCalendarEntity` instance. Pass `None` for no initial data.

#### `OrganizationEvent(data=None)`

Create a new `OrganizationEventEntity` instance. Pass `None` for no initial data.

#### `OrganizationEventTransfer(data=None)`

Create a new `OrganizationEventTransferEntity` instance. Pass `None` for no initial data.

#### `Place(data=None)`

Create a new `PlaceEntity` instance. Pass `None` for no initial data.

#### `TicketType(data=None)`

Create a new `TicketTypeEntity` instance. Pass `None` for no initial data.

#### `User(data=None)`

Create a new `UserEntity` instance. Pass `None` for no initial data.

#### `Webhook(data=None)`

Create a new `WebhookEntity` instance. Pass `None` for no initial data.

#### `options_map() -> dict`

Return a deep copy of the current SDK options.

#### `get_utility() -> Utility`

Return a copy of the SDK utility object.

#### `direct(fetchargs=None) -> dict`

Make a direct HTTP request to any API endpoint. Returns a result `dict` with `ok`, `status`, `headers`, and `data` (or `err` on failure). This escape hatch never raises — branch on `result["ok"]`.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `fetchargs["path"]` | `str` | URL path with optional `{param}` placeholders. |
| `fetchargs["method"]` | `str` | HTTP method (default: `"GET"`). |
| `fetchargs["params"]` | `dict` | Path parameter values. |
| `fetchargs["query"]` | `dict` | Query string parameters. |
| `fetchargs["headers"]` | `dict` | Request headers (merged with defaults). |
| `fetchargs["body"]` | `any` | Request body (dicts are JSON-serialized). |

**Returns:** `result_dict`

#### `prepare(fetchargs=None) -> dict`

Prepare a fetch definition without sending. Returns the `fetchdef` and raises on error.


---

## CalendarEntity

```python
calendar = client.Calendar()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `str | None` | Yes | Specify an image that has been uploaded to the Luma CDN. |
| `calendar_id` | `str` | Yes | Calendar ID, this usually starts with cal-. |
| `coordinate` | `Any` | Yes | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `str | None` | Yes |  |
| `description` | `str | None` | Yes | Short description of the calendar. |
| `id` | `str` | Yes |  |
| `instagram_handle` | `str | None` | Yes | Instagram handle or profile URL (e.g. |
| `is_personal` | `bool` | Yes |  |
| `launch_status` | `str` | Yes | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `str | None` | Yes | LinkedIn path, e.g. |
| `location` | `Any` | Yes | City the calendar is based in (e.g. |
| `name` | `str` | Yes | Name of the calendar. |
| `slug` | `str | None` | Yes | URL slug for the calendar page (e.g. |
| `social_image_url` | `str | None` | Yes |  |
| `tiktok_handle` | `str | None` | Yes | TikTok handle or profile URL (e.g. |
| `tint_color` | `Any` | Yes | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `str | None` | Yes | X (Twitter) handle or profile URL (e.g. |
| `url` | `str` | Yes |  |
| `website` | `str | None` | Yes | Website URL. |
| `youtube_handle` | `str | None` | Yes | YouTube handle or channel URL (e.g. |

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

#### `load(reqmatch, ctrl=None) -> CalendarEntity`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and raises on error.

```python
result = client.Calendar().load({"id": "calendar_id"})
```

#### `update(reqdata, ctrl=None) -> CalendarEntity`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and raises on error.

```python
result = client.Calendar().update({
    "id": "calendar_id",
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CalendarEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## CalendarAdminEntity

```python
calendar_admin = client.CalendarAdmin()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `str` | Yes |  |
| `email` | `str` | Yes |  |
| `emails` | `list` | Yes | Emails of the people to make admins. |
| `entries` | `list` | Yes | All of the calendar's admins after the add. |
| `first_name` | `str | None` | Yes |  |
| `id` | `str` | Yes |  |
| `last_name` | `str | None` | Yes |  |
| `name` | `str | None` | Yes |  |

### Operations

#### `create(reqdata, ctrl=None) -> CalendarAdminEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.CalendarAdmin().create({
    "avatar_url": "example_avatar_url",  # str
    "email": "example_email",  # str
    "emails": [],  # list
    "entries": [],  # list
    "first_name": "example_first_name",  # str | None
    "id": "example_id",  # str
    "last_name": "example_last_name",  # str | None
    "name": "example_name",  # str | None
})
```

#### `list(reqmatch=None, ctrl=None) -> list[CalendarAdminEntity]`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list of entities, one per record, and raises on error.

```python
results = client.CalendarAdmin().list()
for calendar_admin in results:
    print(calendar_admin.data_get())
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CalendarAdminEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## CalendarCouponEntity

```python
calendar_coupon = client.CalendarCoupon()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents_off` | `float | None` | Yes |  |
| `code` | `str` | Yes | This code is case insensitive. |
| `currency` | `Any` | Yes |  |
| `discount` | `Any` | Yes |  |
| `event_ticket_type_id` | `str | None` | No | The ticket type this coupon is restricted to, if any. |
| `id` | `str` | Yes |  |
| `percent_off` | `float | None` | Yes |  |
| `remaining_count` | `int` | Yes | Number of times the coupon can be used. |
| `valid_end_at` | `Any` | Yes |  |
| `valid_start_at` | `Any` | Yes |  |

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

#### `create(reqdata, ctrl=None) -> CalendarCouponEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.CalendarCoupon().create({
    "cents_off": 1,  # float | None
    "code": "example_code",  # str
    "currency": "example_currency",  # Any
    "discount": "example_discount",  # Any
    "id": "example_id",  # str
    "percent_off": 1,  # float | None
    "remaining_count": 1,  # int
    "valid_end_at": "example_valid_end_at",  # Any
    "valid_start_at": "example_valid_start_at",  # Any
})
```

#### `list(reqmatch=None, ctrl=None) -> list[CalendarCouponEntity]`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list of entities, one per record, and raises on error.

```python
results = client.CalendarCoupon().list()
for calendar_coupon in results:
    print(calendar_coupon.data_get())
```

#### `update(reqdata, ctrl=None) -> CalendarCouponEntity`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and raises on error.

```python
result = client.CalendarCoupon().update({
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CalendarCouponEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## CalendarEventEntity

```python
calendar_event = client.CalendarEvent()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `str` | Yes |  |
| `status` | `str` | Yes |  |
| `submitted_by` | `Any` | Yes | The user who submitted or added this event to the calendar. |
| `tags` | `list` | Yes |  |

### Operations

#### `create(reqdata, ctrl=None) -> CalendarEventEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.CalendarEvent().create({
    "id": "example_id",  # str
    "status": "example_status",  # str
    "submitted_by": "example_submitted_by",  # Any
    "tags": [],  # list
})
```

#### `list(reqmatch=None, ctrl=None) -> list[CalendarEventEntity]`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list of entities, one per record, and raises on error.

```python
results = client.CalendarEvent().list()
for calendar_event in results:
    print(calendar_event.data_get())
```

#### `load(reqmatch, ctrl=None) -> CalendarEventEntity`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and raises on error.

```python
result = client.CalendarEvent().load()
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CalendarEventEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## CalendarEventApprovalEntity

```python
calendar_event_approval = client.CalendarEventApproval()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `calendar_event_id` | `str` | Yes | Calendar event ID (starts with `calev-`). |

### Operations

#### `create(reqdata, ctrl=None) -> CalendarEventApprovalEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.CalendarEventApproval().create({
    "calendar_event_id": "example_calendar_event_id",  # str
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CalendarEventApprovalEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## CalendarEventRejectionEntity

```python
calendar_event_rejection = client.CalendarEventRejection()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `calendar_event_id` | `str` | Yes | Calendar event ID (starts with `calev-`). |
| `message` | `str` | No | Optional message to email the submitter explaining the rejection. |
| `notify_submitter` | `bool` | No | Email the submitter that their event wasn’t included. |

### Operations

#### `create(reqdata, ctrl=None) -> CalendarEventRejectionEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.CalendarEventRejection().create({
    "calendar_event_id": "example_calendar_event_id",  # str
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CalendarEventRejectionEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## ContactEntity

```python
contact = client.Contact()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `str` | Yes |  |
| `contacts` | `list` | Yes | Information about the contacts you want to import. |
| `created_at` | `str` | Yes | ISO 8601 Datetime. |
| `email` | `str` | Yes |  |
| `event_approved_count` | `float` | Yes |  |
| `event_checked_in_count` | `float` | Yes |  |
| `first_name` | `str | None` | Yes |  |
| `id` | `str` | Yes |  |
| `last_name` | `str | None` | Yes |  |
| `membership` | `Any` | Yes |  |
| `name` | `str | None` | Yes |  |
| `revenue_usd_cents` | `float` | Yes |  |
| `tags` | `Any` | No | Tag IDs or tag names to apply to the contacts. |
| `user_id` | `str` | Yes |  |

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

#### `create(reqdata, ctrl=None) -> ContactEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.Contact().create({
    "avatar_url": "example_avatar_url",  # str
    "contacts": [],  # list
    "created_at": "example_created_at",  # str
    "email": "example_email",  # str
    "event_approved_count": 1,  # float
    "event_checked_in_count": 1,  # float
    "first_name": "example_first_name",  # str | None
    "id": "example_id",  # str
    "last_name": "example_last_name",  # str | None
    "membership": "example_membership",  # Any
    "name": "example_name",  # str | None
    "revenue_usd_cents": 1,  # float
    "user_id": "example_user_id",  # str
})
```

#### `list(reqmatch=None, ctrl=None) -> list[ContactEntity]`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list of entities, one per record, and raises on error.

```python
results = client.Contact().list()
for contact in results:
    print(contact.data_get())
```

#### `remove(reqmatch, ctrl=None) -> ContactEntity`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and raises on error.

```python
result = client.Contact().remove({"id": "id"})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ContactEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## ContactBlockEntity

```python
contact_block = client.ContactBlock()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `contact_id` | `str` | No | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | `str` | No | Email of the contact. |

### Operations

#### `create(reqdata, ctrl=None) -> ContactBlockEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.ContactBlock().create({
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ContactBlockEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## ContactRestoreEntity

```python
contact_restore = client.ContactRestore()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `contact_id` | `str` | No | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | `str` | No | Email of the contact. |

### Operations

#### `create(reqdata, ctrl=None) -> ContactRestoreEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.ContactRestore().create({
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ContactRestoreEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## ContactTagEntity

```python
contact_tag = client.ContactTag()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `color` | `Any` | No |  |
| `id` | `str` | Yes | Tag ID, this usually starts with tag- |
| `name` | `str` | Yes |  |
| `tag_id` | `str` | Yes | Tag ID, this usually starts with tag- |

### Field Usage by Operation

| Field | list | create | update | remove |
| --- | --- | --- | --- | --- |
| `color` | Yes | - | - | - |
| `id` | - | - | - | - |
| `name` | - | - | Yes | - |
| `tag_id` | - | - | - | - |

### Operations

#### `create(reqdata, ctrl=None) -> ContactTagEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.ContactTag().create({
    "id": "example_id",  # str
    "name": "example_name",  # str
    "tag_id": "example_tag_id",  # str
})
```

#### `list(reqmatch=None, ctrl=None) -> list[ContactTagEntity]`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list of entities, one per record, and raises on error.

```python
results = client.ContactTag().list()
for contact_tag in results:
    print(contact_tag.data_get())
```

#### `remove(reqmatch, ctrl=None) -> ContactTagEntity`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and raises on error.

```python
result = client.ContactTag().remove({"id": "id"})
```

#### `update(reqdata, ctrl=None) -> ContactTagEntity`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and raises on error.

```python
result = client.ContactTag().update({
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ContactTagEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## ContactTagAssignmentEntity

```python
contact_tag_assignment = client.ContactTagAssignment()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `applied_count` | `float` | Yes | Number of contacts the tag was successfully applied to |
| `emails` | `list` | No | Array of email addresses to apply the tag to |
| `skipped_count` | `float` | Yes | Number of users skipped because they are not calendar contacts |
| `tag` | `str` | Yes | Tag ID (e.g., 'tag-123') or tag name |
| `user_ids` | `list` | No | Array of user IDs to apply the tag to |

### Operations

#### `create(reqdata, ctrl=None) -> ContactTagAssignmentEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.ContactTagAssignment().create({
    "applied_count": 1,  # float
    "skipped_count": 1,  # float
    "tag": "example_tag",  # str
})
```

#### `remove(reqmatch, ctrl=None) -> ContactTagAssignmentEntity`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and raises on error.

```python
result = client.ContactTagAssignment().remove()
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ContactTagAssignmentEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## CoverImageEntity

```python
cover_image = client.CoverImage()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `colors` | `Any` | Yes | Dominant colors of the image as hex strings. |
| `description` | `str | None` | Yes |  |
| `id` | `str` | Yes |  |
| `image_url` | `str` | Yes | Pass this as `cover_url` when creating or updating an event. |
| `tags` | `list` | Yes |  |

### Operations

#### `list(reqmatch=None, ctrl=None) -> list[CoverImageEntity]`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list of entities, one per record, and raises on error.

```python
results = client.CoverImage().list({"query": "example"})
for cover_image in results:
    print(cover_image.data_get())
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `CoverImageEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## EntityLookupEntity

```python
entity_lookup = client.EntityLookup()
```

### Operations

#### `load(reqmatch, ctrl=None) -> EntityLookupEntity`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and raises on error.

```python
result = client.EntityLookup().load({"slug": "slug"})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `EntityLookupEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## EventEntity

```python
event = client.Event()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `can_register_for_multiple_tickets` | `bool` | No | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `confirmation_email_md` | `str` | No | Your message in the confirmation email, sent when a registration is confirmed, including when you approve a guest. |
| `cover_url` | `str` | No | Specify an image that has been uploaded to the Luma CDN. |
| `create_meeting` | `str` | No | Create a new Zoom meeting or Google Meet with the Zoom or Google account the user has connected to Luma, and use its join link as the event's `meeting_url`. |
| `declined_email_md` | `str` | No | Your message in the email sent when you decline a guest's registration. |
| `description_md` | `str` | No | Format your text with Markdown. |
| `end_at` | `str` | No | ISO 8601 Datetime. |
| `event_id` | `str` | Yes | Event ID, this usually starts with evt- |
| `feedback_email` | `dict` | Yes | Settings for the post-event feedback email sent to guests. |
| `font` | `Any` | No | Font for the event name and headings on the event page. |
| `geo_address_json` | `Any` | No | In-person location. |
| `id` | `str` | Yes |  |
| `location_visibility` | `str` | No | Set to `guests-only` to hide the precise location from people who haven't been approved — they'll see only the city and approximate area. |
| `max_capacity` | `float | None` | No | Once an event hits the max capacity, the event will be marked as sold out and registration will automatically be closed. |
| `meeting_url` | `str` | No | Join link for online events (Zoom, Google Meet, etc.). |
| `name` | `str` | Yes |  |
| `name_requirement` | `str` | No | How to collect guest names: `full-name` uses a single field; `first-last` uses separate first and last name fields. |
| `pending_approval_email_md` | `str` | No | Your message in the email sent to guests awaiting approval or joining the waitlist. |
| `phone_number_requirement` | `Any` | No |  |
| `registration_open` | `bool` | No | Whether to accept registrations. |
| `registration_questions` | `list` | No |  |
| `reminders_disabled` | `bool` | No | By default, Luma will send reminders before the event. |
| `show_guest_list` | `bool` | No | When the guest list is shown, approved guests will be able to see who else is going to the event. |
| `slug` | `str` | No | The URL slug for the event. |
| `start_at` | `str` | Yes | ISO 8601 Datetime. |
| `suppress_email` | `bool` | No | If true, Luma will not email guests when updating the event name, time, or location. |
| `suppress_notifications` | `bool` | No | Use `suppress_email` instead. |
| `tax_config` | `Any` | No | Tax added on top of ticket prices for this event only, overriding the calendar’s tax setting. |
| `theme` | `str` | No | Theme for the event page. |
| `ticket_types` | `list` | No | Ticket types to create the event with. |
| `timezone` | `str` | Yes | IANA Timezone, e.g. |
| `tint_color` | `str` | No | Accent color for the event page, as a 3 or 6-digit hex code like `#bb2dc7`. |
| `visibility` | `str` | No |  |
| `waitlist_status` | `str` | No | `enabled` if the event has a waitlist. |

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

#### `create(reqdata, ctrl=None) -> EventEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.Event().create({
    "event_id": "example_event_id",  # str
    "feedback_email": {},  # dict
    "id": "example_id",  # str
    "name": "example_name",  # str
    "start_at": "example_start_at",  # str
    "timezone": "example_timezone",  # str
})
```

#### `load(reqmatch, ctrl=None) -> EventEntity`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and raises on error.

```python
result = client.Event().load({"event_id": "event_id"})
```

#### `remove(reqmatch, ctrl=None) -> EventEntity`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and raises on error.

```python
result = client.Event().remove({"id": "id"})
```

#### `update(reqdata, ctrl=None) -> EventEntity`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and raises on error.

```python
result = client.Event().update({
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `EventEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## EventBlastEntity

```python
event_blast = client.EventBlast()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `blast_id` | `str` | Yes | Blast ID, this usually starts with ep- |
| `can_edit` | `bool` | Yes |  |
| `can_reschedule` | `bool` | Yes | True until the blast is sent. |
| `content_md` | `str` | Yes | The message, in markdown. |
| `email_open_count` | `float` | Yes |  |
| `event_id` | `str` | Yes | Event ID, this usually starts with evt- |
| `id` | `str` | Yes |  |
| `recipient_count` | `float` | Yes | Guests emailed. |
| `recipient_groups` | `list` | Yes | Who gets the blast. |
| `scheduled_for` | `str` | Yes | ISO 8601 Datetime. |
| `sender` | `dict` | Yes |  |
| `sent_at` | `Any` | Yes |  |
| `status` | `str` | Yes | `scheduled` until the send finishes, then `sent`. |
| `subject` | `str | None` | Yes | Email subject line. |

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

#### `create(reqdata, ctrl=None) -> EventBlastEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.EventBlast().create({
    "blast_id": "example_blast_id",  # str
    "can_edit": True,  # bool
    "can_reschedule": True,  # bool
    "content_md": "example_content_md",  # str
    "email_open_count": 1,  # float
    "event_id": "example_event_id",  # str
    "id": "example_id",  # str
    "recipient_count": 1,  # float
    "recipient_groups": [],  # list
    "scheduled_for": "example_scheduled_for",  # str
    "sender": {},  # dict
    "sent_at": "example_sent_at",  # Any
    "status": "example_status",  # str
    "subject": "example_subject",  # str | None
})
```

#### `list(reqmatch=None, ctrl=None) -> list[EventBlastEntity]`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list of entities, one per record, and raises on error.

```python
results = client.EventBlast().list({"event_id": "example"})
for event_blast in results:
    print(event_blast.data_get())
```

#### `load(reqmatch, ctrl=None) -> EventBlastEntity`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and raises on error.

```python
result = client.EventBlast().load({"blast_id": "blast_id"})
```

#### `remove(reqmatch, ctrl=None) -> EventBlastEntity`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and raises on error.

```python
result = client.EventBlast().remove({"id": "id"})
```

#### `update(reqdata, ctrl=None) -> EventBlastEntity`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and raises on error.

```python
result = client.EventBlast().update({
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `EventBlastEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## EventCancelRequestEntity

```python
event_cancel_request = client.EventCancelRequest()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cancellation_token` | `str` | Yes | A short-lived token to confirm the cancellation. |
| `event_id` | `str` | Yes | Event ID, this usually starts with evt- |
| `guest_count` | `float` | Yes | The number of approved guests for this event. |
| `is_paid` | `bool` | Yes | Whether the event has paid guests. |

### Operations

#### `create(reqdata, ctrl=None) -> EventCancelRequestEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.EventCancelRequest().create({
    "cancellation_token": "example_cancellation_token",  # str
    "event_id": "example_event_id",  # str
    "guest_count": 1,  # float
    "is_paid": True,  # bool
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `EventCancelRequestEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## EventCouponEntity

```python
event_coupon = client.EventCoupon()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents_off` | `float | None` | Yes |  |
| `code` | `str` | Yes | This code is case insensitive. |
| `currency` | `Any` | Yes |  |
| `discount` | `Any` | Yes |  |
| `event_id` | `str` | Yes | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `str | None` | No | The ticket type this coupon is restricted to, if any. |
| `id` | `str` | Yes |  |
| `percent_off` | `float | None` | Yes |  |
| `remaining_count` | `int` | Yes | Number of times the coupon can be used. |
| `valid_end_at` | `Any` | Yes |  |
| `valid_start_at` | `Any` | Yes |  |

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

#### `create(reqdata, ctrl=None) -> EventCouponEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.EventCoupon().create({
    "cents_off": 1,  # float | None
    "code": "example_code",  # str
    "currency": "example_currency",  # Any
    "discount": "example_discount",  # Any
    "event_id": "example_event_id",  # str
    "id": "example_id",  # str
    "percent_off": 1,  # float | None
    "remaining_count": 1,  # int
    "valid_end_at": "example_valid_end_at",  # Any
    "valid_start_at": "example_valid_start_at",  # Any
})
```

#### `list(reqmatch=None, ctrl=None) -> list[EventCouponEntity]`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list of entities, one per record, and raises on error.

```python
results = client.EventCoupon().list({"event_id": "example"})
for event_coupon in results:
    print(event_coupon.data_get())
```

#### `update(reqdata, ctrl=None) -> EventCouponEntity`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and raises on error.

```python
result = client.EventCoupon().update({
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `EventCouponEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## EventTagEntity

```python
event_tag = client.EventTag()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `color` | `Any` | No |  |
| `id` | `str` | Yes | Tag ID, this usually starts with tag- |
| `name` | `str` | Yes |  |
| `tag_id` | `str` | Yes | Tag ID, this usually starts with tag- |

### Field Usage by Operation

| Field | list | create | update | remove |
| --- | --- | --- | --- | --- |
| `color` | Yes | - | - | - |
| `id` | - | - | - | - |
| `name` | - | - | Yes | - |
| `tag_id` | - | - | - | - |

### Operations

#### `create(reqdata, ctrl=None) -> EventTagEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.EventTag().create({
    "id": "example_id",  # str
    "name": "example_name",  # str
    "tag_id": "example_tag_id",  # str
})
```

#### `list(reqmatch=None, ctrl=None) -> list[EventTagEntity]`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list of entities, one per record, and raises on error.

```python
results = client.EventTag().list()
for event_tag in results:
    print(event_tag.data_get())
```

#### `remove(reqmatch, ctrl=None) -> EventTagEntity`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and raises on error.

```python
result = client.EventTag().remove({"id": "id"})
```

#### `update(reqdata, ctrl=None) -> EventTagEntity`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and raises on error.

```python
result = client.EventTag().update({
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `EventTagEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## EventTagAssignmentEntity

```python
event_tag_assignment = client.EventTagAssignment()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `applied_count` | `float` | Yes | Number of events the tag was successfully applied to |
| `event_ids` | `list` | Yes | Array of event IDs to apply the tag to |
| `skipped_count` | `float` | Yes | Number of events skipped because they are not on this calendar |
| `tag` | `str` | Yes | Tag ID (e.g., 'tag-123') or tag name |

### Operations

#### `create(reqdata, ctrl=None) -> EventTagAssignmentEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.EventTagAssignment().create({
    "applied_count": 1,  # float
    "event_ids": [],  # list
    "skipped_count": 1,  # float
    "tag": "example_tag",  # str
})
```

#### `remove(reqmatch, ctrl=None) -> EventTagAssignmentEntity`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and raises on error.

```python
result = client.EventTagAssignment().remove()
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `EventTagAssignmentEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## GuestEntity

```python
guest = client.Guest()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `approval_status` | `str` | Yes | Optional. |
| `attribution_params` | `Any` | Yes | Marketing parameters captured from the URL when the guest registered: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and ad click IDs such as `gclid` or `fbclid`. |
| `check_in_qr_code` | `str` | Yes |  |
| `eth_address` | `Any` | Yes |  |
| `event_id` | `str` | Yes | Event ID, this usually starts with evt- |
| `event_ticket_orders` | `list` | Yes | Detailed ticket orders for this guest. |
| `event_tickets` | `list` | Yes |  |
| `guest_id` | `str` | Yes | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `guests` | `list` | Yes |  |
| `id` | `str` | Yes |  |
| `invited_at` | `Any` | Yes | When the guest was invited to the event. |
| `joined_at` | `Any` | Yes | When the guest first clicked the virtual join link (luma.com/join/...). |
| `message` | `Any` | No | Optional. |
| `phone_number` | `str | None` | Yes |  |
| `registered_at` | `Any` | Yes | When the guest registered for the event. |
| `registration_answers` | `Any` | Yes |  |
| `send_email` | `bool | None` | No | Optional. |
| `should_refund` | `bool` | No | If you are moving a guest who has paid to `declined`, `waitlist`, or `pending_approval`, should we refund their payment? |
| `skipped` | `list` | Yes | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |
| `solana_address` | `Any` | Yes |  |
| `status` | `str` | Yes |  |
| `ticket` | `Any` | No | Optional. |
| `tickets` | `Any` | No | Optional. |
| `user_email` | `str` | Yes |  |
| `user_first_name` | `str | None` | Yes |  |
| `user_id` | `str` | Yes |  |
| `user_last_name` | `str | None` | Yes |  |
| `user_name` | `str | None` | Yes |  |
| `utm_source` | `str | None` | Yes | The UTM source parameter captured when the guest registered (from the `?utm_source=` query parameter). |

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

#### `create(reqdata, ctrl=None) -> GuestEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.Guest().create({
    "approval_status": "example_approval_status",  # str
    "attribution_params": "example_attribution_params",  # Any
    "check_in_qr_code": "example_check_in_qr_code",  # str
    "eth_address": "example_eth_address",  # Any
    "event_id": "example_event_id",  # str
    "event_ticket_orders": [],  # list
    "event_tickets": [],  # list
    "guest_id": "example_guest_id",  # str
    "guests": [],  # list
    "id": "example_id",  # str
    "invited_at": "example_invited_at",  # Any
    "joined_at": "example_joined_at",  # Any
    "phone_number": "example_phone_number",  # str | None
    "registered_at": "example_registered_at",  # Any
    "registration_answers": "example_registration_answers",  # Any
    "skipped": [],  # list
    "solana_address": "example_solana_address",  # Any
    "status": "example_status",  # str
    "user_email": "example_user_email",  # str
    "user_first_name": "example_user_first_name",  # str | None
    "user_id": "example_user_id",  # str
    "user_last_name": "example_user_last_name",  # str | None
    "user_name": "example_user_name",  # str | None
    "utm_source": "example_utm_source",  # str | None
})
```

#### `list(reqmatch=None, ctrl=None) -> list[GuestEntity]`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list of entities, one per record, and raises on error.

```python
results = client.Guest().list({"event_id": "example"})
for guest in results:
    print(guest.data_get())
```

#### `load(reqmatch, ctrl=None) -> GuestEntity`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and raises on error.

```python
result = client.Guest().load({"id": "guest_id", "event_id": "event_id"})
```

#### `update(reqdata, ctrl=None) -> GuestEntity`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and raises on error.

```python
result = client.Guest().update({
    "id": "guest_id",
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `GuestEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## GuestInviteEntity

```python
guest_invite = client.GuestInvite()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `event_id` | `str` | Yes | Event ID, this usually starts with evt- |
| `guests` | `list` | Yes | Information about the guests you want to invite to the event. |
| `message` | `Any` | No | Personalize the message that will be included in the invite. |
| `skipped` | `list` | Yes | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |

### Operations

#### `create(reqdata, ctrl=None) -> GuestInviteEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.GuestInvite().create({
    "event_id": "example_event_id",  # str
    "guests": [],  # list
    "skipped": [],  # list
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `GuestInviteEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## GuestTicketEntity

```python
guest_ticket = client.GuestTicket()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `event_id` | `str` | Yes | Event ID, this usually starts with evt- |
| `guest_id` | `str` | Yes | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `refunds` | `list` | Yes | Refunds issued for the removed tickets, one per ticket order. |
| `send_email` | `bool | None` | No | Optional. |
| `should_refund` | `bool | None` | No | Optional. |
| `ticket_ids_to_remove` | `list` | No | Existing ticket IDs to invalidate. |
| `tickets_to_add` | `list` | No | Complimentary tickets to grant. |

### Operations

#### `update(reqdata, ctrl=None) -> GuestTicketEntity`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and raises on error.

```python
result = client.GuestTicket().update({
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `GuestTicketEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## HostEntity

```python
host = client.Host()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `access_level` | `Any` | No | Defaults to manager. |
| `email` | `str` | Yes | Email of the host to update. |
| `event_id` | `str` | Yes | Event ID, this usually starts with evt- |
| `is_visible` | `bool` | No | Whether the host is shown on the event page. |
| `name` | `str` | No | Name of the host you are adding. |

### Operations

#### `create(reqdata, ctrl=None) -> HostEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.Host().create({
    "email": "example_email",  # str
    "event_id": "example_event_id",  # str
})
```

#### `remove(reqmatch, ctrl=None) -> HostEntity`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and raises on error.

```python
result = client.Host().remove()
```

#### `update(reqdata, ctrl=None) -> HostEntity`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and raises on error.

```python
result = client.Host().update({
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `HostEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## ImageUploadEntity

```python
image_upload = client.ImageUpload()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `content_type` | `Any` | No |  |
| `file_url` | `str` | Yes |  |
| `upload_url` | `str` | Yes | You'll upload your image here using a PUT request. |

### Operations

#### `create(reqdata, ctrl=None) -> ImageUploadEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.ImageUpload().create({
    "file_url": "example_file_url",  # str
    "upload_url": "example_upload_url",  # str
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `ImageUploadEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## MemberEntity

```python
member = client.Member()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `email` | `str` | Yes |  |
| `membership_id` | `str` | Yes |  |
| `membership_tier_id` | `str` | Yes |  |
| `registration_answers` | `list` | No |  |
| `skip_payment` | `bool` | No | Set to true for paid tiers when handling payment externally. |
| `status` | `str` | Yes |  |
| `user_id` | `str` | Yes | User ID (e.g., 'usr-xxx') or email address |

### Operations

#### `create(reqdata, ctrl=None) -> MemberEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.Member().create({
    "email": "example_email",  # str
    "membership_id": "example_membership_id",  # str
    "membership_tier_id": "example_membership_tier_id",  # str
    "status": "example_status",  # str
    "user_id": "example_user_id",  # str
})
```

#### `update(reqdata, ctrl=None) -> MemberEntity`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and raises on error.

```python
result = client.Member().update({
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `MemberEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## MembershipTierEntity

```python
membership_tier = client.MembershipTier()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `access_info` | `Any` | Yes |  |
| `description` | `str | None` | Yes |  |
| `id` | `str` | Yes |  |
| `is_hidden` | `bool` | Yes | Hidden tiers aren't shown on the calendar page and can't be joined by visitors, but members can still be added via the API. |
| `name` | `str` | Yes |  |
| `registration_questions` | `list` | Yes | Questions members answer when joining this tier. |
| `tint_color` | `str` | Yes | A hex color like '#bb2dc7'. |

### Operations

#### `list(reqmatch=None, ctrl=None) -> list[MembershipTierEntity]`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list of entities, one per record, and raises on error.

```python
results = client.MembershipTier().list()
for membership_tier in results:
    print(membership_tier.data_get())
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `MembershipTierEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## OrganizationAdminEntity

```python
organization_admin = client.OrganizationAdmin()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `api_id` | `str` | Yes | Use `id` instead. |
| `avatar_url` | `str` | Yes |  |
| `email` | `str` | Yes |  |
| `first_name` | `str | None` | Yes |  |
| `id` | `str` | Yes |  |
| `last_name` | `str | None` | Yes |  |
| `name` | `str | None` | Yes |  |

### Operations

#### `list(reqmatch=None, ctrl=None) -> list[OrganizationAdminEntity]`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list of entities, one per record, and raises on error.

```python
results = client.OrganizationAdmin().list()
for organization_admin in results:
    print(organization_admin.data_get())
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `OrganizationAdminEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## OrganizationCalendarEntity

```python
organization_calendar = client.OrganizationCalendar()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `str | None` | Yes | Specify an image that has been uploaded to the Luma CDN. |
| `coordinate` | `Any` | Yes | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `str | None` | Yes |  |
| `description` | `str | None` | Yes | Short description of the calendar. |
| `id` | `str` | Yes |  |
| `instagram_handle` | `str | None` | Yes | Instagram handle or profile URL (e.g. |
| `is_personal` | `bool` | Yes |  |
| `launch_status` | `str` | Yes | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `str | None` | Yes | LinkedIn path, e.g. |
| `location` | `Any` | Yes | City the calendar is based in (e.g. |
| `name` | `str` | Yes | Name of the calendar. |
| `slug` | `str | None` | Yes | URL slug for the calendar page (e.g. |
| `social_image_url` | `str | None` | Yes |  |
| `tiktok_handle` | `str | None` | Yes | TikTok handle or profile URL (e.g. |
| `tint_color` | `Any` | Yes | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `str | None` | Yes | X (Twitter) handle or profile URL (e.g. |
| `url` | `str` | Yes |  |
| `website` | `str | None` | Yes | Website URL. |
| `youtube_handle` | `str | None` | Yes | YouTube handle or channel URL (e.g. |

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

#### `create(reqdata, ctrl=None) -> OrganizationCalendarEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.OrganizationCalendar().create({
    "avatar_url": "example_avatar_url",  # str | None
    "coordinate": "example_coordinate",  # Any
    "cover_image_url": "example_cover_image_url",  # str | None
    "description": "example_description",  # str | None
    "id": "example_id",  # str
    "instagram_handle": "example_instagram_handle",  # str | None
    "is_personal": True,  # bool
    "launch_status": "example_launch_status",  # str
    "linkedin_handle": "example_linkedin_handle",  # str | None
    "location": "example_location",  # Any
    "name": "example_name",  # str
    "slug": "example_slug",  # str | None
    "social_image_url": "example_social_image_url",  # str | None
    "tiktok_handle": "example_tiktok_handle",  # str | None
    "tint_color": "example_tint_color",  # Any
    "twitter_handle": "example_twitter_handle",  # str | None
    "url": "example_url",  # str
    "website": "example_website",  # str | None
    "youtube_handle": "example_youtube_handle",  # str | None
})
```

#### `list(reqmatch=None, ctrl=None) -> list[OrganizationCalendarEntity]`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list of entities, one per record, and raises on error.

```python
results = client.OrganizationCalendar().list()
for organization_calendar in results:
    print(organization_calendar.data_get())
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `OrganizationCalendarEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## OrganizationEventEntity

```python
organization_event = client.OrganizationEvent()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `api_id` | `str` | Yes | Use `id` instead. |
| `calendar_api_id` | `str` | Yes | Use `calendar_id` instead. |
| `calendar_id` | `str` | Yes |  |
| `can_register_for_multiple_tickets` | `bool` | Yes | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `coordinate` | `Any` | Yes | Latitude and longitude of the event location. |
| `cover_url` | `str` | Yes |  |
| `created_at` | `str` | Yes | ISO 8601 Datetime. |
| `display_price` | `Any` | Yes | The starting ticket price shown on the event card. |
| `duration_interval` | `str` | Yes | ISO 8601 Duration. |
| `end_at` | `str` | Yes | ISO 8601 Datetime. |
| `feedback_email` | `dict` | Yes | Settings for the post-event feedback email sent to guests. |
| `geo_address_json` | `Any` | Yes |  |
| `geo_latitude` | `str | None` | Yes | Use `coordinate.latitude` instead. |
| `geo_longitude` | `str | None` | Yes | Use `coordinate.longitude` instead. |
| `id` | `str` | Yes |  |
| `location_type` | `str` | Yes | `offline` for in-person events. |
| `location_visibility` | `str` | Yes | Whether the event's address is shown to everyone or only to approved guests. |
| `managing_calendars` | `list` | Yes | Calendars with manage access to this event, with the event's status on each. |
| `max_capacity` | `float | None` | Yes | The maximum number of approved tickets allowed across all ticket types, as configured by the host. |
| `meeting_url` | `str | None` | Yes |  |
| `name` | `str` | Yes |  |
| `platform` | `str` | Yes |  |
| `registration_open` | `bool` | Yes | Whether the host is accepting registrations. |
| `registration_questions` | `list` | No |  |
| `require_approval` | `bool` | Yes | `true` if registering requires host approval — i.e. |
| `spots_remaining` | `float | None` | Yes | Spots left before the event hits its max capacity. |
| `start_at` | `str` | Yes | ISO 8601 Datetime. |
| `timezone` | `str` | Yes | IANA Timezone, e.g. |
| `url` | `str` | Yes |  |
| `user_api_id` | `str` | Yes | Use `user_id` instead. |
| `user_id` | `str` | Yes |  |
| `visibility` | `str` | Yes |  |
| `waitlist_status` | `str` | Yes | `enabled` if the event has a waitlist. |
| `zoom_meeting_url` | `str | None` | Yes | Use `meeting_url` instead. |

### Operations

#### `list(reqmatch=None, ctrl=None) -> list[OrganizationEventEntity]`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list of entities, one per record, and raises on error.

```python
results = client.OrganizationEvent().list()
for organization_event in results:
    print(organization_event.data_get())
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `OrganizationEventEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## OrganizationEventTransferEntity

```python
organization_event_transfer = client.OrganizationEventTransfer()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `calendar_id` | `str` | Yes | Destination calendar ID, this usually starts with cal-. |
| `event_id` | `str` | Yes | Event ID, this usually starts with evt- |

### Operations

#### `create(reqdata, ctrl=None) -> OrganizationEventTransferEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.OrganizationEventTransfer().create({
    "calendar_id": "example_calendar_id",  # str
    "event_id": "example_event_id",  # str
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `OrganizationEventTransferEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## PlaceEntity

```python
place = client.Place()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `coordinate` | `Any` | Yes |  |
| `full_address` | `str | None` | Yes |  |
| `name` | `str | None` | Yes |  |
| `place_id` | `str` | Yes | Google Maps Place ID. |

### Operations

#### `list(reqmatch=None, ctrl=None) -> list[PlaceEntity]`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list of entities, one per record, and raises on error.

```python
results = client.Place().list({"query": "example"})
for place in results:
    print(place.data_get())
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `PlaceEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## TicketTypeEntity

```python
ticket_type = client.TicketType()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents` | `Any` | No | Price in the currency's minor unit (e.g. |
| `currency` | `str | None` | No | ISO 4217 currency code like `usd`. |
| `description` | `str` | No |  |
| `event_id` | `str` | Yes | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `str` | Yes | Ticket type ID, this usually starts with ttype- |
| `id` | `str` | Yes |  |
| `is_flexible` | `bool` | No | Pay-what-you-want pricing: guests choose an amount of at least `min_cents`. |
| `is_hidden` | `bool` | No |  |
| `max_capacity` | `float | None` | No |  |
| `min_cents` | `Any` | No | Minimum amount for pay-what-you-want pricing, in the currency's minor unit. |
| `name` | `str` | Yes |  |
| `require_approval` | `bool` | No |  |
| `type` | `str` | Yes |  |
| `valid_end_at` | `Any` | No |  |
| `valid_start_at` | `Any` | No |  |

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

#### `create(reqdata, ctrl=None) -> TicketTypeEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.TicketType().create({
    "event_id": "example_event_id",  # str
    "event_ticket_type_id": "example_event_ticket_type_id",  # str
    "id": "example_id",  # str
    "name": "example_name",  # str
    "type": "example_type",  # str
})
```

#### `list(reqmatch=None, ctrl=None) -> list[TicketTypeEntity]`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list of entities, one per record, and raises on error.

```python
results = client.TicketType().list({"event_id": "example"})
for ticket_type in results:
    print(ticket_type.data_get())
```

#### `load(reqmatch, ctrl=None) -> TicketTypeEntity`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and raises on error.

```python
result = client.TicketType().load({"event_ticket_type_id": "event_ticket_type_id"})
```

#### `remove(reqmatch, ctrl=None) -> TicketTypeEntity`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and raises on error.

```python
result = client.TicketType().remove({"id": "id"})
```

#### `update(reqdata, ctrl=None) -> TicketTypeEntity`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and raises on error.

```python
result = client.TicketType().update({
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `TicketTypeEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## UserEntity

```python
user = client.User()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avatar_url` | `str` | Yes |  |
| `email` | `str` | Yes |  |
| `first_name` | `str | None` | Yes |  |
| `id` | `str` | Yes |  |
| `last_name` | `str | None` | Yes |  |
| `name` | `str | None` | Yes |  |

### Operations

#### `load(reqmatch, ctrl=None) -> UserEntity`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and raises on error.

```python
result = client.User().load({"id": "user_id"})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `UserEntity` instance with the same options.

#### `get_name() -> str`

Return the entity name.


---

## WebhookEntity

```python
webhook = client.Webhook()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `created_at` | `str` | Yes | ISO 8601 Datetime. |
| `event_types` | `list` | Yes |  |
| `id` | `str` | Yes |  |
| `secret` | `str` | Yes |  |
| `status` | `str` | Yes |  |
| `url` | `str` | Yes |  |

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

#### `create(reqdata, ctrl=None) -> WebhookEntity`

Create a new entity with the given data. Returns the created entity and raises on error.

```python
result = client.Webhook().create({
    "created_at": "example_created_at",  # str
    "event_types": [],  # list
    "id": "example_id",  # str
    "secret": "example_secret",  # str
    "status": "example_status",  # str
    "url": "example_url",  # str
})
```

#### `list(reqmatch=None, ctrl=None) -> list[WebhookEntity]`

List entities matching the given criteria. The match is optional — call `list()` with no argument to list all records. Returns a list of entities, one per record, and raises on error.

```python
results = client.Webhook().list()
for webhook in results:
    print(webhook.data_get())
```

#### `load(reqmatch, ctrl=None) -> WebhookEntity`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and raises on error.

```python
result = client.Webhook().load({"id": "webhook_id"})
```

#### `remove(reqmatch, ctrl=None) -> WebhookEntity`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and raises on error.

```python
result = client.Webhook().remove({"id": "webhook_id"})
```

#### `update(reqdata, ctrl=None) -> WebhookEntity`

Update an existing entity. The data must include the entity `id`. Returns the updated entity and raises on error.

```python
result = client.Webhook().update({
    "id": "webhook_id",
    # Fields to update
})
```

### Common Methods

#### `data_get() -> dict`

Get the entity data.

#### `data_set(data)`

Set the entity data.

#### `match_get() -> dict`

Get the entity match criteria.

#### `match_set(match)`

Set the entity match criteria.

#### `make() -> Entity`

Create a new `WebhookEntity` instance with the same options.

#### `get_name() -> str`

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

```python
client = LumaSDK({
    "feature": {
        "debug": {"active": True},
        "idempotency": {"active": True},
        "metrics": {"active": True},
        "paging": {"active": True},
        "ratelimit": {"active": True},
        "retry": {"active": True},
        "test": {"active": True},
        "timeout": {"active": True},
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

