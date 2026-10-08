export interface Calendar {
    avatar_url: string | null;
    calendar_id: string;
    coordinate: any;
    cover_image_url: string | null;
    description: string | null;
    id: string;
    instagram_handle: string | null;
    is_personal: boolean;
    launch_status: string;
    linkedin_handle: string | null;
    location: any;
    name: string;
    slug: string | null;
    social_image_url: string | null;
    tiktok_handle: string | null;
    tint_color: any;
    twitter_handle: string | null;
    url: string;
    website: string | null;
    youtube_handle: string | null;
}
export interface CalendarLoadMatch {
    avatar_url?: string | null;
    calendar_id?: string;
    coordinate?: any;
    cover_image_url?: string | null;
    description?: string | null;
    id: string;
    instagram_handle?: string | null;
    is_personal?: boolean;
    launch_status?: string;
    linkedin_handle?: string | null;
    location?: any;
    name?: string;
    slug?: string | null;
    social_image_url?: string | null;
    tiktok_handle?: string | null;
    tint_color?: any;
    twitter_handle?: string | null;
    url?: string;
    website?: string | null;
    youtube_handle?: string | null;
}
export interface CalendarUpdateData {
    avatar_url?: string | null;
    calendar_id?: string;
    coordinate?: any;
    cover_image_url?: string | null;
    description?: string | null;
    id?: string;
    instagram_handle?: string | null;
    is_personal?: boolean;
    launch_status?: string;
    linkedin_handle?: string | null;
    location?: any;
    name?: string;
    slug?: string | null;
    social_image_url?: string | null;
    tiktok_handle?: string | null;
    tint_color?: any;
    twitter_handle?: string | null;
    url?: string;
    website?: string | null;
    youtube_handle?: string | null;
}
export interface CalendarAdmin {
    avatar_url: string;
    email: string;
    emails: any[];
    entries: any[];
    first_name: string | null;
    id: string;
    last_name: string | null;
    name: string | null;
}
export interface CalendarAdminListMatch {
    avatar_url?: string;
    email?: string;
    emails?: any[];
    entries?: any[];
    first_name?: string | null;
    id?: string;
    last_name?: string | null;
    name?: string | null;
}
export interface CalendarAdminCreateData {
    avatar_url: string;
    email: string;
    emails: any[];
    entries: any[];
    first_name: string | null;
    id: string;
    last_name: string | null;
    name: string | null;
}
export interface CalendarCoupon {
    cents_off: number | null;
    code: string;
    currency: any;
    discount: any;
    event_ticket_type_id?: string | null;
    id: string;
    percent_off: number | null;
    remaining_count: number;
    valid_end_at: any;
    valid_start_at: any;
}
export interface CalendarCouponListMatch {
    pagination_cursor?: string;
    pagination_limit?: number;
}
export interface CalendarCouponCreateData {
    cents_off: number | null;
    code: string;
    currency: any;
    discount: any;
    event_ticket_type_id?: string | null;
    id: string;
    percent_off: number | null;
    remaining_count: number;
    valid_end_at: any;
    valid_start_at: any;
}
export interface CalendarCouponUpdateData {
    cents_off?: number | null;
    code?: string;
    currency?: any;
    discount?: any;
    event_ticket_type_id?: string | null;
    id?: string;
    percent_off?: number | null;
    remaining_count?: number;
    valid_end_at?: any;
    valid_start_at?: any;
}
export interface CalendarEvent {
    id: string;
    status: string;
    submitted_by: any;
    tags: any[];
}
export interface CalendarEventLoadMatch {
    event_api_id?: string;
    event_id?: string;
    platform?: string;
    url?: string;
}
export interface CalendarEventListMatch {
    access?: any[];
    after?: string;
    before?: string;
    pagination_cursor?: string;
    pagination_limit?: number;
    platform?: any[];
    sort_column?: string;
    sort_direction?: string;
    status?: string;
}
export interface CalendarEventCreateData {
    id: string;
    status: string;
    submitted_by: any;
    tags: any[];
}
export interface CalendarEventApproval {
    calendar_event_id: string;
}
export interface CalendarEventApprovalCreateData {
    calendar_event_id: string;
}
export interface CalendarEventRejection {
    calendar_event_id: string;
    message?: string;
    notify_submitter?: boolean;
}
export interface CalendarEventRejectionCreateData {
    calendar_event_id: string;
    message?: string;
    notify_submitter?: boolean;
}
export interface Contact {
    avatar_url: string;
    contacts: any[];
    created_at: string;
    email: string;
    event_approved_count: number;
    event_checked_in_count: number;
    first_name: string | null;
    id: string;
    last_name: string | null;
    membership: any;
    name: string | null;
    revenue_usd_cents: number;
    tags?: any;
    user_id: string;
}
export interface ContactListMatch {
    calendar_membership_tier_id?: string | null;
    membership_status?: any;
    pagination_cursor?: string;
    pagination_limit?: number;
    query?: string | null;
    sort_column?: string;
    sort_direction?: string;
    tag?: any;
}
export interface ContactCreateData {
    avatar_url: string;
    contacts: any[];
    created_at: string;
    email: string;
    event_approved_count: number;
    event_checked_in_count: number;
    first_name: string | null;
    id: string;
    last_name: string | null;
    membership: any;
    name: string | null;
    revenue_usd_cents: number;
    tags?: any;
    user_id: string;
}
export interface ContactRemoveMatch {
    avatar_url?: string;
    contacts?: any[];
    created_at?: string;
    email?: string;
    event_approved_count?: number;
    event_checked_in_count?: number;
    first_name?: string | null;
    id: string;
    last_name?: string | null;
    membership?: any;
    name?: string | null;
    revenue_usd_cents?: number;
    tags?: any;
    user_id?: string;
}
export interface ContactBlock {
    contact_id?: string;
    email?: string;
}
export interface ContactBlockCreateData {
    contact_id?: string;
    email?: string;
}
export interface ContactRestore {
    contact_id?: string;
    email?: string;
}
export interface ContactRestoreCreateData {
    contact_id?: string;
    email?: string;
}
export interface ContactTag {
    color?: any;
    id: string;
    name: string;
    tag_id: string;
}
export interface ContactTagListMatch {
    color?: any;
    id?: string;
    name?: string;
    tag_id?: string;
}
export interface ContactTagCreateData {
    color?: any;
    id: string;
    name: string;
    tag_id: string;
}
export interface ContactTagUpdateData {
    color?: any;
    id?: string;
    name?: string;
    tag_id?: string;
}
export interface ContactTagRemoveMatch {
    color?: any;
    id: string;
    name?: string;
    tag_id?: string;
}
export interface ContactTagAssignment {
    applied_count: number;
    emails?: any[];
    skipped_count: number;
    tag: string;
    user_ids?: any[];
}
export interface ContactTagAssignmentCreateData {
    applied_count: number;
    emails?: any[];
    skipped_count: number;
    tag: string;
    user_ids?: any[];
}
export interface ContactTagAssignmentRemoveMatch {
    applied_count?: number;
    emails?: any[];
    skipped_count?: number;
    tag?: string;
    user_ids?: any[];
}
export interface CoverImage {
    colors: any;
    description: string | null;
    id: string;
    image_url: string;
    tags: any[];
}
export interface CoverImageListMatch {
    pagination_cursor?: string;
    pagination_limit?: number;
    query: string;
}
export interface EntityLookup {
}
export interface EntityLookupLoadMatch {
    slug: string;
}
export interface Event {
    can_register_for_multiple_tickets?: boolean;
    confirmation_email_md?: string;
    cover_url?: string;
    create_meeting?: string;
    declined_email_md?: string;
    description_md?: string;
    end_at?: string;
    event_id: string;
    feedback_email: Record<string, any>;
    font?: any;
    geo_address_json?: any;
    id: string;
    location_visibility?: string;
    max_capacity?: number | null;
    meeting_url?: string;
    name: string;
    name_requirement?: string;
    pending_approval_email_md?: string;
    phone_number_requirement?: any;
    registration_open?: boolean;
    registration_questions?: any[];
    reminders_disabled?: boolean;
    show_guest_list?: boolean;
    slug?: string;
    start_at: string;
    suppress_email?: boolean;
    suppress_notifications?: boolean;
    tax_config?: any;
    theme?: string;
    ticket_types?: any[];
    timezone: string;
    tint_color?: string;
    visibility?: string;
    waitlist_status?: string;
}
export interface EventLoadMatch {
    event_id: string;
}
export interface EventCreateData {
    can_register_for_multiple_tickets?: boolean;
    confirmation_email_md?: string;
    cover_url?: string;
    create_meeting?: string;
    declined_email_md?: string;
    description_md?: string;
    end_at?: string;
    event_id: string;
    feedback_email: Record<string, any>;
    font?: any;
    geo_address_json?: any;
    id: string;
    location_visibility?: string;
    max_capacity?: number | null;
    meeting_url?: string;
    name: string;
    name_requirement?: string;
    pending_approval_email_md?: string;
    phone_number_requirement?: any;
    registration_open?: boolean;
    registration_questions?: any[];
    reminders_disabled?: boolean;
    show_guest_list?: boolean;
    slug?: string;
    start_at: string;
    suppress_email?: boolean;
    suppress_notifications?: boolean;
    tax_config?: any;
    theme?: string;
    ticket_types?: any[];
    timezone: string;
    tint_color?: string;
    visibility?: string;
    waitlist_status?: string;
}
export interface EventUpdateData {
    can_register_for_multiple_tickets?: boolean;
    confirmation_email_md?: string;
    cover_url?: string;
    create_meeting?: string;
    declined_email_md?: string;
    description_md?: string;
    end_at?: string;
    event_id?: string;
    feedback_email?: Record<string, any>;
    font?: any;
    geo_address_json?: any;
    id?: string;
    location_visibility?: string;
    max_capacity?: number | null;
    meeting_url?: string;
    name?: string;
    name_requirement?: string;
    pending_approval_email_md?: string;
    phone_number_requirement?: any;
    registration_open?: boolean;
    registration_questions?: any[];
    reminders_disabled?: boolean;
    show_guest_list?: boolean;
    slug?: string;
    start_at?: string;
    suppress_email?: boolean;
    suppress_notifications?: boolean;
    tax_config?: any;
    theme?: string;
    ticket_types?: any[];
    timezone?: string;
    tint_color?: string;
    visibility?: string;
    waitlist_status?: string;
}
export interface EventRemoveMatch {
    can_register_for_multiple_tickets?: boolean;
    confirmation_email_md?: string;
    cover_url?: string;
    create_meeting?: string;
    declined_email_md?: string;
    description_md?: string;
    end_at?: string;
    event_id?: string;
    feedback_email?: Record<string, any>;
    font?: any;
    geo_address_json?: any;
    id: string;
    location_visibility?: string;
    max_capacity?: number | null;
    meeting_url?: string;
    name?: string;
    name_requirement?: string;
    pending_approval_email_md?: string;
    phone_number_requirement?: any;
    registration_open?: boolean;
    registration_questions?: any[];
    reminders_disabled?: boolean;
    show_guest_list?: boolean;
    slug?: string;
    start_at?: string;
    suppress_email?: boolean;
    suppress_notifications?: boolean;
    tax_config?: any;
    theme?: string;
    ticket_types?: any[];
    timezone?: string;
    tint_color?: string;
    visibility?: string;
    waitlist_status?: string;
}
export interface EventBlast {
    blast_id: string;
    can_edit: boolean;
    can_reschedule: boolean;
    content_md: string;
    email_open_count: number;
    event_id: string;
    id: string;
    recipient_count: number;
    recipient_groups: any[];
    scheduled_for: string;
    sender: Record<string, any>;
    sent_at: any;
    status: string;
    subject: string | null;
}
export interface EventBlastLoadMatch {
    blast_id: string;
}
export interface EventBlastListMatch {
    event_id: string;
}
export interface EventBlastCreateData {
    blast_id: string;
    can_edit: boolean;
    can_reschedule: boolean;
    content_md: string;
    email_open_count: number;
    event_id: string;
    id: string;
    recipient_count: number;
    recipient_groups: any[];
    scheduled_for: string;
    sender: Record<string, any>;
    sent_at: any;
    status: string;
    subject: string | null;
}
export interface EventBlastUpdateData {
    blast_id?: string;
    can_edit?: boolean;
    can_reschedule?: boolean;
    content_md?: string;
    email_open_count?: number;
    event_id?: string;
    id?: string;
    recipient_count?: number;
    recipient_groups?: any[];
    scheduled_for?: string;
    sender?: Record<string, any>;
    sent_at?: any;
    status?: string;
    subject?: string | null;
}
export interface EventBlastRemoveMatch {
    blast_id?: string;
    can_edit?: boolean;
    can_reschedule?: boolean;
    content_md?: string;
    email_open_count?: number;
    event_id?: string;
    id: string;
    recipient_count?: number;
    recipient_groups?: any[];
    scheduled_for?: string;
    sender?: Record<string, any>;
    sent_at?: any;
    status?: string;
    subject?: string | null;
}
export interface EventCancelRequest {
    cancellation_token: string;
    event_id: string;
    guest_count: number;
    is_paid: boolean;
}
export interface EventCancelRequestCreateData {
    cancellation_token: string;
    event_id: string;
    guest_count: number;
    is_paid: boolean;
}
export interface EventCoupon {
    cents_off: number | null;
    code: string;
    currency: any;
    discount: any;
    event_id: string;
    event_ticket_type_id?: string | null;
    id: string;
    percent_off: number | null;
    remaining_count: number;
    valid_end_at: any;
    valid_start_at: any;
}
export interface EventCouponListMatch {
    event_id: string;
    pagination_cursor?: string;
    pagination_limit?: number;
}
export interface EventCouponCreateData {
    cents_off: number | null;
    code: string;
    currency: any;
    discount: any;
    event_id: string;
    event_ticket_type_id?: string | null;
    id: string;
    percent_off: number | null;
    remaining_count: number;
    valid_end_at: any;
    valid_start_at: any;
}
export interface EventCouponUpdateData {
    cents_off?: number | null;
    code?: string;
    currency?: any;
    discount?: any;
    event_id?: string;
    event_ticket_type_id?: string | null;
    id?: string;
    percent_off?: number | null;
    remaining_count?: number;
    valid_end_at?: any;
    valid_start_at?: any;
}
export interface EventTag {
    color?: any;
    id: string;
    name: string;
    tag_id: string;
}
export interface EventTagListMatch {
    color?: any;
    id?: string;
    name?: string;
    tag_id?: string;
}
export interface EventTagCreateData {
    color?: any;
    id: string;
    name: string;
    tag_id: string;
}
export interface EventTagUpdateData {
    color?: any;
    id?: string;
    name?: string;
    tag_id?: string;
}
export interface EventTagRemoveMatch {
    color?: any;
    id: string;
    name?: string;
    tag_id?: string;
}
export interface EventTagAssignment {
    applied_count: number;
    event_ids: any[];
    skipped_count: number;
    tag: string;
}
export interface EventTagAssignmentCreateData {
    applied_count: number;
    event_ids: any[];
    skipped_count: number;
    tag: string;
}
export interface EventTagAssignmentRemoveMatch {
    applied_count?: number;
    event_ids?: any[];
    skipped_count?: number;
    tag?: string;
}
export interface Guest {
    approval_status: string;
    attribution_params: any;
    check_in_qr_code: string;
    eth_address: any;
    event_id: string;
    event_ticket_orders: any[];
    event_tickets: any[];
    guest_id: string;
    guests: any[];
    id: string;
    invited_at: any;
    joined_at: any;
    message?: any;
    phone_number: string | null;
    registered_at: any;
    registration_answers: any;
    send_email?: boolean | null;
    should_refund?: boolean;
    skipped: any[];
    solana_address: any;
    status: string;
    ticket?: any;
    tickets?: any;
    user_email: string;
    user_first_name: string | null;
    user_id: string;
    user_last_name: string | null;
    user_name: string | null;
    utm_source: string | null;
}
export interface GuestLoadMatch {
    event_id: string;
    id: string;
}
export interface GuestListMatch {
    approval_status?: string;
    event_id: string;
    pagination_cursor?: string;
    pagination_limit?: number;
    sort_column?: string;
    sort_direction?: string;
}
export interface GuestCreateData {
    approval_status: string;
    attribution_params: any;
    check_in_qr_code: string;
    eth_address: any;
    event_id: string;
    event_ticket_orders: any[];
    event_tickets: any[];
    guest_id: string;
    guests: any[];
    id: string;
    invited_at: any;
    joined_at: any;
    message?: any;
    phone_number: string | null;
    registered_at: any;
    registration_answers: any;
    send_email?: boolean | null;
    should_refund?: boolean;
    skipped: any[];
    solana_address: any;
    status: string;
    ticket?: any;
    tickets?: any;
    user_email: string;
    user_first_name: string | null;
    user_id: string;
    user_last_name: string | null;
    user_name: string | null;
    utm_source: string | null;
}
export interface GuestUpdateData {
    approval_status?: string;
    attribution_params?: any;
    check_in_qr_code?: string;
    eth_address?: any;
    event_id?: string;
    event_ticket_orders?: any[];
    event_tickets?: any[];
    guest_id?: string;
    guests?: any[];
    id?: string;
    invited_at?: any;
    joined_at?: any;
    message?: any;
    phone_number?: string | null;
    registered_at?: any;
    registration_answers?: any;
    send_email?: boolean | null;
    should_refund?: boolean;
    skipped?: any[];
    solana_address?: any;
    status?: string;
    ticket?: any;
    tickets?: any;
    user_email?: string;
    user_first_name?: string | null;
    user_id?: string;
    user_last_name?: string | null;
    user_name?: string | null;
    utm_source?: string | null;
}
export interface GuestInvite {
    event_id: string;
    guests: any[];
    message?: any;
    skipped: any[];
}
export interface GuestInviteCreateData {
    event_id: string;
    guests: any[];
    message?: any;
    skipped: any[];
}
export interface GuestTicket {
    event_id: string;
    guest_id: string;
    refunds: any[];
    send_email?: boolean | null;
    should_refund?: boolean | null;
    ticket_ids_to_remove?: any[];
    tickets_to_add?: any[];
}
export interface GuestTicketUpdateData {
    event_id?: string;
    guest_id?: string;
    refunds?: any[];
    send_email?: boolean | null;
    should_refund?: boolean | null;
    ticket_ids_to_remove?: any[];
    tickets_to_add?: any[];
}
export interface Host {
    access_level?: any;
    email: string;
    event_id: string;
    is_visible?: boolean;
    name?: string;
}
export interface HostCreateData {
    access_level?: any;
    email: string;
    event_id: string;
    is_visible?: boolean;
    name?: string;
}
export interface HostUpdateData {
    access_level?: any;
    email?: string;
    event_id?: string;
    is_visible?: boolean;
    name?: string;
}
export interface HostRemoveMatch {
    access_level?: any;
    email?: string;
    event_id?: string;
    is_visible?: boolean;
    name?: string;
}
export interface ImageUpload {
    content_type?: any;
    file_url: string;
    upload_url: string;
}
export interface ImageUploadCreateData {
    content_type?: any;
    file_url: string;
    upload_url: string;
}
export interface Member {
    email: string;
    membership_id: string;
    membership_tier_id: string;
    registration_answers?: any[];
    skip_payment?: boolean;
    status: string;
    user_id: string;
}
export interface MemberCreateData {
    email: string;
    membership_id: string;
    membership_tier_id: string;
    registration_answers?: any[];
    skip_payment?: boolean;
    status: string;
    user_id: string;
}
export interface MemberUpdateData {
    email?: string;
    membership_id?: string;
    membership_tier_id?: string;
    registration_answers?: any[];
    skip_payment?: boolean;
    status?: string;
    user_id?: string;
}
export interface MembershipTier {
    access_info: any;
    description: string | null;
    id: string;
    is_hidden: boolean;
    name: string;
    registration_questions: any[];
    tint_color: string;
}
export interface MembershipTierListMatch {
    pagination_cursor?: string;
    pagination_limit?: number;
}
export interface OrganizationAdmin {
    api_id: string;
    avatar_url: string;
    email: string;
    first_name: string | null;
    id: string;
    last_name: string | null;
    name: string | null;
}
export interface OrganizationAdminListMatch {
    api_id?: string;
    avatar_url?: string;
    email?: string;
    first_name?: string | null;
    id?: string;
    last_name?: string | null;
    name?: string | null;
}
export interface OrganizationCalendar {
    avatar_url: string | null;
    coordinate: any;
    cover_image_url: string | null;
    description: string | null;
    id: string;
    instagram_handle: string | null;
    is_personal: boolean;
    launch_status: string;
    linkedin_handle: string | null;
    location: any;
    name: string;
    slug: string | null;
    social_image_url: string | null;
    tiktok_handle: string | null;
    tint_color: any;
    twitter_handle: string | null;
    url: string;
    website: string | null;
    youtube_handle: string | null;
}
export interface OrganizationCalendarListMatch {
    pagination_cursor?: string;
    pagination_limit?: number;
}
export interface OrganizationCalendarCreateData {
    avatar_url: string | null;
    coordinate: any;
    cover_image_url: string | null;
    description: string | null;
    id: string;
    instagram_handle: string | null;
    is_personal: boolean;
    launch_status: string;
    linkedin_handle: string | null;
    location: any;
    name: string;
    slug: string | null;
    social_image_url: string | null;
    tiktok_handle: string | null;
    tint_color: any;
    twitter_handle: string | null;
    url: string;
    website: string | null;
    youtube_handle: string | null;
}
export interface OrganizationEvent {
    api_id: string;
    calendar_api_id: string;
    calendar_id: string;
    can_register_for_multiple_tickets: boolean;
    coordinate: any;
    cover_url: string;
    created_at: string;
    display_price: any;
    duration_interval: string;
    end_at: string;
    feedback_email: Record<string, any>;
    geo_address_json: any;
    geo_latitude: string | null;
    geo_longitude: string | null;
    id: string;
    location_type: string;
    location_visibility: string;
    managing_calendars: any[];
    max_capacity: number | null;
    meeting_url: string | null;
    name: string;
    platform: string;
    registration_open: boolean;
    registration_questions?: any[];
    require_approval: boolean;
    spots_remaining: number | null;
    start_at: string;
    timezone: string;
    url: string;
    user_api_id: string;
    user_id: string;
    visibility: string;
    waitlist_status: string;
    zoom_meeting_url: string | null;
}
export interface OrganizationEventListMatch {
    after?: string;
    before?: string;
    pagination_cursor?: string;
    pagination_limit?: number;
    sort_direction?: string;
}
export interface OrganizationEventTransfer {
    calendar_id: string;
    event_id: string;
}
export interface OrganizationEventTransferCreateData {
    calendar_id: string;
    event_id: string;
}
export interface Place {
    coordinate: any;
    full_address: string | null;
    name: string | null;
    place_id: string;
}
export interface PlaceListMatch {
    query: string;
}
export interface TicketType {
    cents?: any;
    currency?: string | null;
    description?: string;
    event_id: string;
    event_ticket_type_id: string;
    id: string;
    is_flexible?: boolean;
    is_hidden?: boolean;
    max_capacity?: number | null;
    min_cents?: any;
    name: string;
    require_approval?: boolean;
    type: string;
    valid_end_at?: any;
    valid_start_at?: any;
}
export interface TicketTypeLoadMatch {
    event_ticket_type_id: string;
}
export interface TicketTypeListMatch {
    event_id: string;
    include_hidden?: string;
}
export interface TicketTypeCreateData {
    cents?: any;
    currency?: string | null;
    description?: string;
    event_id: string;
    event_ticket_type_id: string;
    id: string;
    is_flexible?: boolean;
    is_hidden?: boolean;
    max_capacity?: number | null;
    min_cents?: any;
    name: string;
    require_approval?: boolean;
    type: string;
    valid_end_at?: any;
    valid_start_at?: any;
}
export interface TicketTypeUpdateData {
    cents?: any;
    currency?: string | null;
    description?: string;
    event_id?: string;
    event_ticket_type_id?: string;
    id?: string;
    is_flexible?: boolean;
    is_hidden?: boolean;
    max_capacity?: number | null;
    min_cents?: any;
    name?: string;
    require_approval?: boolean;
    type?: string;
    valid_end_at?: any;
    valid_start_at?: any;
}
export interface TicketTypeRemoveMatch {
    cents?: any;
    currency?: string | null;
    description?: string;
    event_id?: string;
    event_ticket_type_id?: string;
    id: string;
    is_flexible?: boolean;
    is_hidden?: boolean;
    max_capacity?: number | null;
    min_cents?: any;
    name?: string;
    require_approval?: boolean;
    type?: string;
    valid_end_at?: any;
    valid_start_at?: any;
}
export interface User {
    avatar_url: string;
    email: string;
    first_name: string | null;
    id: string;
    last_name: string | null;
    name: string | null;
}
export interface UserLoadMatch {
    avatar_url?: string;
    email?: string;
    first_name?: string | null;
    id: string;
    last_name?: string | null;
    name?: string | null;
}
export interface Webhook {
    created_at: string;
    event_types: any[];
    id: string;
    secret: string;
    status: string;
    url: string;
}
export interface WebhookLoadMatch {
    id: string;
}
export interface WebhookListMatch {
    pagination_cursor?: string;
    pagination_limit?: number;
}
export interface WebhookCreateData {
    created_at: string;
    event_types: any[];
    id: string;
    secret: string;
    status: string;
    url: string;
}
export interface WebhookUpdateData {
    created_at?: string;
    event_types?: any[];
    id?: string;
    secret?: string;
    status?: string;
    url?: string;
}
export interface WebhookRemoveMatch {
    created_at?: string;
    event_types?: any[];
    id: string;
    secret?: string;
    status?: string;
    url?: string;
}
