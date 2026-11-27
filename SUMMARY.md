# Luma API

> API for interacting with Luma&#39;s event platform.
>
> ## Rate Limits
>
> The Luma API uses a per-minute rate limit shared across `GET` and `POST` requests:
>
> - **Calendar API keys** and OAuth tokens: **200 requests/minute** per calendar.
> - **Organization API keys**: **500 requests/minute** per organization.
>
> When you exceed the limit the API returns `429 Too Many Requests`. Back off before retrying.

## Start here

This guide introduces the API, the client libraries, and the companion tools in this repository. Start with the API capabilities, choose a client for your application, and use the linked reference when you need exact request and response details.

The selected API surface contains 35 entities and 75 HTTP routes. There are 7 SDK targets and 2 companion tools.

An entity groups related API operations. An operation can have several routes with different inputs or authentication requirements. The SDK exposes the entity and its operations using the conventions of the selected language.

## What the API provides

### ApiKey

Results: Successful response.

SDK operations: `load`.

Key fields to recognise:

- `acting_user`: The user this key’s requests act as: the calendar owner, for a personal calendar’s key. Null for team calendar and organization keys.
- `calendar`: The calendar this request acts on: the key’s calendar, or for an organization key the calendar in the `x-luma-calendar-id` header. Null for an organization key without that header.
- `created_at`: ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z
- `id`: API key ID, this usually starts with apik-
- `last_used_at`: When the key was last used, updated at most every 15 minutes.

### Calendar

Results: Successful response.

SDK operations: `load`, `update`.

Key fields to recognise:

- `avatar_url`: Specify an image that has been uploaded to the Luma CDN.
- `calendar_id`: Calendar ID, this usually starts with cal-.
- `coordinate`: Latitude and longitude of the calendar&#39;s primary location (for example city calendars). Null when the calendar isn&#39;t tied to a place.
- `description`: Short description of the calendar.
- `event_defaults`: Settings new events on this calendar start with. Changing them doesn&#39;t affect existing events.

### CalendarAdmin

Results: Successful response.

SDK operations: `create`, `list`.

Key fields to recognise:

- `emails`: Emails of the people to make admins.
- `entries`: All of the calendar&#39;s admins after the add.

### CalendarCoupon

Results: Successful response.

SDK operations: `create`, `list`, `update`.

Key fields to recognise:

- `code`: This code is case insensitive.
- `event_ticket_type_id`: The ticket type this coupon is restricted to, if any. Set for unlock (access) codes that reveal a hidden ticket type.
- `remaining_count`: Number of times the coupon can be used, up to 100000.

### CalendarEvent

Results: Successful response.

SDK operations: `create`, `list`, `load`.

Key fields to recognise:

- `submitted_by`: The user who submitted or added this event to the calendar. Null when the submitter&#39;s account no longer exists or is blocked.

### CalendarEventApproval

Results: Successful response.

SDK operations: `create`.

Key fields to recognise:

- `calendar_event_id`: Calendar event ID (starts with `calev-`).

### CalendarEventRejection

Results: Successful response.

SDK operations: `create`.

Key fields to recognise:

- `calendar_event_id`: Calendar event ID (starts with `calev-`).
- `message`: Optional message to email the submitter explaining the rejection.
- `notify_submitter`: Email the submitter that their event wasn’t included.

### Contact

Results: Successful response.

SDK operations: `create`, `list`, `remove`.

Key fields to recognise:

- `contacts`: Information about the contacts you want to import.
- `created_at`: ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z
- `tags`: Tag IDs or tag names to apply to the contacts.

### ContactBlock

Results: Successful response.

SDK operations: `create`.

Key fields to recognise:

- `contact_id`: Contact ID (the `id` from contacts/list, usually starts with usr-).
- `email`: Email of the contact.

### ContactRestore

Results: Successful response.

SDK operations: `create`.

Key fields to recognise:

- `contact_id`: Contact ID (the `id` from contacts/list, usually starts with usr-).
- `email`: Email of the contact.

### ContactTag

Results: Successful response.

SDK operations: `create`, `list`, `remove`, `update`.

Key fields to recognise:

- `id`: Tag ID, this usually starts with tag-
- `tag_id`: Tag ID, this usually starts with tag-

### ContactTagAssignment

Results: Successful response.

SDK operations: `create`, `remove`.

Key fields to recognise:

- `applied_count`: Number of contacts the tag was successfully applied to
- `emails`: Array of email addresses to apply the tag to
- `skipped_count`: Number of users skipped because they are not calendar contacts
- `tag`: Tag ID (for example, &#39;tag-123&#39;) or tag name
- `user_ids`: Array of user IDs to apply the tag to

### CoverImage

Results: Successful response.

SDK operations: `list`.

Key fields to recognise:

- `colors`: Dominant colors of the image as hex strings.
- `image_url`: Pass this as `cover_url` when creating or updating an event.

### EntityLookup

Results: Successful response.

SDK operations: `load`.

### Event

Results: Successful response.

SDK operations: `create`, `load`, `remove`, `update`.

Key fields to recognise:

- `can_register_for_multiple_tickets`: Whether a guest can register for multiple tickets in one registration (Group Registration). When `true`, each ticket counts toward `max_capacity`.
- `confirmation_email_md`: Your message in the confirmation email, sent when a registration is confirmed, including when you approve a guest. Supports Markdown formatting. Leave this field out to keep the current message or use the default email for a new event. To remove your message, use an empty string (`&quot;&quot;`). Guests will still receive the standard email.
- `cover_url`: Specify an image that has been uploaded to the Luma CDN.
- `create_meeting`: Create a new Zoom meeting or Google Meet with a connected Zoom or Google account and use its join link as the event&#39;s `meeting_url`.
- `declined_email_md`: Your message in the email sent when you decline a guest&#39;s registration. Supports Markdown formatting. Leave this field out to keep the current message or use the default email for a new event. To remove your message, use an empty string (`&quot;&quot;`). Guests will still receive the standard email.

### EventBlast

Results: Successful response.

SDK operations: `create`, `list`, `load`, `remove`, `update`.

Key fields to recognise:

- `blast_id`: Blast ID, this usually starts with ep-
- `can_reschedule`: True until the blast is sent.
- `content_md`: The message, in markdown.
- `event_id`: Event ID, this usually starts with evt-
- `recipient_count`: Guests emailed. Zero until the blast is sent.

### EventCancelRequest

Results: Successful response.

SDK operations: `create`.

Key fields to recognise:

- `cancellation_token`: A short-lived token to confirm the cancellation. Expires after 15 minutes.
- `event_id`: Event ID, this usually starts with evt-
- `guest_count`: The number of approved guests for this event.
- `is_paid`: Whether the event has paid guests. If true, you must pass `should_refund` in the confirm step.

### EventCoupon

Results: Successful response.

SDK operations: `create`, `list`, `update`.

Key fields to recognise:

- `code`: This code is case insensitive.
- `event_id`: Event ID, this usually starts with evt-
- `event_ticket_type_id`: The ticket type this coupon is restricted to, if any. Set for unlock (access) codes that reveal a hidden ticket type.
- `remaining_count`: Number of times the coupon can be used, up to 100000.

### EventTag

Results: Successful response.

SDK operations: `create`, `list`, `remove`, `update`.

Key fields to recognise:

- `id`: Tag ID, this usually starts with tag-
- `tag_id`: Tag ID, this usually starts with tag-

### EventTagAssignment

Results: Successful response.

SDK operations: `create`, `remove`.

Key fields to recognise:

- `applied_count`: Number of events the tag was successfully applied to
- `event_ids`: Array of event IDs to apply the tag to
- `skipped_count`: Number of events skipped because they are not on this calendar
- `tag`: Tag ID (for example, &#39;tag-123&#39;) or tag name

### Guest

Results: Successful response.

SDK operations: `create`, `list`, `load`, `update`.

Key fields to recognise:

- `approval_status`: Optional.
- `attribution_params`: Marketing parameters captured from the URL when the guest registered: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and ad click IDs such as `gclid` or `fbclid`. Only parameters present on the URL are included. Null when none were captured.
- `event_id`: Event ID, this usually starts with evt-
- `event_ticket_orders`: Detailed ticket orders for this guest. Use this to inspect applied `coupon_info` per order.
- `guest_id`: Guest identifier, the guest ID (gst-), a ticket key, a guest key (g-), or the user&#39;s email.

### GuestInvite

Results: Successful response.

SDK operations: `create`.

Key fields to recognise:

- `event_id`: Event ID, this usually starts with evt-
- `guests`: Information about the guests you want to invite to the event.
- `message`: Personalize the message that will be included in the invite.
- `skipped`: Guests that won&#39;t be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them. Everyone else in the request is processed.

### GuestTicket

Results: Successful response.

SDK operations: `update`.

Key fields to recognise:

- `event_id`: Event ID, this usually starts with evt-
- `guest_id`: Guest identifier, the guest ID (gst-), a ticket key, a guest key (g-), or the user&#39;s email.
- `refunds`: Refunds issued for the removed tickets, one per ticket order. Empty unless `should_refund` was set.
- `send_email`: Optional.
- `should_refund`: Optional.

### Host

Results: Successful response.

SDK operations: `create`, `remove`, `update`.

Key fields to recognise:

- `access_level`: Defaults to manager.
- `email`: Email of the host to update.
- `event_id`: Event ID, this usually starts with evt-
- `is_visible`: Whether the host is shown on the event page.
- `name`: Name of the host you are adding.

### ImageUpload

Results: Successful response.

SDK operations: `create`.

Key fields to recognise:

- `upload_url`: You&#39;ll upload your image here using a PUT request.

### Member

Results: Successful response.

SDK operations: `create`, `update`.

Key fields to recognise:

- `skip_payment`: Set to true for paid tiers when handling payment externally.
- `user_id`: User ID (for example, &#39;usr-xxx&#39;) or email address

### MembershipTier

Results: Successful response.

SDK operations: `list`.

Key fields to recognise:

- `is_hidden`: Hidden tiers aren&#39;t shown on the calendar page and can&#39;t be joined by visitors, but members can still be added via the API.
- `registration_questions`: Questions members answer when joining this tier.
- `tint_color`: A hex color like &#39;#bb2dc7&#39;. Shorthand (#rgb) is expanded and alpha channels (#rgba, #rrggbbaa) are stripped.

### OrganizationAdmin

Results: Successful response.

SDK operations: `list`.

Key fields to recognise:

- `api_id`: Use `id` instead.

### OrganizationCalendar

Results: Successful response.

SDK operations: `create`, `list`.

Key fields to recognise:

- `avatar_url`: Specify an image that has been uploaded to the Luma CDN.
- `coordinate`: Latitude and longitude of the calendar&#39;s primary location (for example city calendars). Null when the calendar isn&#39;t tied to a place.
- `description`: Short description of the calendar.
- `instagram_handle`: Instagram handle or profile URL (for example
- `launch_status`: Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions.

### OrganizationEvent

Results: Successful response.

SDK operations: `list`.

Key fields to recognise:

- `api_id`: Use `id` instead.
- `calendar_api_id`: Use `calendar_id` instead.
- `can_register_for_multiple_tickets`: Whether a guest can register for multiple tickets in one registration (Group Registration). When `true`, each ticket counts toward `max_capacity`.
- `coordinate`: Latitude and longitude of the event location. Null for online events or when the address can&#39;t be geocoded.
- `created_at`: ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z

### OrganizationEventTransfer

Results: Successful response.

SDK operations: `create`.

Key fields to recognise:

- `calendar_id`: Destination calendar ID, this usually starts with cal-.
- `event_id`: Event ID, this usually starts with evt-

### Place

Results: Successful response.

SDK operations: `list`.

Key fields to recognise:

- `place_id`: Google Maps Place ID.

### TicketType

Results: Successful response.

SDK operations: `create`, `list`, `load`, `remove`, `update`.

Key fields to recognise:

- `cents`: Price in the currency&#39;s minor unit (for example 2500 for $25.00). Required for paid ticket types.
- `currency`: ISO 4217 currency code like `usd`. Required for paid ticket types.
- `event_id`: Event ID, this usually starts with evt-
- `event_ticket_type_id`: Ticket type ID, this usually starts with ttype-
- `is_flexible`: Pay-what-you-want pricing: guests choose an amount of at least `min_cents`.

### User

Results: Successful response.

SDK operations: `load`.

### Webhook

Results: Successful response.

SDK operations: `create`, `list`, `load`, `remove`, `update`.

Key fields to recognise:

- `created_at`: ISO 8601 Datetime. For example, 2022-10-19T03:27:13.673Z

### Route map

Use this map to locate a capability. Consult the entity reference before supplying request data; routes for the same operation can require different fields.

| Entity | SDK operation | HTTP route | Authentication |
| --- | --- | --- | --- |
| ApiKey | `load` | `GET /v1/api-keys/get-self` | Required |
| Calendar | `load` | `GET /v1/calendars/get` | Required |
| Calendar | `update` | `POST /v1/calendars/update` | Required |
| CalendarAdmin | `create` | `POST /v1/calendars/admins/add` | Required |
| CalendarAdmin | `list` | `GET /v1/calendars/admins/list` | Required |
| CalendarCoupon | `create` | `POST /v1/calendars/coupons/create` | Required |
| CalendarCoupon | `list` | `GET /v1/calendars/coupons/list` | Required |
| CalendarCoupon | `update` | `POST /v1/calendars/coupons/update` | Required |
| CalendarEvent | `create` | `POST /v1/calendars/events/add` | Required |
| CalendarEvent | `list` | `GET /v1/calendars/events/list` | Required |
| CalendarEvent | `load` | `GET /v1/calendars/events/lookup` | Required |
| CalendarEventApproval | `create` | `POST /v1/calendars/events/approve` | Required |
| CalendarEventRejection | `create` | `POST /v1/calendars/events/reject` | Required |
| Contact | `create` | `POST /v1/calendars/contacts/import` | Required |
| Contact | `list` | `GET /v1/calendars/contacts/list` | Required |
| Contact | `remove` | `POST /v1/calendars/contacts/remove` | Required |
| ContactBlock | `create` | `POST /v1/calendars/contacts/block` | Required |
| ContactRestore | `create` | `POST /v1/calendars/contacts/restore` | Required |
| ContactTag | `create` | `POST /v1/calendars/contact-tags/create` | Required |
| ContactTag | `list` | `GET /v1/calendars/contact-tags/list` | Required |
| ContactTag | `remove` | `POST /v1/calendars/contact-tags/delete` | Required |
| ContactTag | `update` | `POST /v1/calendars/contact-tags/update` | Required |
| ContactTagAssignment | `create` | `POST /v1/calendars/contact-tags/apply` | Required |
| ContactTagAssignment | `remove` | `POST /v1/calendars/contact-tags/unapply` | Required |
| CoverImage | `list` | `GET /v1/images/search` | Required |
| EntityLookup | `load` | `GET /v1/entities/lookup` | Required |
| Event | `create` | `POST /v1/events/create` | Required |
| Event | `load` | `GET /v1/events/get` | Required |
| Event | `remove` | `POST /v1/events/cancel` | Required |
| Event | `update` | `POST /v1/events/update` | Required |
| EventBlast | `create` | `POST /v1/events/blasts/create` | Required |
| EventBlast | `list` | `GET /v1/events/blasts/list` | Required |
| EventBlast | `load` | `GET /v1/events/blasts/get` | Required |
| EventBlast | `remove` | `POST /v1/events/blasts/delete` | Required |
| EventBlast | `update` | `POST /v1/events/blasts/update` | Required |
| EventCancelRequest | `create` | `POST /v1/events/cancel/request` | Required |
| EventCoupon | `create` | `POST /v1/events/coupons/create` | Required |
| EventCoupon | `list` | `GET /v1/events/coupons/list` | Required |
| EventCoupon | `update` | `POST /v1/events/coupons/update` | Required |
| EventTag | `create` | `POST /v1/calendars/event-tags/create` | Required |
| EventTag | `list` | `GET /v1/calendars/event-tags/list` | Required |
| EventTag | `remove` | `POST /v1/calendars/event-tags/delete` | Required |
| EventTag | `update` | `POST /v1/calendars/event-tags/update` | Required |
| EventTagAssignment | `create` | `POST /v1/calendars/event-tags/apply` | Required |
| EventTagAssignment | `remove` | `POST /v1/calendars/event-tags/unapply` | Required |
| Guest | `create` | `POST /v1/events/guests/add` | Required |
| Guest | `list` | `GET /v1/events/guests/list` | Required |
| Guest | `load` | `GET /v1/events/guests/get` | Required |
| Guest | `update` | `POST /v1/events/guests/update-status` | Required |
| GuestInvite | `create` | `POST /v1/events/guests/send-invites` | Required |
| GuestTicket | `update` | `POST /v1/events/guests/update-tickets` | Required |
| Host | `create` | `POST /v1/events/hosts/add` | Required |
| Host | `remove` | `POST /v1/events/hosts/remove` | Required |
| Host | `update` | `POST /v1/events/hosts/update` | Required |
| ImageUpload | `create` | `POST /v1/images/create-upload-url` | Required |
| Member | `create` | `POST /v1/memberships/members/add` | Required |
| Member | `update` | `POST /v1/memberships/members/update-status` | Required |
| MembershipTier | `list` | `GET /v1/memberships/tiers/list` | Required |
| OrganizationAdmin | `list` | `GET /v1/organizations/admins/list` | Required |
| OrganizationCalendar | `create` | `POST /v2/organizations/calendars/create` | Required |
| OrganizationCalendar | `list` | `GET /v1/organizations/calendars/list` | Required |
| OrganizationEvent | `list` | `GET /v1/organizations/events/list` | Required |
| OrganizationEventTransfer | `create` | `POST /v1/organizations/events/transfer-calendar` | Required |
| Place | `list` | `GET /v1/places/search` | Required |
| TicketType | `create` | `POST /v1/events/ticket-types/create` | Required |
| TicketType | `list` | `GET /v1/events/ticket-types/list` | Required |
| TicketType | `load` | `GET /v1/events/ticket-types/get` | Required |
| TicketType | `remove` | `POST /v1/events/ticket-types/delete` | Required |
| TicketType | `update` | `POST /v1/events/ticket-types/update` | Required |
| User | `load` | `GET /v1/users/get-self` | Required |
| Webhook | `create` | `POST /v2/webhooks/create` | Required |
| Webhook | `list` | `GET /v1/webhooks/list` | Required |
| Webhook | `load` | `GET /v2/webhooks/get` | Required |
| Webhook | `remove` | `POST /v1/webhooks/delete` | Required |
| Webhook | `update` | `POST /v2/webhooks/update` | Required |

## Connect to the API

- Production server: `https://public-api.luma.com`

The default credential is sent in the `x-luma-api-key` header.

API key to authenticate requests to the Luma API. Generate an API key on your Luma dashboard.

Check authentication for the route you plan to call. A route that declares no authentication can be used without credentials; this does not change the requirements of other routes. Keep credentials in environment variables or a configured secret provider, and keep them out of source control and logs.

## Make a first request

1. Choose the API server and an operation that matches your task.
2. Check the operation’s required input and authentication. Use values valid for your account and environment.
3. Send one request and inspect the returned data before adding retries, concurrency, or a larger batch.

For an SDK call, install or build the chosen client, create a client instance with its documented configuration, and call the required entity operation. Language references describe the argument shape, asynchronous behaviour, and returned values.

## Choose an SDK

Choose the language already used by your application or service. The clients represent the same API model, while package setup, naming, and return types follow each language. Check the selected client’s reference and tests before integrating it into an existing application.

| Client | Repository directory | Distribution |
| --- | --- | --- |
| Go | `go/` | Build from source |
| JavaScript | `js/` | Build from source |
| Lua | `lua/` | Build from source |
| PHP | `php/` | Build from source |
| Postman collections | `postman/` | Build from source |
| Python | `py/` | Build from source |
| TypeScript | `ts/` | Build from source |

Build-from-source entries are not marked as published in the project model. Follow the build instructions in that target’s README, then consume the resulting package using your language’s local dependency mechanism. Published entries give the installation command recorded for that client.

## Companion tools

These targets provide another way to use the API. Their available commands or tools can cover a smaller set of operations than the client libraries.

### Go CLI

Use the command-line interface for shell-based tasks and scripts.

Repository directory: `go-cli/`. Not published. Build from the go-cli directory.


### Go MCP server

Use the MCP server to expose supported API operations to an MCP client.

Repository directory: `go-mcp/`. Not published. Build from the go-mcp directory.

- `luma_list`: List records for an entity. Supported entities: `calendar_admin`, `calendar_coupon`, `calendar_event`, `contact`, `contact_tag`, `cover_image`, `event_blast`, `event_coupon`, `event_tag`, `guest`, `membership_tier`, `organization_admin`, `organization_calendar`, `organization_event`, `place`, `ticket_type`, `webhook`.
- `luma_load`: Load one record for an entity. Supported entities: `api_key`, `calendar`, `calendar_event`, `entity_lookup`, `event`, `event_blast`, `guest`, `ticket_type`, `user`, `webhook`.

## Operational features

Features supply behaviour around API calls, such as request handling, diagnostics, or local testing. Inclusion in this project does not mean a feature is enabled at runtime. Check the selected SDK’s supported features and configuration defaults, then enable the behaviour your application needs.

- `debug`: Request/response capture ring buffer for debugging
- `idempotency`: Idempotency keys for safe retries of mutating operations
- `metrics`: Statistics capture: per-operation counters and latency
- `paging`: Pagination signals for list operations
- `ratelimit`: Client-side rate limiting via a token bucket
- `retry`: Automatic retry of transient failures with exponential backoff
- `secrets`: Secret access: resolve the API credential through a provider chain, and exchange a refresh token for short-lived access tokens
- `test`: In-memory mock transport for testing without a live server
- `timeout`: Per-request timeout with transport abort

Start with the default client configuration. Add request limits and diagnostics as needed, test error paths, and review retry behaviour before using operations that change data. A retry can repeat an operation unless the API provides a suitable guarantee.

## Continue with the documentation

- Follow the first-call guide for the setup sequence.
- Read the authentication guide before using protected routes.
- Use the API reference for request schemas, response formats, and status codes.
- Check the chosen SDK or companion tool reference for its configuration and supported operations.

