"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = require("node:test");
const __1 = require("..");
const definition_runner_1 = require("./definition-runner");
const utility_1 = require("./utility");
// Generated from the API definition, not from the model this SDK was built
// from: the route, the declared query parameters, the credential the security
// scheme names, and the definition's own response example.
const PLAN = [
    {
        "entity": "calendar",
        "accessor": "Calendar",
        "op": "load",
        "method": "GET",
        "path": "/v1/calendars/get",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "id": "x",
            "launch_status": "launched",
            "tint_color": "x",
            "name": "x",
            "slug": "x",
            "avatar_url": "x",
            "url": "x",
            "description": "x",
            "social_image_url": "x",
            "cover_image_url": "x",
            "is_personal": true,
            "location": {
                "city": "x",
                "region": "x",
                "country": "x",
                "country_code": "x",
                "timezone": "x"
            },
            "coordinate": {
                "longitude": 1,
                "latitude": 1
            },
            "instagram_handle": "x",
            "twitter_handle": "x",
            "youtube_handle": "x",
            "tiktok_handle": "x",
            "linkedin_handle": "x",
            "website": "x"
        },
        "idField": "id"
    },
    {
        "entity": "calendar",
        "accessor": "Calendar",
        "op": "update",
        "method": "POST",
        "path": "/v1/calendars/update",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "id": "x",
            "launch_status": "launched",
            "tint_color": "x",
            "name": "x",
            "slug": "x",
            "avatar_url": "x",
            "url": "x",
            "description": "x",
            "social_image_url": "x",
            "cover_image_url": "x",
            "is_personal": true,
            "location": {
                "city": "x",
                "region": "x",
                "country": "x",
                "country_code": "x",
                "timezone": "x"
            },
            "coordinate": {
                "longitude": 1,
                "latitude": 1
            },
            "instagram_handle": "x",
            "twitter_handle": "x",
            "youtube_handle": "x",
            "tiktok_handle": "x",
            "linkedin_handle": "x",
            "website": "x"
        },
        "idField": "id"
    },
    {
        "entity": "calendar_admin",
        "accessor": "CalendarAdmin",
        "op": "create",
        "method": "POST",
        "path": "/v1/calendars/admins/add",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "id": "x",
                    "name": "x",
                    "avatar_url": "x",
                    "email": "x",
                    "first_name": "x",
                    "last_name": "x"
                }
            ]
        },
        "idField": "id"
    },
    {
        "entity": "calendar_admin",
        "accessor": "CalendarAdmin",
        "op": "list",
        "method": "GET",
        "path": "/v1/calendars/admins/list",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "id": "x",
                    "name": "x",
                    "avatar_url": "x",
                    "email": "x",
                    "first_name": "x",
                    "last_name": "x"
                }
            ],
            "has_more": true
        },
        "idField": "id"
    },
    {
        "entity": "calendar_coupon",
        "accessor": "CalendarCoupon",
        "op": "create",
        "method": "POST",
        "path": "/v1/calendars/coupons/create",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "id": "x",
            "code": "x",
            "remaining_count": 1,
            "valid_start_at": "2026-01-01T00:00:00Z",
            "valid_end_at": "2026-01-01T00:00:00Z",
            "percent_off": 1,
            "cents_off": 1,
            "currency": "solana_sol",
            "event_ticket_type_id": "x"
        },
        "idField": "id"
    },
    {
        "entity": "calendar_coupon",
        "accessor": "CalendarCoupon",
        "op": "list",
        "method": "GET",
        "path": "/v1/calendars/coupons/list",
        "args": [],
        "select": {
            "pagination_cursor": "v1",
            "pagination_limit": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "pagination_cursor",
            "pagination_limit"
        ],
        "queryArgs": [
            {
                "name": "pagination_cursor",
                "wire": "pagination_cursor"
            },
            {
                "name": "pagination_limit",
                "wire": "pagination_limit"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "id": "x",
                    "code": "x",
                    "remaining_count": 1,
                    "valid_start_at": "2026-01-01T00:00:00Z",
                    "valid_end_at": "2026-01-01T00:00:00Z",
                    "percent_off": 1,
                    "cents_off": 1,
                    "currency": "solana_sol",
                    "event_ticket_type_id": "x"
                }
            ],
            "has_more": true,
            "next_cursor": "x"
        },
        "idField": "id"
    },
    {
        "entity": "calendar_coupon",
        "accessor": "CalendarCoupon",
        "op": "update",
        "method": "POST",
        "path": "/v1/calendars/coupons/update",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "calendar_event",
        "accessor": "CalendarEvent",
        "op": "create",
        "method": "POST",
        "path": "/v1/calendars/events/add",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "id": "x",
            "status": "approved"
        },
        "idField": "id"
    },
    {
        "entity": "calendar_event",
        "accessor": "CalendarEvent",
        "op": "list",
        "method": "GET",
        "path": "/v1/calendars/events/list",
        "args": [],
        "select": {
            "access": "v1",
            "after": "v1",
            "before": "v1",
            "pagination_cursor": "v1",
            "pagination_limit": "v1",
            "platform": "v1",
            "sort_column": "v1",
            "sort_direction": "v1",
            "status": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "before",
            "after",
            "pagination_cursor",
            "pagination_limit",
            "platforms",
            "sort_column",
            "sort_direction",
            "status",
            "access"
        ],
        "queryArgs": [
            {
                "name": "access",
                "wire": "access"
            },
            {
                "name": "after",
                "wire": "after"
            },
            {
                "name": "before",
                "wire": "before"
            },
            {
                "name": "pagination_cursor",
                "wire": "pagination_cursor"
            },
            {
                "name": "pagination_limit",
                "wire": "pagination_limit"
            },
            {
                "name": "platform",
                "wire": "platforms"
            },
            {
                "name": "sort_column",
                "wire": "sort_column"
            },
            {
                "name": "sort_direction",
                "wire": "sort_direction"
            },
            {
                "name": "status",
                "wire": "status"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "platform": "x",
                    "id": "x",
                    "user_id": "x",
                    "calendar_id": "x",
                    "start_at": "2026-01-01T00:00:00Z",
                    "duration_interval": "x",
                    "end_at": "2026-01-01T00:00:00Z",
                    "created_at": "2026-01-01T00:00:00Z",
                    "timezone": "x",
                    "name": "x",
                    "cover_url": "x",
                    "url": "x",
                    "visibility": "public",
                    "location_type": "discord",
                    "location_visibility": "public",
                    "waitlist_status": "disabled",
                    "registration_open": true,
                    "require_approval": true,
                    "spots_remaining": 1,
                    "access": "x",
                    "tags": [
                        {
                            "id": "x",
                            "name": "x"
                        }
                    ],
                    "submitted_by": {
                        "id": "x",
                        "name": "x",
                        "avatar_url": "x",
                        "email": "x",
                        "first_name": "x",
                        "last_name": "x"
                    }
                }
            ],
            "has_more": true,
            "next_cursor": "x"
        },
        "idField": "id"
    },
    {
        "entity": "calendar_event",
        "accessor": "CalendarEvent",
        "op": "load",
        "method": "GET",
        "path": "/v1/calendars/events/lookup",
        "args": [],
        "select": {
            "event_api_id": "v1",
            "event_id": "v1",
            "platform": "v1",
            "url": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "platform",
            "url",
            "event_id",
            "event_api_id"
        ],
        "queryArgs": [
            {
                "name": "event_api_id",
                "wire": "event_api_id"
            },
            {
                "name": "event_id",
                "wire": "event_id"
            },
            {
                "name": "platform",
                "wire": "platform"
            },
            {
                "name": "url",
                "wire": "url"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "event": {
                "id": "x",
                "status": "approved",
                "submitted_by": {
                    "id": "x",
                    "name": "x",
                    "avatar_url": "x",
                    "email": "x",
                    "first_name": "x",
                    "last_name": "x"
                }
            }
        },
        "idField": "id"
    },
    {
        "entity": "calendar_event_approval",
        "accessor": "CalendarEventApproval",
        "op": "create",
        "method": "POST",
        "path": "/v1/calendars/events/approve",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "calendar_event_rejection",
        "accessor": "CalendarEventRejection",
        "op": "create",
        "method": "POST",
        "path": "/v1/calendars/events/reject",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "contact",
        "accessor": "Contact",
        "op": "create",
        "method": "POST",
        "path": "/v1/calendars/contacts/import",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "contact",
        "accessor": "Contact",
        "op": "list",
        "method": "GET",
        "path": "/v1/calendars/contacts/list",
        "args": [],
        "select": {
            "calendar_membership_tier_id": "v1",
            "membership_status": "v1",
            "pagination_cursor": "v1",
            "pagination_limit": "v1",
            "query": "v1",
            "sort_column": "v1",
            "sort_direction": "v1",
            "tag": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "query",
            "tags",
            "calendar_membership_tier_id",
            "membership_status",
            "pagination_cursor",
            "pagination_limit",
            "sort_column",
            "sort_direction"
        ],
        "queryArgs": [
            {
                "name": "calendar_membership_tier_id",
                "wire": "calendar_membership_tier_id"
            },
            {
                "name": "membership_status",
                "wire": "membership_status"
            },
            {
                "name": "pagination_cursor",
                "wire": "pagination_cursor"
            },
            {
                "name": "pagination_limit",
                "wire": "pagination_limit"
            },
            {
                "name": "query",
                "wire": "query"
            },
            {
                "name": "sort_column",
                "wire": "sort_column"
            },
            {
                "name": "sort_direction",
                "wire": "sort_direction"
            },
            {
                "name": "tag",
                "wire": "tags"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "id": "x",
                    "user_id": "x",
                    "created_at": "2026-01-01T00:00:00Z",
                    "event_approved_count": 1,
                    "event_checked_in_count": 1,
                    "revenue_usd_cents": 1,
                    "tags": [
                        {
                            "id": "x",
                            "name": "x"
                        }
                    ],
                    "membership": {
                        "status": "approved",
                        "calendar_membership_tier_id": "x",
                        "registration_answers": []
                    },
                    "name": "x",
                    "avatar_url": "x",
                    "email": "x",
                    "first_name": "x",
                    "last_name": "x"
                }
            ],
            "has_more": true,
            "next_cursor": "x"
        },
        "idField": "id"
    },
    {
        "entity": "contact",
        "accessor": "Contact",
        "op": "remove",
        "method": "POST",
        "path": "/v1/calendars/contacts/remove",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "contact_block",
        "accessor": "ContactBlock",
        "op": "create",
        "method": "POST",
        "path": "/v1/calendars/contacts/block",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "contact_restore",
        "accessor": "ContactRestore",
        "op": "create",
        "method": "POST",
        "path": "/v1/calendars/contacts/restore",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "contact_tag",
        "accessor": "ContactTag",
        "op": "create",
        "method": "POST",
        "path": "/v1/calendars/contact-tags/create",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "id": "x"
        },
        "idField": "id"
    },
    {
        "entity": "contact_tag",
        "accessor": "ContactTag",
        "op": "list",
        "method": "GET",
        "path": "/v1/calendars/contact-tags/list",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "id": "x",
                    "name": "x",
                    "color": "x"
                }
            ],
            "has_more": true
        },
        "idField": "id"
    },
    {
        "entity": "contact_tag",
        "accessor": "ContactTag",
        "op": "remove",
        "method": "POST",
        "path": "/v1/calendars/contact-tags/delete",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "contact_tag",
        "accessor": "ContactTag",
        "op": "update",
        "method": "POST",
        "path": "/v1/calendars/contact-tags/update",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "contact_tag_assignment",
        "accessor": "ContactTagAssignment",
        "op": "create",
        "method": "POST",
        "path": "/v1/calendars/contact-tags/apply",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "applied_count": 1,
            "skipped_count": 1
        },
        "idField": "id"
    },
    {
        "entity": "contact_tag_assignment",
        "accessor": "ContactTagAssignment",
        "op": "remove",
        "method": "POST",
        "path": "/v1/calendars/contact-tags/unapply",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "removed_count": 1,
            "skipped_count": 1
        },
        "idField": "id"
    },
    {
        "entity": "cover_image",
        "accessor": "CoverImage",
        "op": "list",
        "method": "GET",
        "path": "/v1/images/search",
        "args": [],
        "select": {
            "query": "v1",
            "pagination_cursor": "v1",
            "pagination_limit": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "query",
            "pagination_cursor",
            "pagination_limit"
        ],
        "queryArgs": [
            {
                "name": "pagination_cursor",
                "wire": "pagination_cursor"
            },
            {
                "name": "pagination_limit",
                "wire": "pagination_limit"
            },
            {
                "name": "query",
                "wire": "query"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "id": "x",
                    "image_url": "x",
                    "description": "x",
                    "tags": [
                        "x"
                    ],
                    "colors": [
                        "x"
                    ]
                }
            ],
            "has_more": true,
            "next_cursor": "x"
        },
        "idField": "id"
    },
    {
        "entity": "entity_lookup",
        "accessor": "EntityLookup",
        "op": "load",
        "method": "GET",
        "path": "/v1/entities/lookup",
        "args": [],
        "select": {
            "slug": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "slug"
        ],
        "queryArgs": [
            {
                "name": "slug",
                "wire": "slug"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entity": {
                "type": "x",
                "calendar": {
                    "id": "x",
                    "name": "x",
                    "slug": "x",
                    "avatar_url": "x"
                }
            }
        },
        "idField": "id"
    },
    {
        "entity": "event",
        "accessor": "Event",
        "op": "create",
        "method": "POST",
        "path": "/v1/events/create",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "id": "x"
        },
        "idField": "id"
    },
    {
        "entity": "event",
        "accessor": "Event",
        "op": "load",
        "method": "GET",
        "path": "/v1/events/get",
        "args": [],
        "select": {
            "event_id": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "event_id"
        ],
        "queryArgs": [
            {
                "name": "event_id",
                "wire": "event_id"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "platform": "x",
            "id": "x",
            "user_id": "x",
            "calendar_id": "x",
            "start_at": "2026-01-01T00:00:00Z",
            "duration_interval": "x",
            "end_at": "2026-01-01T00:00:00Z",
            "created_at": "2026-01-01T00:00:00Z",
            "timezone": "x",
            "name": "x",
            "cover_url": "x",
            "url": "x",
            "visibility": "public",
            "location_type": "discord",
            "location_visibility": "public",
            "waitlist_status": "disabled",
            "registration_open": true,
            "require_approval": true,
            "spots_remaining": 1,
            "display_price": {
                "amount": 1,
                "currency": "solana_sol",
                "is_flexible": true
            },
            "access": "x",
            "geo_address_json": {
                "address": "x",
                "city": "x",
                "region": "x",
                "country": "x",
                "city_state": "x",
                "full_address": "x",
                "google_maps_place_id": "x",
                "apple_maps_place_id": "x",
                "description": "x"
            },
            "coordinate": {
                "longitude": 1,
                "latitude": 1
            },
            "description": "x",
            "description_md": "x",
            "hosts": [
                {
                    "id": "x",
                    "name": "x",
                    "avatar_url": "x"
                }
            ]
        },
        "idField": "id"
    },
    {
        "entity": "event",
        "accessor": "Event",
        "op": "remove",
        "method": "POST",
        "path": "/v1/events/cancel",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "event",
        "accessor": "Event",
        "op": "update",
        "method": "POST",
        "path": "/v1/events/update",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "event_blast",
        "accessor": "EventBlast",
        "op": "create",
        "method": "POST",
        "path": "/v1/events/blasts/create",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "id": "x",
            "event_id": "x",
            "subject": "x",
            "content_md": "x",
            "status": "scheduled",
            "scheduled_for": "2026-01-01T00:00:00Z",
            "sent_at": "2026-01-01T00:00:00Z",
            "recipient_groups": [
                {
                    "status": "approved",
                    "event_ticket_type_id": "x"
                }
            ],
            "recipient_count": 1,
            "email_open_count": 1,
            "sender": {
                "type": "user",
                "name": "x"
            },
            "can_edit": true,
            "can_reschedule": true
        },
        "idField": "id"
    },
    {
        "entity": "event_blast",
        "accessor": "EventBlast",
        "op": "list",
        "method": "GET",
        "path": "/v1/events/blasts/list",
        "args": [],
        "select": {
            "event_id": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "event_id"
        ],
        "queryArgs": [
            {
                "name": "event_id",
                "wire": "event_id"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "id": "x",
                    "event_id": "x",
                    "subject": "x",
                    "content_md": "x",
                    "status": "scheduled",
                    "scheduled_for": "2026-01-01T00:00:00Z",
                    "sent_at": "2026-01-01T00:00:00Z",
                    "recipient_groups": [
                        {
                            "status": "approved",
                            "event_ticket_type_id": "x"
                        }
                    ],
                    "recipient_count": 1,
                    "email_open_count": 1,
                    "sender": {
                        "type": "user",
                        "name": "x"
                    },
                    "can_edit": true,
                    "can_reschedule": true
                }
            ]
        },
        "idField": "id"
    },
    {
        "entity": "event_blast",
        "accessor": "EventBlast",
        "op": "load",
        "method": "GET",
        "path": "/v1/events/blasts/get",
        "args": [],
        "select": {
            "blast_id": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "blast_id"
        ],
        "queryArgs": [
            {
                "name": "blast_id",
                "wire": "blast_id"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "id": "x",
            "event_id": "x",
            "subject": "x",
            "content_md": "x",
            "status": "scheduled",
            "scheduled_for": "2026-01-01T00:00:00Z",
            "sent_at": "2026-01-01T00:00:00Z",
            "recipient_groups": [
                {
                    "status": "approved",
                    "event_ticket_type_id": "x"
                }
            ],
            "recipient_count": 1,
            "email_open_count": 1,
            "sender": {
                "type": "user",
                "name": "x"
            },
            "can_edit": true,
            "can_reschedule": true
        },
        "idField": "id"
    },
    {
        "entity": "event_blast",
        "accessor": "EventBlast",
        "op": "remove",
        "method": "POST",
        "path": "/v1/events/blasts/delete",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "event_blast",
        "accessor": "EventBlast",
        "op": "update",
        "method": "POST",
        "path": "/v1/events/blasts/update",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "id": "x",
            "event_id": "x",
            "subject": "x",
            "content_md": "x",
            "status": "scheduled",
            "scheduled_for": "2026-01-01T00:00:00Z",
            "sent_at": "2026-01-01T00:00:00Z",
            "recipient_groups": [
                {
                    "status": "approved",
                    "event_ticket_type_id": "x"
                }
            ],
            "recipient_count": 1,
            "email_open_count": 1,
            "sender": {
                "type": "user",
                "name": "x"
            },
            "can_edit": true,
            "can_reschedule": true
        },
        "idField": "id"
    },
    {
        "entity": "event_cancel_request",
        "accessor": "EventCancelRequest",
        "op": "create",
        "method": "POST",
        "path": "/v1/events/cancel/request",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "cancellation_token": "x",
            "is_paid": true,
            "guest_count": 1
        },
        "idField": "id"
    },
    {
        "entity": "event_coupon",
        "accessor": "EventCoupon",
        "op": "create",
        "method": "POST",
        "path": "/v1/events/coupons/create",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "id": "x",
            "code": "x",
            "remaining_count": 1,
            "valid_start_at": "2026-01-01T00:00:00Z",
            "valid_end_at": "2026-01-01T00:00:00Z",
            "percent_off": 1,
            "cents_off": 1,
            "currency": "solana_sol",
            "event_ticket_type_id": "x"
        },
        "idField": "id"
    },
    {
        "entity": "event_coupon",
        "accessor": "EventCoupon",
        "op": "list",
        "method": "GET",
        "path": "/v1/events/coupons/list",
        "args": [],
        "select": {
            "event_id": "v1",
            "pagination_cursor": "v1",
            "pagination_limit": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "event_id",
            "pagination_cursor",
            "pagination_limit"
        ],
        "queryArgs": [
            {
                "name": "event_id",
                "wire": "event_id"
            },
            {
                "name": "pagination_cursor",
                "wire": "pagination_cursor"
            },
            {
                "name": "pagination_limit",
                "wire": "pagination_limit"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "id": "x",
                    "code": "x",
                    "remaining_count": 1,
                    "valid_start_at": "2026-01-01T00:00:00Z",
                    "valid_end_at": "2026-01-01T00:00:00Z",
                    "percent_off": 1,
                    "cents_off": 1,
                    "currency": "solana_sol",
                    "event_ticket_type_id": "x"
                }
            ],
            "has_more": true,
            "next_cursor": "x"
        },
        "idField": "id"
    },
    {
        "entity": "event_coupon",
        "accessor": "EventCoupon",
        "op": "update",
        "method": "POST",
        "path": "/v1/events/coupons/update",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "event_tag",
        "accessor": "EventTag",
        "op": "create",
        "method": "POST",
        "path": "/v1/calendars/event-tags/create",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "id": "x"
        },
        "idField": "id"
    },
    {
        "entity": "event_tag",
        "accessor": "EventTag",
        "op": "list",
        "method": "GET",
        "path": "/v1/calendars/event-tags/list",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "id": "x",
                    "name": "x",
                    "color": "x"
                }
            ],
            "has_more": true
        },
        "idField": "id"
    },
    {
        "entity": "event_tag",
        "accessor": "EventTag",
        "op": "remove",
        "method": "POST",
        "path": "/v1/calendars/event-tags/delete",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "event_tag",
        "accessor": "EventTag",
        "op": "update",
        "method": "POST",
        "path": "/v1/calendars/event-tags/update",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "event_tag_assignment",
        "accessor": "EventTagAssignment",
        "op": "create",
        "method": "POST",
        "path": "/v1/calendars/event-tags/apply",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "applied_count": 1,
            "skipped_count": 1
        },
        "idField": "id"
    },
    {
        "entity": "event_tag_assignment",
        "accessor": "EventTagAssignment",
        "op": "remove",
        "method": "POST",
        "path": "/v1/calendars/event-tags/unapply",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "removed_count": 1,
            "skipped_count": 1
        },
        "idField": "id"
    },
    {
        "entity": "guest",
        "accessor": "Guest",
        "op": "create",
        "method": "POST",
        "path": "/v1/events/guests/add",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "skipped": [
                {
                    "email": "x"
                }
            ]
        },
        "idField": "id"
    },
    {
        "entity": "guest",
        "accessor": "Guest",
        "op": "list",
        "method": "GET",
        "path": "/v1/events/guests/list",
        "args": [],
        "select": {
            "event_id": "v1",
            "approval_status": "v1",
            "pagination_cursor": "v1",
            "pagination_limit": "v1",
            "sort_column": "v1",
            "sort_direction": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "event_id",
            "approval_status",
            "pagination_cursor",
            "pagination_limit",
            "sort_column",
            "sort_direction"
        ],
        "queryArgs": [
            {
                "name": "approval_status",
                "wire": "approval_status"
            },
            {
                "name": "event_id",
                "wire": "event_id"
            },
            {
                "name": "pagination_cursor",
                "wire": "pagination_cursor"
            },
            {
                "name": "pagination_limit",
                "wire": "pagination_limit"
            },
            {
                "name": "sort_column",
                "wire": "sort_column"
            },
            {
                "name": "sort_direction",
                "wire": "sort_direction"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "id": "x",
                    "user_id": "x",
                    "user_email": "x",
                    "user_name": "x",
                    "user_first_name": "x",
                    "user_last_name": "x",
                    "approval_status": "approved",
                    "check_in_qr_code": "x",
                    "eth_address": "x",
                    "invited_at": "2026-01-01T00:00:00Z",
                    "joined_at": "2026-01-01T00:00:00Z",
                    "phone_number": "x",
                    "registered_at": "2026-01-01T00:00:00Z",
                    "registration_answers": [
                        {}
                    ],
                    "solana_address": "x",
                    "utm_source": "x",
                    "attribution_params": {},
                    "event_tickets": [
                        {
                            "id": "x",
                            "amount": 1,
                            "amount_discount": 1,
                            "amount_tax": 1,
                            "currency": "solana_sol",
                            "checked_in_at": "2026-01-01T00:00:00Z",
                            "event_ticket_type_id": "x",
                            "is_captured": true,
                            "name": "x"
                        }
                    ]
                }
            ],
            "has_more": true,
            "next_cursor": "x"
        },
        "idField": "id"
    },
    {
        "entity": "guest",
        "accessor": "Guest",
        "op": "load",
        "method": "GET",
        "path": "/v1/events/guests/get",
        "args": [],
        "select": {
            "event_id": "v1",
            "id": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "event_id",
            "id"
        ],
        "queryArgs": [
            {
                "name": "event_id",
                "wire": "event_id"
            },
            {
                "name": "id",
                "wire": "id"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "id": "x",
            "user_id": "x",
            "user_email": "x",
            "user_name": "x",
            "user_first_name": "x",
            "user_last_name": "x",
            "approval_status": "approved",
            "check_in_qr_code": "x",
            "eth_address": "x",
            "invited_at": "2026-01-01T00:00:00Z",
            "joined_at": "2026-01-01T00:00:00Z",
            "phone_number": "x",
            "registered_at": "2026-01-01T00:00:00Z",
            "registration_answers": [
                {
                    "label": "x",
                    "question_id": "x",
                    "value": true,
                    "question_type": "x"
                }
            ],
            "solana_address": "x",
            "utm_source": "x",
            "attribution_params": {},
            "event_tickets": [
                {
                    "id": "x",
                    "amount": 1,
                    "amount_discount": 1,
                    "amount_tax": 1,
                    "currency": "solana_sol",
                    "checked_in_at": "2026-01-01T00:00:00Z",
                    "event_ticket_type_id": "x",
                    "is_captured": true,
                    "name": "x"
                }
            ],
            "event_ticket_orders": [
                {
                    "id": "x",
                    "amount": 1,
                    "amount_discount": 1,
                    "amount_tax": 1,
                    "currency": "solana_sol",
                    "coupon_info": {
                        "api_id": "x",
                        "percent_off": 1,
                        "cents_off": 1,
                        "currency": "solana_sol",
                        "code": "x"
                    },
                    "is_captured": true,
                    "amount_refunded": 1
                }
            ]
        },
        "idField": "id"
    },
    {
        "entity": "guest",
        "accessor": "Guest",
        "op": "update",
        "method": "POST",
        "path": "/v1/events/guests/update-status",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "guest_invite",
        "accessor": "GuestInvite",
        "op": "create",
        "method": "POST",
        "path": "/v1/events/guests/send-invites",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "skipped": [
                {
                    "email": "x"
                }
            ]
        },
        "idField": "id"
    },
    {
        "entity": "guest_ticket",
        "accessor": "GuestTicket",
        "op": "update",
        "method": "POST",
        "path": "/v1/events/guests/update-tickets",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "refunds": [
                {
                    "event_ticket_order_id": "x",
                    "amount": 1,
                    "currency": "solana_sol"
                }
            ]
        },
        "idField": "id"
    },
    {
        "entity": "host",
        "accessor": "Host",
        "op": "create",
        "method": "POST",
        "path": "/v1/events/hosts/add",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "host",
        "accessor": "Host",
        "op": "remove",
        "method": "POST",
        "path": "/v1/events/hosts/remove",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "host",
        "accessor": "Host",
        "op": "update",
        "method": "POST",
        "path": "/v1/events/hosts/update",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "image_upload",
        "accessor": "ImageUpload",
        "op": "create",
        "method": "POST",
        "path": "/v1/images/create-upload-url",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "upload_url": "x",
            "file_url": "x"
        },
        "idField": "id"
    },
    {
        "entity": "member",
        "accessor": "Member",
        "op": "create",
        "method": "POST",
        "path": "/v1/memberships/members/add",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "membership_id": "x",
            "status": "approved"
        },
        "idField": "id"
    },
    {
        "entity": "member",
        "accessor": "Member",
        "op": "update",
        "method": "POST",
        "path": "/v1/memberships/members/update-status",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "membership_tier",
        "accessor": "MembershipTier",
        "op": "list",
        "method": "GET",
        "path": "/v1/memberships/tiers/list",
        "args": [],
        "select": {
            "pagination_cursor": "v1",
            "pagination_limit": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "pagination_cursor",
            "pagination_limit"
        ],
        "queryArgs": [
            {
                "name": "pagination_cursor",
                "wire": "pagination_cursor"
            },
            {
                "name": "pagination_limit",
                "wire": "pagination_limit"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "id": "x",
                    "name": "x",
                    "description": "x",
                    "tint_color": "x",
                    "access_info": {
                        "type": "x",
                        "require_approval": true
                    },
                    "is_hidden": true,
                    "registration_questions": [
                        {
                            "id": "x",
                            "label": "x",
                            "required": true,
                            "source": {},
                            "question_type": "x"
                        }
                    ]
                }
            ],
            "has_more": true,
            "next_cursor": "x"
        },
        "idField": "id"
    },
    {
        "entity": "organization_admin",
        "accessor": "OrganizationAdmin",
        "op": "list",
        "method": "GET",
        "path": "/v1/organizations/admins/list",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "id": "x",
                    "name": "x",
                    "avatar_url": "x",
                    "email": "x",
                    "first_name": "x",
                    "last_name": "x",
                    "api_id": "x"
                }
            ]
        },
        "idField": "id"
    },
    {
        "entity": "organization_calendar",
        "accessor": "OrganizationCalendar",
        "op": "create",
        "method": "POST",
        "path": "/v2/organizations/calendars/create",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "id": "x",
            "launch_status": "launched",
            "tint_color": "x",
            "name": "x",
            "slug": "x",
            "avatar_url": "x",
            "url": "x",
            "description": "x",
            "social_image_url": "x",
            "cover_image_url": "x",
            "is_personal": true,
            "location": {
                "city": "x",
                "region": "x",
                "country": "x",
                "country_code": "x",
                "timezone": "x"
            },
            "coordinate": {
                "longitude": 1,
                "latitude": 1
            },
            "instagram_handle": "x",
            "twitter_handle": "x",
            "youtube_handle": "x",
            "tiktok_handle": "x",
            "linkedin_handle": "x",
            "website": "x"
        },
        "idField": "id"
    },
    {
        "entity": "organization_calendar",
        "accessor": "OrganizationCalendar",
        "op": "list",
        "method": "GET",
        "path": "/v1/organizations/calendars/list",
        "args": [],
        "select": {
            "pagination_cursor": "v1",
            "pagination_limit": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "pagination_cursor",
            "pagination_limit"
        ],
        "queryArgs": [
            {
                "name": "pagination_cursor",
                "wire": "pagination_cursor"
            },
            {
                "name": "pagination_limit",
                "wire": "pagination_limit"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "id": "x",
                    "launch_status": "launched",
                    "tint_color": "x",
                    "name": "x",
                    "slug": "x",
                    "avatar_url": "x",
                    "url": "x",
                    "description": "x",
                    "social_image_url": "x",
                    "cover_image_url": "x",
                    "is_personal": true,
                    "location": {
                        "city": "x",
                        "region": "x",
                        "country": "x",
                        "country_code": "x",
                        "timezone": "x"
                    },
                    "coordinate": {
                        "longitude": 1,
                        "latitude": 1
                    },
                    "instagram_handle": "x",
                    "twitter_handle": "x",
                    "youtube_handle": "x",
                    "tiktok_handle": "x",
                    "linkedin_handle": "x",
                    "website": "x"
                }
            ],
            "has_more": true,
            "next_cursor": "x"
        },
        "idField": "id"
    },
    {
        "entity": "organization_event",
        "accessor": "OrganizationEvent",
        "op": "list",
        "method": "GET",
        "path": "/v1/organizations/events/list",
        "args": [],
        "select": {
            "after": "v1",
            "before": "v1",
            "pagination_cursor": "v1",
            "pagination_limit": "v1",
            "sort_direction": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "before",
            "after",
            "pagination_cursor",
            "pagination_limit",
            "sort_direction"
        ],
        "queryArgs": [
            {
                "name": "after",
                "wire": "after"
            },
            {
                "name": "before",
                "wire": "before"
            },
            {
                "name": "pagination_cursor",
                "wire": "pagination_cursor"
            },
            {
                "name": "pagination_limit",
                "wire": "pagination_limit"
            },
            {
                "name": "sort_direction",
                "wire": "sort_direction"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "platform": "x",
                    "id": "x",
                    "user_id": "x",
                    "calendar_id": "x",
                    "start_at": "2026-01-01T00:00:00Z",
                    "duration_interval": "x",
                    "end_at": "2026-01-01T00:00:00Z",
                    "created_at": "2026-01-01T00:00:00Z",
                    "timezone": "x",
                    "name": "x",
                    "geo_address_json": {
                        "address": "x",
                        "city": "x",
                        "region": "x",
                        "country": "x",
                        "city_state": "x",
                        "full_address": "x",
                        "google_maps_place_id": "x",
                        "apple_maps_place_id": "x",
                        "description": "x"
                    },
                    "coordinate": {
                        "longitude": 1,
                        "latitude": 1
                    },
                    "meeting_url": "x",
                    "location_type": "discord",
                    "location_visibility": "public",
                    "cover_url": "x",
                    "registration_questions": [
                        {
                            "id": "x",
                            "label": "x",
                            "required": true,
                            "source": {},
                            "question_type": "x"
                        }
                    ],
                    "url": "x",
                    "visibility": "public",
                    "waitlist_status": "disabled",
                    "registration_open": true,
                    "require_approval": true,
                    "max_capacity": 1,
                    "can_register_for_multiple_tickets": true,
                    "spots_remaining": 1,
                    "display_price": {
                        "amount": 1,
                        "currency": "solana_sol",
                        "is_flexible": true
                    },
                    "feedback_email": {
                        "enabled": true,
                        "delay": "x"
                    },
                    "api_id": "x",
                    "user_api_id": "x",
                    "calendar_api_id": "x",
                    "zoom_meeting_url": "x",
                    "geo_latitude": "x",
                    "geo_longitude": "x",
                    "managing_calendars": [
                        {
                            "id": "x",
                            "launch_status": "launched",
                            "tint_color": "x",
                            "name": "x",
                            "slug": "x",
                            "avatar_url": "x",
                            "url": "x",
                            "description": "x",
                            "social_image_url": "x",
                            "cover_image_url": "x",
                            "is_personal": true,
                            "location": {},
                            "coordinate": {},
                            "instagram_handle": "x",
                            "twitter_handle": "x",
                            "youtube_handle": "x",
                            "tiktok_handle": "x",
                            "linkedin_handle": "x",
                            "website": "x",
                            "status": "approved"
                        }
                    ]
                }
            ],
            "has_more": true,
            "next_cursor": "x"
        },
        "idField": "id"
    },
    {
        "entity": "organization_event_transfer",
        "accessor": "OrganizationEventTransfer",
        "op": "create",
        "method": "POST",
        "path": "/v1/organizations/events/transfer-calendar",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "place",
        "accessor": "Place",
        "op": "list",
        "method": "GET",
        "path": "/v1/places/search",
        "args": [],
        "select": {
            "query": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "query"
        ],
        "queryArgs": [
            {
                "name": "query",
                "wire": "query"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "place_id": "x",
                    "name": "x",
                    "full_address": "x",
                    "coordinate": {
                        "longitude": 1,
                        "latitude": 1
                    }
                }
            ]
        },
        "idField": "id"
    },
    {
        "entity": "ticket_type",
        "accessor": "TicketType",
        "op": "create",
        "method": "POST",
        "path": "/v1/events/ticket-types/create",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "name": "x",
            "require_approval": true,
            "is_hidden": true,
            "description": "x",
            "valid_start_at": "2026-01-01T00:00:00Z",
            "valid_end_at": "2026-01-01T00:00:00Z",
            "max_capacity": 1,
            "type": "free",
            "cents": 1,
            "currency": "x",
            "is_flexible": true,
            "min_cents": 1,
            "id": "x"
        },
        "idField": "id"
    },
    {
        "entity": "ticket_type",
        "accessor": "TicketType",
        "op": "list",
        "method": "GET",
        "path": "/v1/events/ticket-types/list",
        "args": [],
        "select": {
            "event_id": "v1",
            "include_hidden": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "event_id",
            "include_hidden"
        ],
        "queryArgs": [
            {
                "name": "event_id",
                "wire": "event_id"
            },
            {
                "name": "include_hidden",
                "wire": "include_hidden"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "name": "x",
                    "require_approval": true,
                    "is_hidden": true,
                    "description": "x",
                    "valid_start_at": "2026-01-01T00:00:00Z",
                    "valid_end_at": "2026-01-01T00:00:00Z",
                    "max_capacity": 1,
                    "type": "free",
                    "cents": 1,
                    "currency": "x",
                    "is_flexible": true,
                    "min_cents": 1,
                    "id": "x"
                }
            ]
        },
        "idField": "id"
    },
    {
        "entity": "ticket_type",
        "accessor": "TicketType",
        "op": "load",
        "method": "GET",
        "path": "/v1/events/ticket-types/get",
        "args": [],
        "select": {
            "event_ticket_type_id": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "event_ticket_type_id"
        ],
        "queryArgs": [
            {
                "name": "event_ticket_type_id",
                "wire": "event_ticket_type_id"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "name": "x",
            "require_approval": true,
            "is_hidden": true,
            "description": "x",
            "valid_start_at": "2026-01-01T00:00:00Z",
            "valid_end_at": "2026-01-01T00:00:00Z",
            "max_capacity": 1,
            "type": "free",
            "cents": 1,
            "currency": "x",
            "is_flexible": true,
            "min_cents": 1,
            "id": "x"
        },
        "idField": "id"
    },
    {
        "entity": "ticket_type",
        "accessor": "TicketType",
        "op": "remove",
        "method": "POST",
        "path": "/v1/events/ticket-types/delete",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "ticket_type",
        "accessor": "TicketType",
        "op": "update",
        "method": "POST",
        "path": "/v1/events/ticket-types/update",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "name": "x",
            "require_approval": true,
            "is_hidden": true,
            "description": "x",
            "valid_start_at": "2026-01-01T00:00:00Z",
            "valid_end_at": "2026-01-01T00:00:00Z",
            "max_capacity": 1,
            "type": "free",
            "cents": 1,
            "currency": "x",
            "is_flexible": true,
            "min_cents": 1,
            "id": "x"
        },
        "idField": "id"
    },
    {
        "entity": "user",
        "accessor": "User",
        "op": "load",
        "method": "GET",
        "path": "/v1/users/get-self",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "id": "x",
            "name": "x",
            "avatar_url": "x",
            "email": "x",
            "first_name": "x",
            "last_name": "x"
        },
        "idField": "id"
    },
    {
        "entity": "webhook",
        "accessor": "Webhook",
        "op": "create",
        "method": "POST",
        "path": "/v2/webhooks/create",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "id": "x",
            "url": "x",
            "event_types": [
                "*"
            ],
            "status": "active",
            "secret": "x",
            "created_at": "2026-01-01T00:00:00Z"
        },
        "idField": "id"
    },
    {
        "entity": "webhook",
        "accessor": "Webhook",
        "op": "list",
        "method": "GET",
        "path": "/v1/webhooks/list",
        "args": [],
        "select": {
            "pagination_cursor": "v1",
            "pagination_limit": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "pagination_cursor",
            "pagination_limit"
        ],
        "queryArgs": [
            {
                "name": "pagination_cursor",
                "wire": "pagination_cursor"
            },
            {
                "name": "pagination_limit",
                "wire": "pagination_limit"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "entries": [
                {
                    "id": "x",
                    "url": "x",
                    "event_types": [
                        "*"
                    ],
                    "status": "active",
                    "secret": "x",
                    "created_at": "2026-01-01T00:00:00Z"
                }
            ],
            "has_more": true,
            "next_cursor": "x"
        },
        "idField": "id"
    },
    {
        "entity": "webhook",
        "accessor": "Webhook",
        "op": "load",
        "method": "GET",
        "path": "/v2/webhooks/get",
        "args": [],
        "select": {
            "id": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "id"
        ],
        "queryArgs": [
            {
                "name": "id",
                "wire": "id"
            }
        ],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "id": "x",
            "url": "x",
            "event_types": [
                "*"
            ],
            "status": "active",
            "secret": "x",
            "created_at": "2026-01-01T00:00:00Z"
        },
        "idField": "id"
    },
    {
        "entity": "webhook",
        "accessor": "Webhook",
        "op": "remove",
        "method": "POST",
        "path": "/v1/webhooks/delete",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {},
        "idField": "id"
    },
    {
        "entity": "webhook",
        "accessor": "Webhook",
        "op": "update",
        "method": "POST",
        "path": "/v2/webhooks/update",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [
            [
                {
                    "in": "header",
                    "name": "x-luma-api-key"
                }
            ]
        ],
        "status": 200,
        "sample": {
            "id": "x",
            "url": "x",
            "event_types": [
                "*"
            ],
            "status": "active",
            "secret": "x",
            "created_at": "2026-01-01T00:00:00Z"
        },
        "idField": "id"
    }
];
(0, node_test_1.describe)('definition', () => {
    for (const point of PLAN) {
        (0, node_test_1.test)(point.entity + '.' + point.op + ' ' + point.method + ' ' + point.path, async (t) => {
            const control = (0, utility_1.isControlSkipped)('entityOp', point.entity + '.' + point.op, 'definition');
            if (control.skip) {
                t.skip(control.reason || 'skipped via sdk-test-control.json');
                return;
            }
            await (0, definition_runner_1.runDefinitionPoint)(__1.SDK, point);
        });
    }
});
//# sourceMappingURL=definition.test.js.map