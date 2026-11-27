-- Typed models for the Luma SDK (LuaLS annotations).
--
-- GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
-- params (op.<name>.points[].g.params[]). Field/param types come from the
-- canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
-- @voxgig/apidef VALID_CANON). Annotations only — no runtime effect. Do not
-- edit by hand.

---@class ApiKey
---@field acting_user any
---@field calendar any
---@field created_at string
---@field id string
---@field last_used_at any
---@field masked_key string
---@field name string|nil
---@field scope any

---@class ApiKeyLoadMatch
---@field acting_user? any
---@field calendar? any
---@field created_at? string
---@field id string
---@field last_used_at? any
---@field masked_key? string
---@field name? string|nil
---@field scope? any

---@class Calendar
---@field avatar_url string|nil
---@field calendar_id string
---@field coordinate any
---@field cover_image_url string|nil
---@field description string|nil
---@field event_defaults table
---@field id string
---@field instagram_handle string|nil
---@field is_personal boolean
---@field launch_status string
---@field linkedin_handle string|nil
---@field location any
---@field name string
---@field slug string|nil
---@field social_image_url string|nil
---@field tiktok_handle string|nil
---@field tint_color any
---@field twitter_handle string|nil
---@field url string
---@field website string|nil
---@field youtube_handle string|nil

---@class CalendarLoadMatch
---@field avatar_url? string|nil
---@field calendar_id? string
---@field coordinate? any
---@field cover_image_url? string|nil
---@field description? string|nil
---@field event_defaults? table
---@field id string
---@field instagram_handle? string|nil
---@field is_personal? boolean
---@field launch_status? string
---@field linkedin_handle? string|nil
---@field location? any
---@field name? string
---@field slug? string|nil
---@field social_image_url? string|nil
---@field tiktok_handle? string|nil
---@field tint_color? any
---@field twitter_handle? string|nil
---@field url? string
---@field website? string|nil
---@field youtube_handle? string|nil

---@class CalendarUpdateData
---@field avatar_url? string|nil
---@field calendar_id? string
---@field description? string|nil
---@field event_defaults? table
---@field instagram_handle? string|nil
---@field launch_status? string
---@field linkedin_handle? string|nil
---@field location? any
---@field name? string
---@field slug? string|nil
---@field tiktok_handle? string|nil
---@field tint_color? any
---@field twitter_handle? string|nil
---@field website? string|nil
---@field youtube_handle? string|nil

---@class CalendarAdmin
---@field avatar_url string
---@field email string
---@field emails table
---@field entries table
---@field first_name string|nil
---@field id string
---@field last_name string|nil
---@field name string|nil

---@class CalendarAdminListMatch
---@field avatar_url? string
---@field email? string
---@field emails? table
---@field entries? table
---@field first_name? string|nil
---@field id? string
---@field last_name? string|nil
---@field name? string|nil

---@class CalendarAdminCreateData
---@field emails table

---@class CalendarCoupon
---@field cents_off number|nil
---@field code string
---@field currency any
---@field discount any
---@field event_ticket_type_id? string|nil
---@field id string
---@field percent_off number|nil
---@field remaining_count number
---@field valid_end_at any
---@field valid_start_at any

---@class CalendarCouponListMatch
---@field pagination_cursor? string
---@field pagination_limit? number

---@class CalendarCouponCreateData
---@field code string
---@field discount any
---@field remaining_count? number
---@field valid_end_at? any
---@field valid_start_at? any

---@class CalendarCouponUpdateData
---@field code? string
---@field remaining_count? number
---@field valid_end_at? any
---@field valid_start_at? any

---@class CalendarEvent
---@field id string
---@field status string
---@field submitted_by any
---@field tags table

---@class CalendarEventLoadMatch
---@field event_api_id? string
---@field event_id? string
---@field platform? string
---@field url? string

---@class CalendarEventListMatch
---@field access? table
---@field after? string
---@field before? string
---@field pagination_cursor? string
---@field pagination_limit? number
---@field platform? table
---@field sort_column? string
---@field sort_direction? string
---@field status? string

---@class CalendarEventCreateData
---@field duration_interval? any
---@field event_api_id? any
---@field event_id? any
---@field geo_address_json? any
---@field host? any
---@field name? any
---@field platform? any
---@field start_at? any
---@field submission_mode? any
---@field timezone? any
---@field url? any

---@class CalendarEventApproval
---@field calendar_event_id string

---@class CalendarEventApprovalCreateData
---@field calendar_event_id string

---@class CalendarEventRejection
---@field calendar_event_id string
---@field message? string
---@field notify_submitter? boolean

---@class CalendarEventRejectionCreateData
---@field calendar_event_id string
---@field message? string
---@field notify_submitter? boolean

---@class Contact
---@field avatar_url string
---@field contacts table
---@field created_at string
---@field email string
---@field event_approved_count number
---@field event_checked_in_count number
---@field first_name string|nil
---@field id string
---@field last_name string|nil
---@field membership any
---@field name string|nil
---@field revenue_usd_cents number
---@field tags? any
---@field user_id string

---@class ContactListMatch
---@field calendar_membership_tier_id? string|nil
---@field membership_status? any
---@field pagination_cursor? string
---@field pagination_limit? number
---@field query? string|nil
---@field sort_column? string
---@field sort_direction? string
---@field tag? any

---@class ContactCreateData
---@field contacts table
---@field tags? any

---@class ContactRemoveMatch
---@field avatar_url? string
---@field contacts? table
---@field created_at? string
---@field email? string
---@field event_approved_count? number
---@field event_checked_in_count? number
---@field first_name? string|nil
---@field id string
---@field last_name? string|nil
---@field membership? any
---@field name? string|nil
---@field revenue_usd_cents? number
---@field tags? any
---@field user_id? string

---@class ContactBlock
---@field contact_id? string
---@field email? string

---@class ContactBlockCreateData
---@field contact_id? string
---@field email? string

---@class ContactRestore
---@field contact_id? string
---@field email? string

---@class ContactRestoreCreateData
---@field contact_id? string
---@field email? string

---@class ContactTag
---@field color? any
---@field id string
---@field name string
---@field tag_id string

---@class ContactTagListMatch
---@field color? any
---@field id? string
---@field name? string
---@field tag_id? string

---@class ContactTagCreateData
---@field color? any
---@field name string

---@class ContactTagUpdateData
---@field color? any
---@field name? string
---@field tag_id? string

---@class ContactTagRemoveMatch
---@field color? any
---@field id string
---@field name? string
---@field tag_id? string

---@class ContactTagAssignment
---@field applied_count number
---@field emails? table
---@field skipped_count number
---@field tag string
---@field user_ids? table

---@class ContactTagAssignmentCreateData
---@field emails? table
---@field tag string
---@field user_ids? table

---@class ContactTagAssignmentRemoveMatch
---@field applied_count? number
---@field emails? table
---@field skipped_count? number
---@field tag? string
---@field user_ids? table

---@class CoverImage
---@field colors any
---@field description string|nil
---@field id string
---@field image_url string
---@field tags table

---@class CoverImageListMatch
---@field pagination_cursor? string
---@field pagination_limit? number
---@field query string

---@class EntityLookup

---@class EntityLookupLoadMatch
---@field slug string

---@class Event
---@field can_register_for_multiple_tickets? boolean
---@field confirmation_email_md? string
---@field cover_url? string
---@field create_meeting? string
---@field declined_email_md? string
---@field description_md? string
---@field end_at? string
---@field event_id string
---@field feedback_email? table
---@field font? any
---@field geo_address_json? any
---@field id string
---@field location_visibility? string
---@field max_capacity? number|nil
---@field meeting_owner_email? string
---@field meeting_url? string
---@field name string
---@field name_requirement? string
---@field pending_approval_email_md? string
---@field phone_number_requirement? any
---@field registration_open? boolean
---@field registration_questions? table
---@field reminders_disabled? boolean
---@field show_guest_list? boolean
---@field slug? string
---@field start_at string
---@field suppress_email? boolean
---@field suppress_notifications? boolean
---@field tax_config? any
---@field theme? string
---@field ticket_types? table
---@field timezone string
---@field tint_color? string
---@field visibility? string
---@field waitlist_status? string

---@class EventLoadMatch
---@field event_id string

---@class EventCreateData
---@field can_register_for_multiple_tickets? boolean
---@field confirmation_email_md? string
---@field cover_url? string
---@field create_meeting? string
---@field declined_email_md? string
---@field description_md? string
---@field end_at? string
---@field feedback_email? table
---@field font? any
---@field geo_address_json? any
---@field location_visibility? string
---@field max_capacity? number|nil
---@field meeting_owner_email? string
---@field meeting_url? string
---@field name string
---@field name_requirement? string
---@field pending_approval_email_md? string
---@field phone_number_requirement? any
---@field registration_open? boolean
---@field registration_questions? table
---@field reminders_disabled? boolean
---@field show_guest_list? boolean
---@field slug? string
---@field start_at string
---@field theme? string
---@field ticket_types? table
---@field timezone string
---@field tint_color? string
---@field visibility? string
---@field waitlist_status? string

---@class EventUpdateData
---@field can_register_for_multiple_tickets? boolean
---@field confirmation_email_md? string
---@field cover_url? string
---@field create_meeting? string
---@field declined_email_md? string
---@field description_md? string
---@field end_at? string
---@field event_id? string
---@field feedback_email? table
---@field font? any
---@field geo_address_json? any
---@field location_visibility? string
---@field max_capacity? number|nil
---@field meeting_owner_email? string
---@field meeting_url? string
---@field name? string
---@field name_requirement? string
---@field pending_approval_email_md? string
---@field phone_number_requirement? any
---@field registration_open? boolean
---@field registration_questions? table
---@field reminders_disabled? boolean
---@field show_guest_list? boolean
---@field slug? string
---@field start_at? string
---@field suppress_email? boolean
---@field suppress_notifications? boolean
---@field tax_config? any
---@field theme? string
---@field timezone? string
---@field tint_color? string
---@field visibility? string
---@field waitlist_status? string

---@class EventRemoveMatch
---@field can_register_for_multiple_tickets? boolean
---@field confirmation_email_md? string
---@field cover_url? string
---@field create_meeting? string
---@field declined_email_md? string
---@field description_md? string
---@field end_at? string
---@field event_id? string
---@field feedback_email? table
---@field font? any
---@field geo_address_json? any
---@field id string
---@field location_visibility? string
---@field max_capacity? number|nil
---@field meeting_owner_email? string
---@field meeting_url? string
---@field name? string
---@field name_requirement? string
---@field pending_approval_email_md? string
---@field phone_number_requirement? any
---@field registration_open? boolean
---@field registration_questions? table
---@field reminders_disabled? boolean
---@field show_guest_list? boolean
---@field slug? string
---@field start_at? string
---@field suppress_email? boolean
---@field suppress_notifications? boolean
---@field tax_config? any
---@field theme? string
---@field ticket_types? table
---@field timezone? string
---@field tint_color? string
---@field visibility? string
---@field waitlist_status? string

---@class EventBlast
---@field blast_id string
---@field can_edit boolean
---@field can_reschedule boolean
---@field content_md string
---@field email_open_count number
---@field event_id string
---@field id string
---@field recipient_count number
---@field recipient_groups table
---@field scheduled_for string
---@field sender table
---@field sent_at any
---@field status string
---@field subject string|nil

---@class EventBlastLoadMatch
---@field blast_id string

---@class EventBlastListMatch
---@field event_id string

---@class EventBlastCreateData
---@field content_md string
---@field event_id string
---@field recipient_groups? table
---@field scheduled_for? string
---@field subject? string|nil

---@class EventBlastUpdateData
---@field blast_id? string
---@field content_md? string
---@field recipient_groups? table
---@field scheduled_for? string
---@field subject? string|nil

---@class EventBlastRemoveMatch
---@field blast_id? string
---@field can_edit? boolean
---@field can_reschedule? boolean
---@field content_md? string
---@field email_open_count? number
---@field event_id? string
---@field id string
---@field recipient_count? number
---@field recipient_groups? table
---@field scheduled_for? string
---@field sender? table
---@field sent_at? any
---@field status? string
---@field subject? string|nil

---@class EventCancelRequest
---@field cancellation_token string
---@field event_id string
---@field guest_count number
---@field is_paid boolean

---@class EventCancelRequestCreateData
---@field event_id string

---@class EventCoupon
---@field cents_off number|nil
---@field code string
---@field currency any
---@field discount any
---@field event_id string
---@field event_ticket_type_id? string|nil
---@field id string
---@field percent_off number|nil
---@field remaining_count number
---@field valid_end_at any
---@field valid_start_at any

---@class EventCouponListMatch
---@field event_id string
---@field pagination_cursor? string
---@field pagination_limit? number

---@class EventCouponCreateData
---@field code string
---@field discount any
---@field event_id string
---@field event_ticket_type_id? string|nil
---@field remaining_count? number
---@field valid_end_at? any
---@field valid_start_at? any

---@class EventCouponUpdateData
---@field code? string
---@field event_id? string
---@field remaining_count? number
---@field valid_end_at? any
---@field valid_start_at? any

---@class EventTag
---@field color? any
---@field id string
---@field name string
---@field tag_id string

---@class EventTagListMatch
---@field color? any
---@field id? string
---@field name? string
---@field tag_id? string

---@class EventTagCreateData
---@field color? any
---@field name string

---@class EventTagUpdateData
---@field color? any
---@field name? string
---@field tag_id? string

---@class EventTagRemoveMatch
---@field color? any
---@field id string
---@field name? string
---@field tag_id? string

---@class EventTagAssignment
---@field applied_count number
---@field event_ids table
---@field skipped_count number
---@field tag string

---@class EventTagAssignmentCreateData
---@field event_ids table
---@field tag string

---@class EventTagAssignmentRemoveMatch
---@field applied_count? number
---@field event_ids? table
---@field skipped_count? number
---@field tag? string

---@class Guest
---@field approval_status string
---@field attribution_params any
---@field check_in_qr_code string
---@field eth_address any
---@field event_id string
---@field event_ticket_orders table
---@field event_tickets table
---@field guest_id string
---@field guests table
---@field id string
---@field invited_at any
---@field is_ticket_key_invalidated boolean
---@field joined_at any
---@field message? any
---@field phone_number string|nil
---@field registered_at any
---@field registration_answers any
---@field send_email? boolean|nil
---@field should_refund? boolean
---@field skipped table
---@field solana_address any
---@field status string
---@field ticket? any
---@field tickets? any
---@field user_email string
---@field user_first_name string|nil
---@field user_id string
---@field user_last_name string|nil
---@field user_name string|nil
---@field utm_source string|nil

---@class GuestLoadMatch
---@field event_id string
---@field id string

---@class GuestListMatch
---@field approval_status? string
---@field event_id string
---@field pagination_cursor? string
---@field pagination_limit? number
---@field sort_column? string
---@field sort_direction? string

---@class GuestCreateData
---@field approval_status? string
---@field event_id string
---@field guests table
---@field send_email? boolean|nil
---@field ticket? any
---@field tickets? any

---@class GuestUpdateData
---@field event_id? string
---@field guest_id? string
---@field message? any
---@field send_email? boolean|nil
---@field should_refund? boolean
---@field status? string

---@class GuestInvite
---@field event_id string
---@field guests table
---@field message? any
---@field skipped table

---@class GuestInviteCreateData
---@field event_id string
---@field guests table
---@field message? any

---@class GuestTicket
---@field event_id string
---@field guest_id string
---@field refunds table
---@field send_email? boolean|nil
---@field should_refund? boolean|nil
---@field ticket_ids_to_remove? table
---@field tickets_to_add? table

---@class GuestTicketUpdateData
---@field event_id? string
---@field guest_id? string
---@field send_email? boolean|nil
---@field should_refund? boolean|nil
---@field ticket_ids_to_remove? table
---@field tickets_to_add? table

---@class Host
---@field access_level? any
---@field email string
---@field event_id string
---@field is_visible? boolean
---@field name? string

---@class HostCreateData
---@field access_level? any
---@field email string
---@field event_id string
---@field is_visible? boolean
---@field name? string

---@class HostUpdateData
---@field access_level? any
---@field email? string
---@field event_id? string
---@field is_visible? boolean

---@class HostRemoveMatch
---@field access_level? any
---@field email? string
---@field event_id? string
---@field is_visible? boolean
---@field name? string

---@class ImageUpload
---@field content_type? any
---@field file_url string
---@field upload_url string

---@class ImageUploadCreateData
---@field content_type? any

---@class Member
---@field email string
---@field membership_id string
---@field membership_tier_id string
---@field registration_answers? table
---@field skip_payment? boolean
---@field status string
---@field user_id string

---@class MemberCreateData
---@field email string
---@field membership_tier_id string
---@field registration_answers? table
---@field skip_payment? boolean

---@class MemberUpdateData
---@field status? string
---@field user_id? string

---@class MembershipTier
---@field access_info any
---@field description string|nil
---@field id string
---@field is_hidden boolean
---@field name string
---@field registration_questions table
---@field tint_color string

---@class MembershipTierListMatch
---@field pagination_cursor? string
---@field pagination_limit? number

---@class OrganizationAdmin
---@field api_id string
---@field avatar_url string
---@field email string
---@field first_name string|nil
---@field id string
---@field last_name string|nil
---@field name string|nil

---@class OrganizationAdminListMatch
---@field api_id? string
---@field avatar_url? string
---@field email? string
---@field first_name? string|nil
---@field id? string
---@field last_name? string|nil
---@field name? string|nil

---@class OrganizationCalendar
---@field avatar_url string|nil
---@field coordinate any
---@field cover_image_url string|nil
---@field description string|nil
---@field id string
---@field instagram_handle string|nil
---@field is_personal boolean
---@field launch_status string
---@field linkedin_handle string|nil
---@field location any
---@field name string
---@field slug string|nil
---@field social_image_url string|nil
---@field tiktok_handle string|nil
---@field tint_color any
---@field twitter_handle string|nil
---@field url string
---@field website string|nil
---@field youtube_handle string|nil

---@class OrganizationCalendarListMatch
---@field pagination_cursor? string
---@field pagination_limit? number

---@class OrganizationCalendarCreateData
---@field avatar_url? string|nil
---@field description? string|nil
---@field instagram_handle? string|nil
---@field launch_status? string
---@field linkedin_handle? string|nil
---@field location? any
---@field name string
---@field slug? string|nil
---@field tiktok_handle? string|nil
---@field tint_color? any
---@field twitter_handle? string|nil
---@field website? string|nil
---@field youtube_handle? string|nil

---@class OrganizationEvent
---@field api_id string
---@field calendar_api_id string
---@field calendar_id string
---@field can_register_for_multiple_tickets boolean
---@field coordinate any
---@field cover_url string
---@field created_at string
---@field created_by_api_key_id string|nil
---@field display_price any
---@field duration_interval string
---@field end_at string
---@field feedback_email table
---@field geo_address_json any
---@field geo_latitude string|nil
---@field geo_longitude string|nil
---@field id string
---@field location_type string
---@field location_visibility string
---@field managing_calendars table
---@field max_capacity number|nil
---@field meeting_url string|nil
---@field name string
---@field platform string
---@field registration_open boolean
---@field registration_questions? table
---@field require_approval boolean
---@field spots_remaining number|nil
---@field start_at string
---@field timezone string
---@field url string
---@field user_api_id string|nil
---@field user_id string|nil
---@field visibility string
---@field waitlist_status string
---@field zoom_meeting_url string|nil

---@class OrganizationEventListMatch
---@field after? string
---@field before? string
---@field pagination_cursor? string
---@field pagination_limit? number
---@field sort_direction? string

---@class OrganizationEventTransfer
---@field calendar_id string
---@field event_id string

---@class OrganizationEventTransferCreateData
---@field calendar_id string
---@field event_id string

---@class Place
---@field coordinate any
---@field full_address string|nil
---@field name string|nil
---@field place_id string

---@class PlaceListMatch
---@field query string

---@class TicketType
---@field cents? any
---@field currency? string|nil
---@field description? string
---@field event_id string
---@field event_ticket_type_id string
---@field id string
---@field is_flexible? boolean
---@field is_hidden? boolean
---@field max_capacity? number|nil
---@field max_per_guest? number|nil
---@field min_cents? any
---@field name string
---@field require_approval? boolean
---@field tint_color? any
---@field type string
---@field valid_end_at? any
---@field valid_start_at? any

---@class TicketTypeLoadMatch
---@field event_ticket_type_id string

---@class TicketTypeListMatch
---@field event_id string
---@field include_hidden? string

---@class TicketTypeCreateData
---@field cents? any
---@field currency? string|nil
---@field description? string
---@field event_id string
---@field is_flexible? boolean
---@field is_hidden? boolean
---@field max_capacity? number|nil
---@field max_per_guest? number|nil
---@field min_cents? any
---@field name string
---@field require_approval? boolean
---@field tint_color? any
---@field type string
---@field valid_end_at? any
---@field valid_start_at? any

---@class TicketTypeUpdateData
---@field cents? any
---@field currency? string|nil
---@field description? string
---@field event_ticket_type_id? string
---@field is_flexible? boolean
---@field is_hidden? boolean
---@field max_capacity? number|nil
---@field max_per_guest? number|nil
---@field min_cents? any
---@field name? string
---@field require_approval? boolean
---@field tint_color? any
---@field type? string
---@field valid_end_at? any
---@field valid_start_at? any

---@class TicketTypeRemoveMatch
---@field cents? any
---@field currency? string|nil
---@field description? string
---@field event_id? string
---@field event_ticket_type_id? string
---@field id string
---@field is_flexible? boolean
---@field is_hidden? boolean
---@field max_capacity? number|nil
---@field max_per_guest? number|nil
---@field min_cents? any
---@field name? string
---@field require_approval? boolean
---@field tint_color? any
---@field type? string
---@field valid_end_at? any
---@field valid_start_at? any

---@class User
---@field avatar_url string
---@field email string
---@field first_name string|nil
---@field id string
---@field last_name string|nil
---@field name string|nil

---@class UserLoadMatch
---@field avatar_url? string
---@field email? string
---@field first_name? string|nil
---@field id string
---@field last_name? string|nil
---@field name? string|nil

---@class Webhook
---@field created_at string
---@field event_types table
---@field id string
---@field secret string
---@field status string
---@field url string

---@class WebhookLoadMatch
---@field id string

---@class WebhookListMatch
---@field pagination_cursor? string
---@field pagination_limit? number

---@class WebhookCreateData
---@field event_types table
---@field url string

---@class WebhookUpdateData
---@field event_types? table
---@field id? string
---@field status? string

---@class WebhookRemoveMatch
---@field created_at? string
---@field event_types? table
---@field id string
---@field secret? string
---@field status? string
---@field url? string

local M = {}

return M
