"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FEATURE_PLUGINS = exports.config = void 0;
const DebugFeature_1 = require("./feature/debug/DebugFeature");
const IdempotencyFeature_1 = require("./feature/idempotency/IdempotencyFeature");
const MetricsFeature_1 = require("./feature/metrics/MetricsFeature");
const PagingFeature_1 = require("./feature/paging/PagingFeature");
const RatelimitFeature_1 = require("./feature/ratelimit/RatelimitFeature");
const RetryFeature_1 = require("./feature/retry/RetryFeature");
const SecretsFeature_1 = require("./feature/secrets/SecretsFeature");
const TestFeature_1 = require("./feature/test/TestFeature");
const TimeoutFeature_1 = require("./feature/timeout/TimeoutFeature");
const FEATURE_CLASS = {
    debug: DebugFeature_1.DebugFeature,
    idempotency: IdempotencyFeature_1.IdempotencyFeature,
    metrics: MetricsFeature_1.MetricsFeature,
    paging: PagingFeature_1.PagingFeature,
    ratelimit: RatelimitFeature_1.RatelimitFeature,
    retry: RetryFeature_1.RetryFeature,
    secrets: SecretsFeature_1.SecretsFeature,
    test: TestFeature_1.TestFeature,
    timeout: TimeoutFeature_1.TimeoutFeature,
};
const FEATURE_PLUGINS = {};
exports.FEATURE_PLUGINS = FEATURE_PLUGINS;
class Config {
    makeFeature(fn) {
        const fc = FEATURE_CLASS[fn];
        const fi = new fc();
        return fi;
    }
    // False for a feature added at runtime via options.extend (station's
    // adopt path) - the constructor uses this to skip makeFeature for names
    // no generated class backs.
    hasFeature(fn) {
        return null != FEATURE_CLASS[fn];
    }
    main = {
        name: 'Luma',
        slug: "luma",
        version: "0.0.1",
        target: "ts",
    };
    feature = {
        debug: {
            "options": {
                "active": false,
                "max": 100,
                "redact": [
                    "authorization",
                    "cookie",
                    "set-cookie",
                    "api-key",
                    "apikey",
                    "x-api-key",
                    "idempotency-key"
                ]
            },
            "optspec": {
                "now": "`$FUNCTION`",
                "onEntry": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "none"
        },
        idempotency: {
            "options": {
                "active": false,
                "header": "Idempotency-Key",
                "methods": [
                    "POST",
                    "PUT",
                    "PATCH",
                    "DELETE"
                ],
                "ops": [
                    "create",
                    "update",
                    "remove"
                ]
            },
            "optspec": {
                "keygen": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "none"
        },
        metrics: {
            "options": {
                "active": false
            },
            "optspec": {
                "now": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "none"
        },
        paging: {
            "options": {
                "active": false,
                "afterVar": "after",
                "cursorParam": "cursor",
                "firstVar": "first",
                "limitParam": "limit",
                "pageParam": "page",
                "startPage": 1
            },
            "optspec": {
                "limit": "`$NUMBER`",
                "ops": "`$LIST`"
            },
            "strict": false,
            "transport": "none"
        },
        ratelimit: {
            "options": {
                "active": false,
                "burst": 5,
                "rate": 5
            },
            "optspec": {
                "now": "`$FUNCTION`",
                "sleep": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "wrap"
        },
        retry: {
            "options": {
                "active": false,
                "factor": 2,
                "maxDelay": 2000,
                "minDelay": 50,
                "retries": 2,
                "statuses": [
                    408,
                    425,
                    429,
                    500,
                    502,
                    503,
                    504
                ]
            },
            "optspec": {
                "jitter": "`$BOOLEAN`",
                "sleep": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "wrap"
        },
        secrets: {
            "options": {
                "active": false,
                "cache": true,
                "exchange": {
                    "active": false,
                    "method": "POST",
                    "path": "auth/token",
                    "refresh": "",
                    "request": "refresh_token",
                    "response": "access_token",
                    "retries": 1,
                    "statuses": [
                        401
                    ]
                },
                "name": "apikey",
                "providers": []
            },
            "optspec": {},
            "strict": false,
            "transport": "wrap"
        },
        test: {
            "options": {
                "active": false
            },
            "optspec": {
                "entity": "`$MAP`",
                "net": "`$MAP`"
            },
            "strict": false,
            "transport": "base"
        },
        timeout: {
            "options": {
                "active": false,
                "ms": 30000
            },
            "optspec": {
                "clearTimer": "`$FUNCTION`",
                "now": "`$FUNCTION`",
                "setTimer": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "wrap"
        },
    };
    options = {
        base: "https://public-api.luma.com",
        auth: {
            prefix: '',
            name: 'x-luma-api-key',
        },
        headers: {
            "content-type": "application/json"
        },
        entity: {
            api_key: {},
            calendar: {},
            calendar_admin: {},
            calendar_coupon: {},
            calendar_event: {},
            calendar_event_approval: {},
            calendar_event_rejection: {},
            contact: {},
            contact_block: {},
            contact_restore: {},
            contact_tag: {},
            contact_tag_assignment: {},
            cover_image: {},
            entity_lookup: {},
            event: {},
            event_blast: {},
            event_cancel_request: {},
            event_coupon: {},
            event_tag: {},
            event_tag_assignment: {},
            guest: {},
            guest_invite: {},
            guest_ticket: {},
            host: {},
            image_upload: {},
            member: {},
            membership_tier: {},
            organization_admin: {},
            organization_calendar: {},
            organization_event: {},
            organization_event_transfer: {},
            place: {},
            ticket_type: {},
            user: {},
            webhook: {},
        }
    };
    entity = {
        "api_key": {
            "fields": [
                {
                    "name": "acting_user",
                    "title": "Acting User",
                    "type": "`$ANY`",
                    "req": true,
                    "short": "The user this key’s requests act as: the calendar owner, for a personal calendar’s key."
                },
                {
                    "name": "calendar",
                    "title": "Calendar",
                    "type": "`$ANY`",
                    "req": true,
                    "short": "The calendar this request acts on: the key’s calendar, or for an organization key the calendar in the `x-luma-calendar-id` header."
                },
                {
                    "name": "created_at",
                    "title": "Created At",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "ISO 8601 Datetime.",
                    "format": "date-time"
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "API key ID, this usually starts with apik-"
                },
                {
                    "name": "last_used_at",
                    "title": "Last Used At",
                    "type": "`$ANY`",
                    "req": true,
                    "short": "When the key was last used, updated at most every 15 minutes."
                },
                {
                    "name": "masked_key",
                    "title": "Masked Key",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The key with all but its prefix (like `luma_sk_`) and last characters hidden."
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "scope",
                    "title": "Scope",
                    "type": "`$ANY`",
                    "req": true,
                    "short": "What the key can access: a single calendar, or every calendar in an organization."
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "api_key",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/api-keys/get-self",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "api-keys"
                                },
                                {
                                    "lit": "get-self"
                                }
                            ],
                            "parts": [
                                "v1",
                                "api-keys",
                                "get-self"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "calendar": {
            "fields": [
                {
                    "name": "avatar_url",
                    "title": "Avatar Url",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "Specify an image that has been uploaded to the Luma CDN.",
                    "format": "uri"
                },
                {
                    "name": "calendar_id",
                    "title": "Calendar Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Calendar ID, this usually starts with cal-."
                },
                {
                    "name": "coordinate",
                    "title": "Coordinate",
                    "type": "`$ANY`",
                    "req": true,
                    "short": "Latitude and longitude of the calendar's primary location (e.g."
                },
                {
                    "name": "cover_image_url",
                    "title": "Cover Image Url",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "description",
                    "title": "Description",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "Short description of the calendar."
                },
                {
                    "name": "event_defaults",
                    "title": "Event Defaults",
                    "type": "`$OBJECT`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$OBJECT`"
                        }
                    },
                    "short": "Settings new events on this calendar start with."
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "instagram_handle",
                    "title": "Instagram Handle",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "update": {
                            "type": [
                                "`$ONE`",
                                [
                                    "`$STRING`",
                                    "`$NULL`"
                                ]
                            ]
                        }
                    },
                    "short": "Instagram handle or profile URL (e.g."
                },
                {
                    "name": "is_personal",
                    "title": "Is Personal",
                    "type": "`$BOOLEAN`",
                    "req": true
                },
                {
                    "name": "launch_status",
                    "title": "Launch Status",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions."
                },
                {
                    "name": "linkedin_handle",
                    "title": "Linkedin Handle",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "update": {
                            "type": [
                                "`$ONE`",
                                [
                                    "`$STRING`",
                                    "`$NULL`"
                                ]
                            ]
                        }
                    },
                    "short": "LinkedIn path, e.g."
                },
                {
                    "name": "location",
                    "title": "Location",
                    "type": "`$ANY`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$ANY`"
                        }
                    },
                    "short": "City the calendar is based in (e.g."
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "Name of the calendar."
                },
                {
                    "name": "slug",
                    "title": "Slug",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "URL slug for the calendar page (e.g."
                },
                {
                    "name": "social_image_url",
                    "title": "Social Image Url",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "tiktok_handle",
                    "title": "Tiktok Handle",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "update": {
                            "type": [
                                "`$ONE`",
                                [
                                    "`$STRING`",
                                    "`$NULL`"
                                ]
                            ]
                        }
                    },
                    "short": "TikTok handle or profile URL (e.g."
                },
                {
                    "name": "tint_color",
                    "title": "Tint Color",
                    "type": "`$ANY`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "Tint color for the calendar in hex format (e.g."
                },
                {
                    "name": "twitter_handle",
                    "title": "Twitter Handle",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "update": {
                            "type": [
                                "`$ONE`",
                                [
                                    "`$STRING`",
                                    "`$NULL`"
                                ]
                            ]
                        }
                    },
                    "short": "X (Twitter) handle or profile URL (e.g."
                },
                {
                    "name": "url",
                    "title": "Url",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "website",
                    "title": "Website",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "update": {
                            "type": [
                                "`$ONE`",
                                [
                                    "`$STRING`",
                                    "`$NULL`"
                                ]
                            ]
                        }
                    },
                    "short": "Website URL."
                },
                {
                    "name": "youtube_handle",
                    "title": "Youtube Handle",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "update": {
                            "type": [
                                "`$ONE`",
                                [
                                    "`$STRING`",
                                    "`$NULL`"
                                ]
                            ]
                        }
                    },
                    "short": "YouTube handle or channel URL (e.g."
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "calendar",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/calendars/get",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "get"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "get"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/update",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "update"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "update"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "calendar_admin": {
            "fields": [
                {
                    "name": "avatar_url",
                    "title": "Avatar Url",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "email",
                    "title": "Email",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "emails",
                    "title": "Emails",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "Emails of the people to make admins."
                },
                {
                    "name": "entries",
                    "title": "Entries",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "All of the calendar's admins after the add."
                },
                {
                    "name": "first_name",
                    "title": "First Name",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "last_name",
                    "title": "Last Name",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "calendar_admin",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/admins/add",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "admins"
                                },
                                {
                                    "lit": "add"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "admins",
                                "add"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/calendars/admins/list",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "admins"
                                },
                                {
                                    "lit": "list"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "admins",
                                "list"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entries`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "calendar_coupon": {
            "fields": [
                {
                    "name": "cents_off",
                    "title": "Cents Off",
                    "type": [
                        "`$ONE`",
                        [
                            "`$NUMBER`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "code",
                    "title": "Code",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "This code is case insensitive."
                },
                {
                    "name": "currency",
                    "title": "Currency",
                    "type": "`$ANY`",
                    "req": true
                },
                {
                    "name": "discount",
                    "title": "Discount",
                    "type": "`$ANY`",
                    "req": true
                },
                {
                    "name": "event_ticket_type_id",
                    "title": "Event Ticket Type Id",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "short": "The ticket type this coupon is restricted to, if any."
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "percent_off",
                    "title": "Percent Off",
                    "type": [
                        "`$ONE`",
                        [
                            "`$NUMBER`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "remaining_count",
                    "title": "Remaining Count",
                    "type": "`$INTEGER`",
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$INTEGER`"
                        },
                        "update": {
                            "type": "`$INTEGER`"
                        }
                    },
                    "short": "Number of times the coupon can be used, up to 100000."
                },
                {
                    "name": "valid_end_at",
                    "title": "Valid End At",
                    "type": "`$ANY`",
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$ANY`"
                        },
                        "update": {
                            "type": "`$ANY`"
                        }
                    }
                },
                {
                    "name": "valid_start_at",
                    "title": "Valid Start At",
                    "type": "`$ANY`",
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$ANY`"
                        },
                        "update": {
                            "type": "`$ANY`"
                        }
                    }
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "calendar_coupon",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/coupons/create",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "coupons"
                                },
                                {
                                    "lit": "create"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "coupons",
                                "create"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/calendars/coupons/list",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "coupons"
                                },
                                {
                                    "lit": "list"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "coupons",
                                "list"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entries`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "pagination_cursor",
                                        "orig": "pagination_cursor",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "pagination_limit",
                                        "orig": "pagination_limit",
                                        "type": "`$NUMBER`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/coupons/update",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "coupons"
                                },
                                {
                                    "lit": "update"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "coupons",
                                "update"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "calendar_event": {
            "fields": [
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "status",
                    "title": "Status",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "submitted_by",
                    "title": "Submitted By",
                    "type": "`$ANY`",
                    "req": true,
                    "short": "The user who submitted or added this event to the calendar."
                },
                {
                    "name": "tags",
                    "title": "Tags",
                    "type": "`$ARRAY`",
                    "req": true
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "calendar_event",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/events/add",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "add"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "events",
                                "add"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/calendars/events/list",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "list"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "events",
                                "list"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entries`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "access",
                                        "orig": "access",
                                        "type": "`$ARRAY`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "after",
                                        "orig": "after",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "before",
                                        "orig": "before",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "pagination_cursor",
                                        "orig": "pagination_cursor",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "pagination_limit",
                                        "orig": "pagination_limit",
                                        "type": "`$NUMBER`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "platform",
                                        "orig": "platforms",
                                        "type": "`$ARRAY`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "sort_column",
                                        "orig": "sort_column",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "sort_direction",
                                        "orig": "sort_direction",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "status",
                                        "orig": "status",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "field": true
                                    }
                                ]
                            },
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/calendars/events/lookup",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "lookup"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "events",
                                "lookup"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.event`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "event_api_id",
                                        "orig": "event_api_id",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "event_id",
                                        "orig": "event_id",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "platform",
                                        "orig": "platform",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "url",
                                        "orig": "url",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "calendar_event_approval": {
            "fields": [
                {
                    "name": "calendar_event_id",
                    "title": "Calendar Event Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Calendar event ID (starts with `calev-`)."
                }
            ],
            "name": "calendar_event_approval",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/events/approve",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "approve"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "events",
                                "approve"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "calendar_event_rejection": {
            "fields": [
                {
                    "name": "calendar_event_id",
                    "title": "Calendar Event Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Calendar event ID (starts with `calev-`)."
                },
                {
                    "name": "message",
                    "title": "Message",
                    "type": "`$STRING`",
                    "short": "Optional message to email the submitter explaining the rejection."
                },
                {
                    "name": "notify_submitter",
                    "title": "Notify Submitter",
                    "type": "`$BOOLEAN`",
                    "short": "Email the submitter that their event wasn’t included."
                }
            ],
            "name": "calendar_event_rejection",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/events/reject",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "reject"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "events",
                                "reject"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "contact": {
            "fields": [
                {
                    "name": "avatar_url",
                    "title": "Avatar Url",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "contacts",
                    "title": "Contacts",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "Information about the contacts you want to import."
                },
                {
                    "name": "created_at",
                    "title": "Created At",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "ISO 8601 Datetime.",
                    "format": "date-time"
                },
                {
                    "name": "email",
                    "title": "Email",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "event_approved_count",
                    "title": "Event Approved Count",
                    "type": "`$NUMBER`",
                    "req": true
                },
                {
                    "name": "event_checked_in_count",
                    "title": "Event Checked In Count",
                    "type": "`$NUMBER`",
                    "req": true
                },
                {
                    "name": "first_name",
                    "title": "First Name",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "last_name",
                    "title": "Last Name",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "membership",
                    "title": "Membership",
                    "type": "`$ANY`",
                    "req": true
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "revenue_usd_cents",
                    "title": "Revenue Usd Cents",
                    "type": "`$NUMBER`",
                    "req": true
                },
                {
                    "name": "tags",
                    "title": "Tags",
                    "type": "`$ANY`",
                    "op": {
                        "list": {
                            "req": true,
                            "type": "`$ARRAY`"
                        }
                    },
                    "short": "Tag IDs or tag names to apply to the contacts."
                },
                {
                    "name": "user_id",
                    "title": "User Id",
                    "type": "`$STRING`",
                    "req": true
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "contact",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/contacts/import",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "contacts"
                                },
                                {
                                    "lit": "import"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "contacts",
                                "import"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/calendars/contacts/list",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "contacts"
                                },
                                {
                                    "lit": "list"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "contacts",
                                "list"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entries`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "calendar_membership_tier_id",
                                        "orig": "calendar_membership_tier_id",
                                        "type": [
                                            "`$ONE`",
                                            [
                                                "`$STRING`",
                                                "`$NULL`"
                                            ]
                                        ],
                                        "kind": "query"
                                    },
                                    {
                                        "name": "membership_status",
                                        "orig": "membership_status",
                                        "type": "`$ANY`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "pagination_cursor",
                                        "orig": "pagination_cursor",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "pagination_limit",
                                        "orig": "pagination_limit",
                                        "type": "`$NUMBER`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "query",
                                        "orig": "query",
                                        "type": [
                                            "`$ONE`",
                                            [
                                                "`$STRING`",
                                                "`$NULL`"
                                            ]
                                        ],
                                        "kind": "query"
                                    },
                                    {
                                        "name": "sort_column",
                                        "orig": "sort_column",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "sort_direction",
                                        "orig": "sort_direction",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "tag",
                                        "orig": "tags",
                                        "type": "`$ANY`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/contacts/remove",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "contacts"
                                },
                                {
                                    "lit": "remove"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "contacts",
                                "remove"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            },
                            "fields": [
                                "contact_id",
                                "email"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "contact_block": {
            "fields": [
                {
                    "name": "contact_id",
                    "title": "Contact Id",
                    "type": "`$STRING`",
                    "short": "Contact ID (the `id` from contacts/list, usually starts with usr-)."
                },
                {
                    "name": "email",
                    "title": "Email",
                    "type": "`$STRING`",
                    "short": "Email of the contact."
                }
            ],
            "name": "contact_block",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/contacts/block",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "contacts"
                                },
                                {
                                    "lit": "block"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "contacts",
                                "block"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "contact_restore": {
            "fields": [
                {
                    "name": "contact_id",
                    "title": "Contact Id",
                    "type": "`$STRING`",
                    "short": "Contact ID (the `id` from contacts/list, usually starts with usr-)."
                },
                {
                    "name": "email",
                    "title": "Email",
                    "type": "`$STRING`",
                    "short": "Email of the contact."
                }
            ],
            "name": "contact_restore",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/contacts/restore",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "contacts"
                                },
                                {
                                    "lit": "restore"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "contacts",
                                "restore"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "contact_tag": {
            "fields": [
                {
                    "name": "color",
                    "title": "Color",
                    "type": "`$ANY`",
                    "op": {
                        "list": {
                            "req": true,
                            "type": "`$STRING`"
                        }
                    }
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Tag ID, this usually starts with tag-"
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    }
                },
                {
                    "name": "tag_id",
                    "title": "Tag Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Tag ID, this usually starts with tag-"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "contact_tag",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/contact-tags/create",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "contact-tags"
                                },
                                {
                                    "lit": "create"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "contact-tags",
                                "create"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/calendars/contact-tags/list",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "contact-tags"
                                },
                                {
                                    "lit": "list"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "contact-tags",
                                "list"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entries`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/contact-tags/delete",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "contact-tags"
                                },
                                {
                                    "lit": "delete"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "contact-tags",
                                "delete"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            },
                            "fields": [
                                "tag_id"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/contact-tags/update",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "contact-tags"
                                },
                                {
                                    "lit": "update"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "contact-tags",
                                "update"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "contact_tag_assignment": {
            "fields": [
                {
                    "name": "applied_count",
                    "title": "Applied Count",
                    "type": "`$NUMBER`",
                    "req": true,
                    "short": "Number of contacts the tag was successfully applied to"
                },
                {
                    "name": "emails",
                    "title": "Emails",
                    "type": "`$ARRAY`",
                    "short": "Array of email addresses to apply the tag to"
                },
                {
                    "name": "skipped_count",
                    "title": "Skipped Count",
                    "type": "`$NUMBER`",
                    "req": true,
                    "short": "Number of users skipped because they are not calendar contacts"
                },
                {
                    "name": "tag",
                    "title": "Tag",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Tag ID (e.g., 'tag-123') or tag name"
                },
                {
                    "name": "user_ids",
                    "title": "User Ids",
                    "type": "`$ARRAY`",
                    "short": "Array of user IDs to apply the tag to"
                }
            ],
            "name": "contact_tag_assignment",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/contact-tags/apply",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "contact-tags"
                                },
                                {
                                    "lit": "apply"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "contact-tags",
                                "apply"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/contact-tags/unapply",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "contact-tags"
                                },
                                {
                                    "lit": "unapply"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "contact-tags",
                                "unapply"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            },
                            "fields": [
                                "emails",
                                "tag",
                                "user_ids"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "cover_image": {
            "fields": [
                {
                    "name": "colors",
                    "title": "Colors",
                    "type": "`$ANY`",
                    "req": true,
                    "short": "Dominant colors of the image as hex strings."
                },
                {
                    "name": "description",
                    "title": "Description",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "image_url",
                    "title": "Image Url",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Pass this as `cover_url` when creating or updating an event."
                },
                {
                    "name": "tags",
                    "title": "Tags",
                    "type": "`$ARRAY`",
                    "req": true
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "cover_image",
            "op": {
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/images/search",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "images"
                                },
                                {
                                    "lit": "search"
                                }
                            ],
                            "parts": [
                                "v1",
                                "images",
                                "search"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entries`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "pagination_cursor",
                                        "orig": "pagination_cursor",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "pagination_limit",
                                        "orig": "pagination_limit",
                                        "type": "`$NUMBER`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "query",
                                        "orig": "query",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "query"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "entity_lookup": {
            "fields": [],
            "name": "entity_lookup",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/entities/lookup",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "entities"
                                },
                                {
                                    "lit": "lookup"
                                }
                            ],
                            "parts": [
                                "v1",
                                "entities",
                                "lookup"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entity`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "slug",
                                        "orig": "slug",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "slug"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "event": {
            "fields": [
                {
                    "name": "can_register_for_multiple_tickets",
                    "title": "Can Register For Multiple Tickets",
                    "type": "`$BOOLEAN`",
                    "short": "Whether a guest can register for multiple tickets in one registration (Group Registration)."
                },
                {
                    "name": "confirmation_email_md",
                    "title": "Confirmation Email Md",
                    "type": "`$STRING`",
                    "short": "Your message in the confirmation email, sent when a registration is confirmed, including when you approve a guest."
                },
                {
                    "name": "cover_url",
                    "title": "Cover Url",
                    "type": "`$STRING`",
                    "short": "Specify an image that has been uploaded to the Luma CDN.",
                    "format": "starts_with"
                },
                {
                    "name": "create_meeting",
                    "title": "Create Meeting",
                    "type": "`$STRING`",
                    "short": "Create a new Zoom meeting or Google Meet with a connected Zoom or Google account and use its join link as the event's `meeting_url`."
                },
                {
                    "name": "declined_email_md",
                    "title": "Declined Email Md",
                    "type": "`$STRING`",
                    "short": "Your message in the email sent when you decline a guest's registration."
                },
                {
                    "name": "description_md",
                    "title": "Description Md",
                    "type": "`$STRING`",
                    "short": "Format your text with Markdown."
                },
                {
                    "name": "end_at",
                    "title": "End At",
                    "type": "`$STRING`",
                    "short": "ISO 8601 Datetime.",
                    "format": "date-time"
                },
                {
                    "name": "event_id",
                    "title": "Event Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Event ID, this usually starts with evt-"
                },
                {
                    "name": "feedback_email",
                    "title": "Feedback Email",
                    "type": "`$OBJECT`",
                    "short": "Settings for the post-event feedback email sent to guests."
                },
                {
                    "name": "font",
                    "title": "Font",
                    "type": "`$ANY`",
                    "short": "Font for the event name and headings on the event page."
                },
                {
                    "name": "geo_address_json",
                    "title": "Geo Address Json",
                    "type": "`$ANY`",
                    "short": "In-person location."
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "location_visibility",
                    "title": "Location Visibility",
                    "type": "`$STRING`",
                    "short": "Set to `guests-only` to hide the precise location from people who haven't been approved — they'll see only the city and approximate area."
                },
                {
                    "name": "max_capacity",
                    "title": "Max Capacity",
                    "type": [
                        "`$ONE`",
                        [
                            "`$NUMBER`",
                            "`$NULL`"
                        ]
                    ],
                    "short": "Once an event hits the max capacity, the event will be marked as sold out and registration will automatically be closed."
                },
                {
                    "name": "meeting_owner_email",
                    "title": "Meeting Owner Email",
                    "type": "`$STRING`",
                    "short": "Whose connected Zoom or Google account creates the meeting for `create_meeting`.",
                    "format": "email"
                },
                {
                    "name": "meeting_url",
                    "title": "Meeting Url",
                    "type": "`$STRING`",
                    "short": "Join link for online events (Zoom, Google Meet, etc.)."
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    }
                },
                {
                    "name": "name_requirement",
                    "title": "Name Requirement",
                    "type": "`$STRING`",
                    "short": "How to collect guest names: `full-name` uses a single field; `first-last` uses separate first and last name fields."
                },
                {
                    "name": "pending_approval_email_md",
                    "title": "Pending Approval Email Md",
                    "type": "`$STRING`",
                    "short": "Your message in the email sent to guests awaiting approval or joining the waitlist."
                },
                {
                    "name": "phone_number_requirement",
                    "title": "Phone Number Requirement",
                    "type": "`$ANY`"
                },
                {
                    "name": "registration_open",
                    "title": "Registration Open",
                    "type": "`$BOOLEAN`",
                    "short": "Whether to accept registrations."
                },
                {
                    "name": "registration_questions",
                    "title": "Registration Questions",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "reminders_disabled",
                    "title": "Reminders Disabled",
                    "type": "`$BOOLEAN`",
                    "short": "By default, Luma will send reminders before the event."
                },
                {
                    "name": "show_guest_list",
                    "title": "Show Guest List",
                    "type": "`$BOOLEAN`",
                    "short": "When the guest list is shown, approved guests will be able to see who else is going to the event."
                },
                {
                    "name": "slug",
                    "title": "Slug",
                    "type": "`$STRING`",
                    "short": "The URL slug for the event."
                },
                {
                    "name": "start_at",
                    "title": "Start At",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "ISO 8601 Datetime.",
                    "format": "date-time"
                },
                {
                    "name": "suppress_email",
                    "title": "Suppress Email",
                    "type": "`$BOOLEAN`",
                    "short": "If true, Luma will not email guests when updating the event name, time, or location."
                },
                {
                    "name": "suppress_notifications",
                    "title": "Suppress Notifications",
                    "type": "`$BOOLEAN`",
                    "short": "Use `suppress_email` instead.",
                    "deprecated": true
                },
                {
                    "name": "tax_config",
                    "title": "Tax Config",
                    "type": "`$ANY`",
                    "short": "Tax added on top of ticket prices for this event only, overriding the calendar’s tax setting."
                },
                {
                    "name": "theme",
                    "title": "Theme",
                    "type": "`$STRING`",
                    "short": "Theme for the event page."
                },
                {
                    "name": "ticket_types",
                    "title": "Ticket Types",
                    "type": "`$ARRAY`",
                    "short": "Ticket types to create the event with."
                },
                {
                    "name": "timezone",
                    "title": "Timezone",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "IANA Timezone, e.g."
                },
                {
                    "name": "tint_color",
                    "title": "Tint Color",
                    "type": "`$STRING`",
                    "short": "Accent color for the event page, as a 3 or 6-digit hex code like `#bb2dc7`."
                },
                {
                    "name": "visibility",
                    "title": "Visibility",
                    "type": "`$STRING`"
                },
                {
                    "name": "waitlist_status",
                    "title": "Waitlist Status",
                    "type": "`$STRING`",
                    "short": "`enabled` if the event has a waitlist."
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "event",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/create",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "create"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "create"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/events/get",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "get"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "get"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "event_id",
                                        "orig": "event_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "field": true
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "event_id"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/cancel",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "cancel"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "cancel"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            },
                            "fields": [
                                "cancellation_token",
                                "event_id",
                                "should_refund"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/update",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "update"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "update"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "event_blast": {
            "fields": [
                {
                    "name": "blast_id",
                    "title": "Blast Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Blast ID, this usually starts with ep-"
                },
                {
                    "name": "can_edit",
                    "title": "Can Edit",
                    "type": "`$BOOLEAN`",
                    "req": true
                },
                {
                    "name": "can_reschedule",
                    "title": "Can Reschedule",
                    "type": "`$BOOLEAN`",
                    "req": true,
                    "short": "True until the blast is sent."
                },
                {
                    "name": "content_md",
                    "title": "Content Md",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "The message, in markdown."
                },
                {
                    "name": "email_open_count",
                    "title": "Email Open Count",
                    "type": "`$NUMBER`",
                    "req": true
                },
                {
                    "name": "event_id",
                    "title": "Event Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Event ID, this usually starts with evt-"
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "recipient_count",
                    "title": "Recipient Count",
                    "type": "`$NUMBER`",
                    "req": true,
                    "short": "Guests emailed."
                },
                {
                    "name": "recipient_groups",
                    "title": "Recipient Groups",
                    "type": "`$ARRAY`",
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$ARRAY`"
                        },
                        "update": {
                            "type": "`$ARRAY`"
                        }
                    },
                    "short": "Who gets the blast."
                },
                {
                    "name": "scheduled_for",
                    "title": "Scheduled For",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$STRING`"
                        },
                        "update": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "ISO 8601 Datetime.",
                    "format": "date-time"
                },
                {
                    "name": "sender",
                    "title": "Sender",
                    "type": "`$OBJECT`",
                    "req": true
                },
                {
                    "name": "sent_at",
                    "title": "Sent At",
                    "type": "`$ANY`",
                    "req": true
                },
                {
                    "name": "status",
                    "title": "Status",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "`scheduled` until the send finishes, then `sent`."
                },
                {
                    "name": "subject",
                    "title": "Subject",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$ANY`"
                        },
                        "update": {
                            "type": "`$ANY`"
                        }
                    },
                    "short": "Email subject line."
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "event_blast",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/blasts/create",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "blasts"
                                },
                                {
                                    "lit": "create"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "blasts",
                                "create"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/events/blasts/list",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "blasts"
                                },
                                {
                                    "lit": "list"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "blasts",
                                "list"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entries`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "event_id",
                                        "orig": "event_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "field": true
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "event_id"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/events/blasts/get",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "blasts"
                                },
                                {
                                    "lit": "get"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "blasts",
                                "get"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "blast_id",
                                        "orig": "blast_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "field": true
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "blast_id"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/blasts/delete",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "blasts"
                                },
                                {
                                    "lit": "delete"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "blasts",
                                "delete"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            },
                            "fields": [
                                "blast_id"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/blasts/update",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "blasts"
                                },
                                {
                                    "lit": "update"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "blasts",
                                "update"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "event_cancel_request": {
            "fields": [
                {
                    "name": "cancellation_token",
                    "title": "Cancellation Token",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "A short-lived token to confirm the cancellation."
                },
                {
                    "name": "event_id",
                    "title": "Event Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Event ID, this usually starts with evt-"
                },
                {
                    "name": "guest_count",
                    "title": "Guest Count",
                    "type": "`$NUMBER`",
                    "req": true,
                    "short": "The number of approved guests for this event."
                },
                {
                    "name": "is_paid",
                    "title": "Is Paid",
                    "type": "`$BOOLEAN`",
                    "req": true,
                    "short": "Whether the event has paid guests."
                }
            ],
            "name": "event_cancel_request",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/cancel/request",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "cancel"
                                },
                                {
                                    "lit": "request"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "cancel",
                                "request"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "event_coupon": {
            "fields": [
                {
                    "name": "cents_off",
                    "title": "Cents Off",
                    "type": [
                        "`$ONE`",
                        [
                            "`$NUMBER`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "code",
                    "title": "Code",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "This code is case insensitive."
                },
                {
                    "name": "currency",
                    "title": "Currency",
                    "type": "`$ANY`",
                    "req": true
                },
                {
                    "name": "discount",
                    "title": "Discount",
                    "type": "`$ANY`",
                    "req": true
                },
                {
                    "name": "event_id",
                    "title": "Event Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Event ID, this usually starts with evt-"
                },
                {
                    "name": "event_ticket_type_id",
                    "title": "Event Ticket Type Id",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "short": "The ticket type this coupon is restricted to, if any."
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "percent_off",
                    "title": "Percent Off",
                    "type": [
                        "`$ONE`",
                        [
                            "`$NUMBER`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "remaining_count",
                    "title": "Remaining Count",
                    "type": "`$INTEGER`",
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$INTEGER`"
                        },
                        "update": {
                            "type": "`$INTEGER`"
                        }
                    },
                    "short": "Number of times the coupon can be used, up to 100000."
                },
                {
                    "name": "valid_end_at",
                    "title": "Valid End At",
                    "type": "`$ANY`",
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$ANY`"
                        },
                        "update": {
                            "type": "`$ANY`"
                        }
                    }
                },
                {
                    "name": "valid_start_at",
                    "title": "Valid Start At",
                    "type": "`$ANY`",
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$ANY`"
                        },
                        "update": {
                            "type": "`$ANY`"
                        }
                    }
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "event_coupon",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/coupons/create",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "coupons"
                                },
                                {
                                    "lit": "create"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "coupons",
                                "create"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/events/coupons/list",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "coupons"
                                },
                                {
                                    "lit": "list"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "coupons",
                                "list"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entries`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "event_id",
                                        "orig": "event_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "field": true
                                    },
                                    {
                                        "name": "pagination_cursor",
                                        "orig": "pagination_cursor",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "pagination_limit",
                                        "orig": "pagination_limit",
                                        "type": "`$NUMBER`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "event_id"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/coupons/update",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "coupons"
                                },
                                {
                                    "lit": "update"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "coupons",
                                "update"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "event_tag": {
            "fields": [
                {
                    "name": "color",
                    "title": "Color",
                    "type": "`$ANY`",
                    "op": {
                        "list": {
                            "req": true,
                            "type": "`$STRING`"
                        }
                    }
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Tag ID, this usually starts with tag-"
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    }
                },
                {
                    "name": "tag_id",
                    "title": "Tag Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Tag ID, this usually starts with tag-"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "event_tag",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/event-tags/create",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "event-tags"
                                },
                                {
                                    "lit": "create"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "event-tags",
                                "create"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/calendars/event-tags/list",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "event-tags"
                                },
                                {
                                    "lit": "list"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "event-tags",
                                "list"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entries`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/event-tags/delete",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "event-tags"
                                },
                                {
                                    "lit": "delete"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "event-tags",
                                "delete"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            },
                            "fields": [
                                "tag_id"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/event-tags/update",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "event-tags"
                                },
                                {
                                    "lit": "update"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "event-tags",
                                "update"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "event_tag_assignment": {
            "fields": [
                {
                    "name": "applied_count",
                    "title": "Applied Count",
                    "type": "`$NUMBER`",
                    "req": true,
                    "short": "Number of events the tag was successfully applied to"
                },
                {
                    "name": "event_ids",
                    "title": "Event Ids",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "Array of event IDs to apply the tag to"
                },
                {
                    "name": "skipped_count",
                    "title": "Skipped Count",
                    "type": "`$NUMBER`",
                    "req": true,
                    "short": "Number of events skipped because they are not on this calendar"
                },
                {
                    "name": "tag",
                    "title": "Tag",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Tag ID (e.g., 'tag-123') or tag name"
                }
            ],
            "name": "event_tag_assignment",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/event-tags/apply",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "event-tags"
                                },
                                {
                                    "lit": "apply"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "event-tags",
                                "apply"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/calendars/event-tags/unapply",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "event-tags"
                                },
                                {
                                    "lit": "unapply"
                                }
                            ],
                            "parts": [
                                "v1",
                                "calendars",
                                "event-tags",
                                "unapply"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            },
                            "fields": [
                                "event_ids",
                                "tag"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "guest": {
            "fields": [
                {
                    "name": "approval_status",
                    "title": "Approval Status",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$ANY`"
                        }
                    },
                    "short": "Optional."
                },
                {
                    "name": "attribution_params",
                    "title": "Attribution Params",
                    "type": "`$ANY`",
                    "req": true,
                    "short": "Marketing parameters captured from the URL when the guest registered: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and ad click IDs such as `gclid` or `fbclid`."
                },
                {
                    "name": "check_in_qr_code",
                    "title": "Check In Qr Code",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "eth_address",
                    "title": "Eth Address",
                    "type": "`$ANY`",
                    "req": true
                },
                {
                    "name": "event_id",
                    "title": "Event Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Event ID, this usually starts with evt-"
                },
                {
                    "name": "event_ticket_orders",
                    "title": "Event Ticket Orders",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "Detailed ticket orders for this guest."
                },
                {
                    "name": "event_tickets",
                    "title": "Event Tickets",
                    "type": "`$ARRAY`",
                    "req": true
                },
                {
                    "name": "guest_id",
                    "title": "Guest Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email."
                },
                {
                    "name": "guests",
                    "title": "Guests",
                    "type": "`$ARRAY`",
                    "req": true
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "invited_at",
                    "title": "Invited At",
                    "type": "`$ANY`",
                    "req": true,
                    "short": "When the guest was invited to the event."
                },
                {
                    "name": "is_ticket_key_invalidated",
                    "title": "Is Ticket Key Invalidated",
                    "type": "`$BOOLEAN`",
                    "req": true,
                    "short": "True when `id` is a ticket key whose ticket has been removed, transferred or refunded."
                },
                {
                    "name": "joined_at",
                    "title": "Joined At",
                    "type": "`$ANY`",
                    "req": true,
                    "short": "When the guest first clicked the virtual join link (luma.com/join/...)."
                },
                {
                    "name": "message",
                    "title": "Message",
                    "type": "`$ANY`",
                    "short": "Optional."
                },
                {
                    "name": "phone_number",
                    "title": "Phone Number",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "registered_at",
                    "title": "Registered At",
                    "type": "`$ANY`",
                    "req": true,
                    "short": "When the guest registered for the event."
                },
                {
                    "name": "registration_answers",
                    "title": "Registration Answers",
                    "type": "`$ANY`",
                    "req": true
                },
                {
                    "name": "send_email",
                    "title": "Send Email",
                    "type": [
                        "`$ONE`",
                        [
                            "`$BOOLEAN`",
                            "`$NULL`"
                        ]
                    ],
                    "short": "Optional."
                },
                {
                    "name": "should_refund",
                    "title": "Should Refund",
                    "type": "`$BOOLEAN`",
                    "short": "If you are moving a guest who has paid to `declined`, `waitlist`, or `pending_approval`, should we refund their payment?"
                },
                {
                    "name": "skipped",
                    "title": "Skipped",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them."
                },
                {
                    "name": "solana_address",
                    "title": "Solana Address",
                    "type": "`$ANY`",
                    "req": true
                },
                {
                    "name": "status",
                    "title": "Status",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "ticket",
                    "title": "Ticket",
                    "type": "`$ANY`",
                    "short": "Optional."
                },
                {
                    "name": "tickets",
                    "title": "Tickets",
                    "type": "`$ANY`",
                    "short": "Optional."
                },
                {
                    "name": "user_email",
                    "title": "User Email",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "user_first_name",
                    "title": "User First Name",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "user_id",
                    "title": "User Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "user_last_name",
                    "title": "User Last Name",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "user_name",
                    "title": "User Name",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "utm_source",
                    "title": "Utm Source",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "short": "Use `attribution_params.utm_source` instead.",
                    "deprecated": true
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "guest",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/guests/add",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "guests"
                                },
                                {
                                    "lit": "add"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "guests",
                                "add"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/events/guests/list",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "guests"
                                },
                                {
                                    "lit": "list"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "guests",
                                "list"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entries`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "approval_status",
                                        "orig": "approval_status",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "field": true
                                    },
                                    {
                                        "name": "event_id",
                                        "orig": "event_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "field": true
                                    },
                                    {
                                        "name": "pagination_cursor",
                                        "orig": "pagination_cursor",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "pagination_limit",
                                        "orig": "pagination_limit",
                                        "type": "`$NUMBER`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "sort_column",
                                        "orig": "sort_column",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "sort_direction",
                                        "orig": "sort_direction",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "event_id"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/events/guests/get",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "guests"
                                },
                                {
                                    "lit": "get"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "guests",
                                "get"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "event_id",
                                        "orig": "event_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "field": true
                                    },
                                    {
                                        "name": "id",
                                        "orig": "id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "field": true
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "event_id",
                                    "id"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/guests/update-status",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "guests"
                                },
                                {
                                    "lit": "update-status"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "guests",
                                "update-status"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "guest_invite": {
            "fields": [
                {
                    "name": "event_id",
                    "title": "Event Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Event ID, this usually starts with evt-"
                },
                {
                    "name": "guests",
                    "title": "Guests",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "Information about the guests you want to invite to the event."
                },
                {
                    "name": "message",
                    "title": "Message",
                    "type": "`$ANY`",
                    "short": "Personalize the message that will be included in the invite."
                },
                {
                    "name": "skipped",
                    "title": "Skipped",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them."
                }
            ],
            "name": "guest_invite",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/guests/send-invites",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "guests"
                                },
                                {
                                    "lit": "send-invites"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "guests",
                                "send-invites"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "guest_ticket": {
            "fields": [
                {
                    "name": "event_id",
                    "title": "Event Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Event ID, this usually starts with evt-"
                },
                {
                    "name": "guest_id",
                    "title": "Guest Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email."
                },
                {
                    "name": "refunds",
                    "title": "Refunds",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "Refunds issued for the removed tickets, one per ticket order."
                },
                {
                    "name": "send_email",
                    "title": "Send Email",
                    "type": [
                        "`$ONE`",
                        [
                            "`$BOOLEAN`",
                            "`$NULL`"
                        ]
                    ],
                    "short": "Optional."
                },
                {
                    "name": "should_refund",
                    "title": "Should Refund",
                    "type": [
                        "`$ONE`",
                        [
                            "`$BOOLEAN`",
                            "`$NULL`"
                        ]
                    ],
                    "short": "Optional."
                },
                {
                    "name": "ticket_ids_to_remove",
                    "title": "Ticket Ids To Remove",
                    "type": "`$ARRAY`",
                    "short": "Existing ticket IDs to invalidate."
                },
                {
                    "name": "tickets_to_add",
                    "title": "Tickets To Add",
                    "type": "`$ARRAY`",
                    "short": "Complimentary tickets to grant."
                }
            ],
            "name": "guest_ticket",
            "op": {
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/guests/update-tickets",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "guests"
                                },
                                {
                                    "lit": "update-tickets"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "guests",
                                "update-tickets"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "host": {
            "fields": [
                {
                    "name": "access_level",
                    "title": "Access Level",
                    "type": "`$ANY`",
                    "short": "Defaults to manager."
                },
                {
                    "name": "email",
                    "title": "Email",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Email of the host to update."
                },
                {
                    "name": "event_id",
                    "title": "Event Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Event ID, this usually starts with evt-"
                },
                {
                    "name": "is_visible",
                    "title": "Is Visible",
                    "type": "`$BOOLEAN`",
                    "short": "Whether the host is shown on the event page."
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "short": "Name of the host you are adding."
                }
            ],
            "name": "host",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/hosts/add",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "hosts"
                                },
                                {
                                    "lit": "add"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "hosts",
                                "add"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/hosts/remove",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "hosts"
                                },
                                {
                                    "lit": "remove"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "hosts",
                                "remove"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            },
                            "fields": [
                                "email",
                                "event_id"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/hosts/update",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "hosts"
                                },
                                {
                                    "lit": "update"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "hosts",
                                "update"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "image_upload": {
            "fields": [
                {
                    "name": "content_type",
                    "title": "Content Type",
                    "type": "`$ANY`"
                },
                {
                    "name": "file_url",
                    "title": "File Url",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "upload_url",
                    "title": "Upload Url",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "You'll upload your image here using a PUT request."
                }
            ],
            "name": "image_upload",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/images/create-upload-url",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "images"
                                },
                                {
                                    "lit": "create-upload-url"
                                }
                            ],
                            "parts": [
                                "v1",
                                "images",
                                "create-upload-url"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "member": {
            "fields": [
                {
                    "name": "email",
                    "title": "Email",
                    "type": "`$STRING`",
                    "req": true,
                    "format": "email"
                },
                {
                    "name": "membership_id",
                    "title": "Membership Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "membership_tier_id",
                    "title": "Membership Tier Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "registration_answers",
                    "title": "Registration Answers",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "skip_payment",
                    "title": "Skip Payment",
                    "type": "`$BOOLEAN`",
                    "short": "Set to true for paid tiers when handling payment externally."
                },
                {
                    "name": "status",
                    "title": "Status",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "user_id",
                    "title": "User Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "User ID (e.g., 'usr-xxx') or email address"
                }
            ],
            "name": "member",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/memberships/members/add",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "memberships"
                                },
                                {
                                    "lit": "members"
                                },
                                {
                                    "lit": "add"
                                }
                            ],
                            "parts": [
                                "v1",
                                "memberships",
                                "members",
                                "add"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/memberships/members/update-status",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "memberships"
                                },
                                {
                                    "lit": "members"
                                },
                                {
                                    "lit": "update-status"
                                }
                            ],
                            "parts": [
                                "v1",
                                "memberships",
                                "members",
                                "update-status"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "membership_tier": {
            "fields": [
                {
                    "name": "access_info",
                    "title": "Access Info",
                    "type": "`$ANY`",
                    "req": true
                },
                {
                    "name": "description",
                    "title": "Description",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "is_hidden",
                    "title": "Is Hidden",
                    "type": "`$BOOLEAN`",
                    "req": true,
                    "short": "Hidden tiers aren't shown on the calendar page and can't be joined by visitors, but members can still be added via the API."
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "registration_questions",
                    "title": "Registration Questions",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "Questions members answer when joining this tier."
                },
                {
                    "name": "tint_color",
                    "title": "Tint Color",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "A hex color like '#bb2dc7'."
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "membership_tier",
            "op": {
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/memberships/tiers/list",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "memberships"
                                },
                                {
                                    "lit": "tiers"
                                },
                                {
                                    "lit": "list"
                                }
                            ],
                            "parts": [
                                "v1",
                                "memberships",
                                "tiers",
                                "list"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entries`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "pagination_cursor",
                                        "orig": "pagination_cursor",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "pagination_limit",
                                        "orig": "pagination_limit",
                                        "type": "`$NUMBER`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "organization_admin": {
            "fields": [
                {
                    "name": "api_id",
                    "title": "Api Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Use `id` instead.",
                    "deprecated": true
                },
                {
                    "name": "avatar_url",
                    "title": "Avatar Url",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "email",
                    "title": "Email",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "first_name",
                    "title": "First Name",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "last_name",
                    "title": "Last Name",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "organization_admin",
            "op": {
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/organizations/admins/list",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "organizations"
                                },
                                {
                                    "lit": "admins"
                                },
                                {
                                    "lit": "list"
                                }
                            ],
                            "parts": [
                                "v1",
                                "organizations",
                                "admins",
                                "list"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entries`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "organization_calendar": {
            "fields": [
                {
                    "name": "avatar_url",
                    "title": "Avatar Url",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "Specify an image that has been uploaded to the Luma CDN.",
                    "format": "uri"
                },
                {
                    "name": "coordinate",
                    "title": "Coordinate",
                    "type": "`$ANY`",
                    "req": true,
                    "short": "Latitude and longitude of the calendar's primary location (e.g."
                },
                {
                    "name": "cover_image_url",
                    "title": "Cover Image Url",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "description",
                    "title": "Description",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "Short description of the calendar."
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "instagram_handle",
                    "title": "Instagram Handle",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "create": {
                            "type": [
                                "`$ONE`",
                                [
                                    "`$STRING`",
                                    "`$NULL`"
                                ]
                            ]
                        }
                    },
                    "short": "Instagram handle or profile URL (e.g."
                },
                {
                    "name": "is_personal",
                    "title": "Is Personal",
                    "type": "`$BOOLEAN`",
                    "req": true
                },
                {
                    "name": "launch_status",
                    "title": "Launch Status",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions."
                },
                {
                    "name": "linkedin_handle",
                    "title": "Linkedin Handle",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "create": {
                            "type": [
                                "`$ONE`",
                                [
                                    "`$STRING`",
                                    "`$NULL`"
                                ]
                            ]
                        }
                    },
                    "short": "LinkedIn path, e.g."
                },
                {
                    "name": "location",
                    "title": "Location",
                    "type": "`$ANY`",
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$ANY`"
                        }
                    },
                    "short": "City the calendar is based in (e.g."
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Name of the calendar."
                },
                {
                    "name": "slug",
                    "title": "Slug",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "URL slug for the calendar page (e.g."
                },
                {
                    "name": "social_image_url",
                    "title": "Social Image Url",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "tiktok_handle",
                    "title": "Tiktok Handle",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "create": {
                            "type": [
                                "`$ONE`",
                                [
                                    "`$STRING`",
                                    "`$NULL`"
                                ]
                            ]
                        }
                    },
                    "short": "TikTok handle or profile URL (e.g."
                },
                {
                    "name": "tint_color",
                    "title": "Tint Color",
                    "type": "`$ANY`",
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$STRING`"
                        }
                    },
                    "short": "Tint color for the calendar in hex format (e.g."
                },
                {
                    "name": "twitter_handle",
                    "title": "Twitter Handle",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "create": {
                            "type": [
                                "`$ONE`",
                                [
                                    "`$STRING`",
                                    "`$NULL`"
                                ]
                            ]
                        }
                    },
                    "short": "X (Twitter) handle or profile URL (e.g."
                },
                {
                    "name": "url",
                    "title": "Url",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "website",
                    "title": "Website",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "create": {
                            "type": [
                                "`$ONE`",
                                [
                                    "`$STRING`",
                                    "`$NULL`"
                                ]
                            ]
                        }
                    },
                    "short": "Website URL."
                },
                {
                    "name": "youtube_handle",
                    "title": "Youtube Handle",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "op": {
                        "create": {
                            "type": [
                                "`$ONE`",
                                [
                                    "`$STRING`",
                                    "`$NULL`"
                                ]
                            ]
                        }
                    },
                    "short": "YouTube handle or channel URL (e.g."
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "organization_calendar",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v2/organizations/calendars/create",
                            "segments": [
                                {
                                    "lit": "v2"
                                },
                                {
                                    "lit": "organizations"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "create"
                                }
                            ],
                            "parts": [
                                "v2",
                                "organizations",
                                "calendars",
                                "create"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/organizations/calendars/list",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "organizations"
                                },
                                {
                                    "lit": "calendars"
                                },
                                {
                                    "lit": "list"
                                }
                            ],
                            "parts": [
                                "v1",
                                "organizations",
                                "calendars",
                                "list"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entries`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "pagination_cursor",
                                        "orig": "pagination_cursor",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "pagination_limit",
                                        "orig": "pagination_limit",
                                        "type": "`$NUMBER`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "organization_event": {
            "fields": [
                {
                    "name": "api_id",
                    "title": "Api Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Use `id` instead.",
                    "deprecated": true
                },
                {
                    "name": "calendar_api_id",
                    "title": "Calendar Api Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Use `calendar_id` instead.",
                    "deprecated": true
                },
                {
                    "name": "calendar_id",
                    "title": "Calendar Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "can_register_for_multiple_tickets",
                    "title": "Can Register For Multiple Tickets",
                    "type": "`$BOOLEAN`",
                    "req": true,
                    "short": "Whether a guest can register for multiple tickets in one registration (Group Registration)."
                },
                {
                    "name": "coordinate",
                    "title": "Coordinate",
                    "type": "`$ANY`",
                    "req": true,
                    "short": "Latitude and longitude of the event location."
                },
                {
                    "name": "cover_url",
                    "title": "Cover Url",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "created_at",
                    "title": "Created At",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "ISO 8601 Datetime.",
                    "format": "date-time"
                },
                {
                    "name": "created_by_api_key_id",
                    "title": "Created By Api Key Id",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "short": "The API key that created the event."
                },
                {
                    "name": "display_price",
                    "title": "Display Price",
                    "type": "`$ANY`",
                    "req": true,
                    "short": "The starting ticket price shown on the event card."
                },
                {
                    "name": "duration_interval",
                    "title": "Duration Interval",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "ISO 8601 Duration."
                },
                {
                    "name": "end_at",
                    "title": "End At",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "ISO 8601 Datetime.",
                    "format": "date-time"
                },
                {
                    "name": "feedback_email",
                    "title": "Feedback Email",
                    "type": "`$OBJECT`",
                    "req": true,
                    "short": "Settings for the post-event feedback email sent to guests."
                },
                {
                    "name": "geo_address_json",
                    "title": "Geo Address Json",
                    "type": "`$ANY`",
                    "req": true
                },
                {
                    "name": "geo_latitude",
                    "title": "Geo Latitude",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "short": "Use `coordinate.latitude` instead.",
                    "deprecated": true
                },
                {
                    "name": "geo_longitude",
                    "title": "Geo Longitude",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "short": "Use `coordinate.longitude` instead.",
                    "deprecated": true
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "location_type",
                    "title": "Location Type",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "`offline` for in-person events."
                },
                {
                    "name": "location_visibility",
                    "title": "Location Visibility",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Whether the event's address is shown to everyone or only to approved guests."
                },
                {
                    "name": "managing_calendars",
                    "title": "Managing Calendars",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "Calendars with manage access to this event, with the event's status on each."
                },
                {
                    "name": "max_capacity",
                    "title": "Max Capacity",
                    "type": [
                        "`$ONE`",
                        [
                            "`$NUMBER`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "short": "The maximum number of approved tickets allowed across all ticket types, as configured by the host."
                },
                {
                    "name": "meeting_url",
                    "title": "Meeting Url",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "platform",
                    "title": "Platform",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "registration_open",
                    "title": "Registration Open",
                    "type": "`$BOOLEAN`",
                    "req": true,
                    "short": "Whether the host is accepting registrations."
                },
                {
                    "name": "registration_questions",
                    "title": "Registration Questions",
                    "type": "`$ARRAY`"
                },
                {
                    "name": "require_approval",
                    "title": "Require Approval",
                    "type": "`$BOOLEAN`",
                    "req": true,
                    "short": "`true` if registering requires host approval — i.e."
                },
                {
                    "name": "spots_remaining",
                    "title": "Spots Remaining",
                    "type": [
                        "`$ONE`",
                        [
                            "`$NUMBER`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "short": "Spots left before the event hits its max capacity."
                },
                {
                    "name": "start_at",
                    "title": "Start At",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "ISO 8601 Datetime.",
                    "format": "date-time"
                },
                {
                    "name": "timezone",
                    "title": "Timezone",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "IANA Timezone, e.g."
                },
                {
                    "name": "url",
                    "title": "Url",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "user_api_id",
                    "title": "User Api Id",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "short": "Use `user_id` instead.",
                    "deprecated": true
                },
                {
                    "name": "user_id",
                    "title": "User Id",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "short": "The user who created the event."
                },
                {
                    "name": "visibility",
                    "title": "Visibility",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "waitlist_status",
                    "title": "Waitlist Status",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "`enabled` if the event has a waitlist."
                },
                {
                    "name": "zoom_meeting_url",
                    "title": "Zoom Meeting Url",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true,
                    "short": "Use `meeting_url` instead.",
                    "deprecated": true
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "organization_event",
            "op": {
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/organizations/events/list",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "organizations"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "list"
                                }
                            ],
                            "parts": [
                                "v1",
                                "organizations",
                                "events",
                                "list"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entries`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "after",
                                        "orig": "after",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "before",
                                        "orig": "before",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "pagination_cursor",
                                        "orig": "pagination_cursor",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "pagination_limit",
                                        "orig": "pagination_limit",
                                        "type": "`$NUMBER`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "sort_direction",
                                        "orig": "sort_direction",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "organization_event_transfer": {
            "fields": [
                {
                    "name": "calendar_id",
                    "title": "Calendar Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Destination calendar ID, this usually starts with cal-."
                },
                {
                    "name": "event_id",
                    "title": "Event Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Event ID, this usually starts with evt-"
                }
            ],
            "name": "organization_event_transfer",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/organizations/events/transfer-calendar",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "organizations"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "transfer-calendar"
                                }
                            ],
                            "parts": [
                                "v1",
                                "organizations",
                                "events",
                                "transfer-calendar"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "place": {
            "fields": [
                {
                    "name": "coordinate",
                    "title": "Coordinate",
                    "type": "`$ANY`",
                    "req": true
                },
                {
                    "name": "full_address",
                    "title": "Full Address",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "place_id",
                    "title": "Place Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Google Maps Place ID."
                }
            ],
            "name": "place",
            "op": {
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/places/search",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "places"
                                },
                                {
                                    "lit": "search"
                                }
                            ],
                            "parts": [
                                "v1",
                                "places",
                                "search"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entries`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "query",
                                        "orig": "query",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "query"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "ticket_type": {
            "fields": [
                {
                    "name": "cents",
                    "title": "Cents",
                    "type": "`$ANY`",
                    "short": "Price in the currency's minor unit (e.g."
                },
                {
                    "name": "currency",
                    "title": "Currency",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "short": "ISO 4217 currency code like `usd`."
                },
                {
                    "name": "description",
                    "title": "Description",
                    "type": "`$STRING`"
                },
                {
                    "name": "event_id",
                    "title": "Event Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Event ID, this usually starts with evt-"
                },
                {
                    "name": "event_ticket_type_id",
                    "title": "Event Ticket Type Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Ticket type ID, this usually starts with ttype-"
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "is_flexible",
                    "title": "Is Flexible",
                    "type": "`$BOOLEAN`",
                    "short": "Pay-what-you-want pricing: guests choose an amount of at least `min_cents`."
                },
                {
                    "name": "is_hidden",
                    "title": "Is Hidden",
                    "type": "`$BOOLEAN`"
                },
                {
                    "name": "max_capacity",
                    "title": "Max Capacity",
                    "type": [
                        "`$ONE`",
                        [
                            "`$NUMBER`",
                            "`$NULL`"
                        ]
                    ]
                },
                {
                    "name": "max_per_guest",
                    "title": "Max Per Guest",
                    "type": [
                        "`$ONE`",
                        [
                            "`$NUMBER`",
                            "`$NULL`"
                        ]
                    ],
                    "short": "Luma Pro calendars only."
                },
                {
                    "name": "min_cents",
                    "title": "Min Cents",
                    "type": "`$ANY`",
                    "short": "Minimum amount for pay-what-you-want pricing, in the currency's minor unit."
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    }
                },
                {
                    "name": "require_approval",
                    "title": "Require Approval",
                    "type": "`$BOOLEAN`"
                },
                {
                    "name": "tint_color",
                    "title": "Tint Color",
                    "type": "`$ANY`",
                    "short": "Color for this ticket type, as a 3 or 6-digit hex code like `#bb2dc7`."
                },
                {
                    "name": "type",
                    "title": "Type",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    }
                },
                {
                    "name": "valid_end_at",
                    "title": "Valid End At",
                    "type": "`$ANY`"
                },
                {
                    "name": "valid_start_at",
                    "title": "Valid Start At",
                    "type": "`$ANY`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "ticket_type",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/ticket-types/create",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "ticket-types"
                                },
                                {
                                    "lit": "create"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "ticket-types",
                                "create"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/events/ticket-types/list",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "ticket-types"
                                },
                                {
                                    "lit": "list"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "ticket-types",
                                "list"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entries`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "event_id",
                                        "orig": "event_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "field": true
                                    },
                                    {
                                        "name": "include_hidden",
                                        "orig": "include_hidden",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "event_id"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/events/ticket-types/get",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "ticket-types"
                                },
                                {
                                    "lit": "get"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "ticket-types",
                                "get"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "event_ticket_type_id",
                                        "orig": "event_ticket_type_id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "field": true
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "event_ticket_type_id"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/ticket-types/delete",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "ticket-types"
                                },
                                {
                                    "lit": "delete"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "ticket-types",
                                "delete"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            },
                            "fields": [
                                "event_ticket_type_id"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/events/ticket-types/update",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "events"
                                },
                                {
                                    "lit": "ticket-types"
                                },
                                {
                                    "lit": "update"
                                }
                            ],
                            "parts": [
                                "v1",
                                "events",
                                "ticket-types",
                                "update"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "user": {
            "fields": [
                {
                    "name": "avatar_url",
                    "title": "Avatar Url",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "email",
                    "title": "Email",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "first_name",
                    "title": "First Name",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "last_name",
                    "title": "Last Name",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": [
                        "`$ONE`",
                        [
                            "`$STRING`",
                            "`$NULL`"
                        ]
                    ],
                    "req": true
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "user",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/users/get-self",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "users"
                                },
                                {
                                    "lit": "get-self"
                                }
                            ],
                            "parts": [
                                "v1",
                                "users",
                                "get-self"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "webhook": {
            "fields": [
                {
                    "name": "created_at",
                    "title": "Created At",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "ISO 8601 Datetime.",
                    "format": "date-time"
                },
                {
                    "name": "event_types",
                    "title": "Event Types",
                    "type": "`$ARRAY`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$ARRAY`"
                        }
                    }
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "secret",
                    "title": "Secret",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "status",
                    "title": "Status",
                    "type": "`$STRING`",
                    "req": true,
                    "op": {
                        "update": {
                            "type": "`$STRING`"
                        }
                    }
                },
                {
                    "name": "url",
                    "title": "Url",
                    "type": "`$STRING`",
                    "req": true,
                    "format": "starts_with"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "webhook",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v2/webhooks/create",
                            "segments": [
                                {
                                    "lit": "v2"
                                },
                                {
                                    "lit": "webhooks"
                                },
                                {
                                    "lit": "create"
                                }
                            ],
                            "parts": [
                                "v2",
                                "webhooks",
                                "create"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/webhooks/list",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "webhooks"
                                },
                                {
                                    "lit": "list"
                                }
                            ],
                            "parts": [
                                "v1",
                                "webhooks",
                                "list"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.entries`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "pagination_cursor",
                                        "orig": "pagination_cursor",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "pagination_limit",
                                        "orig": "pagination_limit",
                                        "type": "`$NUMBER`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v2/webhooks/get",
                            "segments": [
                                {
                                    "lit": "v2"
                                },
                                {
                                    "lit": "webhooks"
                                },
                                {
                                    "lit": "get"
                                }
                            ],
                            "parts": [
                                "v2",
                                "webhooks",
                                "get"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "id",
                                        "orig": "id",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "field": true
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/webhooks/delete",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "webhooks"
                                },
                                {
                                    "lit": "delete"
                                }
                            ],
                            "parts": [
                                "v1",
                                "webhooks",
                                "delete"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            },
                            "fields": [
                                "id"
                            ]
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v2/webhooks/update",
                            "segments": [
                                {
                                    "lit": "v2"
                                },
                                {
                                    "lit": "webhooks"
                                },
                                {
                                    "lit": "update"
                                }
                            ],
                            "parts": [
                                "v2",
                                "webhooks",
                                "update"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        }
    };
}
const config = new Config();
exports.config = config;
//# sourceMappingURL=Config.js.map