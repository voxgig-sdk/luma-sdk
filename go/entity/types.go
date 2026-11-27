// Typed models for the Luma SDK.
//
// GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
// params (op.<name>.points[].g.params[]). Field/param types come from the
// canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
// @voxgig/apidef VALID_CANON). Do not edit by hand.
package entity

import (
	"encoding/json"

	"github.com/voxgig-sdk/luma-sdk/go/core"
)

// ApiKey is the typed data model for the api_key entity.
type ApiKey struct {
}

// ApiKeyLoadMatch is the typed request payload for ApiKeyEntity.LoadTyped.
type ApiKeyLoadMatch struct {
	ActingUser *any `json:"acting_user,omitempty"`
	Calendar *any `json:"calendar,omitempty"`
	CreatedAt *string `json:"created_at,omitempty"`
	Id string `json:"id"`
	LastUsedAt *any `json:"last_used_at,omitempty"`
	MaskedKey *string `json:"masked_key,omitempty"`
	Name *any `json:"name,omitempty"`
	Scope *any `json:"scope,omitempty"`
}

// Calendar is the typed data model for the calendar entity.
type Calendar struct {
}

// CalendarLoadMatch is the typed request payload for CalendarEntity.LoadTyped.
type CalendarLoadMatch struct {
	AvatarUrl *any `json:"avatar_url,omitempty"`
	CalendarId *string `json:"calendar_id,omitempty"`
	Coordinate *any `json:"coordinate,omitempty"`
	CoverImageUrl *any `json:"cover_image_url,omitempty"`
	Description *any `json:"description,omitempty"`
	EventDefaults *map[string]any `json:"event_defaults,omitempty"`
	Id string `json:"id"`
	InstagramHandle *any `json:"instagram_handle,omitempty"`
	IsPersonal *bool `json:"is_personal,omitempty"`
	LaunchStatus *string `json:"launch_status,omitempty"`
	LinkedinHandle *any `json:"linkedin_handle,omitempty"`
	Location *any `json:"location,omitempty"`
	Name *string `json:"name,omitempty"`
	Slug *any `json:"slug,omitempty"`
	SocialImageUrl *any `json:"social_image_url,omitempty"`
	TiktokHandle *any `json:"tiktok_handle,omitempty"`
	TintColor *any `json:"tint_color,omitempty"`
	TwitterHandle *any `json:"twitter_handle,omitempty"`
	Url *string `json:"url,omitempty"`
	Website *any `json:"website,omitempty"`
	YoutubeHandle *any `json:"youtube_handle,omitempty"`
}

// CalendarUpdateData is the typed request payload for CalendarEntity.UpdateTyped.
type CalendarUpdateData struct {
	AvatarUrl *any `json:"avatar_url,omitempty"`
	CalendarId *string `json:"calendar_id,omitempty"`
	Description *any `json:"description,omitempty"`
	EventDefaults *map[string]any `json:"event_defaults,omitempty"`
	InstagramHandle *any `json:"instagram_handle,omitempty"`
	LaunchStatus *string `json:"launch_status,omitempty"`
	LinkedinHandle *any `json:"linkedin_handle,omitempty"`
	Location *any `json:"location,omitempty"`
	Name *string `json:"name,omitempty"`
	Slug *any `json:"slug,omitempty"`
	TiktokHandle *any `json:"tiktok_handle,omitempty"`
	TintColor *any `json:"tint_color,omitempty"`
	TwitterHandle *any `json:"twitter_handle,omitempty"`
	Website *any `json:"website,omitempty"`
	YoutubeHandle *any `json:"youtube_handle,omitempty"`
}

// CalendarAdmin is the typed data model for the calendar_admin entity.
type CalendarAdmin struct {
}

// CalendarAdminListMatch is the typed request payload for CalendarAdminEntity.ListTyped.
type CalendarAdminListMatch struct {
	AvatarUrl *string `json:"avatar_url,omitempty"`
	Email *string `json:"email,omitempty"`
	Emails *[]any `json:"emails,omitempty"`
	Entries *[]any `json:"entries,omitempty"`
	FirstName *any `json:"first_name,omitempty"`
	Id *string `json:"id,omitempty"`
	LastName *any `json:"last_name,omitempty"`
	Name *any `json:"name,omitempty"`
}

// CalendarAdminCreateData is the typed request payload for CalendarAdminEntity.CreateTyped.
type CalendarAdminCreateData struct {
	Emails []any `json:"emails"`
}

// CalendarCoupon is the typed data model for the calendar_coupon entity.
type CalendarCoupon struct {
}

// CalendarCouponListMatch is the typed request payload for CalendarCouponEntity.ListTyped.
type CalendarCouponListMatch struct {
	PaginationCursor *string `json:"pagination_cursor,omitempty"`
	PaginationLimit *float64 `json:"pagination_limit,omitempty"`
}

// CalendarCouponCreateData is the typed request payload for CalendarCouponEntity.CreateTyped.
type CalendarCouponCreateData struct {
	Code string `json:"code"`
	Discount any `json:"discount"`
	RemainingCount *int `json:"remaining_count,omitempty"`
	ValidEndAt *any `json:"valid_end_at,omitempty"`
	ValidStartAt *any `json:"valid_start_at,omitempty"`
}

// CalendarCouponUpdateData is the typed request payload for CalendarCouponEntity.UpdateTyped.
type CalendarCouponUpdateData struct {
	Code *string `json:"code,omitempty"`
	RemainingCount *int `json:"remaining_count,omitempty"`
	ValidEndAt *any `json:"valid_end_at,omitempty"`
	ValidStartAt *any `json:"valid_start_at,omitempty"`
}

// CalendarEvent is the typed data model for the calendar_event entity.
type CalendarEvent struct {
}

// CalendarEventLoadMatch is the typed request payload for CalendarEventEntity.LoadTyped.
type CalendarEventLoadMatch struct {
	EventApiId *string `json:"event_api_id,omitempty"`
	EventId *string `json:"event_id,omitempty"`
	Platform *string `json:"platform,omitempty"`
	Url *string `json:"url,omitempty"`
}

// CalendarEventListMatch is the typed request payload for CalendarEventEntity.ListTyped.
type CalendarEventListMatch struct {
	Access *[]any `json:"access,omitempty"`
	After *string `json:"after,omitempty"`
	Before *string `json:"before,omitempty"`
	PaginationCursor *string `json:"pagination_cursor,omitempty"`
	PaginationLimit *float64 `json:"pagination_limit,omitempty"`
	Platform *[]any `json:"platform,omitempty"`
	SortColumn *string `json:"sort_column,omitempty"`
	SortDirection *string `json:"sort_direction,omitempty"`
	Status *string `json:"status,omitempty"`
}

// CalendarEventCreateData is the typed request payload for CalendarEventEntity.CreateTyped.
type CalendarEventCreateData struct {
	DurationInterval *any `json:"duration_interval,omitempty"`
	EventApiId *any `json:"event_api_id,omitempty"`
	EventId *any `json:"event_id,omitempty"`
	GeoAddressJson *any `json:"geo_address_json,omitempty"`
	Host *any `json:"host,omitempty"`
	Name *any `json:"name,omitempty"`
	Platform *any `json:"platform,omitempty"`
	StartAt *any `json:"start_at,omitempty"`
	SubmissionMode *any `json:"submission_mode,omitempty"`
	Timezone *any `json:"timezone,omitempty"`
	Url *any `json:"url,omitempty"`
}

// CalendarEventApproval is the typed data model for the calendar_event_approval entity.
type CalendarEventApproval struct {
}

// CalendarEventApprovalCreateData is the typed request payload for CalendarEventApprovalEntity.CreateTyped.
type CalendarEventApprovalCreateData struct {
	CalendarEventId string `json:"calendar_event_id"`
}

// CalendarEventRejection is the typed data model for the calendar_event_rejection entity.
type CalendarEventRejection struct {
}

// CalendarEventRejectionCreateData is the typed request payload for CalendarEventRejectionEntity.CreateTyped.
type CalendarEventRejectionCreateData struct {
	CalendarEventId string `json:"calendar_event_id"`
	Message *string `json:"message,omitempty"`
	NotifySubmitter *bool `json:"notify_submitter,omitempty"`
}

// Contact is the typed data model for the contact entity.
type Contact struct {
}

// ContactListMatch is the typed request payload for ContactEntity.ListTyped.
type ContactListMatch struct {
	CalendarMembershipTierId *any `json:"calendar_membership_tier_id,omitempty"`
	MembershipStatus *any `json:"membership_status,omitempty"`
	PaginationCursor *string `json:"pagination_cursor,omitempty"`
	PaginationLimit *float64 `json:"pagination_limit,omitempty"`
	Query *any `json:"query,omitempty"`
	SortColumn *string `json:"sort_column,omitempty"`
	SortDirection *string `json:"sort_direction,omitempty"`
	Tag *any `json:"tag,omitempty"`
}

// ContactCreateData is the typed request payload for ContactEntity.CreateTyped.
type ContactCreateData struct {
	Contacts []any `json:"contacts"`
	Tags *any `json:"tags,omitempty"`
}

// ContactRemoveMatch is the typed request payload for ContactEntity.RemoveTyped.
type ContactRemoveMatch struct {
	AvatarUrl *string `json:"avatar_url,omitempty"`
	Contacts *[]any `json:"contacts,omitempty"`
	CreatedAt *string `json:"created_at,omitempty"`
	Email *string `json:"email,omitempty"`
	EventApprovedCount *float64 `json:"event_approved_count,omitempty"`
	EventCheckedInCount *float64 `json:"event_checked_in_count,omitempty"`
	FirstName *any `json:"first_name,omitempty"`
	Id string `json:"id"`
	LastName *any `json:"last_name,omitempty"`
	Membership *any `json:"membership,omitempty"`
	Name *any `json:"name,omitempty"`
	RevenueUsdCents *float64 `json:"revenue_usd_cents,omitempty"`
	Tags *any `json:"tags,omitempty"`
	UserId *string `json:"user_id,omitempty"`
}

// ContactBlock is the typed data model for the contact_block entity.
type ContactBlock struct {
}

// ContactBlockCreateData is the typed request payload for ContactBlockEntity.CreateTyped.
type ContactBlockCreateData struct {
	ContactId *string `json:"contact_id,omitempty"`
	Email *string `json:"email,omitempty"`
}

// ContactRestore is the typed data model for the contact_restore entity.
type ContactRestore struct {
}

// ContactRestoreCreateData is the typed request payload for ContactRestoreEntity.CreateTyped.
type ContactRestoreCreateData struct {
	ContactId *string `json:"contact_id,omitempty"`
	Email *string `json:"email,omitempty"`
}

// ContactTag is the typed data model for the contact_tag entity.
type ContactTag struct {
}

// ContactTagListMatch is the typed request payload for ContactTagEntity.ListTyped.
type ContactTagListMatch struct {
	Color *any `json:"color,omitempty"`
	Id *string `json:"id,omitempty"`
	Name *string `json:"name,omitempty"`
	TagId *string `json:"tag_id,omitempty"`
}

// ContactTagCreateData is the typed request payload for ContactTagEntity.CreateTyped.
type ContactTagCreateData struct {
	Color *any `json:"color,omitempty"`
	Name string `json:"name"`
}

// ContactTagUpdateData is the typed request payload for ContactTagEntity.UpdateTyped.
type ContactTagUpdateData struct {
	Color *any `json:"color,omitempty"`
	Name *string `json:"name,omitempty"`
	TagId *string `json:"tag_id,omitempty"`
}

// ContactTagRemoveMatch is the typed request payload for ContactTagEntity.RemoveTyped.
type ContactTagRemoveMatch struct {
	Color *any `json:"color,omitempty"`
	Id string `json:"id"`
	Name *string `json:"name,omitempty"`
	TagId *string `json:"tag_id,omitempty"`
}

// ContactTagAssignment is the typed data model for the contact_tag_assignment entity.
type ContactTagAssignment struct {
}

// ContactTagAssignmentCreateData is the typed request payload for ContactTagAssignmentEntity.CreateTyped.
type ContactTagAssignmentCreateData struct {
	Emails *[]any `json:"emails,omitempty"`
	Tag string `json:"tag"`
	UserIds *[]any `json:"user_ids,omitempty"`
}

// ContactTagAssignmentRemoveMatch is the typed request payload for ContactTagAssignmentEntity.RemoveTyped.
type ContactTagAssignmentRemoveMatch struct {
	AppliedCount *float64 `json:"applied_count,omitempty"`
	Emails *[]any `json:"emails,omitempty"`
	SkippedCount *float64 `json:"skipped_count,omitempty"`
	Tag *string `json:"tag,omitempty"`
	UserIds *[]any `json:"user_ids,omitempty"`
}

// CoverImage is the typed data model for the cover_image entity.
type CoverImage struct {
}

// CoverImageListMatch is the typed request payload for CoverImageEntity.ListTyped.
type CoverImageListMatch struct {
	PaginationCursor *string `json:"pagination_cursor,omitempty"`
	PaginationLimit *float64 `json:"pagination_limit,omitempty"`
	Query string `json:"query"`
}

// EntityLookup is the typed data model for the entity_lookup entity.
type EntityLookup struct {
}

// EntityLookupLoadMatch is the typed request payload for EntityLookupEntity.LoadTyped.
type EntityLookupLoadMatch struct {
	Slug string `json:"slug"`
}

// Event is the typed data model for the event entity.
type Event struct {
}

// EventLoadMatch is the typed request payload for EventEntity.LoadTyped.
type EventLoadMatch struct {
	EventId string `json:"event_id"`
}

// EventCreateData is the typed request payload for EventEntity.CreateTyped.
type EventCreateData struct {
	CanRegisterForMultipleTickets *bool `json:"can_register_for_multiple_tickets,omitempty"`
	ConfirmationEmailMd *string `json:"confirmation_email_md,omitempty"`
	CoverUrl *string `json:"cover_url,omitempty"`
	CreateMeeting *string `json:"create_meeting,omitempty"`
	DeclinedEmailMd *string `json:"declined_email_md,omitempty"`
	DescriptionMd *string `json:"description_md,omitempty"`
	EndAt *string `json:"end_at,omitempty"`
	FeedbackEmail *map[string]any `json:"feedback_email,omitempty"`
	Font *any `json:"font,omitempty"`
	GeoAddressJson *any `json:"geo_address_json,omitempty"`
	LocationVisibility *string `json:"location_visibility,omitempty"`
	MaxCapacity *any `json:"max_capacity,omitempty"`
	MeetingOwnerEmail *string `json:"meeting_owner_email,omitempty"`
	MeetingUrl *string `json:"meeting_url,omitempty"`
	Name string `json:"name"`
	NameRequirement *string `json:"name_requirement,omitempty"`
	PendingApprovalEmailMd *string `json:"pending_approval_email_md,omitempty"`
	PhoneNumberRequirement *any `json:"phone_number_requirement,omitempty"`
	RegistrationOpen *bool `json:"registration_open,omitempty"`
	RegistrationQuestions *[]any `json:"registration_questions,omitempty"`
	RemindersDisabled *bool `json:"reminders_disabled,omitempty"`
	ShowGuestList *bool `json:"show_guest_list,omitempty"`
	Slug *string `json:"slug,omitempty"`
	StartAt string `json:"start_at"`
	Theme *string `json:"theme,omitempty"`
	TicketTypes *[]any `json:"ticket_types,omitempty"`
	Timezone string `json:"timezone"`
	TintColor *string `json:"tint_color,omitempty"`
	Visibility *string `json:"visibility,omitempty"`
	WaitlistStatus *string `json:"waitlist_status,omitempty"`
}

// EventUpdateData is the typed request payload for EventEntity.UpdateTyped.
type EventUpdateData struct {
	CanRegisterForMultipleTickets *bool `json:"can_register_for_multiple_tickets,omitempty"`
	ConfirmationEmailMd *string `json:"confirmation_email_md,omitempty"`
	CoverUrl *string `json:"cover_url,omitempty"`
	CreateMeeting *string `json:"create_meeting,omitempty"`
	DeclinedEmailMd *string `json:"declined_email_md,omitempty"`
	DescriptionMd *string `json:"description_md,omitempty"`
	EndAt *string `json:"end_at,omitempty"`
	EventId *string `json:"event_id,omitempty"`
	FeedbackEmail *map[string]any `json:"feedback_email,omitempty"`
	Font *any `json:"font,omitempty"`
	GeoAddressJson *any `json:"geo_address_json,omitempty"`
	LocationVisibility *string `json:"location_visibility,omitempty"`
	MaxCapacity *any `json:"max_capacity,omitempty"`
	MeetingOwnerEmail *string `json:"meeting_owner_email,omitempty"`
	MeetingUrl *string `json:"meeting_url,omitempty"`
	Name *string `json:"name,omitempty"`
	NameRequirement *string `json:"name_requirement,omitempty"`
	PendingApprovalEmailMd *string `json:"pending_approval_email_md,omitempty"`
	PhoneNumberRequirement *any `json:"phone_number_requirement,omitempty"`
	RegistrationOpen *bool `json:"registration_open,omitempty"`
	RegistrationQuestions *[]any `json:"registration_questions,omitempty"`
	RemindersDisabled *bool `json:"reminders_disabled,omitempty"`
	ShowGuestList *bool `json:"show_guest_list,omitempty"`
	Slug *string `json:"slug,omitempty"`
	StartAt *string `json:"start_at,omitempty"`
	SuppressEmail *bool `json:"suppress_email,omitempty"`
	SuppressNotifications *bool `json:"suppress_notifications,omitempty"`
	TaxConfig *any `json:"tax_config,omitempty"`
	Theme *string `json:"theme,omitempty"`
	Timezone *string `json:"timezone,omitempty"`
	TintColor *string `json:"tint_color,omitempty"`
	Visibility *string `json:"visibility,omitempty"`
	WaitlistStatus *string `json:"waitlist_status,omitempty"`
}

// EventRemoveMatch is the typed request payload for EventEntity.RemoveTyped.
type EventRemoveMatch struct {
	CanRegisterForMultipleTickets *bool `json:"can_register_for_multiple_tickets,omitempty"`
	ConfirmationEmailMd *string `json:"confirmation_email_md,omitempty"`
	CoverUrl *string `json:"cover_url,omitempty"`
	CreateMeeting *string `json:"create_meeting,omitempty"`
	DeclinedEmailMd *string `json:"declined_email_md,omitempty"`
	DescriptionMd *string `json:"description_md,omitempty"`
	EndAt *string `json:"end_at,omitempty"`
	EventId *string `json:"event_id,omitempty"`
	FeedbackEmail *map[string]any `json:"feedback_email,omitempty"`
	Font *any `json:"font,omitempty"`
	GeoAddressJson *any `json:"geo_address_json,omitempty"`
	Id string `json:"id"`
	LocationVisibility *string `json:"location_visibility,omitempty"`
	MaxCapacity *any `json:"max_capacity,omitempty"`
	MeetingOwnerEmail *string `json:"meeting_owner_email,omitempty"`
	MeetingUrl *string `json:"meeting_url,omitempty"`
	Name *string `json:"name,omitempty"`
	NameRequirement *string `json:"name_requirement,omitempty"`
	PendingApprovalEmailMd *string `json:"pending_approval_email_md,omitempty"`
	PhoneNumberRequirement *any `json:"phone_number_requirement,omitempty"`
	RegistrationOpen *bool `json:"registration_open,omitempty"`
	RegistrationQuestions *[]any `json:"registration_questions,omitempty"`
	RemindersDisabled *bool `json:"reminders_disabled,omitempty"`
	ShowGuestList *bool `json:"show_guest_list,omitempty"`
	Slug *string `json:"slug,omitempty"`
	StartAt *string `json:"start_at,omitempty"`
	SuppressEmail *bool `json:"suppress_email,omitempty"`
	SuppressNotifications *bool `json:"suppress_notifications,omitempty"`
	TaxConfig *any `json:"tax_config,omitempty"`
	Theme *string `json:"theme,omitempty"`
	TicketTypes *[]any `json:"ticket_types,omitempty"`
	Timezone *string `json:"timezone,omitempty"`
	TintColor *string `json:"tint_color,omitempty"`
	Visibility *string `json:"visibility,omitempty"`
	WaitlistStatus *string `json:"waitlist_status,omitempty"`
}

// EventBlast is the typed data model for the event_blast entity.
type EventBlast struct {
}

// EventBlastLoadMatch is the typed request payload for EventBlastEntity.LoadTyped.
type EventBlastLoadMatch struct {
	BlastId string `json:"blast_id"`
}

// EventBlastListMatch is the typed request payload for EventBlastEntity.ListTyped.
type EventBlastListMatch struct {
	EventId string `json:"event_id"`
}

// EventBlastCreateData is the typed request payload for EventBlastEntity.CreateTyped.
type EventBlastCreateData struct {
	ContentMd string `json:"content_md"`
	EventId string `json:"event_id"`
	RecipientGroups *[]any `json:"recipient_groups,omitempty"`
	ScheduledFor *string `json:"scheduled_for,omitempty"`
	Subject *any `json:"subject,omitempty"`
}

// EventBlastUpdateData is the typed request payload for EventBlastEntity.UpdateTyped.
type EventBlastUpdateData struct {
	BlastId *string `json:"blast_id,omitempty"`
	ContentMd *string `json:"content_md,omitempty"`
	RecipientGroups *[]any `json:"recipient_groups,omitempty"`
	ScheduledFor *string `json:"scheduled_for,omitempty"`
	Subject *any `json:"subject,omitempty"`
}

// EventBlastRemoveMatch is the typed request payload for EventBlastEntity.RemoveTyped.
type EventBlastRemoveMatch struct {
	BlastId *string `json:"blast_id,omitempty"`
	CanEdit *bool `json:"can_edit,omitempty"`
	CanReschedule *bool `json:"can_reschedule,omitempty"`
	ContentMd *string `json:"content_md,omitempty"`
	EmailOpenCount *float64 `json:"email_open_count,omitempty"`
	EventId *string `json:"event_id,omitempty"`
	Id string `json:"id"`
	RecipientCount *float64 `json:"recipient_count,omitempty"`
	RecipientGroups *[]any `json:"recipient_groups,omitempty"`
	ScheduledFor *string `json:"scheduled_for,omitempty"`
	Sender *map[string]any `json:"sender,omitempty"`
	SentAt *any `json:"sent_at,omitempty"`
	Status *string `json:"status,omitempty"`
	Subject *any `json:"subject,omitempty"`
}

// EventCancelRequest is the typed data model for the event_cancel_request entity.
type EventCancelRequest struct {
}

// EventCancelRequestCreateData is the typed request payload for EventCancelRequestEntity.CreateTyped.
type EventCancelRequestCreateData struct {
	EventId string `json:"event_id"`
}

// EventCoupon is the typed data model for the event_coupon entity.
type EventCoupon struct {
}

// EventCouponListMatch is the typed request payload for EventCouponEntity.ListTyped.
type EventCouponListMatch struct {
	EventId string `json:"event_id"`
	PaginationCursor *string `json:"pagination_cursor,omitempty"`
	PaginationLimit *float64 `json:"pagination_limit,omitempty"`
}

// EventCouponCreateData is the typed request payload for EventCouponEntity.CreateTyped.
type EventCouponCreateData struct {
	Code string `json:"code"`
	Discount any `json:"discount"`
	EventId string `json:"event_id"`
	EventTicketTypeId *any `json:"event_ticket_type_id,omitempty"`
	RemainingCount *int `json:"remaining_count,omitempty"`
	ValidEndAt *any `json:"valid_end_at,omitempty"`
	ValidStartAt *any `json:"valid_start_at,omitempty"`
}

// EventCouponUpdateData is the typed request payload for EventCouponEntity.UpdateTyped.
type EventCouponUpdateData struct {
	Code *string `json:"code,omitempty"`
	EventId *string `json:"event_id,omitempty"`
	RemainingCount *int `json:"remaining_count,omitempty"`
	ValidEndAt *any `json:"valid_end_at,omitempty"`
	ValidStartAt *any `json:"valid_start_at,omitempty"`
}

// EventTag is the typed data model for the event_tag entity.
type EventTag struct {
}

// EventTagListMatch is the typed request payload for EventTagEntity.ListTyped.
type EventTagListMatch struct {
	Color *any `json:"color,omitempty"`
	Id *string `json:"id,omitempty"`
	Name *string `json:"name,omitempty"`
	TagId *string `json:"tag_id,omitempty"`
}

// EventTagCreateData is the typed request payload for EventTagEntity.CreateTyped.
type EventTagCreateData struct {
	Color *any `json:"color,omitempty"`
	Name string `json:"name"`
}

// EventTagUpdateData is the typed request payload for EventTagEntity.UpdateTyped.
type EventTagUpdateData struct {
	Color *any `json:"color,omitempty"`
	Name *string `json:"name,omitempty"`
	TagId *string `json:"tag_id,omitempty"`
}

// EventTagRemoveMatch is the typed request payload for EventTagEntity.RemoveTyped.
type EventTagRemoveMatch struct {
	Color *any `json:"color,omitempty"`
	Id string `json:"id"`
	Name *string `json:"name,omitempty"`
	TagId *string `json:"tag_id,omitempty"`
}

// EventTagAssignment is the typed data model for the event_tag_assignment entity.
type EventTagAssignment struct {
}

// EventTagAssignmentCreateData is the typed request payload for EventTagAssignmentEntity.CreateTyped.
type EventTagAssignmentCreateData struct {
	EventIds []any `json:"event_ids"`
	Tag string `json:"tag"`
}

// EventTagAssignmentRemoveMatch is the typed request payload for EventTagAssignmentEntity.RemoveTyped.
type EventTagAssignmentRemoveMatch struct {
	AppliedCount *float64 `json:"applied_count,omitempty"`
	EventIds *[]any `json:"event_ids,omitempty"`
	SkippedCount *float64 `json:"skipped_count,omitempty"`
	Tag *string `json:"tag,omitempty"`
}

// Guest is the typed data model for the guest entity.
type Guest struct {
}

// GuestLoadMatch is the typed request payload for GuestEntity.LoadTyped.
type GuestLoadMatch struct {
	EventId string `json:"event_id"`
	Id string `json:"id"`
}

// GuestListMatch is the typed request payload for GuestEntity.ListTyped.
type GuestListMatch struct {
	ApprovalStatus *string `json:"approval_status,omitempty"`
	EventId string `json:"event_id"`
	PaginationCursor *string `json:"pagination_cursor,omitempty"`
	PaginationLimit *float64 `json:"pagination_limit,omitempty"`
	SortColumn *string `json:"sort_column,omitempty"`
	SortDirection *string `json:"sort_direction,omitempty"`
}

// GuestCreateData is the typed request payload for GuestEntity.CreateTyped.
type GuestCreateData struct {
	ApprovalStatus *string `json:"approval_status,omitempty"`
	EventId string `json:"event_id"`
	Guests []any `json:"guests"`
	SendEmail *any `json:"send_email,omitempty"`
	Ticket *any `json:"ticket,omitempty"`
	Tickets *any `json:"tickets,omitempty"`
}

// GuestUpdateData is the typed request payload for GuestEntity.UpdateTyped.
type GuestUpdateData struct {
	EventId *string `json:"event_id,omitempty"`
	GuestId *string `json:"guest_id,omitempty"`
	Message *any `json:"message,omitempty"`
	SendEmail *any `json:"send_email,omitempty"`
	ShouldRefund *bool `json:"should_refund,omitempty"`
	Status *string `json:"status,omitempty"`
}

// GuestInvite is the typed data model for the guest_invite entity.
type GuestInvite struct {
}

// GuestInviteCreateData is the typed request payload for GuestInviteEntity.CreateTyped.
type GuestInviteCreateData struct {
	EventId string `json:"event_id"`
	Guests []any `json:"guests"`
	Message *any `json:"message,omitempty"`
}

// GuestTicket is the typed data model for the guest_ticket entity.
type GuestTicket struct {
}

// GuestTicketUpdateData is the typed request payload for GuestTicketEntity.UpdateTyped.
type GuestTicketUpdateData struct {
	EventId *string `json:"event_id,omitempty"`
	GuestId *string `json:"guest_id,omitempty"`
	SendEmail *any `json:"send_email,omitempty"`
	ShouldRefund *any `json:"should_refund,omitempty"`
	TicketIdsToRemove *[]any `json:"ticket_ids_to_remove,omitempty"`
	TicketsToAdd *[]any `json:"tickets_to_add,omitempty"`
}

// Host is the typed data model for the host entity.
type Host struct {
}

// HostCreateData is the typed request payload for HostEntity.CreateTyped.
type HostCreateData struct {
	AccessLevel *any `json:"access_level,omitempty"`
	Email string `json:"email"`
	EventId string `json:"event_id"`
	IsVisible *bool `json:"is_visible,omitempty"`
	Name *string `json:"name,omitempty"`
}

// HostUpdateData is the typed request payload for HostEntity.UpdateTyped.
type HostUpdateData struct {
	AccessLevel *any `json:"access_level,omitempty"`
	Email *string `json:"email,omitempty"`
	EventId *string `json:"event_id,omitempty"`
	IsVisible *bool `json:"is_visible,omitempty"`
}

// HostRemoveMatch is the typed request payload for HostEntity.RemoveTyped.
type HostRemoveMatch struct {
	AccessLevel *any `json:"access_level,omitempty"`
	Email *string `json:"email,omitempty"`
	EventId *string `json:"event_id,omitempty"`
	IsVisible *bool `json:"is_visible,omitempty"`
	Name *string `json:"name,omitempty"`
}

// ImageUpload is the typed data model for the image_upload entity.
type ImageUpload struct {
}

// ImageUploadCreateData is the typed request payload for ImageUploadEntity.CreateTyped.
type ImageUploadCreateData struct {
	ContentType *any `json:"content_type,omitempty"`
}

// Member is the typed data model for the member entity.
type Member struct {
}

// MemberCreateData is the typed request payload for MemberEntity.CreateTyped.
type MemberCreateData struct {
	Email string `json:"email"`
	MembershipTierId string `json:"membership_tier_id"`
	RegistrationAnswers *[]any `json:"registration_answers,omitempty"`
	SkipPayment *bool `json:"skip_payment,omitempty"`
}

// MemberUpdateData is the typed request payload for MemberEntity.UpdateTyped.
type MemberUpdateData struct {
	Status *string `json:"status,omitempty"`
	UserId *string `json:"user_id,omitempty"`
}

// MembershipTier is the typed data model for the membership_tier entity.
type MembershipTier struct {
}

// MembershipTierListMatch is the typed request payload for MembershipTierEntity.ListTyped.
type MembershipTierListMatch struct {
	PaginationCursor *string `json:"pagination_cursor,omitempty"`
	PaginationLimit *float64 `json:"pagination_limit,omitempty"`
}

// OrganizationAdmin is the typed data model for the organization_admin entity.
type OrganizationAdmin struct {
}

// OrganizationAdminListMatch is the typed request payload for OrganizationAdminEntity.ListTyped.
type OrganizationAdminListMatch struct {
	ApiId *string `json:"api_id,omitempty"`
	AvatarUrl *string `json:"avatar_url,omitempty"`
	Email *string `json:"email,omitempty"`
	FirstName *any `json:"first_name,omitempty"`
	Id *string `json:"id,omitempty"`
	LastName *any `json:"last_name,omitempty"`
	Name *any `json:"name,omitempty"`
}

// OrganizationCalendar is the typed data model for the organization_calendar entity.
type OrganizationCalendar struct {
}

// OrganizationCalendarListMatch is the typed request payload for OrganizationCalendarEntity.ListTyped.
type OrganizationCalendarListMatch struct {
	PaginationCursor *string `json:"pagination_cursor,omitempty"`
	PaginationLimit *float64 `json:"pagination_limit,omitempty"`
}

// OrganizationCalendarCreateData is the typed request payload for OrganizationCalendarEntity.CreateTyped.
type OrganizationCalendarCreateData struct {
	AvatarUrl *any `json:"avatar_url,omitempty"`
	Description *any `json:"description,omitempty"`
	InstagramHandle *any `json:"instagram_handle,omitempty"`
	LaunchStatus *string `json:"launch_status,omitempty"`
	LinkedinHandle *any `json:"linkedin_handle,omitempty"`
	Location *any `json:"location,omitempty"`
	Name string `json:"name"`
	Slug *any `json:"slug,omitempty"`
	TiktokHandle *any `json:"tiktok_handle,omitempty"`
	TintColor *any `json:"tint_color,omitempty"`
	TwitterHandle *any `json:"twitter_handle,omitempty"`
	Website *any `json:"website,omitempty"`
	YoutubeHandle *any `json:"youtube_handle,omitempty"`
}

// OrganizationEvent is the typed data model for the organization_event entity.
type OrganizationEvent struct {
}

// OrganizationEventListMatch is the typed request payload for OrganizationEventEntity.ListTyped.
type OrganizationEventListMatch struct {
	After *string `json:"after,omitempty"`
	Before *string `json:"before,omitempty"`
	PaginationCursor *string `json:"pagination_cursor,omitempty"`
	PaginationLimit *float64 `json:"pagination_limit,omitempty"`
	SortDirection *string `json:"sort_direction,omitempty"`
}

// OrganizationEventTransfer is the typed data model for the organization_event_transfer entity.
type OrganizationEventTransfer struct {
}

// OrganizationEventTransferCreateData is the typed request payload for OrganizationEventTransferEntity.CreateTyped.
type OrganizationEventTransferCreateData struct {
	CalendarId string `json:"calendar_id"`
	EventId string `json:"event_id"`
}

// Place is the typed data model for the place entity.
type Place struct {
}

// PlaceListMatch is the typed request payload for PlaceEntity.ListTyped.
type PlaceListMatch struct {
	Query string `json:"query"`
}

// TicketType is the typed data model for the ticket_type entity.
type TicketType struct {
}

// TicketTypeLoadMatch is the typed request payload for TicketTypeEntity.LoadTyped.
type TicketTypeLoadMatch struct {
	EventTicketTypeId string `json:"event_ticket_type_id"`
}

// TicketTypeListMatch is the typed request payload for TicketTypeEntity.ListTyped.
type TicketTypeListMatch struct {
	EventId string `json:"event_id"`
	IncludeHidden *string `json:"include_hidden,omitempty"`
}

// TicketTypeCreateData is the typed request payload for TicketTypeEntity.CreateTyped.
type TicketTypeCreateData struct {
	Cents *any `json:"cents,omitempty"`
	Currency *any `json:"currency,omitempty"`
	Description *string `json:"description,omitempty"`
	EventId string `json:"event_id"`
	IsFlexible *bool `json:"is_flexible,omitempty"`
	IsHidden *bool `json:"is_hidden,omitempty"`
	MaxCapacity *any `json:"max_capacity,omitempty"`
	MaxPerGuest *any `json:"max_per_guest,omitempty"`
	MinCents *any `json:"min_cents,omitempty"`
	Name string `json:"name"`
	RequireApproval *bool `json:"require_approval,omitempty"`
	TintColor *any `json:"tint_color,omitempty"`
	Type string `json:"type"`
	ValidEndAt *any `json:"valid_end_at,omitempty"`
	ValidStartAt *any `json:"valid_start_at,omitempty"`
}

// TicketTypeUpdateData is the typed request payload for TicketTypeEntity.UpdateTyped.
type TicketTypeUpdateData struct {
	Cents *any `json:"cents,omitempty"`
	Currency *any `json:"currency,omitempty"`
	Description *string `json:"description,omitempty"`
	EventTicketTypeId *string `json:"event_ticket_type_id,omitempty"`
	IsFlexible *bool `json:"is_flexible,omitempty"`
	IsHidden *bool `json:"is_hidden,omitempty"`
	MaxCapacity *any `json:"max_capacity,omitempty"`
	MaxPerGuest *any `json:"max_per_guest,omitempty"`
	MinCents *any `json:"min_cents,omitempty"`
	Name *string `json:"name,omitempty"`
	RequireApproval *bool `json:"require_approval,omitempty"`
	TintColor *any `json:"tint_color,omitempty"`
	Type *string `json:"type,omitempty"`
	ValidEndAt *any `json:"valid_end_at,omitempty"`
	ValidStartAt *any `json:"valid_start_at,omitempty"`
}

// TicketTypeRemoveMatch is the typed request payload for TicketTypeEntity.RemoveTyped.
type TicketTypeRemoveMatch struct {
	Cents *any `json:"cents,omitempty"`
	Currency *any `json:"currency,omitempty"`
	Description *string `json:"description,omitempty"`
	EventId *string `json:"event_id,omitempty"`
	EventTicketTypeId *string `json:"event_ticket_type_id,omitempty"`
	Id string `json:"id"`
	IsFlexible *bool `json:"is_flexible,omitempty"`
	IsHidden *bool `json:"is_hidden,omitempty"`
	MaxCapacity *any `json:"max_capacity,omitempty"`
	MaxPerGuest *any `json:"max_per_guest,omitempty"`
	MinCents *any `json:"min_cents,omitempty"`
	Name *string `json:"name,omitempty"`
	RequireApproval *bool `json:"require_approval,omitempty"`
	TintColor *any `json:"tint_color,omitempty"`
	Type *string `json:"type,omitempty"`
	ValidEndAt *any `json:"valid_end_at,omitempty"`
	ValidStartAt *any `json:"valid_start_at,omitempty"`
}

// User is the typed data model for the user entity.
type User struct {
}

// UserLoadMatch is the typed request payload for UserEntity.LoadTyped.
type UserLoadMatch struct {
	AvatarUrl *string `json:"avatar_url,omitempty"`
	Email *string `json:"email,omitempty"`
	FirstName *any `json:"first_name,omitempty"`
	Id string `json:"id"`
	LastName *any `json:"last_name,omitempty"`
	Name *any `json:"name,omitempty"`
}

// Webhook is the typed data model for the webhook entity.
type Webhook struct {
}

// WebhookLoadMatch is the typed request payload for WebhookEntity.LoadTyped.
type WebhookLoadMatch struct {
	Id string `json:"id"`
}

// WebhookListMatch is the typed request payload for WebhookEntity.ListTyped.
type WebhookListMatch struct {
	PaginationCursor *string `json:"pagination_cursor,omitempty"`
	PaginationLimit *float64 `json:"pagination_limit,omitempty"`
}

// WebhookCreateData is the typed request payload for WebhookEntity.CreateTyped.
type WebhookCreateData struct {
	EventTypes []any `json:"event_types"`
	Url string `json:"url"`
}

// WebhookUpdateData is the typed request payload for WebhookEntity.UpdateTyped.
type WebhookUpdateData struct {
	EventTypes *[]any `json:"event_types,omitempty"`
	Id *string `json:"id,omitempty"`
	Status *string `json:"status,omitempty"`
}

// WebhookRemoveMatch is the typed request payload for WebhookEntity.RemoveTyped.
type WebhookRemoveMatch struct {
	CreatedAt *string `json:"created_at,omitempty"`
	EventTypes *[]any `json:"event_types,omitempty"`
	Id string `json:"id"`
	Secret *string `json:"secret,omitempty"`
	Status *string `json:"status,omitempty"`
	Url *string `json:"url,omitempty"`
}

// asMap turns a typed request/data struct into the map[string]any the
// runtime op pipeline consumes, honouring the json tags above.
func asMap(v any) map[string]any {
	out := map[string]any{}
	b, err := json.Marshal(v)
	if err != nil {
		return out
	}
	_ = json.Unmarshal(b, &out)
	return out
}

// entityData unwraps an entity to its data map.
//
// Operations resolve to the ENTITY, not the raw data, and an
// entity's fields are UNEXPORTED — marshalling one directly yields `{}`, so
// every typed accessor would silently hand back a zero-valued struct. The
// typed boundary therefore takes the data hop first.
func entityData(v any) any {
	if ent, ok := v.(core.Entity); ok {
		return ent.Data()
	}
	return v
}

// typedFrom decodes a runtime value (an entity, or the map[string]any the op
// pipeline produced) into a typed model T via a JSON round-trip. On any error
// it returns the zero value of T; the op's own (value, error) tuple carries
// the real error.
func typedFrom[T any](v any) T {
	var out T
	v = entityData(v)
	if v == nil {
		return out
	}
	b, err := json.Marshal(v)
	if err != nil {
		return out
	}
	_ = json.Unmarshal(b, &out)
	return out
}

// typedSliceFrom decodes a runtime list value into a typed slice []T via a
// JSON round-trip, for list ops. `list` resolves to a slice of ENTITY
// instances, so each element takes the data hop.
func typedSliceFrom[T any](v any) []T {
	var out []T
	if v == nil {
		return out
	}
	if list, ok := v.([]any); ok {
		unwrapped := make([]any, 0, len(list))
		for _, item := range list {
			unwrapped = append(unwrapped, entityData(item))
		}
		v = unwrapped
	}
	b, err := json.Marshal(v)
	if err != nil {
		return out
	}
	_ = json.Unmarshal(b, &out)
	return out
}
