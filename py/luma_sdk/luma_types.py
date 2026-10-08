# Typed models for the Luma SDK.
#
# GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
# params (op.<name>.points[].g.params[]). Field/param types come from the
# canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
# @voxgig/apidef VALID_CANON). Do not edit by hand.
#
# These are TypedDicts, not dataclasses: the SDK ops return/accept plain dicts
# at runtime, and a TypedDict IS a dict shape, so the types match the runtime.
# Optional (req:false) keys are modelled as TypedDict key-optionality
# (total=False), split into a required base + total=False subclass when a type
# has both required and optional keys.

from __future__ import annotations

from typing import TypedDict, Any


class Calendar(TypedDict):
    avatar_url: str | None
    calendar_id: str
    coordinate: Any
    cover_image_url: str | None
    description: str | None
    id: str
    instagram_handle: str | None
    is_personal: bool
    launch_status: str
    linkedin_handle: str | None
    location: Any
    name: str
    slug: str | None
    social_image_url: str | None
    tiktok_handle: str | None
    tint_color: Any
    twitter_handle: str | None
    url: str
    website: str | None
    youtube_handle: str | None


class CalendarLoadMatchRequired(TypedDict):
    id: str


class CalendarLoadMatch(CalendarLoadMatchRequired, total=False):
    avatar_url: str | None
    calendar_id: str
    coordinate: Any
    cover_image_url: str | None
    description: str | None
    instagram_handle: str | None
    is_personal: bool
    launch_status: str
    linkedin_handle: str | None
    location: Any
    name: str
    slug: str | None
    social_image_url: str | None
    tiktok_handle: str | None
    tint_color: Any
    twitter_handle: str | None
    url: str
    website: str | None
    youtube_handle: str | None


class CalendarUpdateData(TypedDict, total=False):
    avatar_url: str | None
    calendar_id: str
    coordinate: Any
    cover_image_url: str | None
    description: str | None
    id: str
    instagram_handle: str | None
    is_personal: bool
    launch_status: str
    linkedin_handle: str | None
    location: Any
    name: str
    slug: str | None
    social_image_url: str | None
    tiktok_handle: str | None
    tint_color: Any
    twitter_handle: str | None
    url: str
    website: str | None
    youtube_handle: str | None


class CalendarAdmin(TypedDict):
    avatar_url: str
    email: str
    emails: list
    entries: list
    first_name: str | None
    id: str
    last_name: str | None
    name: str | None


class CalendarAdminListMatch(TypedDict, total=False):
    avatar_url: str
    email: str
    emails: list
    entries: list
    first_name: str | None
    id: str
    last_name: str | None
    name: str | None


class CalendarAdminCreateData(TypedDict):
    avatar_url: str
    email: str
    emails: list
    entries: list
    first_name: str | None
    id: str
    last_name: str | None
    name: str | None


class CalendarCouponRequired(TypedDict):
    cents_off: float | None
    code: str
    currency: Any
    discount: Any
    id: str
    percent_off: float | None
    remaining_count: int
    valid_end_at: Any
    valid_start_at: Any


class CalendarCoupon(CalendarCouponRequired, total=False):
    event_ticket_type_id: str | None


class CalendarCouponListMatch(TypedDict, total=False):
    pagination_cursor: str
    pagination_limit: float


class CalendarCouponCreateDataRequired(TypedDict):
    cents_off: float | None
    code: str
    currency: Any
    discount: Any
    id: str
    percent_off: float | None
    remaining_count: int
    valid_end_at: Any
    valid_start_at: Any


class CalendarCouponCreateData(CalendarCouponCreateDataRequired, total=False):
    event_ticket_type_id: str | None


class CalendarCouponUpdateData(TypedDict, total=False):
    cents_off: float | None
    code: str
    currency: Any
    discount: Any
    event_ticket_type_id: str | None
    id: str
    percent_off: float | None
    remaining_count: int
    valid_end_at: Any
    valid_start_at: Any


class CalendarEvent(TypedDict):
    id: str
    status: str
    submitted_by: Any
    tags: list


class CalendarEventLoadMatch(TypedDict, total=False):
    event_api_id: str
    event_id: str
    platform: str
    url: str


class CalendarEventListMatch(TypedDict, total=False):
    access: list
    after: str
    before: str
    pagination_cursor: str
    pagination_limit: float
    platform: list
    sort_column: str
    sort_direction: str
    status: str


class CalendarEventCreateData(TypedDict):
    id: str
    status: str
    submitted_by: Any
    tags: list


class CalendarEventApproval(TypedDict):
    calendar_event_id: str


class CalendarEventApprovalCreateData(TypedDict):
    calendar_event_id: str


class CalendarEventRejectionRequired(TypedDict):
    calendar_event_id: str


class CalendarEventRejection(CalendarEventRejectionRequired, total=False):
    message: str
    notify_submitter: bool


class CalendarEventRejectionCreateDataRequired(TypedDict):
    calendar_event_id: str


class CalendarEventRejectionCreateData(CalendarEventRejectionCreateDataRequired, total=False):
    message: str
    notify_submitter: bool


class ContactRequired(TypedDict):
    avatar_url: str
    contacts: list
    created_at: str
    email: str
    event_approved_count: float
    event_checked_in_count: float
    first_name: str | None
    id: str
    last_name: str | None
    membership: Any
    name: str | None
    revenue_usd_cents: float
    user_id: str


class Contact(ContactRequired, total=False):
    tags: Any


class ContactListMatch(TypedDict, total=False):
    calendar_membership_tier_id: str | None
    membership_status: Any
    pagination_cursor: str
    pagination_limit: float
    query: str | None
    sort_column: str
    sort_direction: str
    tag: Any


class ContactCreateDataRequired(TypedDict):
    avatar_url: str
    contacts: list
    created_at: str
    email: str
    event_approved_count: float
    event_checked_in_count: float
    first_name: str | None
    id: str
    last_name: str | None
    membership: Any
    name: str | None
    revenue_usd_cents: float
    user_id: str


class ContactCreateData(ContactCreateDataRequired, total=False):
    tags: Any


class ContactRemoveMatchRequired(TypedDict):
    id: str


class ContactRemoveMatch(ContactRemoveMatchRequired, total=False):
    avatar_url: str
    contacts: list
    created_at: str
    email: str
    event_approved_count: float
    event_checked_in_count: float
    first_name: str | None
    last_name: str | None
    membership: Any
    name: str | None
    revenue_usd_cents: float
    tags: Any
    user_id: str


class ContactBlock(TypedDict, total=False):
    contact_id: str
    email: str


class ContactBlockCreateData(TypedDict, total=False):
    contact_id: str
    email: str


class ContactRestore(TypedDict, total=False):
    contact_id: str
    email: str


class ContactRestoreCreateData(TypedDict, total=False):
    contact_id: str
    email: str


class ContactTagRequired(TypedDict):
    id: str
    name: str
    tag_id: str


class ContactTag(ContactTagRequired, total=False):
    color: Any


class ContactTagListMatch(TypedDict, total=False):
    color: Any
    id: str
    name: str
    tag_id: str


class ContactTagCreateDataRequired(TypedDict):
    id: str
    name: str
    tag_id: str


class ContactTagCreateData(ContactTagCreateDataRequired, total=False):
    color: Any


class ContactTagUpdateData(TypedDict, total=False):
    color: Any
    id: str
    name: str
    tag_id: str


class ContactTagRemoveMatchRequired(TypedDict):
    id: str


class ContactTagRemoveMatch(ContactTagRemoveMatchRequired, total=False):
    color: Any
    name: str
    tag_id: str


class ContactTagAssignmentRequired(TypedDict):
    applied_count: float
    skipped_count: float
    tag: str


class ContactTagAssignment(ContactTagAssignmentRequired, total=False):
    emails: list
    user_ids: list


class ContactTagAssignmentCreateDataRequired(TypedDict):
    applied_count: float
    skipped_count: float
    tag: str


class ContactTagAssignmentCreateData(ContactTagAssignmentCreateDataRequired, total=False):
    emails: list
    user_ids: list


class ContactTagAssignmentRemoveMatch(TypedDict, total=False):
    applied_count: float
    emails: list
    skipped_count: float
    tag: str
    user_ids: list


class CoverImage(TypedDict):
    colors: Any
    description: str | None
    id: str
    image_url: str
    tags: list


class CoverImageListMatchRequired(TypedDict):
    query: str


class CoverImageListMatch(CoverImageListMatchRequired, total=False):
    pagination_cursor: str
    pagination_limit: float


class EntityLookup(TypedDict):
    pass


class EntityLookupLoadMatch(TypedDict):
    slug: str


class EventRequired(TypedDict):
    event_id: str
    feedback_email: dict
    id: str
    name: str
    start_at: str
    timezone: str


class Event(EventRequired, total=False):
    can_register_for_multiple_tickets: bool
    confirmation_email_md: str
    cover_url: str
    create_meeting: str
    declined_email_md: str
    description_md: str
    end_at: str
    font: Any
    geo_address_json: Any
    location_visibility: str
    max_capacity: float | None
    meeting_url: str
    name_requirement: str
    pending_approval_email_md: str
    phone_number_requirement: Any
    registration_open: bool
    registration_questions: list
    reminders_disabled: bool
    show_guest_list: bool
    slug: str
    suppress_email: bool
    suppress_notifications: bool
    tax_config: Any
    theme: str
    ticket_types: list
    tint_color: str
    visibility: str
    waitlist_status: str


class EventLoadMatch(TypedDict):
    event_id: str


class EventCreateDataRequired(TypedDict):
    event_id: str
    feedback_email: dict
    id: str
    name: str
    start_at: str
    timezone: str


class EventCreateData(EventCreateDataRequired, total=False):
    can_register_for_multiple_tickets: bool
    confirmation_email_md: str
    cover_url: str
    create_meeting: str
    declined_email_md: str
    description_md: str
    end_at: str
    font: Any
    geo_address_json: Any
    location_visibility: str
    max_capacity: float | None
    meeting_url: str
    name_requirement: str
    pending_approval_email_md: str
    phone_number_requirement: Any
    registration_open: bool
    registration_questions: list
    reminders_disabled: bool
    show_guest_list: bool
    slug: str
    suppress_email: bool
    suppress_notifications: bool
    tax_config: Any
    theme: str
    ticket_types: list
    tint_color: str
    visibility: str
    waitlist_status: str


class EventUpdateData(TypedDict, total=False):
    can_register_for_multiple_tickets: bool
    confirmation_email_md: str
    cover_url: str
    create_meeting: str
    declined_email_md: str
    description_md: str
    end_at: str
    event_id: str
    feedback_email: dict
    font: Any
    geo_address_json: Any
    id: str
    location_visibility: str
    max_capacity: float | None
    meeting_url: str
    name: str
    name_requirement: str
    pending_approval_email_md: str
    phone_number_requirement: Any
    registration_open: bool
    registration_questions: list
    reminders_disabled: bool
    show_guest_list: bool
    slug: str
    start_at: str
    suppress_email: bool
    suppress_notifications: bool
    tax_config: Any
    theme: str
    ticket_types: list
    timezone: str
    tint_color: str
    visibility: str
    waitlist_status: str


class EventRemoveMatchRequired(TypedDict):
    id: str


class EventRemoveMatch(EventRemoveMatchRequired, total=False):
    can_register_for_multiple_tickets: bool
    confirmation_email_md: str
    cover_url: str
    create_meeting: str
    declined_email_md: str
    description_md: str
    end_at: str
    event_id: str
    feedback_email: dict
    font: Any
    geo_address_json: Any
    location_visibility: str
    max_capacity: float | None
    meeting_url: str
    name: str
    name_requirement: str
    pending_approval_email_md: str
    phone_number_requirement: Any
    registration_open: bool
    registration_questions: list
    reminders_disabled: bool
    show_guest_list: bool
    slug: str
    start_at: str
    suppress_email: bool
    suppress_notifications: bool
    tax_config: Any
    theme: str
    ticket_types: list
    timezone: str
    tint_color: str
    visibility: str
    waitlist_status: str


class EventBlast(TypedDict):
    blast_id: str
    can_edit: bool
    can_reschedule: bool
    content_md: str
    email_open_count: float
    event_id: str
    id: str
    recipient_count: float
    recipient_groups: list
    scheduled_for: str
    sender: dict
    sent_at: Any
    status: str
    subject: str | None


class EventBlastLoadMatch(TypedDict):
    blast_id: str


class EventBlastListMatch(TypedDict):
    event_id: str


class EventBlastCreateData(TypedDict):
    blast_id: str
    can_edit: bool
    can_reschedule: bool
    content_md: str
    email_open_count: float
    event_id: str
    id: str
    recipient_count: float
    recipient_groups: list
    scheduled_for: str
    sender: dict
    sent_at: Any
    status: str
    subject: str | None


class EventBlastUpdateData(TypedDict, total=False):
    blast_id: str
    can_edit: bool
    can_reschedule: bool
    content_md: str
    email_open_count: float
    event_id: str
    id: str
    recipient_count: float
    recipient_groups: list
    scheduled_for: str
    sender: dict
    sent_at: Any
    status: str
    subject: str | None


class EventBlastRemoveMatchRequired(TypedDict):
    id: str


class EventBlastRemoveMatch(EventBlastRemoveMatchRequired, total=False):
    blast_id: str
    can_edit: bool
    can_reschedule: bool
    content_md: str
    email_open_count: float
    event_id: str
    recipient_count: float
    recipient_groups: list
    scheduled_for: str
    sender: dict
    sent_at: Any
    status: str
    subject: str | None


class EventCancelRequest(TypedDict):
    cancellation_token: str
    event_id: str
    guest_count: float
    is_paid: bool


class EventCancelRequestCreateData(TypedDict):
    cancellation_token: str
    event_id: str
    guest_count: float
    is_paid: bool


class EventCouponRequired(TypedDict):
    cents_off: float | None
    code: str
    currency: Any
    discount: Any
    event_id: str
    id: str
    percent_off: float | None
    remaining_count: int
    valid_end_at: Any
    valid_start_at: Any


class EventCoupon(EventCouponRequired, total=False):
    event_ticket_type_id: str | None


class EventCouponListMatchRequired(TypedDict):
    event_id: str


class EventCouponListMatch(EventCouponListMatchRequired, total=False):
    pagination_cursor: str
    pagination_limit: float


class EventCouponCreateDataRequired(TypedDict):
    cents_off: float | None
    code: str
    currency: Any
    discount: Any
    event_id: str
    id: str
    percent_off: float | None
    remaining_count: int
    valid_end_at: Any
    valid_start_at: Any


class EventCouponCreateData(EventCouponCreateDataRequired, total=False):
    event_ticket_type_id: str | None


class EventCouponUpdateData(TypedDict, total=False):
    cents_off: float | None
    code: str
    currency: Any
    discount: Any
    event_id: str
    event_ticket_type_id: str | None
    id: str
    percent_off: float | None
    remaining_count: int
    valid_end_at: Any
    valid_start_at: Any


class EventTagRequired(TypedDict):
    id: str
    name: str
    tag_id: str


class EventTag(EventTagRequired, total=False):
    color: Any


class EventTagListMatch(TypedDict, total=False):
    color: Any
    id: str
    name: str
    tag_id: str


class EventTagCreateDataRequired(TypedDict):
    id: str
    name: str
    tag_id: str


class EventTagCreateData(EventTagCreateDataRequired, total=False):
    color: Any


class EventTagUpdateData(TypedDict, total=False):
    color: Any
    id: str
    name: str
    tag_id: str


class EventTagRemoveMatchRequired(TypedDict):
    id: str


class EventTagRemoveMatch(EventTagRemoveMatchRequired, total=False):
    color: Any
    name: str
    tag_id: str


class EventTagAssignment(TypedDict):
    applied_count: float
    event_ids: list
    skipped_count: float
    tag: str


class EventTagAssignmentCreateData(TypedDict):
    applied_count: float
    event_ids: list
    skipped_count: float
    tag: str


class EventTagAssignmentRemoveMatch(TypedDict, total=False):
    applied_count: float
    event_ids: list
    skipped_count: float
    tag: str


class GuestRequired(TypedDict):
    approval_status: str
    attribution_params: Any
    check_in_qr_code: str
    eth_address: Any
    event_id: str
    event_ticket_orders: list
    event_tickets: list
    guest_id: str
    guests: list
    id: str
    invited_at: Any
    joined_at: Any
    phone_number: str | None
    registered_at: Any
    registration_answers: Any
    skipped: list
    solana_address: Any
    status: str
    user_email: str
    user_first_name: str | None
    user_id: str
    user_last_name: str | None
    user_name: str | None
    utm_source: str | None


class Guest(GuestRequired, total=False):
    message: Any
    send_email: bool | None
    should_refund: bool
    ticket: Any
    tickets: Any


class GuestLoadMatch(TypedDict):
    event_id: str
    id: str


class GuestListMatchRequired(TypedDict):
    event_id: str


class GuestListMatch(GuestListMatchRequired, total=False):
    approval_status: str
    pagination_cursor: str
    pagination_limit: float
    sort_column: str
    sort_direction: str


class GuestCreateDataRequired(TypedDict):
    approval_status: str
    attribution_params: Any
    check_in_qr_code: str
    eth_address: Any
    event_id: str
    event_ticket_orders: list
    event_tickets: list
    guest_id: str
    guests: list
    id: str
    invited_at: Any
    joined_at: Any
    phone_number: str | None
    registered_at: Any
    registration_answers: Any
    skipped: list
    solana_address: Any
    status: str
    user_email: str
    user_first_name: str | None
    user_id: str
    user_last_name: str | None
    user_name: str | None
    utm_source: str | None


class GuestCreateData(GuestCreateDataRequired, total=False):
    message: Any
    send_email: bool | None
    should_refund: bool
    ticket: Any
    tickets: Any


class GuestUpdateData(TypedDict, total=False):
    approval_status: str
    attribution_params: Any
    check_in_qr_code: str
    eth_address: Any
    event_id: str
    event_ticket_orders: list
    event_tickets: list
    guest_id: str
    guests: list
    id: str
    invited_at: Any
    joined_at: Any
    message: Any
    phone_number: str | None
    registered_at: Any
    registration_answers: Any
    send_email: bool | None
    should_refund: bool
    skipped: list
    solana_address: Any
    status: str
    ticket: Any
    tickets: Any
    user_email: str
    user_first_name: str | None
    user_id: str
    user_last_name: str | None
    user_name: str | None
    utm_source: str | None


class GuestInviteRequired(TypedDict):
    event_id: str
    guests: list
    skipped: list


class GuestInvite(GuestInviteRequired, total=False):
    message: Any


class GuestInviteCreateDataRequired(TypedDict):
    event_id: str
    guests: list
    skipped: list


class GuestInviteCreateData(GuestInviteCreateDataRequired, total=False):
    message: Any


class GuestTicketRequired(TypedDict):
    event_id: str
    guest_id: str
    refunds: list


class GuestTicket(GuestTicketRequired, total=False):
    send_email: bool | None
    should_refund: bool | None
    ticket_ids_to_remove: list
    tickets_to_add: list


class GuestTicketUpdateData(TypedDict, total=False):
    event_id: str
    guest_id: str
    refunds: list
    send_email: bool | None
    should_refund: bool | None
    ticket_ids_to_remove: list
    tickets_to_add: list


class HostRequired(TypedDict):
    email: str
    event_id: str


class Host(HostRequired, total=False):
    access_level: Any
    is_visible: bool
    name: str


class HostCreateDataRequired(TypedDict):
    email: str
    event_id: str


class HostCreateData(HostCreateDataRequired, total=False):
    access_level: Any
    is_visible: bool
    name: str


class HostUpdateData(TypedDict, total=False):
    access_level: Any
    email: str
    event_id: str
    is_visible: bool
    name: str


class HostRemoveMatch(TypedDict, total=False):
    access_level: Any
    email: str
    event_id: str
    is_visible: bool
    name: str


class ImageUploadRequired(TypedDict):
    file_url: str
    upload_url: str


class ImageUpload(ImageUploadRequired, total=False):
    content_type: Any


class ImageUploadCreateDataRequired(TypedDict):
    file_url: str
    upload_url: str


class ImageUploadCreateData(ImageUploadCreateDataRequired, total=False):
    content_type: Any


class MemberRequired(TypedDict):
    email: str
    membership_id: str
    membership_tier_id: str
    status: str
    user_id: str


class Member(MemberRequired, total=False):
    registration_answers: list
    skip_payment: bool


class MemberCreateDataRequired(TypedDict):
    email: str
    membership_id: str
    membership_tier_id: str
    status: str
    user_id: str


class MemberCreateData(MemberCreateDataRequired, total=False):
    registration_answers: list
    skip_payment: bool


class MemberUpdateData(TypedDict, total=False):
    email: str
    membership_id: str
    membership_tier_id: str
    registration_answers: list
    skip_payment: bool
    status: str
    user_id: str


class MembershipTier(TypedDict):
    access_info: Any
    description: str | None
    id: str
    is_hidden: bool
    name: str
    registration_questions: list
    tint_color: str


class MembershipTierListMatch(TypedDict, total=False):
    pagination_cursor: str
    pagination_limit: float


class OrganizationAdmin(TypedDict):
    api_id: str
    avatar_url: str
    email: str
    first_name: str | None
    id: str
    last_name: str | None
    name: str | None


class OrganizationAdminListMatch(TypedDict, total=False):
    api_id: str
    avatar_url: str
    email: str
    first_name: str | None
    id: str
    last_name: str | None
    name: str | None


class OrganizationCalendar(TypedDict):
    avatar_url: str | None
    coordinate: Any
    cover_image_url: str | None
    description: str | None
    id: str
    instagram_handle: str | None
    is_personal: bool
    launch_status: str
    linkedin_handle: str | None
    location: Any
    name: str
    slug: str | None
    social_image_url: str | None
    tiktok_handle: str | None
    tint_color: Any
    twitter_handle: str | None
    url: str
    website: str | None
    youtube_handle: str | None


class OrganizationCalendarListMatch(TypedDict, total=False):
    pagination_cursor: str
    pagination_limit: float


class OrganizationCalendarCreateData(TypedDict):
    avatar_url: str | None
    coordinate: Any
    cover_image_url: str | None
    description: str | None
    id: str
    instagram_handle: str | None
    is_personal: bool
    launch_status: str
    linkedin_handle: str | None
    location: Any
    name: str
    slug: str | None
    social_image_url: str | None
    tiktok_handle: str | None
    tint_color: Any
    twitter_handle: str | None
    url: str
    website: str | None
    youtube_handle: str | None


class OrganizationEventRequired(TypedDict):
    api_id: str
    calendar_api_id: str
    calendar_id: str
    can_register_for_multiple_tickets: bool
    coordinate: Any
    cover_url: str
    created_at: str
    display_price: Any
    duration_interval: str
    end_at: str
    feedback_email: dict
    geo_address_json: Any
    geo_latitude: str | None
    geo_longitude: str | None
    id: str
    location_type: str
    location_visibility: str
    managing_calendars: list
    max_capacity: float | None
    meeting_url: str | None
    name: str
    platform: str
    registration_open: bool
    require_approval: bool
    spots_remaining: float | None
    start_at: str
    timezone: str
    url: str
    user_api_id: str
    user_id: str
    visibility: str
    waitlist_status: str
    zoom_meeting_url: str | None


class OrganizationEvent(OrganizationEventRequired, total=False):
    registration_questions: list


class OrganizationEventListMatch(TypedDict, total=False):
    after: str
    before: str
    pagination_cursor: str
    pagination_limit: float
    sort_direction: str


class OrganizationEventTransfer(TypedDict):
    calendar_id: str
    event_id: str


class OrganizationEventTransferCreateData(TypedDict):
    calendar_id: str
    event_id: str


class Place(TypedDict):
    coordinate: Any
    full_address: str | None
    name: str | None
    place_id: str


class PlaceListMatch(TypedDict):
    query: str


class TicketTypeRequired(TypedDict):
    event_id: str
    event_ticket_type_id: str
    id: str
    name: str
    type: str


class TicketType(TicketTypeRequired, total=False):
    cents: Any
    currency: str | None
    description: str
    is_flexible: bool
    is_hidden: bool
    max_capacity: float | None
    min_cents: Any
    require_approval: bool
    valid_end_at: Any
    valid_start_at: Any


class TicketTypeLoadMatch(TypedDict):
    event_ticket_type_id: str


class TicketTypeListMatchRequired(TypedDict):
    event_id: str


class TicketTypeListMatch(TicketTypeListMatchRequired, total=False):
    include_hidden: str


class TicketTypeCreateDataRequired(TypedDict):
    event_id: str
    event_ticket_type_id: str
    id: str
    name: str
    type: str


class TicketTypeCreateData(TicketTypeCreateDataRequired, total=False):
    cents: Any
    currency: str | None
    description: str
    is_flexible: bool
    is_hidden: bool
    max_capacity: float | None
    min_cents: Any
    require_approval: bool
    valid_end_at: Any
    valid_start_at: Any


class TicketTypeUpdateData(TypedDict, total=False):
    cents: Any
    currency: str | None
    description: str
    event_id: str
    event_ticket_type_id: str
    id: str
    is_flexible: bool
    is_hidden: bool
    max_capacity: float | None
    min_cents: Any
    name: str
    require_approval: bool
    type: str
    valid_end_at: Any
    valid_start_at: Any


class TicketTypeRemoveMatchRequired(TypedDict):
    id: str


class TicketTypeRemoveMatch(TicketTypeRemoveMatchRequired, total=False):
    cents: Any
    currency: str | None
    description: str
    event_id: str
    event_ticket_type_id: str
    is_flexible: bool
    is_hidden: bool
    max_capacity: float | None
    min_cents: Any
    name: str
    require_approval: bool
    type: str
    valid_end_at: Any
    valid_start_at: Any


class User(TypedDict):
    avatar_url: str
    email: str
    first_name: str | None
    id: str
    last_name: str | None
    name: str | None


class UserLoadMatchRequired(TypedDict):
    id: str


class UserLoadMatch(UserLoadMatchRequired, total=False):
    avatar_url: str
    email: str
    first_name: str | None
    last_name: str | None
    name: str | None


class Webhook(TypedDict):
    created_at: str
    event_types: list
    id: str
    secret: str
    status: str
    url: str


class WebhookLoadMatch(TypedDict):
    id: str


class WebhookListMatch(TypedDict, total=False):
    pagination_cursor: str
    pagination_limit: float


class WebhookCreateData(TypedDict):
    created_at: str
    event_types: list
    id: str
    secret: str
    status: str
    url: str


class WebhookUpdateData(TypedDict, total=False):
    created_at: str
    event_types: list
    id: str
    secret: str
    status: str
    url: str


class WebhookRemoveMatchRequired(TypedDict):
    id: str


class WebhookRemoveMatch(WebhookRemoveMatchRequired, total=False):
    created_at: str
    event_types: list
    secret: str
    status: str
    url: str
