<?php
declare(strict_types=1);

// Luma SDK

require_once __DIR__ . '/utility/struct/Struct.php';
require_once __DIR__ . '/core/UtilityType.php';
require_once __DIR__ . '/core/Spec.php';
require_once __DIR__ . '/core/Helpers.php';

// Load utility registration
require_once __DIR__ . '/utility/Register.php';

// Load config and features
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/feature/BaseFeature.php';
require_once __DIR__ . '/features.php';

use Voxgig\Struct\Struct;

// Features record diagnostic state on the client as dynamic properties
// (_retry, _cache, _metrics, ...); allow them explicitly (PHP 8.2+
// deprecates implicit dynamic properties).
#[\AllowDynamicProperties]
class LumaSDK implements \JsonSerializable
{
    public string $mode;
    public array $features;
    public ?array $options;

    private $_utility;
    private $_rootctx;

    public function __construct(array $options = [])
    {
        $this->mode = "live";
        $this->features = [];
        $this->options = null;

        $utility = new LumaUtility();
        $this->_utility = $utility;

        $config = LumaConfig::shared_config();

        $this->_rootctx = ($utility->make_context)([
            "client" => $this,
            "utility" => $utility,
            "config" => $config,
            "options" => $options ?? [],
            "shared" => [],
        ], null);

        $this->options = ($utility->make_options)($this->_rootctx);

        if (Struct::getpath($this->options, "feature.test.active") === true) {
            $this->mode = "test";
        }

        $this->_rootctx->options = $this->options;

        // Feature INSTANCES supplied at construction (the station adopt
        // path) are read from the RAW construction options - extend is
        // consumed exactly once, here; make_options strips it from the
        // processed map so options_map() stays clean data.
        $extend_val = is_array($options["extend"] ?? null) ? $options["extend"] : [];

        // Add features in the resolved order (make_options puts an explicit
        // list order first, else defaults to test-first). Ordering matters: the
        // `test` feature installs the base mock transport and the features
        // whose model declares `transport: 'wrap'` wrap whatever is
        // current, so `test` must be added before them to sit at the base.
        $feature_opts = LumaHelpers::to_map(Struct::getprop($this->options, "feature"));
        if ($feature_opts) {
            $featureorder = Struct::getpath($this->options, "__derived__.featureorder");
            if (is_array($featureorder)) {
                foreach ($featureorder as $fname) {
                    $fopts = LumaHelpers::to_map($feature_opts[$fname] ?? null);
                    if ($fopts && isset($fopts["active"]) && $fopts["active"] === true) {
                        // An active name with no generated feature class is
                        // legal when an extend-supplied instance carries that
                        // name (station's adopt path): the instance is added
                        // below, positioned by its own __after__ entry, so
                        // skip it here rather than add a BaseFeature stray
                        // that would silently shift feature positions.
                        if (!LumaFeatures::has_feature($fname)) {
                            foreach ($extend_val as $ef) {
                                if (is_object($ef) && method_exists($ef, 'get_name')
                                    && $fname === $ef->get_name()) {
                                    continue 2;
                                }
                            }
                        }
                        ($utility->feature_add)($this->_rootctx, LumaFeatures::make_feature($fname));
                    }
                }
            }
        }

        // Add extension features.
        foreach ($extend_val as $f) {
            if (is_object($f) && method_exists($f, 'get_name')) {
                ($utility->feature_add)($this->_rootctx, $f);
            }
        }

        // Initialize features.
        foreach ($this->features as $f) {
            ($utility->feature_init)($this->_rootctx, $f);
        }

        ($utility->feature_hook)($this->_rootctx, "PostConstruct");
    }

    public function options_map(): array
    {
        $out = Struct::clone($this->options);
        return is_array($out) ? $out : [];
    }

    // The options hold the credential, so the default print and json form
    // name the client and nothing more; options_map() is the way to read
    // them back.
    public function jsonSerialize(): array
    {
        return ['name' => 'Luma'];
    }

    public function __debugInfo(): array
    {
        return $this->jsonSerialize();
    }

    public function get_utility()
    {
        return LumaUtility::copy($this->_utility);
    }

    public function get_root_ctx()
    {
        return $this->_rootctx;
    }

    public function prepare(array $fetchargs = []): mixed
    {
        $utility = $this->_utility;
        $fetchargs = $fetchargs ?? [];

        $ctrl = LumaHelpers::to_map(Struct::getprop($fetchargs, "ctrl")) ?? [];

        $ctx = ($utility->make_context)([
            "opname" => "prepare",
            "ctrl" => $ctrl,
        ], $this->_rootctx);

        $opts = $this->options;
        $path = Struct::getprop($fetchargs, "path") ?? "";
        $path = is_string($path) ? $path : "";
        $method_val = Struct::getprop($fetchargs, "method") ?? "GET";
        $method_val = strtoupper(is_string($method_val) && '' !== $method_val ? $method_val : "GET");
        $allow_method = Struct::getpath($opts, "allow.method");
        if (!LumaPrepareMethod::allowed($allow_method, $method_val)) {
            return ($utility->make_error)($ctx, $ctx->make_error("spec_method_allow",
                "Method \"" . $method_val . "\" not allowed by SDK option allow.method value: \"" .
                (is_string($allow_method) ? $allow_method : "") . "\""));
        }
        $params = LumaHelpers::to_map(Struct::getprop($fetchargs, "params")) ?? [];
        $query = LumaHelpers::to_map(Struct::getprop($fetchargs, "query")) ?? [];
        $headers = ($utility->prepare_headers)($ctx);

        $base = Struct::getprop($opts, "base") ?? "";
        $base = is_string($base) ? $base : "";
        $prefix = Struct::getprop($opts, "prefix") ?? "";
        $prefix = is_string($prefix) ? $prefix : "";
        $suffix = Struct::getprop($opts, "suffix") ?? "";
        $suffix = is_string($suffix) ? $suffix : "";

        $ctx->spec = new LumaSpec([
            "base" => $base, "prefix" => $prefix, "suffix" => $suffix,
            "path" => $path, "method" => $method_val,
            "params" => $params, "query" => $query, "headers" => $headers,
            "body" => Struct::getprop($fetchargs, "body"),
            "step" => "start",
        ]);

        // Merge user-provided headers.
        $uh = Struct::getprop($fetchargs, "headers");
        if (is_array($uh)) {
            foreach ($uh as $k => $v) {
                $ctx->spec->headers[$k] = $v;
            }
        }

        // A raw request has no point to declare its response type, so it asks
        // for the JSON it reads: an API that negotiates on Accept otherwise
        // answers in its own default format. A caller's own accept wins.
        $has_accept = false;
        foreach (array_keys($ctx->spec->headers) as $k) {
            if (strtolower((string)$k) === 'accept') {
                $has_accept = true;
                break;
            }
        }
        if (!$has_accept) {
            $ctx->spec->headers['accept'] = 'application/json';
        }

        [$_, $err] = ($utility->prepare_auth)($ctx);
        if ($err) {
            return ($utility->make_error)($ctx, $err);
        }

        [$fetchdef, $fd_err] = ($utility->make_fetch_def)($ctx);
        if ($fd_err) {
            return ($utility->make_error)($ctx, $fd_err);
        }
        return $fetchdef;
    }

    // Raw endpoint access is operator-controllable, like every entity op.
    // Blocking it means denying BOTH the 'direct' and 'graphql' tokens,
    // since either one reaches the same endpoint.
    public function direct(array $fetchargs = []): mixed
    {
        if (!$this->op_allowed("direct")) {
            return $this->op_denied("direct");
        }

        return $this->raw_request($fetchargs);
    }

    // Is this raw-access op permitted by the SDK's allow.op option?
    private function op_allowed(string $op): bool
    {
        return LumaPrepareMethod::allowed(Struct::getpath($this->options, "allow.op"), $op);
    }

    private function op_denied(string $op): array
    {
        $allow_op = Struct::getpath($this->options, "allow.op");
        return [
            "ok" => false,
            "err" => new LumaError($op . "_allow",
                "LumaSDK: " . $op . ": operation not allowed by" .
                " SDK option allow.op value: \"" . (string)$allow_op . "\""),
        ];
    }

    // Ungated request path shared by direct and graphql, each of which
    // checks its own allow.op token first. Private, rather than a flag on
    // fetchargs: a caller-supplied marker would let anyone opt straight back
    // out of the gate by passing it.
    private function raw_request(array $fetchargs = []): mixed
    {
        $utility = $this->_utility;

        // direct() is the raw-HTTP escape hatch: it never throws, it returns
        // an {ok, err, ...} dict. prepare() now raises on error, so catch it
        // and surface the failure through the dict instead.
        try {
            $fetchdef = $this->prepare($fetchargs);
        } catch (\Throwable $err) {
            return ["ok" => false, "err" => $err];
        }

        $fetchargs = $fetchargs ?? [];
        $ctrl = LumaHelpers::to_map(Struct::getprop($fetchargs, "ctrl")) ?? [];

        $ctx = ($utility->make_context)([
            "opname" => "direct",
            "ctrl" => $ctrl,
        ], $this->_rootctx);

        $url = $fetchdef["url"] ?? "";
        [$fetched, $fetch_err] = ($utility->fetcher)($ctx, $url, $fetchdef);

        if ($fetch_err) {
            return ["ok" => false, "err" => ($utility->clean)($ctx, $fetch_err)];
        }

        if ($fetched === null) {
            return [
                "ok" => false,
                "err" => $ctx->make_error("direct_no_response", "response: undefined"),
            ];
        }

        if (is_array($fetched)) {
            $status = LumaHelpers::to_int(Struct::getprop($fetched, "status"));
            $headers = Struct::getprop($fetched, "headers") ?? [];

            // No-body responses (204, 304) and explicit zero content-length
            // must skip JSON parsing — calling json() on an empty body errors.
            $content_length = is_array($headers) ? ($headers["content-length"] ?? null) : null;
            $no_body = $status === 204 || $status === 304 || (string)$content_length === "0";

            $json_data = null;
            $body_err = null;
            if (!$no_body) {
                $jf = Struct::getprop($fetched, "json");
                if (is_callable($jf)) {
                    try {
                        $json_data = $jf();
                    } catch (\Throwable $e) {
                        // Non-JSON body — leave data null but keep status/ok.
                        $json_data = null;
                    }
                }
                if (true === Struct::getprop($fetched, "unreadable")) {
                    $failed = ($status >= 200 && $status < 300) ? null : $ctx->make_error(
                        "request_status",
                        "request: {$status}: " . (string)Struct::getprop($fetched, "statusText"));
                    $sent = $fetchdef["headers"] ?? [];
                    if (LumaFetcher::usesDefault($ctx)) {
                        $sent = LumaFetcher::sentHeaders($sent);
                    }
                    $body_err = LumaResultBody::unreadable($ctx, $status, $headers,
                        Struct::getprop($fetched, "body"), $sent, $failed);
                }
            }

            $out = [
                "ok" => null === $body_err && $status >= 200 && $status < 300,
                "status" => $status,
                "headers" => Struct::getprop($fetched, "headers"),
                "data" => $json_data,
            ];
            if (null !== $body_err) {
                $out["err"] = ($utility->clean)($ctx, $body_err);
            }
            return $out;
        }

        return [
            "ok" => false,
            "err" => $ctx->make_error("direct_invalid", "invalid response type"),
        ];
    }

    // Raw GraphQL access: the pressure valve that makes the generated
    // surface's deliberate omissions (per-call selection sets, typed filter
    // builders, batching, subscriptions) livable — the whole schema stays
    // reachable.
    //
    // Thin wrapper over the same prepare/fetch path direct uses, with the
    // one thing raw direct cannot do for GraphQL: a GraphQL failure rides
    // HTTP 200 as a top-level `errors` array, so status alone would report
    // a failed query as ok.
    //
    // NOTE: like direct, this bypasses the feature pipeline: no feature
    // hook runs on this path.
    public function graphql(string $query, ?array $variables = null, ?array $ctrl = null): mixed
    {
        if (!$this->op_allowed("graphql")) {
            return $this->op_denied("graphql");
        }

        $res = $this->raw_request([
            "method" => "POST",
            "headers" => ["content-type" => "application/json"],
            "body" => ["query" => $query, "variables" => $variables ?? []],
            "ctrl" => $ctrl ?? [],
        ]);

        if (!is_array($res)) {
            return $res;
        }

        // Errors are read BEFORE any status check: a GraphQL parse or
        // validation failure comes back as HTTP 400 carrying the standard
        // { errors: [...] } body, and the raw path represents a non-2xx as
        // ok:false with no err — so returning early on status would discard
        // the server's own diagnostics, which are the only useful part of
        // that response.
        $errors = Struct::getpath($res, "data.errors");

        if (is_array($errors) && 0 < count($errors)) {
            $first = is_array($errors[0]) ? $errors[0] : [];
            $msg = $first["message"] ?? "";
            if (!is_string($msg) || "" === $msg) {
                $msg = "graphql error";
            }
            $res["ok"] = false;
            $res["err"] = new LumaError("graphql_error",
                "LumaSDK: graphql: " . $msg);
            $res["graphql"] = $errors;
        }

        return $res;
    }


    private $_api_key = null;

    // Canonical facade: $client->ApiKey()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->api_key()
    // resolves here too.
    public function ApiKey($data = null)
    {
        require_once __DIR__ . '/entity/api_key_entity.php';
        if ($data === null) {
            if ($this->_api_key === null) {
                $this->_api_key = new ApiKeyEntity($this, null);
            }
            return $this->_api_key;
        }
        return new ApiKeyEntity($this, $data);
    }


    private $_calendar = null;

    // Canonical facade: $client->Calendar()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->calendar()
    // resolves here too.
    public function Calendar($data = null)
    {
        require_once __DIR__ . '/entity/calendar_entity.php';
        if ($data === null) {
            if ($this->_calendar === null) {
                $this->_calendar = new CalendarEntity($this, null);
            }
            return $this->_calendar;
        }
        return new CalendarEntity($this, $data);
    }


    private $_calendar_admin = null;

    // Canonical facade: $client->CalendarAdmin()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->calendar_admin()
    // resolves here too.
    public function CalendarAdmin($data = null)
    {
        require_once __DIR__ . '/entity/calendar_admin_entity.php';
        if ($data === null) {
            if ($this->_calendar_admin === null) {
                $this->_calendar_admin = new CalendarAdminEntity($this, null);
            }
            return $this->_calendar_admin;
        }
        return new CalendarAdminEntity($this, $data);
    }


    private $_calendar_coupon = null;

    // Canonical facade: $client->CalendarCoupon()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->calendar_coupon()
    // resolves here too.
    public function CalendarCoupon($data = null)
    {
        require_once __DIR__ . '/entity/calendar_coupon_entity.php';
        if ($data === null) {
            if ($this->_calendar_coupon === null) {
                $this->_calendar_coupon = new CalendarCouponEntity($this, null);
            }
            return $this->_calendar_coupon;
        }
        return new CalendarCouponEntity($this, $data);
    }


    private $_calendar_event = null;

    // Canonical facade: $client->CalendarEvent()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->calendar_event()
    // resolves here too.
    public function CalendarEvent($data = null)
    {
        require_once __DIR__ . '/entity/calendar_event_entity.php';
        if ($data === null) {
            if ($this->_calendar_event === null) {
                $this->_calendar_event = new CalendarEventEntity($this, null);
            }
            return $this->_calendar_event;
        }
        return new CalendarEventEntity($this, $data);
    }


    private $_calendar_event_approval = null;

    // Canonical facade: $client->CalendarEventApproval()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->calendar_event_approval()
    // resolves here too.
    public function CalendarEventApproval($data = null)
    {
        require_once __DIR__ . '/entity/calendar_event_approval_entity.php';
        if ($data === null) {
            if ($this->_calendar_event_approval === null) {
                $this->_calendar_event_approval = new CalendarEventApprovalEntity($this, null);
            }
            return $this->_calendar_event_approval;
        }
        return new CalendarEventApprovalEntity($this, $data);
    }


    private $_calendar_event_rejection = null;

    // Canonical facade: $client->CalendarEventRejection()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->calendar_event_rejection()
    // resolves here too.
    public function CalendarEventRejection($data = null)
    {
        require_once __DIR__ . '/entity/calendar_event_rejection_entity.php';
        if ($data === null) {
            if ($this->_calendar_event_rejection === null) {
                $this->_calendar_event_rejection = new CalendarEventRejectionEntity($this, null);
            }
            return $this->_calendar_event_rejection;
        }
        return new CalendarEventRejectionEntity($this, $data);
    }


    private $_contact = null;

    // Canonical facade: $client->Contact()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->contact()
    // resolves here too.
    public function Contact($data = null)
    {
        require_once __DIR__ . '/entity/contact_entity.php';
        if ($data === null) {
            if ($this->_contact === null) {
                $this->_contact = new ContactEntity($this, null);
            }
            return $this->_contact;
        }
        return new ContactEntity($this, $data);
    }


    private $_contact_block = null;

    // Canonical facade: $client->ContactBlock()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->contact_block()
    // resolves here too.
    public function ContactBlock($data = null)
    {
        require_once __DIR__ . '/entity/contact_block_entity.php';
        if ($data === null) {
            if ($this->_contact_block === null) {
                $this->_contact_block = new ContactBlockEntity($this, null);
            }
            return $this->_contact_block;
        }
        return new ContactBlockEntity($this, $data);
    }


    private $_contact_restore = null;

    // Canonical facade: $client->ContactRestore()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->contact_restore()
    // resolves here too.
    public function ContactRestore($data = null)
    {
        require_once __DIR__ . '/entity/contact_restore_entity.php';
        if ($data === null) {
            if ($this->_contact_restore === null) {
                $this->_contact_restore = new ContactRestoreEntity($this, null);
            }
            return $this->_contact_restore;
        }
        return new ContactRestoreEntity($this, $data);
    }


    private $_contact_tag = null;

    // Canonical facade: $client->ContactTag()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->contact_tag()
    // resolves here too.
    public function ContactTag($data = null)
    {
        require_once __DIR__ . '/entity/contact_tag_entity.php';
        if ($data === null) {
            if ($this->_contact_tag === null) {
                $this->_contact_tag = new ContactTagEntity($this, null);
            }
            return $this->_contact_tag;
        }
        return new ContactTagEntity($this, $data);
    }


    private $_contact_tag_assignment = null;

    // Canonical facade: $client->ContactTagAssignment()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->contact_tag_assignment()
    // resolves here too.
    public function ContactTagAssignment($data = null)
    {
        require_once __DIR__ . '/entity/contact_tag_assignment_entity.php';
        if ($data === null) {
            if ($this->_contact_tag_assignment === null) {
                $this->_contact_tag_assignment = new ContactTagAssignmentEntity($this, null);
            }
            return $this->_contact_tag_assignment;
        }
        return new ContactTagAssignmentEntity($this, $data);
    }


    private $_cover_image = null;

    // Canonical facade: $client->CoverImage()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->cover_image()
    // resolves here too.
    public function CoverImage($data = null)
    {
        require_once __DIR__ . '/entity/cover_image_entity.php';
        if ($data === null) {
            if ($this->_cover_image === null) {
                $this->_cover_image = new CoverImageEntity($this, null);
            }
            return $this->_cover_image;
        }
        return new CoverImageEntity($this, $data);
    }


    private $_entity_lookup = null;

    // Canonical facade: $client->EntityLookup()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->entity_lookup()
    // resolves here too.
    public function EntityLookup($data = null)
    {
        require_once __DIR__ . '/entity/entity_lookup_entity.php';
        if ($data === null) {
            if ($this->_entity_lookup === null) {
                $this->_entity_lookup = new EntityLookupEntity($this, null);
            }
            return $this->_entity_lookup;
        }
        return new EntityLookupEntity($this, $data);
    }


    private $_event = null;

    // Canonical facade: $client->Event()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->event()
    // resolves here too.
    public function Event($data = null)
    {
        require_once __DIR__ . '/entity/event_entity.php';
        if ($data === null) {
            if ($this->_event === null) {
                $this->_event = new EventEntity($this, null);
            }
            return $this->_event;
        }
        return new EventEntity($this, $data);
    }


    private $_event_blast = null;

    // Canonical facade: $client->EventBlast()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->event_blast()
    // resolves here too.
    public function EventBlast($data = null)
    {
        require_once __DIR__ . '/entity/event_blast_entity.php';
        if ($data === null) {
            if ($this->_event_blast === null) {
                $this->_event_blast = new EventBlastEntity($this, null);
            }
            return $this->_event_blast;
        }
        return new EventBlastEntity($this, $data);
    }


    private $_event_cancel_request = null;

    // Canonical facade: $client->EventCancelRequest()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->event_cancel_request()
    // resolves here too.
    public function EventCancelRequest($data = null)
    {
        require_once __DIR__ . '/entity/event_cancel_request_entity.php';
        if ($data === null) {
            if ($this->_event_cancel_request === null) {
                $this->_event_cancel_request = new EventCancelRequestEntity($this, null);
            }
            return $this->_event_cancel_request;
        }
        return new EventCancelRequestEntity($this, $data);
    }


    private $_event_coupon = null;

    // Canonical facade: $client->EventCoupon()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->event_coupon()
    // resolves here too.
    public function EventCoupon($data = null)
    {
        require_once __DIR__ . '/entity/event_coupon_entity.php';
        if ($data === null) {
            if ($this->_event_coupon === null) {
                $this->_event_coupon = new EventCouponEntity($this, null);
            }
            return $this->_event_coupon;
        }
        return new EventCouponEntity($this, $data);
    }


    private $_event_tag = null;

    // Canonical facade: $client->EventTag()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->event_tag()
    // resolves here too.
    public function EventTag($data = null)
    {
        require_once __DIR__ . '/entity/event_tag_entity.php';
        if ($data === null) {
            if ($this->_event_tag === null) {
                $this->_event_tag = new EventTagEntity($this, null);
            }
            return $this->_event_tag;
        }
        return new EventTagEntity($this, $data);
    }


    private $_event_tag_assignment = null;

    // Canonical facade: $client->EventTagAssignment()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->event_tag_assignment()
    // resolves here too.
    public function EventTagAssignment($data = null)
    {
        require_once __DIR__ . '/entity/event_tag_assignment_entity.php';
        if ($data === null) {
            if ($this->_event_tag_assignment === null) {
                $this->_event_tag_assignment = new EventTagAssignmentEntity($this, null);
            }
            return $this->_event_tag_assignment;
        }
        return new EventTagAssignmentEntity($this, $data);
    }


    private $_guest = null;

    // Canonical facade: $client->Guest()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->guest()
    // resolves here too.
    public function Guest($data = null)
    {
        require_once __DIR__ . '/entity/guest_entity.php';
        if ($data === null) {
            if ($this->_guest === null) {
                $this->_guest = new GuestEntity($this, null);
            }
            return $this->_guest;
        }
        return new GuestEntity($this, $data);
    }


    private $_guest_invite = null;

    // Canonical facade: $client->GuestInvite()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->guest_invite()
    // resolves here too.
    public function GuestInvite($data = null)
    {
        require_once __DIR__ . '/entity/guest_invite_entity.php';
        if ($data === null) {
            if ($this->_guest_invite === null) {
                $this->_guest_invite = new GuestInviteEntity($this, null);
            }
            return $this->_guest_invite;
        }
        return new GuestInviteEntity($this, $data);
    }


    private $_guest_ticket = null;

    // Canonical facade: $client->GuestTicket()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->guest_ticket()
    // resolves here too.
    public function GuestTicket($data = null)
    {
        require_once __DIR__ . '/entity/guest_ticket_entity.php';
        if ($data === null) {
            if ($this->_guest_ticket === null) {
                $this->_guest_ticket = new GuestTicketEntity($this, null);
            }
            return $this->_guest_ticket;
        }
        return new GuestTicketEntity($this, $data);
    }


    private $_host = null;

    // Canonical facade: $client->Host()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->host()
    // resolves here too.
    public function Host($data = null)
    {
        require_once __DIR__ . '/entity/host_entity.php';
        if ($data === null) {
            if ($this->_host === null) {
                $this->_host = new HostEntity($this, null);
            }
            return $this->_host;
        }
        return new HostEntity($this, $data);
    }


    private $_image_upload = null;

    // Canonical facade: $client->ImageUpload()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->image_upload()
    // resolves here too.
    public function ImageUpload($data = null)
    {
        require_once __DIR__ . '/entity/image_upload_entity.php';
        if ($data === null) {
            if ($this->_image_upload === null) {
                $this->_image_upload = new ImageUploadEntity($this, null);
            }
            return $this->_image_upload;
        }
        return new ImageUploadEntity($this, $data);
    }


    private $_member = null;

    // Canonical facade: $client->Member()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->member()
    // resolves here too.
    public function Member($data = null)
    {
        require_once __DIR__ . '/entity/member_entity.php';
        if ($data === null) {
            if ($this->_member === null) {
                $this->_member = new MemberEntity($this, null);
            }
            return $this->_member;
        }
        return new MemberEntity($this, $data);
    }


    private $_membership_tier = null;

    // Canonical facade: $client->MembershipTier()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->membership_tier()
    // resolves here too.
    public function MembershipTier($data = null)
    {
        require_once __DIR__ . '/entity/membership_tier_entity.php';
        if ($data === null) {
            if ($this->_membership_tier === null) {
                $this->_membership_tier = new MembershipTierEntity($this, null);
            }
            return $this->_membership_tier;
        }
        return new MembershipTierEntity($this, $data);
    }


    private $_organization_admin = null;

    // Canonical facade: $client->OrganizationAdmin()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->organization_admin()
    // resolves here too.
    public function OrganizationAdmin($data = null)
    {
        require_once __DIR__ . '/entity/organization_admin_entity.php';
        if ($data === null) {
            if ($this->_organization_admin === null) {
                $this->_organization_admin = new OrganizationAdminEntity($this, null);
            }
            return $this->_organization_admin;
        }
        return new OrganizationAdminEntity($this, $data);
    }


    private $_organization_calendar = null;

    // Canonical facade: $client->OrganizationCalendar()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->organization_calendar()
    // resolves here too.
    public function OrganizationCalendar($data = null)
    {
        require_once __DIR__ . '/entity/organization_calendar_entity.php';
        if ($data === null) {
            if ($this->_organization_calendar === null) {
                $this->_organization_calendar = new OrganizationCalendarEntity($this, null);
            }
            return $this->_organization_calendar;
        }
        return new OrganizationCalendarEntity($this, $data);
    }


    private $_organization_event = null;

    // Canonical facade: $client->OrganizationEvent()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->organization_event()
    // resolves here too.
    public function OrganizationEvent($data = null)
    {
        require_once __DIR__ . '/entity/organization_event_entity.php';
        if ($data === null) {
            if ($this->_organization_event === null) {
                $this->_organization_event = new OrganizationEventEntity($this, null);
            }
            return $this->_organization_event;
        }
        return new OrganizationEventEntity($this, $data);
    }


    private $_organization_event_transfer = null;

    // Canonical facade: $client->OrganizationEventTransfer()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->organization_event_transfer()
    // resolves here too.
    public function OrganizationEventTransfer($data = null)
    {
        require_once __DIR__ . '/entity/organization_event_transfer_entity.php';
        if ($data === null) {
            if ($this->_organization_event_transfer === null) {
                $this->_organization_event_transfer = new OrganizationEventTransferEntity($this, null);
            }
            return $this->_organization_event_transfer;
        }
        return new OrganizationEventTransferEntity($this, $data);
    }


    private $_place = null;

    // Canonical facade: $client->Place()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->place()
    // resolves here too.
    public function Place($data = null)
    {
        require_once __DIR__ . '/entity/place_entity.php';
        if ($data === null) {
            if ($this->_place === null) {
                $this->_place = new PlaceEntity($this, null);
            }
            return $this->_place;
        }
        return new PlaceEntity($this, $data);
    }


    private $_ticket_type = null;

    // Canonical facade: $client->TicketType()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->ticket_type()
    // resolves here too.
    public function TicketType($data = null)
    {
        require_once __DIR__ . '/entity/ticket_type_entity.php';
        if ($data === null) {
            if ($this->_ticket_type === null) {
                $this->_ticket_type = new TicketTypeEntity($this, null);
            }
            return $this->_ticket_type;
        }
        return new TicketTypeEntity($this, $data);
    }


    private $_user = null;

    // Canonical facade: $client->User()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->user()
    // resolves here too.
    public function User($data = null)
    {
        require_once __DIR__ . '/entity/user_entity.php';
        if ($data === null) {
            if ($this->_user === null) {
                $this->_user = new UserEntity($this, null);
            }
            return $this->_user;
        }
        return new UserEntity($this, $data);
    }


    private $_webhook = null;

    // Canonical facade: $client->Webhook()->list() / ->load(["id" => ...]).
    // PHP method names are case-insensitive, so lowercase $client->webhook()
    // resolves here too.
    public function Webhook($data = null)
    {
        require_once __DIR__ . '/entity/webhook_entity.php';
        if ($data === null) {
            if ($this->_webhook === null) {
                $this->_webhook = new WebhookEntity($this, null);
            }
            return $this->_webhook;
        }
        return new WebhookEntity($this, $data);
    }



    public static function test(?array $testopts = null, ?array $sdkopts = null): self
    {
        $sdkopts = $sdkopts ?? [];
        $sdkopts = Struct::clone($sdkopts);
        $sdkopts = is_array($sdkopts) ? $sdkopts : [];

        $testopts = $testopts ?? [];
        $testopts = Struct::clone($testopts);
        $testopts = is_array($testopts) ? $testopts : [];
        $testopts["active"] = true;

        if (!isset($sdkopts["feature"])) {
            $sdkopts["feature"] = [];
        }
        $sdkopts["feature"]["test"] = $testopts;

        $sdk = new LumaSDK($sdkopts);
        $sdk->mode = "test";
        return $sdk;
    }
}
