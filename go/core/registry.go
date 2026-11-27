package core

var UtilityRegistrar func(u *Utility)

var NewBaseFeatureFunc func() Feature

var NewDebugFeatureFunc func() Feature

var NewIdempotencyFeatureFunc func() Feature

var NewMetricsFeatureFunc func() Feature

var NewPagingFeatureFunc func() Feature

var NewRatelimitFeatureFunc func() Feature

var NewRetryFeatureFunc func() Feature

var NewSecretsFeatureFunc func() Feature

var NewTestFeatureFunc func() Feature

var NewTimeoutFeatureFunc func() Feature

var NewApiKeyEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewCalendarEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewCalendarAdminEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewCalendarCouponEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewCalendarEventEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewCalendarEventApprovalEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewCalendarEventRejectionEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewContactEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewContactBlockEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewContactRestoreEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewContactTagEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewContactTagAssignmentEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewCoverImageEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewEntityLookupEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewEventEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewEventBlastEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewEventCancelRequestEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewEventCouponEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewEventTagEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewEventTagAssignmentEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewGuestEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewGuestInviteEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewGuestTicketEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewHostEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewImageUploadEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewMemberEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewMembershipTierEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewOrganizationAdminEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewOrganizationCalendarEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewOrganizationEventEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewOrganizationEventTransferEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewPlaceEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewTicketTypeEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewUserEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

var NewWebhookEntityFunc func(client *LumaSDK, entopts map[string]any) LumaEntityBase

