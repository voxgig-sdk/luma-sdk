# Luma Golang SDK



The Golang SDK for the Luma API — an entity-oriented client using standard Go conventions. No generics required; data flows as `map[string]any`.

It exposes the API as capitalised, semantic **Entities** — e.g. `client.Calendar(nil)` — each with the same small set of operations (`List`, `Load`, `Create`, `Update`, `Remove`) instead of raw URL paths and query strings. You call meaning, not endpoints, which keeps the cognitive load low.

> Also generated from this model: `go-cli`, `go-mcp`, `js`, `lua`, `php`, `py`, `ts` — see
> the [top-level README](../README.md).


## Install
```bash
go get github.com/voxgig-sdk/luma-sdk/go@latest
```

The Go module proxy resolves the version from the `go/vX.Y.Z` GitHub
release tag — see [Tags](https://github.com/voxgig-sdk/luma-sdk/tags) for the available versions.

To vendor from a local checkout instead, clone this repo alongside your
project and add a `replace` directive pointing at the checked-out
`go/` directory:

```bash
go mod edit -replace github.com/voxgig-sdk/luma-sdk/go=../luma-sdk/go
```


## Tutorial: your first API call

This tutorial walks through creating a client, listing entities, and
loading a specific record. The client sends the API key in the `x-luma-api-key` header.

### Quickstart

A complete program: create a client, then call the entity operations.
Each operation returns `(value, error)` — the value is the entity, and for
`List` a `[]any` of entities, one per record (there is no `{ok, data}`
wrapper), so check `err` and read a record through the entity's
`Data()`.

```go
package main

import (
    "fmt"
    "os"
    sdk "github.com/voxgig-sdk/luma-sdk/go"
)

func main() {
    client := sdk.NewLumaSDK(map[string]any{
        "apikey": os.Getenv("LUMA_APIKEY"),
    })

    // Load a single calendar — the value is the entity; Data() reads its record.
    calendar, err := client.Calendar(nil).Load(map[string]any{"id": "example_id"}, nil)
    if err != nil {
        panic(err)
    }
    fmt.Println(calendar.(sdk.Entity).Data())

    // Update a calendar.
    updated, err := client.Calendar(nil).Update(map[string]any{"id": "example_id", "avatar_url": "example_avatar_url", "calendar_id": "example_calendar_id"}, nil)
    if err != nil {
        panic(err)
    }
    fmt.Println(updated.(sdk.Entity).Data())
}
```


## Error handling

Every entity operation returns `(value, error)`. Check `err` before
using the value — there is no exception to catch:

```go
calendaradmins, err := client.CalendarAdmin(nil).List(nil, nil)
if err != nil {
    // handle err
    return
}
_ = calendaradmins
```

`Direct` follows the same `(value, error)` convention:

```go
result, err := client.Direct(map[string]any{
    "path":   "/api/resource/{id}",
    "method": "GET",
    "params": map[string]any{"id": "example_id"},
})
if err != nil {
    // handle err
}
_ = result
```


## How-to guides

### Make a direct HTTP request

For endpoints not covered by entity methods:

```go
result, err := client.Direct(map[string]any{
    "path":   "/api/resource/{id}",
    "method": "GET",
    "params": map[string]any{"id": "example"},
})
if err != nil {
    panic(err)
}

if result["ok"] == true {
    fmt.Println(result["status"]) // 200
    fmt.Println(result["data"])   // response body
}
```

### Prepare a request without sending it

```go
fetchdef, err := client.Prepare(map[string]any{
    "path":   "/api/resource/{id}",
    "method": "DELETE",
    "params": map[string]any{"id": "example"},
})
if err != nil {
    panic(err)
}

fmt.Println(fetchdef["url"])
fmt.Println(fetchdef["method"])
fmt.Println(fetchdef["headers"])
```

### Use test mode

Create a mock client for unit testing — no server required:

```go
client := sdk.Test()

calendarAdmins, err := client.CalendarAdmin(nil).List(
    nil, nil,
)
if err != nil {
    panic(err)
}
// A []any of entities, one per mock record.
for _, item := range calendarAdmins.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

### Use a custom fetch function

Replace the HTTP transport with your own function:

```go
mockFetch := func(url string, init map[string]any) (map[string]any, error) {
    return map[string]any{
        "status":     200,
        "statusText": "OK",
        "headers":    map[string]any{},
        "json": (func() any)(func() any {
            return map[string]any{"id": "mock01"}
        }),
    }, nil
}

client := sdk.NewLumaSDK(map[string]any{
    "base": "http://localhost:8080",
    "system": map[string]any{
        "fetch": (func(string, map[string]any) (map[string]any, error))(mockFetch),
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
cd go && go test ./test/...
```


## Reference

### NewLumaSDK

```go
func NewLumaSDK(options map[string]any) *LumaSDK
```

Creates a new SDK client.

| Option | Type | Description |
| --- | --- | --- |
| `"apikey"` | `string` | API key for authentication. |
| `"base"` | `string` | Base URL of the API server. |
| `"prefix"` | `string` | URL path prefix prepended to all requests. |
| `"suffix"` | `string` | URL path suffix appended to all requests. |
| `"feature"` | `map[string]any` | Feature activation flags. |
| `"extend"` | `[]any` | Additional Feature instances to load. |
| `"system"` | `map[string]any` | System overrides (e.g. custom `"fetch"` function). |

### TestSDK

```go
func TestSDK(testopts map[string]any, sdkopts map[string]any) *LumaSDK
```

Creates a test-mode client with mock transport. Both arguments may be `nil`.

### LumaSDK methods

| Method | Signature | Description |
| --- | --- | --- |
| `OptionsMap` | `() map[string]any` | Deep copy of current SDK options. |
| `GetUtility` | `() *Utility` | Copy of the SDK utility object. |
| `Prepare` | `(fetchargs map[string]any) (map[string]any, error)` | Build an HTTP request definition without sending. |
| `Direct` | `(fetchargs map[string]any) (map[string]any, error)` | Build and send an HTTP request. |
| `Calendar` | `(data map[string]any) LumaEntity` | Create a Calendar entity instance. |
| `CalendarAdmin` | `(data map[string]any) LumaEntity` | Create a CalendarAdmin entity instance. |
| `CalendarCoupon` | `(data map[string]any) LumaEntity` | Create a CalendarCoupon entity instance. |
| `CalendarEvent` | `(data map[string]any) LumaEntity` | Create a CalendarEvent entity instance. |
| `CalendarEventApproval` | `(data map[string]any) LumaEntity` | Create a CalendarEventApproval entity instance. |
| `CalendarEventRejection` | `(data map[string]any) LumaEntity` | Create a CalendarEventRejection entity instance. |
| `Contact` | `(data map[string]any) LumaEntity` | Create a Contact entity instance. |
| `ContactBlock` | `(data map[string]any) LumaEntity` | Create a ContactBlock entity instance. |
| `ContactRestore` | `(data map[string]any) LumaEntity` | Create a ContactRestore entity instance. |
| `ContactTag` | `(data map[string]any) LumaEntity` | Create a ContactTag entity instance. |
| `ContactTagAssignment` | `(data map[string]any) LumaEntity` | Create a ContactTagAssignment entity instance. |
| `CoverImage` | `(data map[string]any) LumaEntity` | Create a CoverImage entity instance. |
| `EntityLookup` | `(data map[string]any) LumaEntity` | Create an EntityLookup entity instance. |
| `Event` | `(data map[string]any) LumaEntity` | Create an Event entity instance. |
| `EventBlast` | `(data map[string]any) LumaEntity` | Create an EventBlast entity instance. |
| `EventCancelRequest` | `(data map[string]any) LumaEntity` | Create an EventCancelRequest entity instance. |
| `EventCoupon` | `(data map[string]any) LumaEntity` | Create an EventCoupon entity instance. |
| `EventTag` | `(data map[string]any) LumaEntity` | Create an EventTag entity instance. |
| `EventTagAssignment` | `(data map[string]any) LumaEntity` | Create an EventTagAssignment entity instance. |
| `Guest` | `(data map[string]any) LumaEntity` | Create a Guest entity instance. |
| `GuestInvite` | `(data map[string]any) LumaEntity` | Create a GuestInvite entity instance. |
| `GuestTicket` | `(data map[string]any) LumaEntity` | Create a GuestTicket entity instance. |
| `Host` | `(data map[string]any) LumaEntity` | Create a Host entity instance. |
| `ImageUpload` | `(data map[string]any) LumaEntity` | Create an ImageUpload entity instance. |
| `Member` | `(data map[string]any) LumaEntity` | Create a Member entity instance. |
| `MembershipTier` | `(data map[string]any) LumaEntity` | Create a MembershipTier entity instance. |
| `OrganizationAdmin` | `(data map[string]any) LumaEntity` | Create an OrganizationAdmin entity instance. |
| `OrganizationCalendar` | `(data map[string]any) LumaEntity` | Create an OrganizationCalendar entity instance. |
| `OrganizationEvent` | `(data map[string]any) LumaEntity` | Create an OrganizationEvent entity instance. |
| `OrganizationEventTransfer` | `(data map[string]any) LumaEntity` | Create an OrganizationEventTransfer entity instance. |
| `Place` | `(data map[string]any) LumaEntity` | Create a Place entity instance. |
| `TicketType` | `(data map[string]any) LumaEntity` | Create a TicketType entity instance. |
| `User` | `(data map[string]any) LumaEntity` | Create an User entity instance. |
| `Webhook` | `(data map[string]any) LumaEntity` | Create a Webhook entity instance. |

### Entity interface (LumaEntity)

All entities implement the `LumaEntity` interface.

| Method | Signature | Description |
| --- | --- | --- |
| `Load` | `(reqmatch, ctrl map[string]any) (any, error)` | Load a single entity by match criteria, and return it. |
| `List` | `(reqmatch, ctrl map[string]any) (any, error)` | List entities matching the criteria, one per record. |
| `Create` | `(reqdata, ctrl map[string]any) (any, error)` | Create a new entity, and return it. |
| `Update` | `(reqdata, ctrl map[string]any) (any, error)` | Update an existing entity, and return it. |
| `Remove` | `(reqmatch, ctrl map[string]any) (any, error)` | Remove an entity, and return it marked as deleted. |
| `Data` | `(args ...any) any` | Get or set entity data. |
| `Match` | `(args ...any) any` | Get or set entity match criteria. |
| `Make` | `() Entity` | Create a new instance with the same options. |
| `GetName` | `() string` | Return the entity name. |

### Result shape

Entity operations return `(value, error)`. The `value` is the entity
itself — there is no wrapper:

| Operation | `value` |
| --- | --- |
| `Load` / `Create` / `Update` / `Remove` | the entity, whose `Data()` reads its record (`map[string]any`) |
| `List` | a `[]any` of entities, one per record |

Check `err` first, then use the value directly (or the typed
`...Typed` variants, which return the entity's model struct and a typed
slice):

    calendar, err := client.Calendar(nil).Load(map[string]any{"id": "example_id"}, nil)
    if err != nil { /* handle */ }
    // calendar is the entity; calendar.(sdk.Entity).Data() reads its record

Only `Direct()` returns a response envelope — a `map[string]any` with
`"ok"`, `"status"`, `"headers"`, and `"data"` keys.

### Entities

#### Calendar

| Field | Description |
| --- | --- |
| `"avatar_url"` | Specify an image that has been uploaded to the Luma CDN. |
| `"calendar_id"` | Calendar ID, this usually starts with cal-. |
| `"coordinate"` | Latitude and longitude of the calendar's primary location (e.g. |
| `"cover_image_url"` |  |
| `"description"` | Short description of the calendar. |
| `"id"` |  |
| `"instagram_handle"` | Instagram handle or profile URL (e.g. |
| `"is_personal"` |  |
| `"launch_status"` | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `"linkedin_handle"` | LinkedIn path, e.g. |
| `"location"` | City the calendar is based in (e.g. |
| `"name"` | Name of the calendar. |
| `"slug"` | URL slug for the calendar page (e.g. |
| `"social_image_url"` |  |
| `"tiktok_handle"` | TikTok handle or profile URL (e.g. |
| `"tint_color"` | Tint color for the calendar in hex format (e.g. |
| `"twitter_handle"` | X (Twitter) handle or profile URL (e.g. |
| `"url"` |  |
| `"website"` | Website URL. |
| `"youtube_handle"` | YouTube handle or channel URL (e.g. |

Operations: Load, Update.

API path: `/v1/calendars/get`

#### CalendarAdmin

| Field | Description |
| --- | --- |
| `"avatar_url"` |  |
| `"email"` |  |
| `"emails"` | Emails of the people to make admins. |
| `"entries"` | All of the calendar's admins after the add. |
| `"first_name"` |  |
| `"id"` |  |
| `"last_name"` |  |
| `"name"` |  |

Operations: Create, List.

API path: `/v1/calendars/admins/add`

#### CalendarCoupon

| Field | Description |
| --- | --- |
| `"cents_off"` |  |
| `"code"` | This code is case insensitive. |
| `"currency"` |  |
| `"discount"` |  |
| `"event_ticket_type_id"` | The ticket type this coupon is restricted to, if any. |
| `"id"` |  |
| `"percent_off"` |  |
| `"remaining_count"` | Number of times the coupon can be used. |
| `"valid_end_at"` |  |
| `"valid_start_at"` |  |

Operations: Create, List, Update.

API path: `/v1/calendars/coupons/create`

#### CalendarEvent

| Field | Description |
| --- | --- |
| `"id"` |  |
| `"status"` |  |
| `"submitted_by"` | The user who submitted or added this event to the calendar. |
| `"tags"` |  |

Operations: Create, List, Load.

API path: `/v1/calendars/events/add`

#### CalendarEventApproval

| Field | Description |
| --- | --- |
| `"calendar_event_id"` | Calendar event ID (starts with `calev-`). |

Operations: Create.

API path: `/v1/calendars/events/approve`

#### CalendarEventRejection

| Field | Description |
| --- | --- |
| `"calendar_event_id"` | Calendar event ID (starts with `calev-`). |
| `"message"` | Optional message to email the submitter explaining the rejection. |
| `"notify_submitter"` | Email the submitter that their event wasn’t included. |

Operations: Create.

API path: `/v1/calendars/events/reject`

#### Contact

| Field | Description |
| --- | --- |
| `"avatar_url"` |  |
| `"contacts"` | Information about the contacts you want to import. |
| `"created_at"` | ISO 8601 Datetime. |
| `"email"` |  |
| `"event_approved_count"` |  |
| `"event_checked_in_count"` |  |
| `"first_name"` |  |
| `"id"` |  |
| `"last_name"` |  |
| `"membership"` |  |
| `"name"` |  |
| `"revenue_usd_cents"` |  |
| `"tags"` | Tag IDs or tag names to apply to the contacts. |
| `"user_id"` |  |

Operations: Create, List, Remove.

API path: `/v1/calendars/contacts/import`

#### ContactBlock

| Field | Description |
| --- | --- |
| `"contact_id"` | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `"email"` | Email of the contact. |

Operations: Create.

API path: `/v1/calendars/contacts/block`

#### ContactRestore

| Field | Description |
| --- | --- |
| `"contact_id"` | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `"email"` | Email of the contact. |

Operations: Create.

API path: `/v1/calendars/contacts/restore`

#### ContactTag

| Field | Description |
| --- | --- |
| `"color"` |  |
| `"id"` | Tag ID, this usually starts with tag- |
| `"name"` |  |
| `"tag_id"` | Tag ID, this usually starts with tag- |

Operations: Create, List, Remove, Update.

API path: `/v1/calendars/contact-tags/create`

#### ContactTagAssignment

| Field | Description |
| --- | --- |
| `"applied_count"` | Number of contacts the tag was successfully applied to |
| `"emails"` | Array of email addresses to apply the tag to |
| `"skipped_count"` | Number of users skipped because they are not calendar contacts |
| `"tag"` | Tag ID (e.g., 'tag-123') or tag name |
| `"user_ids"` | Array of user IDs to apply the tag to |

Operations: Create, Remove.

API path: `/v1/calendars/contact-tags/apply`

#### CoverImage

| Field | Description |
| --- | --- |
| `"colors"` | Dominant colors of the image as hex strings. |
| `"description"` |  |
| `"id"` |  |
| `"image_url"` | Pass this as `cover_url` when creating or updating an event. |
| `"tags"` |  |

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
| `"can_register_for_multiple_tickets"` | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `"confirmation_email_md"` | Your message in the confirmation email, sent when a registration is confirmed, including when you approve a guest. |
| `"cover_url"` | Specify an image that has been uploaded to the Luma CDN. |
| `"create_meeting"` | Create a new Zoom meeting or Google Meet with the Zoom or Google account the user has connected to Luma, and use its join link as the event's `meeting_url`. |
| `"declined_email_md"` | Your message in the email sent when you decline a guest's registration. |
| `"description_md"` | Format your text with Markdown. |
| `"end_at"` | ISO 8601 Datetime. |
| `"event_id"` | Event ID, this usually starts with evt- |
| `"feedback_email"` | Settings for the post-event feedback email sent to guests. |
| `"font"` | Font for the event name and headings on the event page. |
| `"geo_address_json"` | In-person location. |
| `"id"` |  |
| `"location_visibility"` | Set to `guests-only` to hide the precise location from people who haven't been approved — they'll see only the city and approximate area. |
| `"max_capacity"` | Once an event hits the max capacity, the event will be marked as sold out and registration will automatically be closed. |
| `"meeting_url"` | Join link for online events (Zoom, Google Meet, etc.). |
| `"name"` |  |
| `"name_requirement"` | How to collect guest names: `full-name` uses a single field; `first-last` uses separate first and last name fields. |
| `"pending_approval_email_md"` | Your message in the email sent to guests awaiting approval or joining the waitlist. |
| `"phone_number_requirement"` |  |
| `"registration_open"` | Whether to accept registrations. |
| `"registration_questions"` |  |
| `"reminders_disabled"` | By default, Luma will send reminders before the event. |
| `"show_guest_list"` | When the guest list is shown, approved guests will be able to see who else is going to the event. |
| `"slug"` | The URL slug for the event. |
| `"start_at"` | ISO 8601 Datetime. |
| `"suppress_email"` | If true, Luma will not email guests when updating the event name, time, or location. |
| `"suppress_notifications"` | Use `suppress_email` instead. |
| `"tax_config"` | Tax added on top of ticket prices for this event only, overriding the calendar’s tax setting. |
| `"theme"` | Theme for the event page. |
| `"ticket_types"` | Ticket types to create the event with. |
| `"timezone"` | IANA Timezone, e.g. |
| `"tint_color"` | Accent color for the event page, as a 3 or 6-digit hex code like `#bb2dc7`. |
| `"visibility"` |  |
| `"waitlist_status"` | `enabled` if the event has a waitlist. |

Operations: Create, Load, Remove, Update.

API path: `/v1/events/create`

#### EventBlast

| Field | Description |
| --- | --- |
| `"blast_id"` | Blast ID, this usually starts with ep- |
| `"can_edit"` |  |
| `"can_reschedule"` | True until the blast is sent. |
| `"content_md"` | The message, in markdown. |
| `"email_open_count"` |  |
| `"event_id"` | Event ID, this usually starts with evt- |
| `"id"` |  |
| `"recipient_count"` | Guests emailed. |
| `"recipient_groups"` | Who gets the blast. |
| `"scheduled_for"` | ISO 8601 Datetime. |
| `"sender"` |  |
| `"sent_at"` |  |
| `"status"` | `scheduled` until the send finishes, then `sent`. |
| `"subject"` | Email subject line. |

Operations: Create, List, Load, Remove, Update.

API path: `/v1/events/blasts/create`

#### EventCancelRequest

| Field | Description |
| --- | --- |
| `"cancellation_token"` | A short-lived token to confirm the cancellation. |
| `"event_id"` | Event ID, this usually starts with evt- |
| `"guest_count"` | The number of approved guests for this event. |
| `"is_paid"` | Whether the event has paid guests. |

Operations: Create.

API path: `/v1/events/cancel/request`

#### EventCoupon

| Field | Description |
| --- | --- |
| `"cents_off"` |  |
| `"code"` | This code is case insensitive. |
| `"currency"` |  |
| `"discount"` |  |
| `"event_id"` | Event ID, this usually starts with evt- |
| `"event_ticket_type_id"` | The ticket type this coupon is restricted to, if any. |
| `"id"` |  |
| `"percent_off"` |  |
| `"remaining_count"` | Number of times the coupon can be used. |
| `"valid_end_at"` |  |
| `"valid_start_at"` |  |

Operations: Create, List, Update.

API path: `/v1/events/coupons/create`

#### EventTag

| Field | Description |
| --- | --- |
| `"color"` |  |
| `"id"` | Tag ID, this usually starts with tag- |
| `"name"` |  |
| `"tag_id"` | Tag ID, this usually starts with tag- |

Operations: Create, List, Remove, Update.

API path: `/v1/calendars/event-tags/create`

#### EventTagAssignment

| Field | Description |
| --- | --- |
| `"applied_count"` | Number of events the tag was successfully applied to |
| `"event_ids"` | Array of event IDs to apply the tag to |
| `"skipped_count"` | Number of events skipped because they are not on this calendar |
| `"tag"` | Tag ID (e.g., 'tag-123') or tag name |

Operations: Create, Remove.

API path: `/v1/calendars/event-tags/apply`

#### Guest

| Field | Description |
| --- | --- |
| `"approval_status"` | Optional. |
| `"attribution_params"` | Marketing parameters captured from the URL when the guest registered: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and ad click IDs such as `gclid` or `fbclid`. |
| `"check_in_qr_code"` |  |
| `"eth_address"` |  |
| `"event_id"` | Event ID, this usually starts with evt- |
| `"event_ticket_orders"` | Detailed ticket orders for this guest. |
| `"event_tickets"` |  |
| `"guest_id"` | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `"guests"` |  |
| `"id"` |  |
| `"invited_at"` | When the guest was invited to the event. |
| `"joined_at"` | When the guest first clicked the virtual join link (luma.com/join/...). |
| `"message"` | Optional. |
| `"phone_number"` |  |
| `"registered_at"` | When the guest registered for the event. |
| `"registration_answers"` |  |
| `"send_email"` | Optional. |
| `"should_refund"` | If you are moving a guest who has paid to `declined`, `waitlist`, or `pending_approval`, should we refund their payment? |
| `"skipped"` | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |
| `"solana_address"` |  |
| `"status"` |  |
| `"ticket"` | Optional. |
| `"tickets"` | Optional. |
| `"user_email"` |  |
| `"user_first_name"` |  |
| `"user_id"` |  |
| `"user_last_name"` |  |
| `"user_name"` |  |
| `"utm_source"` | The UTM source parameter captured when the guest registered (from the `?utm_source=` query parameter). |

Operations: Create, List, Load, Update.

API path: `/v1/events/guests/add`

#### GuestInvite

| Field | Description |
| --- | --- |
| `"event_id"` | Event ID, this usually starts with evt- |
| `"guests"` | Information about the guests you want to invite to the event. |
| `"message"` | Personalize the message that will be included in the invite. |
| `"skipped"` | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |

Operations: Create.

API path: `/v1/events/guests/send-invites`

#### GuestTicket

| Field | Description |
| --- | --- |
| `"event_id"` | Event ID, this usually starts with evt- |
| `"guest_id"` | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `"refunds"` | Refunds issued for the removed tickets, one per ticket order. |
| `"send_email"` | Optional. |
| `"should_refund"` | Optional. |
| `"ticket_ids_to_remove"` | Existing ticket IDs to invalidate. |
| `"tickets_to_add"` | Complimentary tickets to grant. |

Operations: Update.

API path: `/v1/events/guests/update-tickets`

#### Host

| Field | Description |
| --- | --- |
| `"access_level"` | Defaults to manager. |
| `"email"` | Email of the host to update. |
| `"event_id"` | Event ID, this usually starts with evt- |
| `"is_visible"` | Whether the host is shown on the event page. |
| `"name"` | Name of the host you are adding. |

Operations: Create, Remove, Update.

API path: `/v1/events/hosts/add`

#### ImageUpload

| Field | Description |
| --- | --- |
| `"content_type"` |  |
| `"file_url"` |  |
| `"upload_url"` | You'll upload your image here using a PUT request. |

Operations: Create.

API path: `/v1/images/create-upload-url`

#### Member

| Field | Description |
| --- | --- |
| `"email"` |  |
| `"membership_id"` |  |
| `"membership_tier_id"` |  |
| `"registration_answers"` |  |
| `"skip_payment"` | Set to true for paid tiers when handling payment externally. |
| `"status"` |  |
| `"user_id"` | User ID (e.g., 'usr-xxx') or email address |

Operations: Create, Update.

API path: `/v1/memberships/members/add`

#### MembershipTier

| Field | Description |
| --- | --- |
| `"access_info"` |  |
| `"description"` |  |
| `"id"` |  |
| `"is_hidden"` | Hidden tiers aren't shown on the calendar page and can't be joined by visitors, but members can still be added via the API. |
| `"name"` |  |
| `"registration_questions"` | Questions members answer when joining this tier. |
| `"tint_color"` | A hex color like '#bb2dc7'. |

Operations: List.

API path: `/v1/memberships/tiers/list`

#### OrganizationAdmin

| Field | Description |
| --- | --- |
| `"api_id"` | Use `id` instead. |
| `"avatar_url"` |  |
| `"email"` |  |
| `"first_name"` |  |
| `"id"` |  |
| `"last_name"` |  |
| `"name"` |  |

Operations: List.

API path: `/v1/organizations/admins/list`

#### OrganizationCalendar

| Field | Description |
| --- | --- |
| `"avatar_url"` | Specify an image that has been uploaded to the Luma CDN. |
| `"coordinate"` | Latitude and longitude of the calendar's primary location (e.g. |
| `"cover_image_url"` |  |
| `"description"` | Short description of the calendar. |
| `"id"` |  |
| `"instagram_handle"` | Instagram handle or profile URL (e.g. |
| `"is_personal"` |  |
| `"launch_status"` | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `"linkedin_handle"` | LinkedIn path, e.g. |
| `"location"` | City the calendar is based in (e.g. |
| `"name"` | Name of the calendar. |
| `"slug"` | URL slug for the calendar page (e.g. |
| `"social_image_url"` |  |
| `"tiktok_handle"` | TikTok handle or profile URL (e.g. |
| `"tint_color"` | Tint color for the calendar in hex format (e.g. |
| `"twitter_handle"` | X (Twitter) handle or profile URL (e.g. |
| `"url"` |  |
| `"website"` | Website URL. |
| `"youtube_handle"` | YouTube handle or channel URL (e.g. |

Operations: Create, List.

API path: `/v2/organizations/calendars/create`

#### OrganizationEvent

| Field | Description |
| --- | --- |
| `"api_id"` | Use `id` instead. |
| `"calendar_api_id"` | Use `calendar_id` instead. |
| `"calendar_id"` |  |
| `"can_register_for_multiple_tickets"` | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `"coordinate"` | Latitude and longitude of the event location. |
| `"cover_url"` |  |
| `"created_at"` | ISO 8601 Datetime. |
| `"display_price"` | The starting ticket price shown on the event card. |
| `"duration_interval"` | ISO 8601 Duration. |
| `"end_at"` | ISO 8601 Datetime. |
| `"feedback_email"` | Settings for the post-event feedback email sent to guests. |
| `"geo_address_json"` |  |
| `"geo_latitude"` | Use `coordinate.latitude` instead. |
| `"geo_longitude"` | Use `coordinate.longitude` instead. |
| `"id"` |  |
| `"location_type"` | `offline` for in-person events. |
| `"location_visibility"` | Whether the event's address is shown to everyone or only to approved guests. |
| `"managing_calendars"` | Calendars with manage access to this event, with the event's status on each. |
| `"max_capacity"` | The maximum number of approved tickets allowed across all ticket types, as configured by the host. |
| `"meeting_url"` |  |
| `"name"` |  |
| `"platform"` |  |
| `"registration_open"` | Whether the host is accepting registrations. |
| `"registration_questions"` |  |
| `"require_approval"` | `true` if registering requires host approval — i.e. |
| `"spots_remaining"` | Spots left before the event hits its max capacity. |
| `"start_at"` | ISO 8601 Datetime. |
| `"timezone"` | IANA Timezone, e.g. |
| `"url"` |  |
| `"user_api_id"` | Use `user_id` instead. |
| `"user_id"` |  |
| `"visibility"` |  |
| `"waitlist_status"` | `enabled` if the event has a waitlist. |
| `"zoom_meeting_url"` | Use `meeting_url` instead. |

Operations: List.

API path: `/v1/organizations/events/list`

#### OrganizationEventTransfer

| Field | Description |
| --- | --- |
| `"calendar_id"` | Destination calendar ID, this usually starts with cal-. |
| `"event_id"` | Event ID, this usually starts with evt- |

Operations: Create.

API path: `/v1/organizations/events/transfer-calendar`

#### Place

| Field | Description |
| --- | --- |
| `"coordinate"` |  |
| `"full_address"` |  |
| `"name"` |  |
| `"place_id"` | Google Maps Place ID. |

Operations: List.

API path: `/v1/places/search`

#### TicketType

| Field | Description |
| --- | --- |
| `"cents"` | Price in the currency's minor unit (e.g. |
| `"currency"` | ISO 4217 currency code like `usd`. |
| `"description"` |  |
| `"event_id"` | Event ID, this usually starts with evt- |
| `"event_ticket_type_id"` | Ticket type ID, this usually starts with ttype- |
| `"id"` |  |
| `"is_flexible"` | Pay-what-you-want pricing: guests choose an amount of at least `min_cents`. |
| `"is_hidden"` |  |
| `"max_capacity"` |  |
| `"min_cents"` | Minimum amount for pay-what-you-want pricing, in the currency's minor unit. |
| `"name"` |  |
| `"require_approval"` |  |
| `"type"` |  |
| `"valid_end_at"` |  |
| `"valid_start_at"` |  |

Operations: Create, List, Load, Remove, Update.

API path: `/v1/events/ticket-types/create`

#### User

| Field | Description |
| --- | --- |
| `"avatar_url"` |  |
| `"email"` |  |
| `"first_name"` |  |
| `"id"` |  |
| `"last_name"` |  |
| `"name"` |  |

Operations: Load.

API path: `/v1/users/get-self`

#### Webhook

| Field | Description |
| --- | --- |
| `"created_at"` | ISO 8601 Datetime. |
| `"event_types"` |  |
| `"id"` |  |
| `"secret"` |  |
| `"status"` |  |
| `"url"` |  |

Operations: Create, List, Load, Remove, Update.

API path: `/v2/webhooks/create`



## Entities


### Calendar

Create an instance: `calendar := client.Calendar(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Update(data, ctrl)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `any` | Specify an image that has been uploaded to the Luma CDN. |
| `calendar_id` | `string` | Calendar ID, this usually starts with cal-. |
| `coordinate` | `any` | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `any` |  |
| `description` | `any` | Short description of the calendar. |
| `id` | `string` |  |
| `instagram_handle` | `any` | Instagram handle or profile URL (e.g. |
| `is_personal` | `bool` |  |
| `launch_status` | `string` | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `any` | LinkedIn path, e.g. |
| `location` | `any` | City the calendar is based in (e.g. |
| `name` | `string` | Name of the calendar. |
| `slug` | `any` | URL slug for the calendar page (e.g. |
| `social_image_url` | `any` |  |
| `tiktok_handle` | `any` | TikTok handle or profile URL (e.g. |
| `tint_color` | `any` | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `any` | X (Twitter) handle or profile URL (e.g. |
| `url` | `string` |  |
| `website` | `any` | Website URL. |
| `youtube_handle` | `any` | YouTube handle or channel URL (e.g. |

#### Example: Load

```go
calendar, err := client.Calendar(nil).Load(map[string]any{"id": "calendar_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(calendar.(sdk.Entity).Data()) // the loaded entity's record
```


### CalendarAdmin

Create an instance: `calendarAdmin := client.CalendarAdmin(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `string` |  |
| `email` | `string` |  |
| `emails` | `[]any` | Emails of the people to make admins. |
| `entries` | `[]any` | All of the calendar's admins after the add. |
| `first_name` | `any` |  |
| `id` | `string` |  |
| `last_name` | `any` |  |
| `name` | `any` |  |

#### Example: List

```go
calendarAdmins, err := client.CalendarAdmin(nil).List(nil, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range calendarAdmins.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### Example: Create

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
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### CalendarCoupon

Create an instance: `calendarCoupon := client.CalendarCoupon(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cents_off` | `any` |  |
| `code` | `string` | This code is case insensitive. |
| `currency` | `any` |  |
| `discount` | `any` |  |
| `event_ticket_type_id` | `any` | The ticket type this coupon is restricted to, if any. |
| `id` | `string` |  |
| `percent_off` | `any` |  |
| `remaining_count` | `int` | Number of times the coupon can be used. |
| `valid_end_at` | `any` |  |
| `valid_start_at` | `any` |  |

#### Example: List

```go
calendarCoupons, err := client.CalendarCoupon(nil).List(nil, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range calendarCoupons.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### Example: Create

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
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### CalendarEvent

Create an instance: `calendarEvent := client.CalendarEvent(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` |  |
| `status` | `string` |  |
| `submitted_by` | `any` | The user who submitted or added this event to the calendar. |
| `tags` | `[]any` |  |

#### Example: Load

```go
calendarEvent, err := client.CalendarEvent(nil).Load(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(calendarEvent.(sdk.Entity).Data()) // the loaded entity's record
```

#### Example: List

```go
calendarEvents, err := client.CalendarEvent(nil).List(nil, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range calendarEvents.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### Example: Create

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
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### CalendarEventApproval

Create an instance: `calendarEventApproval := client.CalendarEventApproval(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Create(data, ctrl)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `calendar_event_id` | `string` | Calendar event ID (starts with `calev-`). |

#### Example: Create

```go
result, err := client.CalendarEventApproval(nil).Create(map[string]any{
    "calendar_event_id": "example_calendar_event_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### CalendarEventRejection

Create an instance: `calendarEventRejection := client.CalendarEventRejection(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Create(data, ctrl)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `calendar_event_id` | `string` | Calendar event ID (starts with `calev-`). |
| `message` | `string` | Optional message to email the submitter explaining the rejection. |
| `notify_submitter` | `bool` | Email the submitter that their event wasn’t included. |

#### Example: Create

```go
result, err := client.CalendarEventRejection(nil).Create(map[string]any{
    "calendar_event_id": "example_calendar_event_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### Contact

Create an instance: `contact := client.Contact(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Remove(match, ctrl)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `string` |  |
| `contacts` | `[]any` | Information about the contacts you want to import. |
| `created_at` | `string` | ISO 8601 Datetime. |
| `email` | `string` |  |
| `event_approved_count` | `float64` |  |
| `event_checked_in_count` | `float64` |  |
| `first_name` | `any` |  |
| `id` | `string` |  |
| `last_name` | `any` |  |
| `membership` | `any` |  |
| `name` | `any` |  |
| `revenue_usd_cents` | `float64` |  |
| `tags` | `any` | Tag IDs or tag names to apply to the contacts. |
| `user_id` | `string` |  |

#### Example: List

```go
contacts, err := client.Contact(nil).List(nil, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range contacts.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### Example: Create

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
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### ContactBlock

Create an instance: `contactBlock := client.ContactBlock(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Create(data, ctrl)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `contact_id` | `string` | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | `string` | Email of the contact. |

#### Example: Create

```go
result, err := client.ContactBlock(nil).Create(map[string]any{
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### ContactRestore

Create an instance: `contactRestore := client.ContactRestore(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Create(data, ctrl)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `contact_id` | `string` | Contact ID (the `id` from contacts/list, usually starts with usr-). |
| `email` | `string` | Email of the contact. |

#### Example: Create

```go
result, err := client.ContactRestore(nil).Create(map[string]any{
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### ContactTag

Create an instance: `contactTag := client.ContactTag(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |
| `Remove(match, ctrl)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `color` | `any` |  |
| `id` | `string` | Tag ID, this usually starts with tag- |
| `name` | `string` |  |
| `tag_id` | `string` | Tag ID, this usually starts with tag- |

#### Example: List

```go
contactTags, err := client.ContactTag(nil).List(nil, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range contactTags.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### Example: Create

```go
result, err := client.ContactTag(nil).Create(map[string]any{
    "id": "example_id",
    "name": "example_name",
    "tag_id": "example_tag_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### ContactTagAssignment

Create an instance: `contactTagAssignment := client.ContactTagAssignment(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Remove(match, ctrl)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `applied_count` | `float64` | Number of contacts the tag was successfully applied to |
| `emails` | `[]any` | Array of email addresses to apply the tag to |
| `skipped_count` | `float64` | Number of users skipped because they are not calendar contacts |
| `tag` | `string` | Tag ID (e.g., 'tag-123') or tag name |
| `user_ids` | `[]any` | Array of user IDs to apply the tag to |

#### Example: Create

```go
result, err := client.ContactTagAssignment(nil).Create(map[string]any{
    "applied_count": 1,
    "skipped_count": 1,
    "tag": "example_tag",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### CoverImage

Create an instance: `coverImage := client.CoverImage(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `colors` | `any` | Dominant colors of the image as hex strings. |
| `description` | `any` |  |
| `id` | `string` |  |
| `image_url` | `string` | Pass this as `cover_url` when creating or updating an event. |
| `tags` | `[]any` |  |

#### Example: List

```go
coverImages, err := client.CoverImage(nil).List(map[string]any{"query": "example"}, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range coverImages.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```


### EntityLookup

Create an instance: `entityLookup := client.EntityLookup(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match, ctrl)` | Load a single entity by match criteria. |

#### Example: Load

```go
entityLookup, err := client.EntityLookup(nil).Load(map[string]any{"slug": "slug"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(entityLookup.(sdk.Entity).Data()) // the loaded entity's record
```


### Event

Create an instance: `event := client.Event(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |
| `Remove(match, ctrl)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `can_register_for_multiple_tickets` | `bool` | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `confirmation_email_md` | `string` | Your message in the confirmation email, sent when a registration is confirmed, including when you approve a guest. |
| `cover_url` | `string` | Specify an image that has been uploaded to the Luma CDN. |
| `create_meeting` | `string` | Create a new Zoom meeting or Google Meet with the Zoom or Google account the user has connected to Luma, and use its join link as the event's `meeting_url`. |
| `declined_email_md` | `string` | Your message in the email sent when you decline a guest's registration. |
| `description_md` | `string` | Format your text with Markdown. |
| `end_at` | `string` | ISO 8601 Datetime. |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `feedback_email` | `map[string]any` | Settings for the post-event feedback email sent to guests. |
| `font` | `any` | Font for the event name and headings on the event page. |
| `geo_address_json` | `any` | In-person location. |
| `id` | `string` |  |
| `location_visibility` | `string` | Set to `guests-only` to hide the precise location from people who haven't been approved — they'll see only the city and approximate area. |
| `max_capacity` | `any` | Once an event hits the max capacity, the event will be marked as sold out and registration will automatically be closed. |
| `meeting_url` | `string` | Join link for online events (Zoom, Google Meet, etc.). |
| `name` | `string` |  |
| `name_requirement` | `string` | How to collect guest names: `full-name` uses a single field; `first-last` uses separate first and last name fields. |
| `pending_approval_email_md` | `string` | Your message in the email sent to guests awaiting approval or joining the waitlist. |
| `phone_number_requirement` | `any` |  |
| `registration_open` | `bool` | Whether to accept registrations. |
| `registration_questions` | `[]any` |  |
| `reminders_disabled` | `bool` | By default, Luma will send reminders before the event. |
| `show_guest_list` | `bool` | When the guest list is shown, approved guests will be able to see who else is going to the event. |
| `slug` | `string` | The URL slug for the event. |
| `start_at` | `string` | ISO 8601 Datetime. |
| `suppress_email` | `bool` | If true, Luma will not email guests when updating the event name, time, or location. |
| `suppress_notifications` | `bool` | Use `suppress_email` instead. |
| `tax_config` | `any` | Tax added on top of ticket prices for this event only, overriding the calendar’s tax setting. |
| `theme` | `string` | Theme for the event page. |
| `ticket_types` | `[]any` | Ticket types to create the event with. |
| `timezone` | `string` | IANA Timezone, e.g. |
| `tint_color` | `string` | Accent color for the event page, as a 3 or 6-digit hex code like `#bb2dc7`. |
| `visibility` | `string` |  |
| `waitlist_status` | `string` | `enabled` if the event has a waitlist. |

#### Example: Load

```go
event, err := client.Event(nil).Load(map[string]any{"event_id": "event_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(event.(sdk.Entity).Data()) // the loaded entity's record
```

#### Example: Create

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
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### EventBlast

Create an instance: `eventBlast := client.EventBlast(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |
| `Remove(match, ctrl)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `blast_id` | `string` | Blast ID, this usually starts with ep- |
| `can_edit` | `bool` |  |
| `can_reschedule` | `bool` | True until the blast is sent. |
| `content_md` | `string` | The message, in markdown. |
| `email_open_count` | `float64` |  |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `id` | `string` |  |
| `recipient_count` | `float64` | Guests emailed. |
| `recipient_groups` | `[]any` | Who gets the blast. |
| `scheduled_for` | `string` | ISO 8601 Datetime. |
| `sender` | `map[string]any` |  |
| `sent_at` | `any` |  |
| `status` | `string` | `scheduled` until the send finishes, then `sent`. |
| `subject` | `any` | Email subject line. |

#### Example: Load

```go
eventBlast, err := client.EventBlast(nil).Load(map[string]any{"blast_id": "blast_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(eventBlast.(sdk.Entity).Data()) // the loaded entity's record
```

#### Example: List

```go
eventBlasts, err := client.EventBlast(nil).List(map[string]any{"event_id": "example"}, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range eventBlasts.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### Example: Create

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
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### EventCancelRequest

Create an instance: `eventCancelRequest := client.EventCancelRequest(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Create(data, ctrl)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cancellation_token` | `string` | A short-lived token to confirm the cancellation. |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `guest_count` | `float64` | The number of approved guests for this event. |
| `is_paid` | `bool` | Whether the event has paid guests. |

#### Example: Create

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
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### EventCoupon

Create an instance: `eventCoupon := client.EventCoupon(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cents_off` | `any` |  |
| `code` | `string` | This code is case insensitive. |
| `currency` | `any` |  |
| `discount` | `any` |  |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `any` | The ticket type this coupon is restricted to, if any. |
| `id` | `string` |  |
| `percent_off` | `any` |  |
| `remaining_count` | `int` | Number of times the coupon can be used. |
| `valid_end_at` | `any` |  |
| `valid_start_at` | `any` |  |

#### Example: List

```go
eventCoupons, err := client.EventCoupon(nil).List(map[string]any{"event_id": "example"}, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range eventCoupons.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### Example: Create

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
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### EventTag

Create an instance: `eventTag := client.EventTag(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |
| `Remove(match, ctrl)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `color` | `any` |  |
| `id` | `string` | Tag ID, this usually starts with tag- |
| `name` | `string` |  |
| `tag_id` | `string` | Tag ID, this usually starts with tag- |

#### Example: List

```go
eventTags, err := client.EventTag(nil).List(nil, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range eventTags.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### Example: Create

```go
result, err := client.EventTag(nil).Create(map[string]any{
    "id": "example_id",
    "name": "example_name",
    "tag_id": "example_tag_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### EventTagAssignment

Create an instance: `eventTagAssignment := client.EventTagAssignment(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Remove(match, ctrl)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `applied_count` | `float64` | Number of events the tag was successfully applied to |
| `event_ids` | `[]any` | Array of event IDs to apply the tag to |
| `skipped_count` | `float64` | Number of events skipped because they are not on this calendar |
| `tag` | `string` | Tag ID (e.g., 'tag-123') or tag name |

#### Example: Create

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
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### Guest

Create an instance: `guest := client.Guest(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `approval_status` | `string` | Optional. |
| `attribution_params` | `any` | Marketing parameters captured from the URL when the guest registered: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and ad click IDs such as `gclid` or `fbclid`. |
| `check_in_qr_code` | `string` |  |
| `eth_address` | `any` |  |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `event_ticket_orders` | `[]any` | Detailed ticket orders for this guest. |
| `event_tickets` | `[]any` |  |
| `guest_id` | `string` | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `guests` | `[]any` |  |
| `id` | `string` |  |
| `invited_at` | `any` | When the guest was invited to the event. |
| `joined_at` | `any` | When the guest first clicked the virtual join link (luma.com/join/...). |
| `message` | `any` | Optional. |
| `phone_number` | `any` |  |
| `registered_at` | `any` | When the guest registered for the event. |
| `registration_answers` | `any` |  |
| `send_email` | `any` | Optional. |
| `should_refund` | `bool` | If you are moving a guest who has paid to `declined`, `waitlist`, or `pending_approval`, should we refund their payment? |
| `skipped` | `[]any` | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |
| `solana_address` | `any` |  |
| `status` | `string` |  |
| `ticket` | `any` | Optional. |
| `tickets` | `any` | Optional. |
| `user_email` | `string` |  |
| `user_first_name` | `any` |  |
| `user_id` | `string` |  |
| `user_last_name` | `any` |  |
| `user_name` | `any` |  |
| `utm_source` | `any` | The UTM source parameter captured when the guest registered (from the `?utm_source=` query parameter). |

#### Example: Load

```go
guest, err := client.Guest(nil).Load(map[string]any{"id": "guest_id", "event_id": "event_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(guest.(sdk.Entity).Data()) // the loaded entity's record
```

#### Example: List

```go
guests, err := client.Guest(nil).List(map[string]any{"event_id": "example"}, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range guests.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### Example: Create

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
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### GuestInvite

Create an instance: `guestInvite := client.GuestInvite(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Create(data, ctrl)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `guests` | `[]any` | Information about the guests you want to invite to the event. |
| `message` | `any` | Personalize the message that will be included in the invite. |
| `skipped` | `[]any` | Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. |

#### Example: Create

```go
result, err := client.GuestInvite(nil).Create(map[string]any{
    "event_id": "example_event_id",
    "guests": []any{},
    "skipped": []any{},
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### GuestTicket

Create an instance: `guestTicket := client.GuestTicket(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Update(data, ctrl)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `guest_id` | `string` | Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email. |
| `refunds` | `[]any` | Refunds issued for the removed tickets, one per ticket order. |
| `send_email` | `any` | Optional. |
| `should_refund` | `any` | Optional. |
| `ticket_ids_to_remove` | `[]any` | Existing ticket IDs to invalidate. |
| `tickets_to_add` | `[]any` | Complimentary tickets to grant. |


### Host

Create an instance: `host := client.Host(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |
| `Remove(match, ctrl)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `access_level` | `any` | Defaults to manager. |
| `email` | `string` | Email of the host to update. |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `is_visible` | `bool` | Whether the host is shown on the event page. |
| `name` | `string` | Name of the host you are adding. |

#### Example: Create

```go
result, err := client.Host(nil).Create(map[string]any{
    "email": "example_email",
    "event_id": "example_event_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### ImageUpload

Create an instance: `imageUpload := client.ImageUpload(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Create(data, ctrl)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `content_type` | `any` |  |
| `file_url` | `string` |  |
| `upload_url` | `string` | You'll upload your image here using a PUT request. |

#### Example: Create

```go
result, err := client.ImageUpload(nil).Create(map[string]any{
    "file_url": "example_file_url",
    "upload_url": "example_upload_url",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### Member

Create an instance: `member := client.Member(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `email` | `string` |  |
| `membership_id` | `string` |  |
| `membership_tier_id` | `string` |  |
| `registration_answers` | `[]any` |  |
| `skip_payment` | `bool` | Set to true for paid tiers when handling payment externally. |
| `status` | `string` |  |
| `user_id` | `string` | User ID (e.g., 'usr-xxx') or email address |

#### Example: Create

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
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### MembershipTier

Create an instance: `membershipTier := client.MembershipTier(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `access_info` | `any` |  |
| `description` | `any` |  |
| `id` | `string` |  |
| `is_hidden` | `bool` | Hidden tiers aren't shown on the calendar page and can't be joined by visitors, but members can still be added via the API. |
| `name` | `string` |  |
| `registration_questions` | `[]any` | Questions members answer when joining this tier. |
| `tint_color` | `string` | A hex color like '#bb2dc7'. |

#### Example: List

```go
membershipTiers, err := client.MembershipTier(nil).List(nil, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range membershipTiers.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```


### OrganizationAdmin

Create an instance: `organizationAdmin := client.OrganizationAdmin(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `api_id` | `string` | Use `id` instead. |
| `avatar_url` | `string` |  |
| `email` | `string` |  |
| `first_name` | `any` |  |
| `id` | `string` |  |
| `last_name` | `any` |  |
| `name` | `any` |  |

#### Example: List

```go
organizationAdmins, err := client.OrganizationAdmin(nil).List(nil, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range organizationAdmins.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```


### OrganizationCalendar

Create an instance: `organizationCalendar := client.OrganizationCalendar(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `any` | Specify an image that has been uploaded to the Luma CDN. |
| `coordinate` | `any` | Latitude and longitude of the calendar's primary location (e.g. |
| `cover_image_url` | `any` |  |
| `description` | `any` | Short description of the calendar. |
| `id` | `string` |  |
| `instagram_handle` | `any` | Instagram handle or profile URL (e.g. |
| `is_personal` | `bool` |  |
| `launch_status` | `string` | Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions. |
| `linkedin_handle` | `any` | LinkedIn path, e.g. |
| `location` | `any` | City the calendar is based in (e.g. |
| `name` | `string` | Name of the calendar. |
| `slug` | `any` | URL slug for the calendar page (e.g. |
| `social_image_url` | `any` |  |
| `tiktok_handle` | `any` | TikTok handle or profile URL (e.g. |
| `tint_color` | `any` | Tint color for the calendar in hex format (e.g. |
| `twitter_handle` | `any` | X (Twitter) handle or profile URL (e.g. |
| `url` | `string` |  |
| `website` | `any` | Website URL. |
| `youtube_handle` | `any` | YouTube handle or channel URL (e.g. |

#### Example: List

```go
organizationCalendars, err := client.OrganizationCalendar(nil).List(nil, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range organizationCalendars.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### Example: Create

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
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### OrganizationEvent

Create an instance: `organizationEvent := client.OrganizationEvent(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `api_id` | `string` | Use `id` instead. |
| `calendar_api_id` | `string` | Use `calendar_id` instead. |
| `calendar_id` | `string` |  |
| `can_register_for_multiple_tickets` | `bool` | Whether a guest can register for multiple tickets in one registration (Group Registration). |
| `coordinate` | `any` | Latitude and longitude of the event location. |
| `cover_url` | `string` |  |
| `created_at` | `string` | ISO 8601 Datetime. |
| `display_price` | `any` | The starting ticket price shown on the event card. |
| `duration_interval` | `string` | ISO 8601 Duration. |
| `end_at` | `string` | ISO 8601 Datetime. |
| `feedback_email` | `map[string]any` | Settings for the post-event feedback email sent to guests. |
| `geo_address_json` | `any` |  |
| `geo_latitude` | `any` | Use `coordinate.latitude` instead. |
| `geo_longitude` | `any` | Use `coordinate.longitude` instead. |
| `id` | `string` |  |
| `location_type` | `string` | `offline` for in-person events. |
| `location_visibility` | `string` | Whether the event's address is shown to everyone or only to approved guests. |
| `managing_calendars` | `[]any` | Calendars with manage access to this event, with the event's status on each. |
| `max_capacity` | `any` | The maximum number of approved tickets allowed across all ticket types, as configured by the host. |
| `meeting_url` | `any` |  |
| `name` | `string` |  |
| `platform` | `string` |  |
| `registration_open` | `bool` | Whether the host is accepting registrations. |
| `registration_questions` | `[]any` |  |
| `require_approval` | `bool` | `true` if registering requires host approval — i.e. |
| `spots_remaining` | `any` | Spots left before the event hits its max capacity. |
| `start_at` | `string` | ISO 8601 Datetime. |
| `timezone` | `string` | IANA Timezone, e.g. |
| `url` | `string` |  |
| `user_api_id` | `string` | Use `user_id` instead. |
| `user_id` | `string` |  |
| `visibility` | `string` |  |
| `waitlist_status` | `string` | `enabled` if the event has a waitlist. |
| `zoom_meeting_url` | `any` | Use `meeting_url` instead. |

#### Example: List

```go
organizationEvents, err := client.OrganizationEvent(nil).List(nil, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range organizationEvents.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```


### OrganizationEventTransfer

Create an instance: `organizationEventTransfer := client.OrganizationEventTransfer(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Create(data, ctrl)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `calendar_id` | `string` | Destination calendar ID, this usually starts with cal-. |
| `event_id` | `string` | Event ID, this usually starts with evt- |

#### Example: Create

```go
result, err := client.OrganizationEventTransfer(nil).Create(map[string]any{
    "calendar_id": "example_calendar_id",
    "event_id": "example_event_id",
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### Place

Create an instance: `place := client.Place(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `coordinate` | `any` |  |
| `full_address` | `any` |  |
| `name` | `any` |  |
| `place_id` | `string` | Google Maps Place ID. |

#### Example: List

```go
places, err := client.Place(nil).List(map[string]any{"query": "example"}, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range places.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```


### TicketType

Create an instance: `ticketType := client.TicketType(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |
| `Remove(match, ctrl)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cents` | `any` | Price in the currency's minor unit (e.g. |
| `currency` | `any` | ISO 4217 currency code like `usd`. |
| `description` | `string` |  |
| `event_id` | `string` | Event ID, this usually starts with evt- |
| `event_ticket_type_id` | `string` | Ticket type ID, this usually starts with ttype- |
| `id` | `string` |  |
| `is_flexible` | `bool` | Pay-what-you-want pricing: guests choose an amount of at least `min_cents`. |
| `is_hidden` | `bool` |  |
| `max_capacity` | `any` |  |
| `min_cents` | `any` | Minimum amount for pay-what-you-want pricing, in the currency's minor unit. |
| `name` | `string` |  |
| `require_approval` | `bool` |  |
| `type` | `string` |  |
| `valid_end_at` | `any` |  |
| `valid_start_at` | `any` |  |

#### Example: Load

```go
ticketType, err := client.TicketType(nil).Load(map[string]any{"event_ticket_type_id": "event_ticket_type_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(ticketType.(sdk.Entity).Data()) // the loaded entity's record
```

#### Example: List

```go
ticketTypes, err := client.TicketType(nil).List(map[string]any{"event_id": "example"}, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range ticketTypes.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### Example: Create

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
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### User

Create an instance: `user := client.User(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match, ctrl)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avatar_url` | `string` |  |
| `email` | `string` |  |
| `first_name` | `any` |  |
| `id` | `string` |  |
| `last_name` | `any` |  |
| `name` | `any` |  |

#### Example: Load

```go
user, err := client.User(nil).Load(map[string]any{"id": "user_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(user.(sdk.Entity).Data()) // the loaded entity's record
```


### Webhook

Create an instance: `webhook := client.Webhook(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Create(data, ctrl)` | Create a new entity with the given data. |
| `Update(data, ctrl)` | Update an existing entity. |
| `Remove(match, ctrl)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `created_at` | `string` | ISO 8601 Datetime. |
| `event_types` | `[]any` |  |
| `id` | `string` |  |
| `secret` | `string` |  |
| `status` | `string` |  |
| `url` | `string` |  |

#### Example: Load

```go
webhook, err := client.Webhook(nil).Load(map[string]any{"id": "webhook_id"}, nil)
if err != nil {
    panic(err)
}
fmt.Println(webhook.(sdk.Entity).Data()) // the loaded entity's record
```

#### Example: List

```go
webhooks, err := client.Webhook(nil).List(nil, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range webhooks.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```

#### Example: Create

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
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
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

Features are the extension mechanism. A feature implements the
`Feature` interface and provides hooks — functions keyed by pipeline
stage names.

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

### Data as maps

The Go SDK uses `map[string]any` throughout rather than typed structs.
This mirrors the dynamic nature of the API and keeps the SDK
flexible — no code generation is needed when the API schema changes.

An operation returns the entity, and its `Data()` returns the record. Use
`core.ToMapAny()` to safely cast that record, or data nested in it, to
`map[string]any`: it returns `nil` for anything else, an entity included.

### Package structure

```
github.com/voxgig-sdk/luma-sdk/go/
├── luma.go        # Root package — type aliases and constructors
├── core/               # SDK core — client, types, pipeline
├── entity/             # Entity implementations
├── feature/            # Built-in features (Base, Test, Log)
├── utility/            # Utility functions and struct library
└── test/               # Test suites
```

The root package (`github.com/voxgig-sdk/luma-sdk/go`) re-exports everything needed
for normal use. Import sub-packages only when you need specific types
like `core.ToMapAny`.

### Entity state

Entity instances are stateful. After a successful `List`, the entity
stores the returned data and match criteria internally.

```go
calendaradmin := client.CalendarAdmin(nil)
calendaradmin.List(nil, nil)

// calendaradmin.Data() now returns the calendaradmin data from the last list
// calendaradmin.Match() returns the last match criteria
```

Call `Make()` to create a fresh instance with the same configuration
but no stored state.

### Direct vs entity access

The entity interface handles URL construction, parameter placement,
and response parsing automatically. Use it for standard CRUD operations.

`Direct()` gives full control over the HTTP request. Use it for
non-standard endpoints, bulk operations, or any path not modelled as
an entity. `Prepare()` builds the request without sending it — useful
for debugging or custom transport.


## Full Reference

See [REFERENCE.md](REFERENCE.md) for complete API reference
documentation including all method signatures, entity field schemas,
and detailed usage examples.
