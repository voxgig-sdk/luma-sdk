// Typed models for the Luma SDK (JSDoc typedefs).
//
// GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
// params (op.<name>.points[].g.params[]). Field/param types come from the
// canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
// @voxgig/apidef VALID_CANON). Annotations only — no runtime effect. Do not
// edit by hand.

/**
 * @typedef {Object} Calendar
 * @property {string|null} avatar_url
 * @property {string} calendar_id
 * @property {*} coordinate
 * @property {string|null} cover_image_url
 * @property {string|null} description
 * @property {string} id
 * @property {string|null} instagram_handle
 * @property {boolean} is_personal
 * @property {string} launch_status
 * @property {string|null} linkedin_handle
 * @property {*} location
 * @property {string} name
 * @property {string|null} slug
 * @property {string|null} social_image_url
 * @property {string|null} tiktok_handle
 * @property {*} tint_color
 * @property {string|null} twitter_handle
 * @property {string} url
 * @property {string|null} website
 * @property {string|null} youtube_handle
 */

/**
 * @typedef {Object} CalendarLoadMatch
 * @property {string|null} [avatar_url]
 * @property {string} [calendar_id]
 * @property {*} [coordinate]
 * @property {string|null} [cover_image_url]
 * @property {string|null} [description]
 * @property {string} id
 * @property {string|null} [instagram_handle]
 * @property {boolean} [is_personal]
 * @property {string} [launch_status]
 * @property {string|null} [linkedin_handle]
 * @property {*} [location]
 * @property {string} [name]
 * @property {string|null} [slug]
 * @property {string|null} [social_image_url]
 * @property {string|null} [tiktok_handle]
 * @property {*} [tint_color]
 * @property {string|null} [twitter_handle]
 * @property {string} [url]
 * @property {string|null} [website]
 * @property {string|null} [youtube_handle]
 */

/**
 * @typedef {Object} CalendarUpdateData
 * @property {string|null} [avatar_url]
 * @property {string} [calendar_id]
 * @property {*} [coordinate]
 * @property {string|null} [cover_image_url]
 * @property {string|null} [description]
 * @property {string} [id]
 * @property {string|null} [instagram_handle]
 * @property {boolean} [is_personal]
 * @property {string} [launch_status]
 * @property {string|null} [linkedin_handle]
 * @property {*} [location]
 * @property {string} [name]
 * @property {string|null} [slug]
 * @property {string|null} [social_image_url]
 * @property {string|null} [tiktok_handle]
 * @property {*} [tint_color]
 * @property {string|null} [twitter_handle]
 * @property {string} [url]
 * @property {string|null} [website]
 * @property {string|null} [youtube_handle]
 */

/**
 * @typedef {Object} CalendarAdmin
 * @property {string} avatar_url
 * @property {string} email
 * @property {Array} emails
 * @property {Array} entries
 * @property {string|null} first_name
 * @property {string} id
 * @property {string|null} last_name
 * @property {string|null} name
 */

/**
 * @typedef {Object} CalendarAdminListMatch
 * @property {string} [avatar_url]
 * @property {string} [email]
 * @property {Array} [emails]
 * @property {Array} [entries]
 * @property {string|null} [first_name]
 * @property {string} [id]
 * @property {string|null} [last_name]
 * @property {string|null} [name]
 */

/**
 * @typedef {Object} CalendarAdminCreateData
 * @property {string} avatar_url
 * @property {string} email
 * @property {Array} emails
 * @property {Array} entries
 * @property {string|null} first_name
 * @property {string} id
 * @property {string|null} last_name
 * @property {string|null} name
 */

/**
 * @typedef {Object} CalendarCoupon
 * @property {number|null} cents_off
 * @property {string} code
 * @property {*} currency
 * @property {*} discount
 * @property {string|null} [event_ticket_type_id]
 * @property {string} id
 * @property {number|null} percent_off
 * @property {number} remaining_count
 * @property {*} valid_end_at
 * @property {*} valid_start_at
 */

/**
 * @typedef {Object} CalendarCouponListMatch
 * @property {string} [pagination_cursor]
 * @property {number} [pagination_limit]
 */

/**
 * @typedef {Object} CalendarCouponCreateData
 * @property {number|null} cents_off
 * @property {string} code
 * @property {*} currency
 * @property {*} discount
 * @property {string|null} [event_ticket_type_id]
 * @property {string} id
 * @property {number|null} percent_off
 * @property {number} remaining_count
 * @property {*} valid_end_at
 * @property {*} valid_start_at
 */

/**
 * @typedef {Object} CalendarCouponUpdateData
 * @property {number|null} [cents_off]
 * @property {string} [code]
 * @property {*} [currency]
 * @property {*} [discount]
 * @property {string|null} [event_ticket_type_id]
 * @property {string} [id]
 * @property {number|null} [percent_off]
 * @property {number} [remaining_count]
 * @property {*} [valid_end_at]
 * @property {*} [valid_start_at]
 */

/**
 * @typedef {Object} CalendarEvent
 * @property {string} id
 * @property {string} status
 * @property {*} submitted_by
 * @property {Array} tags
 */

/**
 * @typedef {Object} CalendarEventLoadMatch
 * @property {string} [event_api_id]
 * @property {string} [event_id]
 * @property {string} [platform]
 * @property {string} [url]
 */

/**
 * @typedef {Object} CalendarEventListMatch
 * @property {Array} [access]
 * @property {string} [after]
 * @property {string} [before]
 * @property {string} [pagination_cursor]
 * @property {number} [pagination_limit]
 * @property {Array} [platform]
 * @property {string} [sort_column]
 * @property {string} [sort_direction]
 * @property {string} [status]
 */

/**
 * @typedef {Object} CalendarEventCreateData
 * @property {string} id
 * @property {string} status
 * @property {*} submitted_by
 * @property {Array} tags
 */

/**
 * @typedef {Object} CalendarEventApproval
 * @property {string} calendar_event_id
 */

/**
 * @typedef {Object} CalendarEventApprovalCreateData
 * @property {string} calendar_event_id
 */

/**
 * @typedef {Object} CalendarEventRejection
 * @property {string} calendar_event_id
 * @property {string} [message]
 * @property {boolean} [notify_submitter]
 */

/**
 * @typedef {Object} CalendarEventRejectionCreateData
 * @property {string} calendar_event_id
 * @property {string} [message]
 * @property {boolean} [notify_submitter]
 */

/**
 * @typedef {Object} Contact
 * @property {string} avatar_url
 * @property {Array} contacts
 * @property {string} created_at
 * @property {string} email
 * @property {number} event_approved_count
 * @property {number} event_checked_in_count
 * @property {string|null} first_name
 * @property {string} id
 * @property {string|null} last_name
 * @property {*} membership
 * @property {string|null} name
 * @property {number} revenue_usd_cents
 * @property {*} [tags]
 * @property {string} user_id
 */

/**
 * @typedef {Object} ContactListMatch
 * @property {string|null} [calendar_membership_tier_id]
 * @property {*} [membership_status]
 * @property {string} [pagination_cursor]
 * @property {number} [pagination_limit]
 * @property {string|null} [query]
 * @property {string} [sort_column]
 * @property {string} [sort_direction]
 * @property {*} [tag]
 */

/**
 * @typedef {Object} ContactCreateData
 * @property {string} avatar_url
 * @property {Array} contacts
 * @property {string} created_at
 * @property {string} email
 * @property {number} event_approved_count
 * @property {number} event_checked_in_count
 * @property {string|null} first_name
 * @property {string} id
 * @property {string|null} last_name
 * @property {*} membership
 * @property {string|null} name
 * @property {number} revenue_usd_cents
 * @property {*} [tags]
 * @property {string} user_id
 */

/**
 * @typedef {Object} ContactRemoveMatch
 * @property {string} [avatar_url]
 * @property {Array} [contacts]
 * @property {string} [created_at]
 * @property {string} [email]
 * @property {number} [event_approved_count]
 * @property {number} [event_checked_in_count]
 * @property {string|null} [first_name]
 * @property {string} id
 * @property {string|null} [last_name]
 * @property {*} [membership]
 * @property {string|null} [name]
 * @property {number} [revenue_usd_cents]
 * @property {*} [tags]
 * @property {string} [user_id]
 */

/**
 * @typedef {Object} ContactBlock
 * @property {string} [contact_id]
 * @property {string} [email]
 */

/**
 * @typedef {Object} ContactBlockCreateData
 * @property {string} [contact_id]
 * @property {string} [email]
 */

/**
 * @typedef {Object} ContactRestore
 * @property {string} [contact_id]
 * @property {string} [email]
 */

/**
 * @typedef {Object} ContactRestoreCreateData
 * @property {string} [contact_id]
 * @property {string} [email]
 */

/**
 * @typedef {Object} ContactTag
 * @property {*} [color]
 * @property {string} id
 * @property {string} name
 * @property {string} tag_id
 */

/**
 * @typedef {Object} ContactTagListMatch
 * @property {*} [color]
 * @property {string} [id]
 * @property {string} [name]
 * @property {string} [tag_id]
 */

/**
 * @typedef {Object} ContactTagCreateData
 * @property {*} [color]
 * @property {string} id
 * @property {string} name
 * @property {string} tag_id
 */

/**
 * @typedef {Object} ContactTagUpdateData
 * @property {*} [color]
 * @property {string} [id]
 * @property {string} [name]
 * @property {string} [tag_id]
 */

/**
 * @typedef {Object} ContactTagRemoveMatch
 * @property {*} [color]
 * @property {string} id
 * @property {string} [name]
 * @property {string} [tag_id]
 */

/**
 * @typedef {Object} ContactTagAssignment
 * @property {number} applied_count
 * @property {Array} [emails]
 * @property {number} skipped_count
 * @property {string} tag
 * @property {Array} [user_ids]
 */

/**
 * @typedef {Object} ContactTagAssignmentCreateData
 * @property {number} applied_count
 * @property {Array} [emails]
 * @property {number} skipped_count
 * @property {string} tag
 * @property {Array} [user_ids]
 */

/**
 * @typedef {Object} ContactTagAssignmentRemoveMatch
 * @property {number} [applied_count]
 * @property {Array} [emails]
 * @property {number} [skipped_count]
 * @property {string} [tag]
 * @property {Array} [user_ids]
 */

/**
 * @typedef {Object} CoverImage
 * @property {*} colors
 * @property {string|null} description
 * @property {string} id
 * @property {string} image_url
 * @property {Array} tags
 */

/**
 * @typedef {Object} CoverImageListMatch
 * @property {string} [pagination_cursor]
 * @property {number} [pagination_limit]
 * @property {string} query
 */

/**
 * @typedef {Object} EntityLookup
 */

/**
 * @typedef {Object} EntityLookupLoadMatch
 * @property {string} slug
 */

/**
 * @typedef {Object} Event
 * @property {boolean} [can_register_for_multiple_tickets]
 * @property {string} [confirmation_email_md]
 * @property {string} [cover_url]
 * @property {string} [create_meeting]
 * @property {string} [declined_email_md]
 * @property {string} [description_md]
 * @property {string} [end_at]
 * @property {string} event_id
 * @property {Object} feedback_email
 * @property {*} [font]
 * @property {*} [geo_address_json]
 * @property {string} id
 * @property {string} [location_visibility]
 * @property {number|null} [max_capacity]
 * @property {string} [meeting_url]
 * @property {string} name
 * @property {string} [name_requirement]
 * @property {string} [pending_approval_email_md]
 * @property {*} [phone_number_requirement]
 * @property {boolean} [registration_open]
 * @property {Array} [registration_questions]
 * @property {boolean} [reminders_disabled]
 * @property {boolean} [show_guest_list]
 * @property {string} [slug]
 * @property {string} start_at
 * @property {boolean} [suppress_email]
 * @property {boolean} [suppress_notifications]
 * @property {*} [tax_config]
 * @property {string} [theme]
 * @property {Array} [ticket_types]
 * @property {string} timezone
 * @property {string} [tint_color]
 * @property {string} [visibility]
 * @property {string} [waitlist_status]
 */

/**
 * @typedef {Object} EventLoadMatch
 * @property {string} event_id
 */

/**
 * @typedef {Object} EventCreateData
 * @property {boolean} [can_register_for_multiple_tickets]
 * @property {string} [confirmation_email_md]
 * @property {string} [cover_url]
 * @property {string} [create_meeting]
 * @property {string} [declined_email_md]
 * @property {string} [description_md]
 * @property {string} [end_at]
 * @property {string} event_id
 * @property {Object} feedback_email
 * @property {*} [font]
 * @property {*} [geo_address_json]
 * @property {string} id
 * @property {string} [location_visibility]
 * @property {number|null} [max_capacity]
 * @property {string} [meeting_url]
 * @property {string} name
 * @property {string} [name_requirement]
 * @property {string} [pending_approval_email_md]
 * @property {*} [phone_number_requirement]
 * @property {boolean} [registration_open]
 * @property {Array} [registration_questions]
 * @property {boolean} [reminders_disabled]
 * @property {boolean} [show_guest_list]
 * @property {string} [slug]
 * @property {string} start_at
 * @property {boolean} [suppress_email]
 * @property {boolean} [suppress_notifications]
 * @property {*} [tax_config]
 * @property {string} [theme]
 * @property {Array} [ticket_types]
 * @property {string} timezone
 * @property {string} [tint_color]
 * @property {string} [visibility]
 * @property {string} [waitlist_status]
 */

/**
 * @typedef {Object} EventUpdateData
 * @property {boolean} [can_register_for_multiple_tickets]
 * @property {string} [confirmation_email_md]
 * @property {string} [cover_url]
 * @property {string} [create_meeting]
 * @property {string} [declined_email_md]
 * @property {string} [description_md]
 * @property {string} [end_at]
 * @property {string} [event_id]
 * @property {Object} [feedback_email]
 * @property {*} [font]
 * @property {*} [geo_address_json]
 * @property {string} [id]
 * @property {string} [location_visibility]
 * @property {number|null} [max_capacity]
 * @property {string} [meeting_url]
 * @property {string} [name]
 * @property {string} [name_requirement]
 * @property {string} [pending_approval_email_md]
 * @property {*} [phone_number_requirement]
 * @property {boolean} [registration_open]
 * @property {Array} [registration_questions]
 * @property {boolean} [reminders_disabled]
 * @property {boolean} [show_guest_list]
 * @property {string} [slug]
 * @property {string} [start_at]
 * @property {boolean} [suppress_email]
 * @property {boolean} [suppress_notifications]
 * @property {*} [tax_config]
 * @property {string} [theme]
 * @property {Array} [ticket_types]
 * @property {string} [timezone]
 * @property {string} [tint_color]
 * @property {string} [visibility]
 * @property {string} [waitlist_status]
 */

/**
 * @typedef {Object} EventRemoveMatch
 * @property {boolean} [can_register_for_multiple_tickets]
 * @property {string} [confirmation_email_md]
 * @property {string} [cover_url]
 * @property {string} [create_meeting]
 * @property {string} [declined_email_md]
 * @property {string} [description_md]
 * @property {string} [end_at]
 * @property {string} [event_id]
 * @property {Object} [feedback_email]
 * @property {*} [font]
 * @property {*} [geo_address_json]
 * @property {string} id
 * @property {string} [location_visibility]
 * @property {number|null} [max_capacity]
 * @property {string} [meeting_url]
 * @property {string} [name]
 * @property {string} [name_requirement]
 * @property {string} [pending_approval_email_md]
 * @property {*} [phone_number_requirement]
 * @property {boolean} [registration_open]
 * @property {Array} [registration_questions]
 * @property {boolean} [reminders_disabled]
 * @property {boolean} [show_guest_list]
 * @property {string} [slug]
 * @property {string} [start_at]
 * @property {boolean} [suppress_email]
 * @property {boolean} [suppress_notifications]
 * @property {*} [tax_config]
 * @property {string} [theme]
 * @property {Array} [ticket_types]
 * @property {string} [timezone]
 * @property {string} [tint_color]
 * @property {string} [visibility]
 * @property {string} [waitlist_status]
 */

/**
 * @typedef {Object} EventBlast
 * @property {string} blast_id
 * @property {boolean} can_edit
 * @property {boolean} can_reschedule
 * @property {string} content_md
 * @property {number} email_open_count
 * @property {string} event_id
 * @property {string} id
 * @property {number} recipient_count
 * @property {Array} recipient_groups
 * @property {string} scheduled_for
 * @property {Object} sender
 * @property {*} sent_at
 * @property {string} status
 * @property {string|null} subject
 */

/**
 * @typedef {Object} EventBlastLoadMatch
 * @property {string} blast_id
 */

/**
 * @typedef {Object} EventBlastListMatch
 * @property {string} event_id
 */

/**
 * @typedef {Object} EventBlastCreateData
 * @property {string} blast_id
 * @property {boolean} can_edit
 * @property {boolean} can_reschedule
 * @property {string} content_md
 * @property {number} email_open_count
 * @property {string} event_id
 * @property {string} id
 * @property {number} recipient_count
 * @property {Array} recipient_groups
 * @property {string} scheduled_for
 * @property {Object} sender
 * @property {*} sent_at
 * @property {string} status
 * @property {string|null} subject
 */

/**
 * @typedef {Object} EventBlastUpdateData
 * @property {string} [blast_id]
 * @property {boolean} [can_edit]
 * @property {boolean} [can_reschedule]
 * @property {string} [content_md]
 * @property {number} [email_open_count]
 * @property {string} [event_id]
 * @property {string} [id]
 * @property {number} [recipient_count]
 * @property {Array} [recipient_groups]
 * @property {string} [scheduled_for]
 * @property {Object} [sender]
 * @property {*} [sent_at]
 * @property {string} [status]
 * @property {string|null} [subject]
 */

/**
 * @typedef {Object} EventBlastRemoveMatch
 * @property {string} [blast_id]
 * @property {boolean} [can_edit]
 * @property {boolean} [can_reschedule]
 * @property {string} [content_md]
 * @property {number} [email_open_count]
 * @property {string} [event_id]
 * @property {string} id
 * @property {number} [recipient_count]
 * @property {Array} [recipient_groups]
 * @property {string} [scheduled_for]
 * @property {Object} [sender]
 * @property {*} [sent_at]
 * @property {string} [status]
 * @property {string|null} [subject]
 */

/**
 * @typedef {Object} EventCancelRequest
 * @property {string} cancellation_token
 * @property {string} event_id
 * @property {number} guest_count
 * @property {boolean} is_paid
 */

/**
 * @typedef {Object} EventCancelRequestCreateData
 * @property {string} cancellation_token
 * @property {string} event_id
 * @property {number} guest_count
 * @property {boolean} is_paid
 */

/**
 * @typedef {Object} EventCoupon
 * @property {number|null} cents_off
 * @property {string} code
 * @property {*} currency
 * @property {*} discount
 * @property {string} event_id
 * @property {string|null} [event_ticket_type_id]
 * @property {string} id
 * @property {number|null} percent_off
 * @property {number} remaining_count
 * @property {*} valid_end_at
 * @property {*} valid_start_at
 */

/**
 * @typedef {Object} EventCouponListMatch
 * @property {string} event_id
 * @property {string} [pagination_cursor]
 * @property {number} [pagination_limit]
 */

/**
 * @typedef {Object} EventCouponCreateData
 * @property {number|null} cents_off
 * @property {string} code
 * @property {*} currency
 * @property {*} discount
 * @property {string} event_id
 * @property {string|null} [event_ticket_type_id]
 * @property {string} id
 * @property {number|null} percent_off
 * @property {number} remaining_count
 * @property {*} valid_end_at
 * @property {*} valid_start_at
 */

/**
 * @typedef {Object} EventCouponUpdateData
 * @property {number|null} [cents_off]
 * @property {string} [code]
 * @property {*} [currency]
 * @property {*} [discount]
 * @property {string} [event_id]
 * @property {string|null} [event_ticket_type_id]
 * @property {string} [id]
 * @property {number|null} [percent_off]
 * @property {number} [remaining_count]
 * @property {*} [valid_end_at]
 * @property {*} [valid_start_at]
 */

/**
 * @typedef {Object} EventTag
 * @property {*} [color]
 * @property {string} id
 * @property {string} name
 * @property {string} tag_id
 */

/**
 * @typedef {Object} EventTagListMatch
 * @property {*} [color]
 * @property {string} [id]
 * @property {string} [name]
 * @property {string} [tag_id]
 */

/**
 * @typedef {Object} EventTagCreateData
 * @property {*} [color]
 * @property {string} id
 * @property {string} name
 * @property {string} tag_id
 */

/**
 * @typedef {Object} EventTagUpdateData
 * @property {*} [color]
 * @property {string} [id]
 * @property {string} [name]
 * @property {string} [tag_id]
 */

/**
 * @typedef {Object} EventTagRemoveMatch
 * @property {*} [color]
 * @property {string} id
 * @property {string} [name]
 * @property {string} [tag_id]
 */

/**
 * @typedef {Object} EventTagAssignment
 * @property {number} applied_count
 * @property {Array} event_ids
 * @property {number} skipped_count
 * @property {string} tag
 */

/**
 * @typedef {Object} EventTagAssignmentCreateData
 * @property {number} applied_count
 * @property {Array} event_ids
 * @property {number} skipped_count
 * @property {string} tag
 */

/**
 * @typedef {Object} EventTagAssignmentRemoveMatch
 * @property {number} [applied_count]
 * @property {Array} [event_ids]
 * @property {number} [skipped_count]
 * @property {string} [tag]
 */

/**
 * @typedef {Object} Guest
 * @property {string} approval_status
 * @property {*} attribution_params
 * @property {string} check_in_qr_code
 * @property {*} eth_address
 * @property {string} event_id
 * @property {Array} event_ticket_orders
 * @property {Array} event_tickets
 * @property {string} guest_id
 * @property {Array} guests
 * @property {string} id
 * @property {*} invited_at
 * @property {*} joined_at
 * @property {*} [message]
 * @property {string|null} phone_number
 * @property {*} registered_at
 * @property {*} registration_answers
 * @property {boolean|null} [send_email]
 * @property {boolean} [should_refund]
 * @property {Array} skipped
 * @property {*} solana_address
 * @property {string} status
 * @property {*} [ticket]
 * @property {*} [tickets]
 * @property {string} user_email
 * @property {string|null} user_first_name
 * @property {string} user_id
 * @property {string|null} user_last_name
 * @property {string|null} user_name
 * @property {string|null} utm_source
 */

/**
 * @typedef {Object} GuestLoadMatch
 * @property {string} event_id
 * @property {string} id
 */

/**
 * @typedef {Object} GuestListMatch
 * @property {string} [approval_status]
 * @property {string} event_id
 * @property {string} [pagination_cursor]
 * @property {number} [pagination_limit]
 * @property {string} [sort_column]
 * @property {string} [sort_direction]
 */

/**
 * @typedef {Object} GuestCreateData
 * @property {string} approval_status
 * @property {*} attribution_params
 * @property {string} check_in_qr_code
 * @property {*} eth_address
 * @property {string} event_id
 * @property {Array} event_ticket_orders
 * @property {Array} event_tickets
 * @property {string} guest_id
 * @property {Array} guests
 * @property {string} id
 * @property {*} invited_at
 * @property {*} joined_at
 * @property {*} [message]
 * @property {string|null} phone_number
 * @property {*} registered_at
 * @property {*} registration_answers
 * @property {boolean|null} [send_email]
 * @property {boolean} [should_refund]
 * @property {Array} skipped
 * @property {*} solana_address
 * @property {string} status
 * @property {*} [ticket]
 * @property {*} [tickets]
 * @property {string} user_email
 * @property {string|null} user_first_name
 * @property {string} user_id
 * @property {string|null} user_last_name
 * @property {string|null} user_name
 * @property {string|null} utm_source
 */

/**
 * @typedef {Object} GuestUpdateData
 * @property {string} [approval_status]
 * @property {*} [attribution_params]
 * @property {string} [check_in_qr_code]
 * @property {*} [eth_address]
 * @property {string} [event_id]
 * @property {Array} [event_ticket_orders]
 * @property {Array} [event_tickets]
 * @property {string} [guest_id]
 * @property {Array} [guests]
 * @property {string} [id]
 * @property {*} [invited_at]
 * @property {*} [joined_at]
 * @property {*} [message]
 * @property {string|null} [phone_number]
 * @property {*} [registered_at]
 * @property {*} [registration_answers]
 * @property {boolean|null} [send_email]
 * @property {boolean} [should_refund]
 * @property {Array} [skipped]
 * @property {*} [solana_address]
 * @property {string} [status]
 * @property {*} [ticket]
 * @property {*} [tickets]
 * @property {string} [user_email]
 * @property {string|null} [user_first_name]
 * @property {string} [user_id]
 * @property {string|null} [user_last_name]
 * @property {string|null} [user_name]
 * @property {string|null} [utm_source]
 */

/**
 * @typedef {Object} GuestInvite
 * @property {string} event_id
 * @property {Array} guests
 * @property {*} [message]
 * @property {Array} skipped
 */

/**
 * @typedef {Object} GuestInviteCreateData
 * @property {string} event_id
 * @property {Array} guests
 * @property {*} [message]
 * @property {Array} skipped
 */

/**
 * @typedef {Object} GuestTicket
 * @property {string} event_id
 * @property {string} guest_id
 * @property {Array} refunds
 * @property {boolean|null} [send_email]
 * @property {boolean|null} [should_refund]
 * @property {Array} [ticket_ids_to_remove]
 * @property {Array} [tickets_to_add]
 */

/**
 * @typedef {Object} GuestTicketUpdateData
 * @property {string} [event_id]
 * @property {string} [guest_id]
 * @property {Array} [refunds]
 * @property {boolean|null} [send_email]
 * @property {boolean|null} [should_refund]
 * @property {Array} [ticket_ids_to_remove]
 * @property {Array} [tickets_to_add]
 */

/**
 * @typedef {Object} Host
 * @property {*} [access_level]
 * @property {string} email
 * @property {string} event_id
 * @property {boolean} [is_visible]
 * @property {string} [name]
 */

/**
 * @typedef {Object} HostCreateData
 * @property {*} [access_level]
 * @property {string} email
 * @property {string} event_id
 * @property {boolean} [is_visible]
 * @property {string} [name]
 */

/**
 * @typedef {Object} HostUpdateData
 * @property {*} [access_level]
 * @property {string} [email]
 * @property {string} [event_id]
 * @property {boolean} [is_visible]
 * @property {string} [name]
 */

/**
 * @typedef {Object} HostRemoveMatch
 * @property {*} [access_level]
 * @property {string} [email]
 * @property {string} [event_id]
 * @property {boolean} [is_visible]
 * @property {string} [name]
 */

/**
 * @typedef {Object} ImageUpload
 * @property {*} [content_type]
 * @property {string} file_url
 * @property {string} upload_url
 */

/**
 * @typedef {Object} ImageUploadCreateData
 * @property {*} [content_type]
 * @property {string} file_url
 * @property {string} upload_url
 */

/**
 * @typedef {Object} Member
 * @property {string} email
 * @property {string} membership_id
 * @property {string} membership_tier_id
 * @property {Array} [registration_answers]
 * @property {boolean} [skip_payment]
 * @property {string} status
 * @property {string} user_id
 */

/**
 * @typedef {Object} MemberCreateData
 * @property {string} email
 * @property {string} membership_id
 * @property {string} membership_tier_id
 * @property {Array} [registration_answers]
 * @property {boolean} [skip_payment]
 * @property {string} status
 * @property {string} user_id
 */

/**
 * @typedef {Object} MemberUpdateData
 * @property {string} [email]
 * @property {string} [membership_id]
 * @property {string} [membership_tier_id]
 * @property {Array} [registration_answers]
 * @property {boolean} [skip_payment]
 * @property {string} [status]
 * @property {string} [user_id]
 */

/**
 * @typedef {Object} MembershipTier
 * @property {*} access_info
 * @property {string|null} description
 * @property {string} id
 * @property {boolean} is_hidden
 * @property {string} name
 * @property {Array} registration_questions
 * @property {string} tint_color
 */

/**
 * @typedef {Object} MembershipTierListMatch
 * @property {string} [pagination_cursor]
 * @property {number} [pagination_limit]
 */

/**
 * @typedef {Object} OrganizationAdmin
 * @property {string} api_id
 * @property {string} avatar_url
 * @property {string} email
 * @property {string|null} first_name
 * @property {string} id
 * @property {string|null} last_name
 * @property {string|null} name
 */

/**
 * @typedef {Object} OrganizationAdminListMatch
 * @property {string} [api_id]
 * @property {string} [avatar_url]
 * @property {string} [email]
 * @property {string|null} [first_name]
 * @property {string} [id]
 * @property {string|null} [last_name]
 * @property {string|null} [name]
 */

/**
 * @typedef {Object} OrganizationCalendar
 * @property {string|null} avatar_url
 * @property {*} coordinate
 * @property {string|null} cover_image_url
 * @property {string|null} description
 * @property {string} id
 * @property {string|null} instagram_handle
 * @property {boolean} is_personal
 * @property {string} launch_status
 * @property {string|null} linkedin_handle
 * @property {*} location
 * @property {string} name
 * @property {string|null} slug
 * @property {string|null} social_image_url
 * @property {string|null} tiktok_handle
 * @property {*} tint_color
 * @property {string|null} twitter_handle
 * @property {string} url
 * @property {string|null} website
 * @property {string|null} youtube_handle
 */

/**
 * @typedef {Object} OrganizationCalendarListMatch
 * @property {string} [pagination_cursor]
 * @property {number} [pagination_limit]
 */

/**
 * @typedef {Object} OrganizationCalendarCreateData
 * @property {string|null} avatar_url
 * @property {*} coordinate
 * @property {string|null} cover_image_url
 * @property {string|null} description
 * @property {string} id
 * @property {string|null} instagram_handle
 * @property {boolean} is_personal
 * @property {string} launch_status
 * @property {string|null} linkedin_handle
 * @property {*} location
 * @property {string} name
 * @property {string|null} slug
 * @property {string|null} social_image_url
 * @property {string|null} tiktok_handle
 * @property {*} tint_color
 * @property {string|null} twitter_handle
 * @property {string} url
 * @property {string|null} website
 * @property {string|null} youtube_handle
 */

/**
 * @typedef {Object} OrganizationEvent
 * @property {string} api_id
 * @property {string} calendar_api_id
 * @property {string} calendar_id
 * @property {boolean} can_register_for_multiple_tickets
 * @property {*} coordinate
 * @property {string} cover_url
 * @property {string} created_at
 * @property {*} display_price
 * @property {string} duration_interval
 * @property {string} end_at
 * @property {Object} feedback_email
 * @property {*} geo_address_json
 * @property {string|null} geo_latitude
 * @property {string|null} geo_longitude
 * @property {string} id
 * @property {string} location_type
 * @property {string} location_visibility
 * @property {Array} managing_calendars
 * @property {number|null} max_capacity
 * @property {string|null} meeting_url
 * @property {string} name
 * @property {string} platform
 * @property {boolean} registration_open
 * @property {Array} [registration_questions]
 * @property {boolean} require_approval
 * @property {number|null} spots_remaining
 * @property {string} start_at
 * @property {string} timezone
 * @property {string} url
 * @property {string} user_api_id
 * @property {string} user_id
 * @property {string} visibility
 * @property {string} waitlist_status
 * @property {string|null} zoom_meeting_url
 */

/**
 * @typedef {Object} OrganizationEventListMatch
 * @property {string} [after]
 * @property {string} [before]
 * @property {string} [pagination_cursor]
 * @property {number} [pagination_limit]
 * @property {string} [sort_direction]
 */

/**
 * @typedef {Object} OrganizationEventTransfer
 * @property {string} calendar_id
 * @property {string} event_id
 */

/**
 * @typedef {Object} OrganizationEventTransferCreateData
 * @property {string} calendar_id
 * @property {string} event_id
 */

/**
 * @typedef {Object} Place
 * @property {*} coordinate
 * @property {string|null} full_address
 * @property {string|null} name
 * @property {string} place_id
 */

/**
 * @typedef {Object} PlaceListMatch
 * @property {string} query
 */

/**
 * @typedef {Object} TicketType
 * @property {*} [cents]
 * @property {string|null} [currency]
 * @property {string} [description]
 * @property {string} event_id
 * @property {string} event_ticket_type_id
 * @property {string} id
 * @property {boolean} [is_flexible]
 * @property {boolean} [is_hidden]
 * @property {number|null} [max_capacity]
 * @property {*} [min_cents]
 * @property {string} name
 * @property {boolean} [require_approval]
 * @property {string} type
 * @property {*} [valid_end_at]
 * @property {*} [valid_start_at]
 */

/**
 * @typedef {Object} TicketTypeLoadMatch
 * @property {string} event_ticket_type_id
 */

/**
 * @typedef {Object} TicketTypeListMatch
 * @property {string} event_id
 * @property {string} [include_hidden]
 */

/**
 * @typedef {Object} TicketTypeCreateData
 * @property {*} [cents]
 * @property {string|null} [currency]
 * @property {string} [description]
 * @property {string} event_id
 * @property {string} event_ticket_type_id
 * @property {string} id
 * @property {boolean} [is_flexible]
 * @property {boolean} [is_hidden]
 * @property {number|null} [max_capacity]
 * @property {*} [min_cents]
 * @property {string} name
 * @property {boolean} [require_approval]
 * @property {string} type
 * @property {*} [valid_end_at]
 * @property {*} [valid_start_at]
 */

/**
 * @typedef {Object} TicketTypeUpdateData
 * @property {*} [cents]
 * @property {string|null} [currency]
 * @property {string} [description]
 * @property {string} [event_id]
 * @property {string} [event_ticket_type_id]
 * @property {string} [id]
 * @property {boolean} [is_flexible]
 * @property {boolean} [is_hidden]
 * @property {number|null} [max_capacity]
 * @property {*} [min_cents]
 * @property {string} [name]
 * @property {boolean} [require_approval]
 * @property {string} [type]
 * @property {*} [valid_end_at]
 * @property {*} [valid_start_at]
 */

/**
 * @typedef {Object} TicketTypeRemoveMatch
 * @property {*} [cents]
 * @property {string|null} [currency]
 * @property {string} [description]
 * @property {string} [event_id]
 * @property {string} [event_ticket_type_id]
 * @property {string} id
 * @property {boolean} [is_flexible]
 * @property {boolean} [is_hidden]
 * @property {number|null} [max_capacity]
 * @property {*} [min_cents]
 * @property {string} [name]
 * @property {boolean} [require_approval]
 * @property {string} [type]
 * @property {*} [valid_end_at]
 * @property {*} [valid_start_at]
 */

/**
 * @typedef {Object} User
 * @property {string} avatar_url
 * @property {string} email
 * @property {string|null} first_name
 * @property {string} id
 * @property {string|null} last_name
 * @property {string|null} name
 */

/**
 * @typedef {Object} UserLoadMatch
 * @property {string} [avatar_url]
 * @property {string} [email]
 * @property {string|null} [first_name]
 * @property {string} id
 * @property {string|null} [last_name]
 * @property {string|null} [name]
 */

/**
 * @typedef {Object} Webhook
 * @property {string} created_at
 * @property {Array} event_types
 * @property {string} id
 * @property {string} secret
 * @property {string} status
 * @property {string} url
 */

/**
 * @typedef {Object} WebhookLoadMatch
 * @property {string} id
 */

/**
 * @typedef {Object} WebhookListMatch
 * @property {string} [pagination_cursor]
 * @property {number} [pagination_limit]
 */

/**
 * @typedef {Object} WebhookCreateData
 * @property {string} created_at
 * @property {Array} event_types
 * @property {string} id
 * @property {string} secret
 * @property {string} status
 * @property {string} url
 */

/**
 * @typedef {Object} WebhookUpdateData
 * @property {string} [created_at]
 * @property {Array} [event_types]
 * @property {string} [id]
 * @property {string} [secret]
 * @property {string} [status]
 * @property {string} [url]
 */

/**
 * @typedef {Object} WebhookRemoveMatch
 * @property {string} [created_at]
 * @property {Array} [event_types]
 * @property {string} id
 * @property {string} [secret]
 * @property {string} [status]
 * @property {string} [url]
 */

