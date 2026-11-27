package core

import (
	"sync"
)

// MakeConfig builds a fresh, fully materialised config map. Every call
// rebuilds the whole structure, so prefer SharedConfig unless you need a
// private copy you intend to mutate.
func MakeConfig() map[string]any {
	return map[string]any{
		"main": map[string]any{
			"name": "Luma",
			"slug": "luma",
			"version": "0.0.1",
			"target": "go",
		},
		"feature": map[string]any{
			"debug": map[string]any{
				"options": map[string]any{
					"active": false,
					"max": 100,
					"redact": []any{
						"authorization",
						"cookie",
						"set-cookie",
						"api-key",
						"apikey",
						"x-api-key",
						"idempotency-key",
					},
				},
				"optspec": map[string]any{
					"now": "`$FUNCTION`",
					"onEntry": "`$FUNCTION`",
				},
				"strict": false,
				"transport": "none",
			},
			"idempotency": map[string]any{
				"options": map[string]any{
					"active": false,
					"header": "Idempotency-Key",
					"methods": []any{
						"POST",
						"PUT",
						"PATCH",
						"DELETE",
					},
					"ops": []any{
						"create",
						"update",
						"remove",
					},
				},
				"optspec": map[string]any{
					"keygen": "`$FUNCTION`",
				},
				"strict": false,
				"transport": "none",
			},
			"metrics": map[string]any{
				"options": map[string]any{
					"active": false,
				},
				"optspec": map[string]any{
					"now": "`$FUNCTION`",
				},
				"strict": false,
				"transport": "none",
			},
			"paging": map[string]any{
				"options": map[string]any{
					"active": false,
					"afterVar": "after",
					"cursorParam": "cursor",
					"firstVar": "first",
					"limitParam": "limit",
					"pageParam": "page",
					"startPage": 1,
				},
				"optspec": map[string]any{
					"limit": "`$NUMBER`",
					"ops": "`$LIST`",
				},
				"strict": false,
				"transport": "none",
			},
			"ratelimit": map[string]any{
				"options": map[string]any{
					"active": false,
					"burst": 5,
					"rate": 5,
				},
				"optspec": map[string]any{
					"now": "`$FUNCTION`",
					"sleep": "`$FUNCTION`",
				},
				"strict": false,
				"transport": "wrap",
			},
			"retry": map[string]any{
				"options": map[string]any{
					"active": false,
					"factor": 2,
					"maxDelay": 2000,
					"minDelay": 50,
					"retries": 2,
					"statuses": []any{
						408,
						425,
						429,
						500,
						502,
						503,
						504,
					},
				},
				"optspec": map[string]any{
					"jitter": "`$BOOLEAN`",
					"sleep": "`$FUNCTION`",
				},
				"strict": false,
				"transport": "wrap",
			},
			"secrets": map[string]any{
				"options": map[string]any{
					"active": false,
					"cache": true,
					"exchange": map[string]any{
						"active": false,
						"method": "POST",
						"path": "auth/token",
						"refresh": "",
						"request": "refresh_token",
						"response": "access_token",
						"retries": 1,
						"statuses": []any{
							401,
						},
					},
					"name": "apikey",
					"providers": []any{},
				},
				"optspec": map[string]any{},
				"strict": false,
				"transport": "wrap",
			},
			"test": map[string]any{
				"options": map[string]any{
					"active": false,
				},
				"optspec": map[string]any{
					"entity": "`$MAP`",
					"net": "`$MAP`",
				},
				"strict": false,
				"transport": "base",
			},
			"timeout": map[string]any{
				"options": map[string]any{
					"active": false,
					"ms": 30000,
				},
				"optspec": map[string]any{
					"clearTimer": "`$FUNCTION`",
					"now": "`$FUNCTION`",
					"setTimer": "`$FUNCTION`",
				},
				"strict": false,
				"transport": "wrap",
			},
		},
		"options": map[string]any{
			"base": "https://public-api.luma.com",
			"auth": map[string]any{
				"prefix": "",
				"name": "x-luma-api-key",
			},
			"headers": map[string]any{
				"content-type": "application/json",
			},
			"entity": map[string]any{
				"api_key": map[string]any{},
				"calendar": map[string]any{},
				"calendar_admin": map[string]any{},
				"calendar_coupon": map[string]any{},
				"calendar_event": map[string]any{},
				"calendar_event_approval": map[string]any{},
				"calendar_event_rejection": map[string]any{},
				"contact": map[string]any{},
				"contact_block": map[string]any{},
				"contact_restore": map[string]any{},
				"contact_tag": map[string]any{},
				"contact_tag_assignment": map[string]any{},
				"cover_image": map[string]any{},
				"entity_lookup": map[string]any{},
				"event": map[string]any{},
				"event_blast": map[string]any{},
				"event_cancel_request": map[string]any{},
				"event_coupon": map[string]any{},
				"event_tag": map[string]any{},
				"event_tag_assignment": map[string]any{},
				"guest": map[string]any{},
				"guest_invite": map[string]any{},
				"guest_ticket": map[string]any{},
				"host": map[string]any{},
				"image_upload": map[string]any{},
				"member": map[string]any{},
				"membership_tier": map[string]any{},
				"organization_admin": map[string]any{},
				"organization_calendar": map[string]any{},
				"organization_event": map[string]any{},
				"organization_event_transfer": map[string]any{},
				"place": map[string]any{},
				"ticket_type": map[string]any{},
				"user": map[string]any{},
				"webhook": map[string]any{},
			},
		},
		"entity": map[string]any{
			"api_key": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "acting_user",
						"title": "Acting User",
						"type": "`$ANY`",
						"req": true,
						"short": "The user this key’s requests act as: the calendar owner, for a personal calendar’s key.",
					},
					map[string]any{
						"name": "calendar",
						"title": "Calendar",
						"type": "`$ANY`",
						"req": true,
						"short": "The calendar this request acts on: the key’s calendar, or for an organization key the calendar in the `x-luma-calendar-id` header.",
					},
					map[string]any{
						"name": "created_at",
						"title": "Created At",
						"type": "`$STRING`",
						"req": true,
						"short": "ISO 8601 Datetime.",
						"format": "date-time",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
						"short": "API key ID, this usually starts with apik-",
					},
					map[string]any{
						"name": "last_used_at",
						"title": "Last Used At",
						"type": "`$ANY`",
						"req": true,
						"short": "When the key was last used, updated at most every 15 minutes.",
					},
					map[string]any{
						"name": "masked_key",
						"title": "Masked Key",
						"type": "`$STRING`",
						"req": true,
						"short": "The key with all but its prefix (like `luma_sk_`) and last characters hidden.",
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "scope",
						"title": "Scope",
						"type": "`$ANY`",
						"req": true,
						"short": "What the key can access: a single calendar, or every calendar in an organization.",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "api_key",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/api-keys/get-self",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "api-keys",
									},
									map[string]any{
										"lit": "get-self",
									},
								},
								"parts": []any{
									"v1",
									"api-keys",
									"get-self",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"calendar": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "avatar_url",
						"title": "Avatar Url",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "Specify an image that has been uploaded to the Luma CDN.",
						"format": "uri",
					},
					map[string]any{
						"name": "calendar_id",
						"title": "Calendar Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Calendar ID, this usually starts with cal-.",
					},
					map[string]any{
						"name": "coordinate",
						"title": "Coordinate",
						"type": "`$ANY`",
						"req": true,
						"short": "Latitude and longitude of the calendar's primary location (e.g.",
					},
					map[string]any{
						"name": "cover_image_url",
						"title": "Cover Image Url",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "description",
						"title": "Description",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "Short description of the calendar.",
					},
					map[string]any{
						"name": "event_defaults",
						"title": "Event Defaults",
						"type": "`$OBJECT`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$OBJECT`",
							},
						},
						"short": "Settings new events on this calendar start with.",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "instagram_handle",
						"title": "Instagram Handle",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": []any{
									"`$ONE`",
									[]any{
										"`$STRING`",
										"`$NULL`",
									},
								},
							},
						},
						"short": "Instagram handle or profile URL (e.g.",
					},
					map[string]any{
						"name": "is_personal",
						"title": "Is Personal",
						"type": "`$BOOLEAN`",
						"req": true,
					},
					map[string]any{
						"name": "launch_status",
						"title": "Launch Status",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions.",
					},
					map[string]any{
						"name": "linkedin_handle",
						"title": "Linkedin Handle",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": []any{
									"`$ONE`",
									[]any{
										"`$STRING`",
										"`$NULL`",
									},
								},
							},
						},
						"short": "LinkedIn path, e.g.",
					},
					map[string]any{
						"name": "location",
						"title": "Location",
						"type": "`$ANY`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$ANY`",
							},
						},
						"short": "City the calendar is based in (e.g.",
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "Name of the calendar.",
					},
					map[string]any{
						"name": "slug",
						"title": "Slug",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "URL slug for the calendar page (e.g.",
					},
					map[string]any{
						"name": "social_image_url",
						"title": "Social Image Url",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "tiktok_handle",
						"title": "Tiktok Handle",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": []any{
									"`$ONE`",
									[]any{
										"`$STRING`",
										"`$NULL`",
									},
								},
							},
						},
						"short": "TikTok handle or profile URL (e.g.",
					},
					map[string]any{
						"name": "tint_color",
						"title": "Tint Color",
						"type": "`$ANY`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "Tint color for the calendar in hex format (e.g.",
					},
					map[string]any{
						"name": "twitter_handle",
						"title": "Twitter Handle",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": []any{
									"`$ONE`",
									[]any{
										"`$STRING`",
										"`$NULL`",
									},
								},
							},
						},
						"short": "X (Twitter) handle or profile URL (e.g.",
					},
					map[string]any{
						"name": "url",
						"title": "Url",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "website",
						"title": "Website",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": []any{
									"`$ONE`",
									[]any{
										"`$STRING`",
										"`$NULL`",
									},
								},
							},
						},
						"short": "Website URL.",
					},
					map[string]any{
						"name": "youtube_handle",
						"title": "Youtube Handle",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": []any{
									"`$ONE`",
									[]any{
										"`$STRING`",
										"`$NULL`",
									},
								},
							},
						},
						"short": "YouTube handle or channel URL (e.g.",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "calendar",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/calendars/get",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "get",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"get",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/update",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "update",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"update",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"calendar_admin": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "avatar_url",
						"title": "Avatar Url",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "email",
						"title": "Email",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "emails",
						"title": "Emails",
						"type": "`$ARRAY`",
						"req": true,
						"short": "Emails of the people to make admins.",
					},
					map[string]any{
						"name": "entries",
						"title": "Entries",
						"type": "`$ARRAY`",
						"req": true,
						"short": "All of the calendar's admins after the add.",
					},
					map[string]any{
						"name": "first_name",
						"title": "First Name",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "last_name",
						"title": "Last Name",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "calendar_admin",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/admins/add",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "admins",
									},
									map[string]any{
										"lit": "add",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"admins",
									"add",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/calendars/admins/list",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "admins",
									},
									map[string]any{
										"lit": "list",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"admins",
									"list",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entries`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"calendar_coupon": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "cents_off",
						"title": "Cents Off",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$NUMBER`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "code",
						"title": "Code",
						"type": "`$STRING`",
						"req": true,
						"short": "This code is case insensitive.",
					},
					map[string]any{
						"name": "currency",
						"title": "Currency",
						"type": "`$ANY`",
						"req": true,
					},
					map[string]any{
						"name": "discount",
						"title": "Discount",
						"type": "`$ANY`",
						"req": true,
					},
					map[string]any{
						"name": "event_ticket_type_id",
						"title": "Event Ticket Type Id",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"short": "The ticket type this coupon is restricted to, if any.",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "percent_off",
						"title": "Percent Off",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$NUMBER`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "remaining_count",
						"title": "Remaining Count",
						"type": "`$INTEGER`",
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$INTEGER`",
							},
							"update": map[string]any{
								"type": "`$INTEGER`",
							},
						},
						"short": "Number of times the coupon can be used, up to 100000.",
					},
					map[string]any{
						"name": "valid_end_at",
						"title": "Valid End At",
						"type": "`$ANY`",
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$ANY`",
							},
							"update": map[string]any{
								"type": "`$ANY`",
							},
						},
					},
					map[string]any{
						"name": "valid_start_at",
						"title": "Valid Start At",
						"type": "`$ANY`",
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$ANY`",
							},
							"update": map[string]any{
								"type": "`$ANY`",
							},
						},
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "calendar_coupon",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/coupons/create",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "coupons",
									},
									map[string]any{
										"lit": "create",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"coupons",
									"create",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/calendars/coupons/list",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "coupons",
									},
									map[string]any{
										"lit": "list",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"coupons",
									"list",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entries`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "pagination_cursor",
											"orig": "pagination_cursor",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "pagination_limit",
											"orig": "pagination_limit",
											"type": "`$NUMBER`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/coupons/update",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "coupons",
									},
									map[string]any{
										"lit": "update",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"coupons",
									"update",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"calendar_event": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "status",
						"title": "Status",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "submitted_by",
						"title": "Submitted By",
						"type": "`$ANY`",
						"req": true,
						"short": "The user who submitted or added this event to the calendar.",
					},
					map[string]any{
						"name": "tags",
						"title": "Tags",
						"type": "`$ARRAY`",
						"req": true,
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "calendar_event",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/events/add",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "add",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"events",
									"add",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/calendars/events/list",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "list",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"events",
									"list",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entries`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "access",
											"orig": "access",
											"type": "`$ARRAY`",
											"kind": "query",
										},
										map[string]any{
											"name": "after",
											"orig": "after",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "before",
											"orig": "before",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "pagination_cursor",
											"orig": "pagination_cursor",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "pagination_limit",
											"orig": "pagination_limit",
											"type": "`$NUMBER`",
											"kind": "query",
										},
										map[string]any{
											"name": "platform",
											"orig": "platforms",
											"type": "`$ARRAY`",
											"kind": "query",
										},
										map[string]any{
											"name": "sort_column",
											"orig": "sort_column",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "sort_direction",
											"orig": "sort_direction",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "status",
											"orig": "status",
											"type": "`$STRING`",
											"kind": "query",
											"field": true,
										},
									},
								},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/calendars/events/lookup",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "lookup",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"events",
									"lookup",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.event`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "event_api_id",
											"orig": "event_api_id",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "event_id",
											"orig": "event_id",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "platform",
											"orig": "platform",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "url",
											"orig": "url",
											"type": "`$STRING`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"calendar_event_approval": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "calendar_event_id",
						"title": "Calendar Event Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Calendar event ID (starts with `calev-`).",
					},
				},
				"name": "calendar_event_approval",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/events/approve",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "approve",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"events",
									"approve",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"calendar_event_rejection": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "calendar_event_id",
						"title": "Calendar Event Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Calendar event ID (starts with `calev-`).",
					},
					map[string]any{
						"name": "message",
						"title": "Message",
						"type": "`$STRING`",
						"short": "Optional message to email the submitter explaining the rejection.",
					},
					map[string]any{
						"name": "notify_submitter",
						"title": "Notify Submitter",
						"type": "`$BOOLEAN`",
						"short": "Email the submitter that their event wasn’t included.",
					},
				},
				"name": "calendar_event_rejection",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/events/reject",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "reject",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"events",
									"reject",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"contact": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "avatar_url",
						"title": "Avatar Url",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "contacts",
						"title": "Contacts",
						"type": "`$ARRAY`",
						"req": true,
						"short": "Information about the contacts you want to import.",
					},
					map[string]any{
						"name": "created_at",
						"title": "Created At",
						"type": "`$STRING`",
						"req": true,
						"short": "ISO 8601 Datetime.",
						"format": "date-time",
					},
					map[string]any{
						"name": "email",
						"title": "Email",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "event_approved_count",
						"title": "Event Approved Count",
						"type": "`$NUMBER`",
						"req": true,
					},
					map[string]any{
						"name": "event_checked_in_count",
						"title": "Event Checked In Count",
						"type": "`$NUMBER`",
						"req": true,
					},
					map[string]any{
						"name": "first_name",
						"title": "First Name",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "last_name",
						"title": "Last Name",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "membership",
						"title": "Membership",
						"type": "`$ANY`",
						"req": true,
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "revenue_usd_cents",
						"title": "Revenue Usd Cents",
						"type": "`$NUMBER`",
						"req": true,
					},
					map[string]any{
						"name": "tags",
						"title": "Tags",
						"type": "`$ANY`",
						"op": map[string]any{
							"list": map[string]any{
								"req": true,
								"type": "`$ARRAY`",
							},
						},
						"short": "Tag IDs or tag names to apply to the contacts.",
					},
					map[string]any{
						"name": "user_id",
						"title": "User Id",
						"type": "`$STRING`",
						"req": true,
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "contact",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/contacts/import",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "contacts",
									},
									map[string]any{
										"lit": "import",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"contacts",
									"import",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/calendars/contacts/list",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "contacts",
									},
									map[string]any{
										"lit": "list",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"contacts",
									"list",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entries`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "calendar_membership_tier_id",
											"orig": "calendar_membership_tier_id",
											"type": []any{
												"`$ONE`",
												[]any{
													"`$STRING`",
													"`$NULL`",
												},
											},
											"kind": "query",
										},
										map[string]any{
											"name": "membership_status",
											"orig": "membership_status",
											"type": "`$ANY`",
											"kind": "query",
										},
										map[string]any{
											"name": "pagination_cursor",
											"orig": "pagination_cursor",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "pagination_limit",
											"orig": "pagination_limit",
											"type": "`$NUMBER`",
											"kind": "query",
										},
										map[string]any{
											"name": "query",
											"orig": "query",
											"type": []any{
												"`$ONE`",
												[]any{
													"`$STRING`",
													"`$NULL`",
												},
											},
											"kind": "query",
										},
										map[string]any{
											"name": "sort_column",
											"orig": "sort_column",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "sort_direction",
											"orig": "sort_direction",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "tag",
											"orig": "tags",
											"type": "`$ANY`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/contacts/remove",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "contacts",
									},
									map[string]any{
										"lit": "remove",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"contacts",
									"remove",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
								"fields": []any{
									"contact_id",
									"email",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"contact_block": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "contact_id",
						"title": "Contact Id",
						"type": "`$STRING`",
						"short": "Contact ID (the `id` from contacts/list, usually starts with usr-).",
					},
					map[string]any{
						"name": "email",
						"title": "Email",
						"type": "`$STRING`",
						"short": "Email of the contact.",
					},
				},
				"name": "contact_block",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/contacts/block",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "contacts",
									},
									map[string]any{
										"lit": "block",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"contacts",
									"block",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"contact_restore": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "contact_id",
						"title": "Contact Id",
						"type": "`$STRING`",
						"short": "Contact ID (the `id` from contacts/list, usually starts with usr-).",
					},
					map[string]any{
						"name": "email",
						"title": "Email",
						"type": "`$STRING`",
						"short": "Email of the contact.",
					},
				},
				"name": "contact_restore",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/contacts/restore",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "contacts",
									},
									map[string]any{
										"lit": "restore",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"contacts",
									"restore",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"contact_tag": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "color",
						"title": "Color",
						"type": "`$ANY`",
						"op": map[string]any{
							"list": map[string]any{
								"req": true,
								"type": "`$STRING`",
							},
						},
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Tag ID, this usually starts with tag-",
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
					},
					map[string]any{
						"name": "tag_id",
						"title": "Tag Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Tag ID, this usually starts with tag-",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "contact_tag",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/contact-tags/create",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "contact-tags",
									},
									map[string]any{
										"lit": "create",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"contact-tags",
									"create",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/calendars/contact-tags/list",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "contact-tags",
									},
									map[string]any{
										"lit": "list",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"contact-tags",
									"list",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entries`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/contact-tags/delete",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "contact-tags",
									},
									map[string]any{
										"lit": "delete",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"contact-tags",
									"delete",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
								"fields": []any{
									"tag_id",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/contact-tags/update",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "contact-tags",
									},
									map[string]any{
										"lit": "update",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"contact-tags",
									"update",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"contact_tag_assignment": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "applied_count",
						"title": "Applied Count",
						"type": "`$NUMBER`",
						"req": true,
						"short": "Number of contacts the tag was successfully applied to",
					},
					map[string]any{
						"name": "emails",
						"title": "Emails",
						"type": "`$ARRAY`",
						"short": "Array of email addresses to apply the tag to",
					},
					map[string]any{
						"name": "skipped_count",
						"title": "Skipped Count",
						"type": "`$NUMBER`",
						"req": true,
						"short": "Number of users skipped because they are not calendar contacts",
					},
					map[string]any{
						"name": "tag",
						"title": "Tag",
						"type": "`$STRING`",
						"req": true,
						"short": "Tag ID (e.g., 'tag-123') or tag name",
					},
					map[string]any{
						"name": "user_ids",
						"title": "User Ids",
						"type": "`$ARRAY`",
						"short": "Array of user IDs to apply the tag to",
					},
				},
				"name": "contact_tag_assignment",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/contact-tags/apply",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "contact-tags",
									},
									map[string]any{
										"lit": "apply",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"contact-tags",
									"apply",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/contact-tags/unapply",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "contact-tags",
									},
									map[string]any{
										"lit": "unapply",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"contact-tags",
									"unapply",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
								"fields": []any{
									"emails",
									"tag",
									"user_ids",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"cover_image": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "colors",
						"title": "Colors",
						"type": "`$ANY`",
						"req": true,
						"short": "Dominant colors of the image as hex strings.",
					},
					map[string]any{
						"name": "description",
						"title": "Description",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "image_url",
						"title": "Image Url",
						"type": "`$STRING`",
						"req": true,
						"short": "Pass this as `cover_url` when creating or updating an event.",
					},
					map[string]any{
						"name": "tags",
						"title": "Tags",
						"type": "`$ARRAY`",
						"req": true,
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "cover_image",
				"op": map[string]any{
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/images/search",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "images",
									},
									map[string]any{
										"lit": "search",
									},
								},
								"parts": []any{
									"v1",
									"images",
									"search",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entries`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "pagination_cursor",
											"orig": "pagination_cursor",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "pagination_limit",
											"orig": "pagination_limit",
											"type": "`$NUMBER`",
											"kind": "query",
										},
										map[string]any{
											"name": "query",
											"orig": "query",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"query",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"entity_lookup": map[string]any{
				"fields": []any{},
				"name": "entity_lookup",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/entities/lookup",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "entities",
									},
									map[string]any{
										"lit": "lookup",
									},
								},
								"parts": []any{
									"v1",
									"entities",
									"lookup",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entity`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "slug",
											"orig": "slug",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"slug",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"event": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "can_register_for_multiple_tickets",
						"title": "Can Register For Multiple Tickets",
						"type": "`$BOOLEAN`",
						"short": "Whether a guest can register for multiple tickets in one registration (Group Registration).",
					},
					map[string]any{
						"name": "confirmation_email_md",
						"title": "Confirmation Email Md",
						"type": "`$STRING`",
						"short": "Your message in the confirmation email, sent when a registration is confirmed, including when you approve a guest.",
					},
					map[string]any{
						"name": "cover_url",
						"title": "Cover Url",
						"type": "`$STRING`",
						"short": "Specify an image that has been uploaded to the Luma CDN.",
						"format": "starts_with",
					},
					map[string]any{
						"name": "create_meeting",
						"title": "Create Meeting",
						"type": "`$STRING`",
						"short": "Create a new Zoom meeting or Google Meet with a connected Zoom or Google account and use its join link as the event's `meeting_url`.",
					},
					map[string]any{
						"name": "declined_email_md",
						"title": "Declined Email Md",
						"type": "`$STRING`",
						"short": "Your message in the email sent when you decline a guest's registration.",
					},
					map[string]any{
						"name": "description_md",
						"title": "Description Md",
						"type": "`$STRING`",
						"short": "Format your text with Markdown.",
					},
					map[string]any{
						"name": "end_at",
						"title": "End At",
						"type": "`$STRING`",
						"short": "ISO 8601 Datetime.",
						"format": "date-time",
					},
					map[string]any{
						"name": "event_id",
						"title": "Event Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Event ID, this usually starts with evt-",
					},
					map[string]any{
						"name": "feedback_email",
						"title": "Feedback Email",
						"type": "`$OBJECT`",
						"short": "Settings for the post-event feedback email sent to guests.",
					},
					map[string]any{
						"name": "font",
						"title": "Font",
						"type": "`$ANY`",
						"short": "Font for the event name and headings on the event page.",
					},
					map[string]any{
						"name": "geo_address_json",
						"title": "Geo Address Json",
						"type": "`$ANY`",
						"short": "In-person location.",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "location_visibility",
						"title": "Location Visibility",
						"type": "`$STRING`",
						"short": "Set to `guests-only` to hide the precise location from people who haven't been approved — they'll see only the city and approximate area.",
					},
					map[string]any{
						"name": "max_capacity",
						"title": "Max Capacity",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$NUMBER`",
								"`$NULL`",
							},
						},
						"short": "Once an event hits the max capacity, the event will be marked as sold out and registration will automatically be closed.",
					},
					map[string]any{
						"name": "meeting_owner_email",
						"title": "Meeting Owner Email",
						"type": "`$STRING`",
						"short": "Whose connected Zoom or Google account creates the meeting for `create_meeting`.",
						"format": "email",
					},
					map[string]any{
						"name": "meeting_url",
						"title": "Meeting Url",
						"type": "`$STRING`",
						"short": "Join link for online events (Zoom, Google Meet, etc.).",
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
					},
					map[string]any{
						"name": "name_requirement",
						"title": "Name Requirement",
						"type": "`$STRING`",
						"short": "How to collect guest names: `full-name` uses a single field; `first-last` uses separate first and last name fields.",
					},
					map[string]any{
						"name": "pending_approval_email_md",
						"title": "Pending Approval Email Md",
						"type": "`$STRING`",
						"short": "Your message in the email sent to guests awaiting approval or joining the waitlist.",
					},
					map[string]any{
						"name": "phone_number_requirement",
						"title": "Phone Number Requirement",
						"type": "`$ANY`",
					},
					map[string]any{
						"name": "registration_open",
						"title": "Registration Open",
						"type": "`$BOOLEAN`",
						"short": "Whether to accept registrations.",
					},
					map[string]any{
						"name": "registration_questions",
						"title": "Registration Questions",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "reminders_disabled",
						"title": "Reminders Disabled",
						"type": "`$BOOLEAN`",
						"short": "By default, Luma will send reminders before the event.",
					},
					map[string]any{
						"name": "show_guest_list",
						"title": "Show Guest List",
						"type": "`$BOOLEAN`",
						"short": "When the guest list is shown, approved guests will be able to see who else is going to the event.",
					},
					map[string]any{
						"name": "slug",
						"title": "Slug",
						"type": "`$STRING`",
						"short": "The URL slug for the event.",
					},
					map[string]any{
						"name": "start_at",
						"title": "Start At",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "ISO 8601 Datetime.",
						"format": "date-time",
					},
					map[string]any{
						"name": "suppress_email",
						"title": "Suppress Email",
						"type": "`$BOOLEAN`",
						"short": "If true, Luma will not email guests when updating the event name, time, or location.",
					},
					map[string]any{
						"name": "suppress_notifications",
						"title": "Suppress Notifications",
						"type": "`$BOOLEAN`",
						"short": "Use `suppress_email` instead.",
						"deprecated": true,
					},
					map[string]any{
						"name": "tax_config",
						"title": "Tax Config",
						"type": "`$ANY`",
						"short": "Tax added on top of ticket prices for this event only, overriding the calendar’s tax setting.",
					},
					map[string]any{
						"name": "theme",
						"title": "Theme",
						"type": "`$STRING`",
						"short": "Theme for the event page.",
					},
					map[string]any{
						"name": "ticket_types",
						"title": "Ticket Types",
						"type": "`$ARRAY`",
						"short": "Ticket types to create the event with.",
					},
					map[string]any{
						"name": "timezone",
						"title": "Timezone",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "IANA Timezone, e.g.",
					},
					map[string]any{
						"name": "tint_color",
						"title": "Tint Color",
						"type": "`$STRING`",
						"short": "Accent color for the event page, as a 3 or 6-digit hex code like `#bb2dc7`.",
					},
					map[string]any{
						"name": "visibility",
						"title": "Visibility",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "waitlist_status",
						"title": "Waitlist Status",
						"type": "`$STRING`",
						"short": "`enabled` if the event has a waitlist.",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "event",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/create",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "create",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"create",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/events/get",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "get",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"get",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "event_id",
											"orig": "event_id",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"field": true,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"event_id",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/cancel",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "cancel",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"cancel",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
								"fields": []any{
									"cancellation_token",
									"event_id",
									"should_refund",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/update",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "update",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"update",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"event_blast": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "blast_id",
						"title": "Blast Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Blast ID, this usually starts with ep-",
					},
					map[string]any{
						"name": "can_edit",
						"title": "Can Edit",
						"type": "`$BOOLEAN`",
						"req": true,
					},
					map[string]any{
						"name": "can_reschedule",
						"title": "Can Reschedule",
						"type": "`$BOOLEAN`",
						"req": true,
						"short": "True until the blast is sent.",
					},
					map[string]any{
						"name": "content_md",
						"title": "Content Md",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "The message, in markdown.",
					},
					map[string]any{
						"name": "email_open_count",
						"title": "Email Open Count",
						"type": "`$NUMBER`",
						"req": true,
					},
					map[string]any{
						"name": "event_id",
						"title": "Event Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Event ID, this usually starts with evt-",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "recipient_count",
						"title": "Recipient Count",
						"type": "`$NUMBER`",
						"req": true,
						"short": "Guests emailed.",
					},
					map[string]any{
						"name": "recipient_groups",
						"title": "Recipient Groups",
						"type": "`$ARRAY`",
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$ARRAY`",
							},
							"update": map[string]any{
								"type": "`$ARRAY`",
							},
						},
						"short": "Who gets the blast.",
					},
					map[string]any{
						"name": "scheduled_for",
						"title": "Scheduled For",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$STRING`",
							},
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "ISO 8601 Datetime.",
						"format": "date-time",
					},
					map[string]any{
						"name": "sender",
						"title": "Sender",
						"type": "`$OBJECT`",
						"req": true,
					},
					map[string]any{
						"name": "sent_at",
						"title": "Sent At",
						"type": "`$ANY`",
						"req": true,
					},
					map[string]any{
						"name": "status",
						"title": "Status",
						"type": "`$STRING`",
						"req": true,
						"short": "`scheduled` until the send finishes, then `sent`.",
					},
					map[string]any{
						"name": "subject",
						"title": "Subject",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$ANY`",
							},
							"update": map[string]any{
								"type": "`$ANY`",
							},
						},
						"short": "Email subject line.",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "event_blast",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/blasts/create",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "blasts",
									},
									map[string]any{
										"lit": "create",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"blasts",
									"create",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/events/blasts/list",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "blasts",
									},
									map[string]any{
										"lit": "list",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"blasts",
									"list",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entries`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "event_id",
											"orig": "event_id",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"field": true,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"event_id",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/events/blasts/get",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "blasts",
									},
									map[string]any{
										"lit": "get",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"blasts",
									"get",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "blast_id",
											"orig": "blast_id",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"field": true,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"blast_id",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/blasts/delete",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "blasts",
									},
									map[string]any{
										"lit": "delete",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"blasts",
									"delete",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
								"fields": []any{
									"blast_id",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/blasts/update",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "blasts",
									},
									map[string]any{
										"lit": "update",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"blasts",
									"update",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"event_cancel_request": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "cancellation_token",
						"title": "Cancellation Token",
						"type": "`$STRING`",
						"req": true,
						"short": "A short-lived token to confirm the cancellation.",
					},
					map[string]any{
						"name": "event_id",
						"title": "Event Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Event ID, this usually starts with evt-",
					},
					map[string]any{
						"name": "guest_count",
						"title": "Guest Count",
						"type": "`$NUMBER`",
						"req": true,
						"short": "The number of approved guests for this event.",
					},
					map[string]any{
						"name": "is_paid",
						"title": "Is Paid",
						"type": "`$BOOLEAN`",
						"req": true,
						"short": "Whether the event has paid guests.",
					},
				},
				"name": "event_cancel_request",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/cancel/request",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "cancel",
									},
									map[string]any{
										"lit": "request",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"cancel",
									"request",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"event_coupon": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "cents_off",
						"title": "Cents Off",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$NUMBER`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "code",
						"title": "Code",
						"type": "`$STRING`",
						"req": true,
						"short": "This code is case insensitive.",
					},
					map[string]any{
						"name": "currency",
						"title": "Currency",
						"type": "`$ANY`",
						"req": true,
					},
					map[string]any{
						"name": "discount",
						"title": "Discount",
						"type": "`$ANY`",
						"req": true,
					},
					map[string]any{
						"name": "event_id",
						"title": "Event Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Event ID, this usually starts with evt-",
					},
					map[string]any{
						"name": "event_ticket_type_id",
						"title": "Event Ticket Type Id",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"short": "The ticket type this coupon is restricted to, if any.",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "percent_off",
						"title": "Percent Off",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$NUMBER`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "remaining_count",
						"title": "Remaining Count",
						"type": "`$INTEGER`",
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$INTEGER`",
							},
							"update": map[string]any{
								"type": "`$INTEGER`",
							},
						},
						"short": "Number of times the coupon can be used, up to 100000.",
					},
					map[string]any{
						"name": "valid_end_at",
						"title": "Valid End At",
						"type": "`$ANY`",
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$ANY`",
							},
							"update": map[string]any{
								"type": "`$ANY`",
							},
						},
					},
					map[string]any{
						"name": "valid_start_at",
						"title": "Valid Start At",
						"type": "`$ANY`",
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$ANY`",
							},
							"update": map[string]any{
								"type": "`$ANY`",
							},
						},
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "event_coupon",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/coupons/create",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "coupons",
									},
									map[string]any{
										"lit": "create",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"coupons",
									"create",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/events/coupons/list",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "coupons",
									},
									map[string]any{
										"lit": "list",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"coupons",
									"list",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entries`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "event_id",
											"orig": "event_id",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"field": true,
										},
										map[string]any{
											"name": "pagination_cursor",
											"orig": "pagination_cursor",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "pagination_limit",
											"orig": "pagination_limit",
											"type": "`$NUMBER`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"event_id",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/coupons/update",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "coupons",
									},
									map[string]any{
										"lit": "update",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"coupons",
									"update",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"event_tag": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "color",
						"title": "Color",
						"type": "`$ANY`",
						"op": map[string]any{
							"list": map[string]any{
								"req": true,
								"type": "`$STRING`",
							},
						},
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Tag ID, this usually starts with tag-",
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
					},
					map[string]any{
						"name": "tag_id",
						"title": "Tag Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Tag ID, this usually starts with tag-",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "event_tag",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/event-tags/create",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "event-tags",
									},
									map[string]any{
										"lit": "create",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"event-tags",
									"create",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/calendars/event-tags/list",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "event-tags",
									},
									map[string]any{
										"lit": "list",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"event-tags",
									"list",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entries`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/event-tags/delete",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "event-tags",
									},
									map[string]any{
										"lit": "delete",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"event-tags",
									"delete",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
								"fields": []any{
									"tag_id",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/event-tags/update",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "event-tags",
									},
									map[string]any{
										"lit": "update",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"event-tags",
									"update",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"event_tag_assignment": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "applied_count",
						"title": "Applied Count",
						"type": "`$NUMBER`",
						"req": true,
						"short": "Number of events the tag was successfully applied to",
					},
					map[string]any{
						"name": "event_ids",
						"title": "Event Ids",
						"type": "`$ARRAY`",
						"req": true,
						"short": "Array of event IDs to apply the tag to",
					},
					map[string]any{
						"name": "skipped_count",
						"title": "Skipped Count",
						"type": "`$NUMBER`",
						"req": true,
						"short": "Number of events skipped because they are not on this calendar",
					},
					map[string]any{
						"name": "tag",
						"title": "Tag",
						"type": "`$STRING`",
						"req": true,
						"short": "Tag ID (e.g., 'tag-123') or tag name",
					},
				},
				"name": "event_tag_assignment",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/event-tags/apply",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "event-tags",
									},
									map[string]any{
										"lit": "apply",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"event-tags",
									"apply",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/calendars/event-tags/unapply",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "event-tags",
									},
									map[string]any{
										"lit": "unapply",
									},
								},
								"parts": []any{
									"v1",
									"calendars",
									"event-tags",
									"unapply",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
								"fields": []any{
									"event_ids",
									"tag",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"guest": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "approval_status",
						"title": "Approval Status",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$ANY`",
							},
						},
						"short": "Optional.",
					},
					map[string]any{
						"name": "attribution_params",
						"title": "Attribution Params",
						"type": "`$ANY`",
						"req": true,
						"short": "Marketing parameters captured from the URL when the guest registered: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and ad click IDs such as `gclid` or `fbclid`.",
					},
					map[string]any{
						"name": "check_in_qr_code",
						"title": "Check In Qr Code",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "eth_address",
						"title": "Eth Address",
						"type": "`$ANY`",
						"req": true,
					},
					map[string]any{
						"name": "event_id",
						"title": "Event Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Event ID, this usually starts with evt-",
					},
					map[string]any{
						"name": "event_ticket_orders",
						"title": "Event Ticket Orders",
						"type": "`$ARRAY`",
						"req": true,
						"short": "Detailed ticket orders for this guest.",
					},
					map[string]any{
						"name": "event_tickets",
						"title": "Event Tickets",
						"type": "`$ARRAY`",
						"req": true,
					},
					map[string]any{
						"name": "guest_id",
						"title": "Guest Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email.",
					},
					map[string]any{
						"name": "guests",
						"title": "Guests",
						"type": "`$ARRAY`",
						"req": true,
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "invited_at",
						"title": "Invited At",
						"type": "`$ANY`",
						"req": true,
						"short": "When the guest was invited to the event.",
					},
					map[string]any{
						"name": "is_ticket_key_invalidated",
						"title": "Is Ticket Key Invalidated",
						"type": "`$BOOLEAN`",
						"req": true,
						"short": "True when `id` is a ticket key whose ticket has been removed, transferred or refunded.",
					},
					map[string]any{
						"name": "joined_at",
						"title": "Joined At",
						"type": "`$ANY`",
						"req": true,
						"short": "When the guest first clicked the virtual join link (luma.com/join/...).",
					},
					map[string]any{
						"name": "message",
						"title": "Message",
						"type": "`$ANY`",
						"short": "Optional.",
					},
					map[string]any{
						"name": "phone_number",
						"title": "Phone Number",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "registered_at",
						"title": "Registered At",
						"type": "`$ANY`",
						"req": true,
						"short": "When the guest registered for the event.",
					},
					map[string]any{
						"name": "registration_answers",
						"title": "Registration Answers",
						"type": "`$ANY`",
						"req": true,
					},
					map[string]any{
						"name": "send_email",
						"title": "Send Email",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$BOOLEAN`",
								"`$NULL`",
							},
						},
						"short": "Optional.",
					},
					map[string]any{
						"name": "should_refund",
						"title": "Should Refund",
						"type": "`$BOOLEAN`",
						"short": "If you are moving a guest who has paid to `declined`, `waitlist`, or `pending_approval`, should we refund their payment?",
					},
					map[string]any{
						"name": "skipped",
						"title": "Skipped",
						"type": "`$ARRAY`",
						"req": true,
						"short": "Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them.",
					},
					map[string]any{
						"name": "solana_address",
						"title": "Solana Address",
						"type": "`$ANY`",
						"req": true,
					},
					map[string]any{
						"name": "status",
						"title": "Status",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "ticket",
						"title": "Ticket",
						"type": "`$ANY`",
						"short": "Optional.",
					},
					map[string]any{
						"name": "tickets",
						"title": "Tickets",
						"type": "`$ANY`",
						"short": "Optional.",
					},
					map[string]any{
						"name": "user_email",
						"title": "User Email",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "user_first_name",
						"title": "User First Name",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "user_id",
						"title": "User Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "user_last_name",
						"title": "User Last Name",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "user_name",
						"title": "User Name",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "utm_source",
						"title": "Utm Source",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"short": "Use `attribution_params.utm_source` instead.",
						"deprecated": true,
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "guest",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/guests/add",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "guests",
									},
									map[string]any{
										"lit": "add",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"guests",
									"add",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/events/guests/list",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "guests",
									},
									map[string]any{
										"lit": "list",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"guests",
									"list",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entries`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "approval_status",
											"orig": "approval_status",
											"type": "`$STRING`",
											"kind": "query",
											"field": true,
										},
										map[string]any{
											"name": "event_id",
											"orig": "event_id",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"field": true,
										},
										map[string]any{
											"name": "pagination_cursor",
											"orig": "pagination_cursor",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "pagination_limit",
											"orig": "pagination_limit",
											"type": "`$NUMBER`",
											"kind": "query",
										},
										map[string]any{
											"name": "sort_column",
											"orig": "sort_column",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "sort_direction",
											"orig": "sort_direction",
											"type": "`$STRING`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"event_id",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/events/guests/get",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "guests",
									},
									map[string]any{
										"lit": "get",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"guests",
									"get",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "event_id",
											"orig": "event_id",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"field": true,
										},
										map[string]any{
											"name": "id",
											"orig": "id",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"field": true,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"event_id",
										"id",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/guests/update-status",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "guests",
									},
									map[string]any{
										"lit": "update-status",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"guests",
									"update-status",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"guest_invite": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "event_id",
						"title": "Event Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Event ID, this usually starts with evt-",
					},
					map[string]any{
						"name": "guests",
						"title": "Guests",
						"type": "`$ARRAY`",
						"req": true,
						"short": "Information about the guests you want to invite to the event.",
					},
					map[string]any{
						"name": "message",
						"title": "Message",
						"type": "`$ANY`",
						"short": "Personalize the message that will be included in the invite.",
					},
					map[string]any{
						"name": "skipped",
						"title": "Skipped",
						"type": "`$ARRAY`",
						"req": true,
						"short": "Guests that won't be added because they unsubscribed from your calendar, were removed or blocked by a calendar admin, or there is a block between you and them.",
					},
				},
				"name": "guest_invite",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/guests/send-invites",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "guests",
									},
									map[string]any{
										"lit": "send-invites",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"guests",
									"send-invites",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"guest_ticket": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "event_id",
						"title": "Event Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Event ID, this usually starts with evt-",
					},
					map[string]any{
						"name": "guest_id",
						"title": "Guest Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Guest identifier — the guest ID (gst-), a ticket key, a guest key (g-), or the user's email.",
					},
					map[string]any{
						"name": "refunds",
						"title": "Refunds",
						"type": "`$ARRAY`",
						"req": true,
						"short": "Refunds issued for the removed tickets, one per ticket order.",
					},
					map[string]any{
						"name": "send_email",
						"title": "Send Email",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$BOOLEAN`",
								"`$NULL`",
							},
						},
						"short": "Optional.",
					},
					map[string]any{
						"name": "should_refund",
						"title": "Should Refund",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$BOOLEAN`",
								"`$NULL`",
							},
						},
						"short": "Optional.",
					},
					map[string]any{
						"name": "ticket_ids_to_remove",
						"title": "Ticket Ids To Remove",
						"type": "`$ARRAY`",
						"short": "Existing ticket IDs to invalidate.",
					},
					map[string]any{
						"name": "tickets_to_add",
						"title": "Tickets To Add",
						"type": "`$ARRAY`",
						"short": "Complimentary tickets to grant.",
					},
				},
				"name": "guest_ticket",
				"op": map[string]any{
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/guests/update-tickets",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "guests",
									},
									map[string]any{
										"lit": "update-tickets",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"guests",
									"update-tickets",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"host": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "access_level",
						"title": "Access Level",
						"type": "`$ANY`",
						"short": "Defaults to manager.",
					},
					map[string]any{
						"name": "email",
						"title": "Email",
						"type": "`$STRING`",
						"req": true,
						"short": "Email of the host to update.",
					},
					map[string]any{
						"name": "event_id",
						"title": "Event Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Event ID, this usually starts with evt-",
					},
					map[string]any{
						"name": "is_visible",
						"title": "Is Visible",
						"type": "`$BOOLEAN`",
						"short": "Whether the host is shown on the event page.",
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"short": "Name of the host you are adding.",
					},
				},
				"name": "host",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/hosts/add",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "hosts",
									},
									map[string]any{
										"lit": "add",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"hosts",
									"add",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/hosts/remove",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "hosts",
									},
									map[string]any{
										"lit": "remove",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"hosts",
									"remove",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
								"fields": []any{
									"email",
									"event_id",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/hosts/update",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "hosts",
									},
									map[string]any{
										"lit": "update",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"hosts",
									"update",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"image_upload": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "content_type",
						"title": "Content Type",
						"type": "`$ANY`",
					},
					map[string]any{
						"name": "file_url",
						"title": "File Url",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "upload_url",
						"title": "Upload Url",
						"type": "`$STRING`",
						"req": true,
						"short": "You'll upload your image here using a PUT request.",
					},
				},
				"name": "image_upload",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/images/create-upload-url",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "images",
									},
									map[string]any{
										"lit": "create-upload-url",
									},
								},
								"parts": []any{
									"v1",
									"images",
									"create-upload-url",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"member": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "email",
						"title": "Email",
						"type": "`$STRING`",
						"req": true,
						"format": "email",
					},
					map[string]any{
						"name": "membership_id",
						"title": "Membership Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "membership_tier_id",
						"title": "Membership Tier Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "registration_answers",
						"title": "Registration Answers",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "skip_payment",
						"title": "Skip Payment",
						"type": "`$BOOLEAN`",
						"short": "Set to true for paid tiers when handling payment externally.",
					},
					map[string]any{
						"name": "status",
						"title": "Status",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "user_id",
						"title": "User Id",
						"type": "`$STRING`",
						"req": true,
						"short": "User ID (e.g., 'usr-xxx') or email address",
					},
				},
				"name": "member",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/memberships/members/add",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "memberships",
									},
									map[string]any{
										"lit": "members",
									},
									map[string]any{
										"lit": "add",
									},
								},
								"parts": []any{
									"v1",
									"memberships",
									"members",
									"add",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/memberships/members/update-status",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "memberships",
									},
									map[string]any{
										"lit": "members",
									},
									map[string]any{
										"lit": "update-status",
									},
								},
								"parts": []any{
									"v1",
									"memberships",
									"members",
									"update-status",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"membership_tier": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "access_info",
						"title": "Access Info",
						"type": "`$ANY`",
						"req": true,
					},
					map[string]any{
						"name": "description",
						"title": "Description",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "is_hidden",
						"title": "Is Hidden",
						"type": "`$BOOLEAN`",
						"req": true,
						"short": "Hidden tiers aren't shown on the calendar page and can't be joined by visitors, but members can still be added via the API.",
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "registration_questions",
						"title": "Registration Questions",
						"type": "`$ARRAY`",
						"req": true,
						"short": "Questions members answer when joining this tier.",
					},
					map[string]any{
						"name": "tint_color",
						"title": "Tint Color",
						"type": "`$STRING`",
						"req": true,
						"short": "A hex color like '#bb2dc7'.",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "membership_tier",
				"op": map[string]any{
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/memberships/tiers/list",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "memberships",
									},
									map[string]any{
										"lit": "tiers",
									},
									map[string]any{
										"lit": "list",
									},
								},
								"parts": []any{
									"v1",
									"memberships",
									"tiers",
									"list",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entries`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "pagination_cursor",
											"orig": "pagination_cursor",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "pagination_limit",
											"orig": "pagination_limit",
											"type": "`$NUMBER`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"organization_admin": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "api_id",
						"title": "Api Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Use `id` instead.",
						"deprecated": true,
					},
					map[string]any{
						"name": "avatar_url",
						"title": "Avatar Url",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "email",
						"title": "Email",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "first_name",
						"title": "First Name",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "last_name",
						"title": "Last Name",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "organization_admin",
				"op": map[string]any{
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/organizations/admins/list",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "organizations",
									},
									map[string]any{
										"lit": "admins",
									},
									map[string]any{
										"lit": "list",
									},
								},
								"parts": []any{
									"v1",
									"organizations",
									"admins",
									"list",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entries`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"organization_calendar": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "avatar_url",
						"title": "Avatar Url",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "Specify an image that has been uploaded to the Luma CDN.",
						"format": "uri",
					},
					map[string]any{
						"name": "coordinate",
						"title": "Coordinate",
						"type": "`$ANY`",
						"req": true,
						"short": "Latitude and longitude of the calendar's primary location (e.g.",
					},
					map[string]any{
						"name": "cover_image_url",
						"title": "Cover Image Url",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "description",
						"title": "Description",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "Short description of the calendar.",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "instagram_handle",
						"title": "Instagram Handle",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": []any{
									"`$ONE`",
									[]any{
										"`$STRING`",
										"`$NULL`",
									},
								},
							},
						},
						"short": "Instagram handle or profile URL (e.g.",
					},
					map[string]any{
						"name": "is_personal",
						"title": "Is Personal",
						"type": "`$BOOLEAN`",
						"req": true,
					},
					map[string]any{
						"name": "launch_status",
						"title": "Launch Status",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "Calendar status: launched means Active; coming-soon shows a placeholder page; archived stops new follows and visitor event submissions.",
					},
					map[string]any{
						"name": "linkedin_handle",
						"title": "Linkedin Handle",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": []any{
									"`$ONE`",
									[]any{
										"`$STRING`",
										"`$NULL`",
									},
								},
							},
						},
						"short": "LinkedIn path, e.g.",
					},
					map[string]any{
						"name": "location",
						"title": "Location",
						"type": "`$ANY`",
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$ANY`",
							},
						},
						"short": "City the calendar is based in (e.g.",
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"req": true,
						"short": "Name of the calendar.",
					},
					map[string]any{
						"name": "slug",
						"title": "Slug",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "URL slug for the calendar page (e.g.",
					},
					map[string]any{
						"name": "social_image_url",
						"title": "Social Image Url",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "tiktok_handle",
						"title": "Tiktok Handle",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": []any{
									"`$ONE`",
									[]any{
										"`$STRING`",
										"`$NULL`",
									},
								},
							},
						},
						"short": "TikTok handle or profile URL (e.g.",
					},
					map[string]any{
						"name": "tint_color",
						"title": "Tint Color",
						"type": "`$ANY`",
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$STRING`",
							},
						},
						"short": "Tint color for the calendar in hex format (e.g.",
					},
					map[string]any{
						"name": "twitter_handle",
						"title": "Twitter Handle",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": []any{
									"`$ONE`",
									[]any{
										"`$STRING`",
										"`$NULL`",
									},
								},
							},
						},
						"short": "X (Twitter) handle or profile URL (e.g.",
					},
					map[string]any{
						"name": "url",
						"title": "Url",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "website",
						"title": "Website",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": []any{
									"`$ONE`",
									[]any{
										"`$STRING`",
										"`$NULL`",
									},
								},
							},
						},
						"short": "Website URL.",
					},
					map[string]any{
						"name": "youtube_handle",
						"title": "Youtube Handle",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": []any{
									"`$ONE`",
									[]any{
										"`$STRING`",
										"`$NULL`",
									},
								},
							},
						},
						"short": "YouTube handle or channel URL (e.g.",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "organization_calendar",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v2/organizations/calendars/create",
								"segments": []any{
									map[string]any{
										"lit": "v2",
									},
									map[string]any{
										"lit": "organizations",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "create",
									},
								},
								"parts": []any{
									"v2",
									"organizations",
									"calendars",
									"create",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/organizations/calendars/list",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "organizations",
									},
									map[string]any{
										"lit": "calendars",
									},
									map[string]any{
										"lit": "list",
									},
								},
								"parts": []any{
									"v1",
									"organizations",
									"calendars",
									"list",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entries`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "pagination_cursor",
											"orig": "pagination_cursor",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "pagination_limit",
											"orig": "pagination_limit",
											"type": "`$NUMBER`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"organization_event": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "api_id",
						"title": "Api Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Use `id` instead.",
						"deprecated": true,
					},
					map[string]any{
						"name": "calendar_api_id",
						"title": "Calendar Api Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Use `calendar_id` instead.",
						"deprecated": true,
					},
					map[string]any{
						"name": "calendar_id",
						"title": "Calendar Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "can_register_for_multiple_tickets",
						"title": "Can Register For Multiple Tickets",
						"type": "`$BOOLEAN`",
						"req": true,
						"short": "Whether a guest can register for multiple tickets in one registration (Group Registration).",
					},
					map[string]any{
						"name": "coordinate",
						"title": "Coordinate",
						"type": "`$ANY`",
						"req": true,
						"short": "Latitude and longitude of the event location.",
					},
					map[string]any{
						"name": "cover_url",
						"title": "Cover Url",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "created_at",
						"title": "Created At",
						"type": "`$STRING`",
						"req": true,
						"short": "ISO 8601 Datetime.",
						"format": "date-time",
					},
					map[string]any{
						"name": "created_by_api_key_id",
						"title": "Created By Api Key Id",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"short": "The API key that created the event.",
					},
					map[string]any{
						"name": "display_price",
						"title": "Display Price",
						"type": "`$ANY`",
						"req": true,
						"short": "The starting ticket price shown on the event card.",
					},
					map[string]any{
						"name": "duration_interval",
						"title": "Duration Interval",
						"type": "`$STRING`",
						"req": true,
						"short": "ISO 8601 Duration.",
					},
					map[string]any{
						"name": "end_at",
						"title": "End At",
						"type": "`$STRING`",
						"req": true,
						"short": "ISO 8601 Datetime.",
						"format": "date-time",
					},
					map[string]any{
						"name": "feedback_email",
						"title": "Feedback Email",
						"type": "`$OBJECT`",
						"req": true,
						"short": "Settings for the post-event feedback email sent to guests.",
					},
					map[string]any{
						"name": "geo_address_json",
						"title": "Geo Address Json",
						"type": "`$ANY`",
						"req": true,
					},
					map[string]any{
						"name": "geo_latitude",
						"title": "Geo Latitude",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"short": "Use `coordinate.latitude` instead.",
						"deprecated": true,
					},
					map[string]any{
						"name": "geo_longitude",
						"title": "Geo Longitude",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"short": "Use `coordinate.longitude` instead.",
						"deprecated": true,
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "location_type",
						"title": "Location Type",
						"type": "`$STRING`",
						"req": true,
						"short": "`offline` for in-person events.",
					},
					map[string]any{
						"name": "location_visibility",
						"title": "Location Visibility",
						"type": "`$STRING`",
						"req": true,
						"short": "Whether the event's address is shown to everyone or only to approved guests.",
					},
					map[string]any{
						"name": "managing_calendars",
						"title": "Managing Calendars",
						"type": "`$ARRAY`",
						"req": true,
						"short": "Calendars with manage access to this event, with the event's status on each.",
					},
					map[string]any{
						"name": "max_capacity",
						"title": "Max Capacity",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$NUMBER`",
								"`$NULL`",
							},
						},
						"req": true,
						"short": "The maximum number of approved tickets allowed across all ticket types, as configured by the host.",
					},
					map[string]any{
						"name": "meeting_url",
						"title": "Meeting Url",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "platform",
						"title": "Platform",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "registration_open",
						"title": "Registration Open",
						"type": "`$BOOLEAN`",
						"req": true,
						"short": "Whether the host is accepting registrations.",
					},
					map[string]any{
						"name": "registration_questions",
						"title": "Registration Questions",
						"type": "`$ARRAY`",
					},
					map[string]any{
						"name": "require_approval",
						"title": "Require Approval",
						"type": "`$BOOLEAN`",
						"req": true,
						"short": "`true` if registering requires host approval — i.e.",
					},
					map[string]any{
						"name": "spots_remaining",
						"title": "Spots Remaining",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$NUMBER`",
								"`$NULL`",
							},
						},
						"req": true,
						"short": "Spots left before the event hits its max capacity.",
					},
					map[string]any{
						"name": "start_at",
						"title": "Start At",
						"type": "`$STRING`",
						"req": true,
						"short": "ISO 8601 Datetime.",
						"format": "date-time",
					},
					map[string]any{
						"name": "timezone",
						"title": "Timezone",
						"type": "`$STRING`",
						"req": true,
						"short": "IANA Timezone, e.g.",
					},
					map[string]any{
						"name": "url",
						"title": "Url",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "user_api_id",
						"title": "User Api Id",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"short": "Use `user_id` instead.",
						"deprecated": true,
					},
					map[string]any{
						"name": "user_id",
						"title": "User Id",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"short": "The user who created the event.",
					},
					map[string]any{
						"name": "visibility",
						"title": "Visibility",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "waitlist_status",
						"title": "Waitlist Status",
						"type": "`$STRING`",
						"req": true,
						"short": "`enabled` if the event has a waitlist.",
					},
					map[string]any{
						"name": "zoom_meeting_url",
						"title": "Zoom Meeting Url",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
						"short": "Use `meeting_url` instead.",
						"deprecated": true,
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "organization_event",
				"op": map[string]any{
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/organizations/events/list",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "organizations",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "list",
									},
								},
								"parts": []any{
									"v1",
									"organizations",
									"events",
									"list",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entries`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "after",
											"orig": "after",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "before",
											"orig": "before",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "pagination_cursor",
											"orig": "pagination_cursor",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "pagination_limit",
											"orig": "pagination_limit",
											"type": "`$NUMBER`",
											"kind": "query",
										},
										map[string]any{
											"name": "sort_direction",
											"orig": "sort_direction",
											"type": "`$STRING`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"organization_event_transfer": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "calendar_id",
						"title": "Calendar Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Destination calendar ID, this usually starts with cal-.",
					},
					map[string]any{
						"name": "event_id",
						"title": "Event Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Event ID, this usually starts with evt-",
					},
				},
				"name": "organization_event_transfer",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/organizations/events/transfer-calendar",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "organizations",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "transfer-calendar",
									},
								},
								"parts": []any{
									"v1",
									"organizations",
									"events",
									"transfer-calendar",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"place": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "coordinate",
						"title": "Coordinate",
						"type": "`$ANY`",
						"req": true,
					},
					map[string]any{
						"name": "full_address",
						"title": "Full Address",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "place_id",
						"title": "Place Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Google Maps Place ID.",
					},
				},
				"name": "place",
				"op": map[string]any{
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/places/search",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "places",
									},
									map[string]any{
										"lit": "search",
									},
								},
								"parts": []any{
									"v1",
									"places",
									"search",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entries`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "query",
											"orig": "query",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"query",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"ticket_type": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "cents",
						"title": "Cents",
						"type": "`$ANY`",
						"short": "Price in the currency's minor unit (e.g.",
					},
					map[string]any{
						"name": "currency",
						"title": "Currency",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"short": "ISO 4217 currency code like `usd`.",
					},
					map[string]any{
						"name": "description",
						"title": "Description",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "event_id",
						"title": "Event Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Event ID, this usually starts with evt-",
					},
					map[string]any{
						"name": "event_ticket_type_id",
						"title": "Event Ticket Type Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Ticket type ID, this usually starts with ttype-",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "is_flexible",
						"title": "Is Flexible",
						"type": "`$BOOLEAN`",
						"short": "Pay-what-you-want pricing: guests choose an amount of at least `min_cents`.",
					},
					map[string]any{
						"name": "is_hidden",
						"title": "Is Hidden",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"name": "max_capacity",
						"title": "Max Capacity",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$NUMBER`",
								"`$NULL`",
							},
						},
					},
					map[string]any{
						"name": "max_per_guest",
						"title": "Max Per Guest",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$NUMBER`",
								"`$NULL`",
							},
						},
						"short": "Luma Pro calendars only.",
					},
					map[string]any{
						"name": "min_cents",
						"title": "Min Cents",
						"type": "`$ANY`",
						"short": "Minimum amount for pay-what-you-want pricing, in the currency's minor unit.",
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
					},
					map[string]any{
						"name": "require_approval",
						"title": "Require Approval",
						"type": "`$BOOLEAN`",
					},
					map[string]any{
						"name": "tint_color",
						"title": "Tint Color",
						"type": "`$ANY`",
						"short": "Color for this ticket type, as a 3 or 6-digit hex code like `#bb2dc7`.",
					},
					map[string]any{
						"name": "type",
						"title": "Type",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
					},
					map[string]any{
						"name": "valid_end_at",
						"title": "Valid End At",
						"type": "`$ANY`",
					},
					map[string]any{
						"name": "valid_start_at",
						"title": "Valid Start At",
						"type": "`$ANY`",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "ticket_type",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/ticket-types/create",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "ticket-types",
									},
									map[string]any{
										"lit": "create",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"ticket-types",
									"create",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/events/ticket-types/list",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "ticket-types",
									},
									map[string]any{
										"lit": "list",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"ticket-types",
									"list",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entries`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "event_id",
											"orig": "event_id",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"field": true,
										},
										map[string]any{
											"name": "include_hidden",
											"orig": "include_hidden",
											"type": "`$STRING`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"event_id",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/events/ticket-types/get",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "ticket-types",
									},
									map[string]any{
										"lit": "get",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"ticket-types",
									"get",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "event_ticket_type_id",
											"orig": "event_ticket_type_id",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"field": true,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"event_ticket_type_id",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/ticket-types/delete",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "ticket-types",
									},
									map[string]any{
										"lit": "delete",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"ticket-types",
									"delete",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
								"fields": []any{
									"event_ticket_type_id",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/events/ticket-types/update",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "events",
									},
									map[string]any{
										"lit": "ticket-types",
									},
									map[string]any{
										"lit": "update",
									},
								},
								"parts": []any{
									"v1",
									"events",
									"ticket-types",
									"update",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"user": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "avatar_url",
						"title": "Avatar Url",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "email",
						"title": "Email",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "first_name",
						"title": "First Name",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "last_name",
						"title": "Last Name",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": []any{
							"`$ONE`",
							[]any{
								"`$STRING`",
								"`$NULL`",
							},
						},
						"req": true,
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "user",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/users/get-self",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "users",
									},
									map[string]any{
										"lit": "get-self",
									},
								},
								"parts": []any{
									"v1",
									"users",
									"get-self",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"webhook": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "created_at",
						"title": "Created At",
						"type": "`$STRING`",
						"req": true,
						"short": "ISO 8601 Datetime.",
						"format": "date-time",
					},
					map[string]any{
						"name": "event_types",
						"title": "Event Types",
						"type": "`$ARRAY`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$ARRAY`",
							},
						},
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "secret",
						"title": "Secret",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "status",
						"title": "Status",
						"type": "`$STRING`",
						"req": true,
						"op": map[string]any{
							"update": map[string]any{
								"type": "`$STRING`",
							},
						},
					},
					map[string]any{
						"name": "url",
						"title": "Url",
						"type": "`$STRING`",
						"req": true,
						"format": "starts_with",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "webhook",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v2/webhooks/create",
								"segments": []any{
									map[string]any{
										"lit": "v2",
									},
									map[string]any{
										"lit": "webhooks",
									},
									map[string]any{
										"lit": "create",
									},
								},
								"parts": []any{
									"v2",
									"webhooks",
									"create",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/webhooks/list",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "webhooks",
									},
									map[string]any{
										"lit": "list",
									},
								},
								"parts": []any{
									"v1",
									"webhooks",
									"list",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.entries`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "pagination_cursor",
											"orig": "pagination_cursor",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "pagination_limit",
											"orig": "pagination_limit",
											"type": "`$NUMBER`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v2/webhooks/get",
								"segments": []any{
									map[string]any{
										"lit": "v2",
									},
									map[string]any{
										"lit": "webhooks",
									},
									map[string]any{
										"lit": "get",
									},
								},
								"parts": []any{
									"v2",
									"webhooks",
									"get",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "id",
											"orig": "id",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"field": true,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/webhooks/delete",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "webhooks",
									},
									map[string]any{
										"lit": "delete",
									},
								},
								"parts": []any{
									"v1",
									"webhooks",
									"delete",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
								"fields": []any{
									"id",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v2/webhooks/update",
								"segments": []any{
									map[string]any{
										"lit": "v2",
									},
									map[string]any{
										"lit": "webhooks",
									},
									map[string]any{
										"lit": "update",
									},
								},
								"parts": []any{
									"v2",
									"webhooks",
									"update",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
		},
	}
}

// The plugin definitions the model selected per feature, as []any so a
// feature package can consume them without core naming its types. Empty
// when no active feature declares active plugin groups for this target.
var featurePlugins = map[string][]any{
}

// FeaturePlugins is the definitions list for one feature's chain.
func FeaturePlugins(name string) []any {
	return featurePlugins[name]
}

var (
	sharedConfigOnce sync.Once
	sharedConfigVal  map[string]any
)

// SharedConfig returns the process-wide config, built once on first use.
// The SDK reads the config on every request and never writes to it, so one
// instance is shared by every client rather than rebuilt per client.
//
// The returned map is shared: treat it as read-only. Callers that need to
// mutate should use MakeConfig, which always returns a fresh copy.
func SharedConfig() map[string]any {
	sharedConfigOnce.Do(func() {
		sharedConfigVal = MakeConfig()
	})
	return sharedConfigVal
}

func makeFeature(name string) Feature {
	switch name {
	case "debug":
		if NewDebugFeatureFunc != nil {
			return NewDebugFeatureFunc()
		}
	case "idempotency":
		if NewIdempotencyFeatureFunc != nil {
			return NewIdempotencyFeatureFunc()
		}
	case "metrics":
		if NewMetricsFeatureFunc != nil {
			return NewMetricsFeatureFunc()
		}
	case "paging":
		if NewPagingFeatureFunc != nil {
			return NewPagingFeatureFunc()
		}
	case "ratelimit":
		if NewRatelimitFeatureFunc != nil {
			return NewRatelimitFeatureFunc()
		}
	case "retry":
		if NewRetryFeatureFunc != nil {
			return NewRetryFeatureFunc()
		}
	case "secrets":
		if NewSecretsFeatureFunc != nil {
			return NewSecretsFeatureFunc()
		}
	case "test":
		if NewTestFeatureFunc != nil {
			return NewTestFeatureFunc()
		}
	case "timeout":
		if NewTimeoutFeatureFunc != nil {
			return NewTimeoutFeatureFunc()
		}
	default:
		if NewBaseFeatureFunc != nil {
			return NewBaseFeatureFunc()
		}
	}
	return nil
}
