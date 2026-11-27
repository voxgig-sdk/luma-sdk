package core

import (
	"encoding/json"
	"fmt"
	"strings"

	vs "github.com/voxgig-sdk/luma-sdk/go/utility/struct"
)

type LumaSDK struct {
	Mode     string
	options  map[string]any
	utility  *Utility
	Features []Feature
	rootctx  *Context
}

func NewLumaSDK(options map[string]any) (*LumaSDK, error) {
	sdk := &LumaSDK{
		Mode:     "live",
		Features: []Feature{},
	}

	sdk.utility = NewUtility()

	config := SharedConfig()

	sdk.rootctx = sdk.utility.MakeContext(map[string]any{
		"client":  sdk,
		"utility": sdk.utility,
		"config":  config,
		"options": options,
		"shared":  map[string]any{},
	}, nil)

	opts, err := sdk.utility.MakeOptions(sdk.rootctx)
	if err != nil {
		return nil, err
	}
	sdk.options = opts

	if vs.GetPath(sdk.options, []any{"feature", "test", "active"}) == true {
		sdk.Mode = "test"
	}

	sdk.rootctx.Options = sdk.options

	// Add features in the resolved order (MakeOptions puts an explicit array
	// order first, else defaults to test-first). Ordering matters: the `test`
	// feature installs the base mock transport and the features whose model
	// declares `transport: 'wrap'` wrap whatever is current, so `test`
	// must be added before them to sit at the base of the chain.
	featureOpts := ToMapAny(vs.GetProp(sdk.options, "feature"))
	if featureOpts != nil {
		if fo, ok := vs.GetPath(sdk.options, []any{"__derived__", "featureorder"}).([]any); ok {
			for _, n := range fo {
				fname, _ := n.(string)
				fopts := ToMapAny(featureOpts[fname])
				if fopts != nil {
					if active, ok := fopts["active"]; ok {
						if ab, ok := active.(bool); ok && ab {
							sdk.utility.FeatureAdd(sdk.rootctx, makeFeature(fname))
						}
					}
				}
			}
		}
	}

	// Add extension features.
	if extend := vs.GetProp(sdk.options, "extend"); extend != nil {
		if extList, ok := extend.([]any); ok {
			for _, f := range extList {
				if feat, ok := f.(Feature); ok {
					sdk.utility.FeatureAdd(sdk.rootctx, feat)
				}
			}
		}
	}

	// Initialize features.
	for _, f := range sdk.Features {
		sdk.utility.FeatureInit(sdk.rootctx, f)
	}

	sdk.utility.FeatureHook(sdk.rootctx, "PostConstruct")

	return sdk, nil
}

// The client holds the credential in its options, so a print or a JSON dump
// carries the name alone. Value receivers: a dereferenced client prints the
// same way.
func (sdk LumaSDK) String() string {
	return "Luma " + vs.Jsonify(map[string]any{"name": "Luma"},
		map[string]any{"indent": 0})
}

func (sdk LumaSDK) GoString() string {
	return sdk.String()
}

func (sdk LumaSDK) MarshalJSON() ([]byte, error) {
	return json.Marshal(map[string]any{"name": "Luma"})
}

func (sdk *LumaSDK) OptionsMap() map[string]any {
	out := vs.Clone(sdk.options)
	if om, ok := out.(map[string]any); ok {
		return om
	}
	return map[string]any{}
}

func (sdk *LumaSDK) GetUtility() *Utility {
	return CopyUtility(sdk.utility)
}

func (sdk *LumaSDK) GetRootCtx() *Context {
	return sdk.rootctx
}

func (sdk *LumaSDK) Prepare(fetchargs map[string]any) (map[string]any, error) {
	utility := sdk.utility

	if fetchargs == nil {
		fetchargs = map[string]any{}
	}

	var ctrl map[string]any
	if c := vs.GetProp(fetchargs, "ctrl"); c != nil {
		if cm, ok := c.(map[string]any); ok {
			ctrl = cm
		}
	}
	if ctrl == nil {
		ctrl = map[string]any{}
	}

	ctx := utility.MakeContext(map[string]any{
		"opname": "prepare",
		"ctrl":   ctrl,
	}, sdk.rootctx)

	options := sdk.options

	path, _ := vs.GetProp(fetchargs, "path").(string)
	method, _ := vs.GetProp(fetchargs, "method").(string)
	if method == "" {
		method = "GET"
	}
	method = strings.ToUpper(method)

	allowMethodVal := vs.GetPath(options, []any{"allow", "method"})
	if !Allowed(allowMethodVal, method) {
		allowMethod, _ := allowMethodVal.(string)
		return nil, ctx.MakeError("spec_method_allow",
			"Method \""+method+"\" not allowed by SDK option allow.method value: \""+allowMethod+"\"")
	}

	params := ToMapAny(vs.GetProp(fetchargs, "params"))
	if params == nil {
		params = map[string]any{}
	}
	query := ToMapAny(vs.GetProp(fetchargs, "query"))
	if query == nil {
		query = map[string]any{}
	}

	headers := utility.PrepareHeaders(ctx)

	base, _ := vs.GetProp(options, "base").(string)
	prefix, _ := vs.GetProp(options, "prefix").(string)
	suffix, _ := vs.GetProp(options, "suffix").(string)

	ctx.Spec = NewSpec(map[string]any{
		"base":    base,
		"prefix":  prefix,
		"suffix":  suffix,
		"path":    path,
		"method":  method,
		"params":  params,
		"query":   query,
		"headers": headers,
		"body":    vs.GetProp(fetchargs, "body"),
		"step":    "start",
	})

	// Merge user-provided headers.
	if uh := vs.GetProp(fetchargs, "headers"); uh != nil {
		if uhm, ok := uh.(map[string]any); ok {
			for k, v := range uhm {
				ctx.Spec.Headers[k] = v
			}
		}
	}

	// A raw request has no point to declare its response type, so it asks
	// for the JSON it reads: an API that negotiates on Accept otherwise
	// answers in its own default format. A caller's own accept wins.
	hasAccept := false
	for k := range ctx.Spec.Headers {
		if strings.ToLower(k) == "accept" {
			hasAccept = true
			break
		}
	}
	if !hasAccept {
		ctx.Spec.Headers["accept"] = "application/json"
	}

	_, err := utility.PrepareAuth(ctx)
	if err != nil {
		return nil, err
	}

	return utility.MakeFetchDef(ctx)
}

// Raw endpoint access is operator-controllable, like every entity op.
// Blocking it means denying BOTH the 'direct' and 'graphql' tokens, since
// either one reaches the same endpoint.
func (sdk *LumaSDK) Direct(fetchargs map[string]any) (map[string]any, error) {
	if !sdk.opAllowed("direct") {
		return sdk.opDenied("direct"), nil
	}

	return sdk.rawRequest(fetchargs)
}

// Is this raw-access op permitted by the SDK's allow.op option?
func (sdk *LumaSDK) opAllowed(op string) bool {
	return Allowed(vs.GetPath(sdk.options, []any{"allow", "op"}), op)
}

func (sdk *LumaSDK) opDenied(op string) map[string]any {
	allowOp, _ := vs.GetPath(sdk.options, []any{"allow", "op"}).(string)
	return map[string]any{
		"ok": false,
		"err": fmt.Errorf("LumaSDK: %s: operation not allowed by"+
			" SDK option allow.op value: \"%s\"", op, allowOp),
	}
}

// Ungated request path shared by Direct and Graphql, each of which checks
// its own allow.op token first. Unexported, rather than a flag on fetchargs:
// a caller-supplied marker would let anyone opt straight back out of the
// gate by passing it.
func (sdk *LumaSDK) rawRequest(fetchargs map[string]any) (map[string]any, error) {
	utility := sdk.utility

	fetchdef, err := sdk.Prepare(fetchargs)
	if err != nil {
		return map[string]any{"ok": false, "err": sdk.cleanErr(sdk.rootctx, err)}, nil
	}

	if fetchargs == nil {
		fetchargs = map[string]any{}
	}

	var ctrl map[string]any
	if c := vs.GetProp(fetchargs, "ctrl"); c != nil {
		if cm, ok := c.(map[string]any); ok {
			ctrl = cm
		}
	}
	if ctrl == nil {
		ctrl = map[string]any{}
	}

	ctx := utility.MakeContext(map[string]any{
		"opname": "direct",
		"ctrl":   ctrl,
	}, sdk.rootctx)

	url, _ := fetchdef["url"].(string)
	fetched, fetchErr := utility.Fetcher(ctx, url, fetchdef)

	if fetchErr != nil {
		return map[string]any{"ok": false, "err": sdk.cleanErr(ctx, fetchErr)}, nil
	}

	if fetched == nil {
		return map[string]any{
			"ok":  false,
			"err": ctx.MakeError("direct_no_response", "response: undefined"),
		}, nil
	}

	if fm, ok := fetched.(map[string]any); ok {
		status := ToInt(vs.GetProp(fm, "status"))
		headers := vs.GetProp(fm, "headers")

		// No-body responses (204, 304) and explicit zero content-length
		// must skip JSON parsing — calling json() on an empty body errors.
		var contentLength string
		if hm, ok := headers.(map[string]any); ok {
			if cl, ok := hm["content-length"]; ok {
				contentLength = fmt.Sprintf("%v", cl)
			}
		}
		noBody := status == 204 || status == 304 || contentLength == "0"

		var jsonData any
		var bodyErr error
		if !noBody {
			if jf := vs.GetProp(fm, "json"); jf != nil {
				if f, ok := jf.(func() any); ok {
					jsonData = f()
				}
			}
			if unreadable, _ := vs.GetProp(fm, "unreadable").(bool); unreadable {
				var failed error
				if status < 200 || status >= 300 {
					failed = ctx.MakeError("request_status",
						fmt.Sprintf("request: %d: %v", status, vs.GetProp(fm, "statusText")))
				}
				bodyErr = UnreadableBody(ctx, status, headers, vs.GetProp(fm, "body"),
					fetchdef["headers"], failed)
			}
		}

		out := map[string]any{
			"ok":      bodyErr == nil && status >= 200 && status < 300,
			"status":  status,
			"headers": headers,
			"data":    jsonData,
		}
		if bodyErr != nil {
			out["err"] = sdk.cleanErr(ctx, bodyErr)
		}
		return out, nil
	}

	return map[string]any{"ok": false, "err": ctx.MakeError("direct_invalid", "invalid response type")}, nil
}

// A raw request returns its error rather than passing it through MakeError.
func (sdk *LumaSDK) cleanErr(ctx *Context, err error) error {
	if cleaned, ok := sdk.utility.Clean(ctx, err).(error); ok {
		return cleaned
	}
	return err
}

func (sdk *LumaSDK) Graphql(
	query string, variables map[string]any, ctrl map[string]any,
) (map[string]any, error) {
	if !sdk.opAllowed("graphql") {
		return sdk.opDenied("graphql"), nil
	}

	if variables == nil {
		variables = map[string]any{}
	}
	if ctrl == nil {
		ctrl = map[string]any{}
	}

	res, err := sdk.rawRequest(map[string]any{
		"method":  "POST",
		"headers": map[string]any{"content-type": "application/json"},
		"body":    map[string]any{"query": query, "variables": variables},
		"ctrl":    ctrl,
	})

	if err != nil {
		return res, err
	}

	// Errors are read BEFORE any status check: a GraphQL parse or validation
	// failure comes back as HTTP 400 carrying the standard { errors: [...] }
	// body, and the raw path represents a non-2xx as ok:false with no err —
	// so returning early on status would discard the server's own
	// diagnostics, which are the only useful part of that response.
	errors, _ := vs.GetPath(res, []any{"data", "errors"}).([]any)

	if 0 < len(errors) {
		msg, _ := vs.GetProp(errors[0], "message").(string)
		if msg == "" {
			msg = "graphql error"
		}
		res["ok"] = false
		res["err"] = fmt.Errorf("LumaSDK: graphql: %s", msg)
		res["graphql"] = errors
	}

	return res, nil
}


// ApiKey returns a ApiKey entity bound to this client.
// Idiomatic usage: client.ApiKey(nil).List(nil, nil) or
// client.ApiKey(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) ApiKey(data map[string]any) LumaEntityBase {
	return NewApiKeyEntityFunc(sdk, data)
}


// Calendar returns a Calendar entity bound to this client.
// Idiomatic usage: client.Calendar(nil).List(nil, nil) or
// client.Calendar(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) Calendar(data map[string]any) LumaEntityBase {
	return NewCalendarEntityFunc(sdk, data)
}


// CalendarAdmin returns a CalendarAdmin entity bound to this client.
// Idiomatic usage: client.CalendarAdmin(nil).List(nil, nil) or
// client.CalendarAdmin(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) CalendarAdmin(data map[string]any) LumaEntityBase {
	return NewCalendarAdminEntityFunc(sdk, data)
}


// CalendarCoupon returns a CalendarCoupon entity bound to this client.
// Idiomatic usage: client.CalendarCoupon(nil).List(nil, nil) or
// client.CalendarCoupon(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) CalendarCoupon(data map[string]any) LumaEntityBase {
	return NewCalendarCouponEntityFunc(sdk, data)
}


// CalendarEvent returns a CalendarEvent entity bound to this client.
// Idiomatic usage: client.CalendarEvent(nil).List(nil, nil) or
// client.CalendarEvent(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) CalendarEvent(data map[string]any) LumaEntityBase {
	return NewCalendarEventEntityFunc(sdk, data)
}


// CalendarEventApproval returns a CalendarEventApproval entity bound to this client.
// Idiomatic usage: client.CalendarEventApproval(nil).List(nil, nil) or
// client.CalendarEventApproval(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) CalendarEventApproval(data map[string]any) LumaEntityBase {
	return NewCalendarEventApprovalEntityFunc(sdk, data)
}


// CalendarEventRejection returns a CalendarEventRejection entity bound to this client.
// Idiomatic usage: client.CalendarEventRejection(nil).List(nil, nil) or
// client.CalendarEventRejection(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) CalendarEventRejection(data map[string]any) LumaEntityBase {
	return NewCalendarEventRejectionEntityFunc(sdk, data)
}


// Contact returns a Contact entity bound to this client.
// Idiomatic usage: client.Contact(nil).List(nil, nil) or
// client.Contact(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) Contact(data map[string]any) LumaEntityBase {
	return NewContactEntityFunc(sdk, data)
}


// ContactBlock returns a ContactBlock entity bound to this client.
// Idiomatic usage: client.ContactBlock(nil).List(nil, nil) or
// client.ContactBlock(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) ContactBlock(data map[string]any) LumaEntityBase {
	return NewContactBlockEntityFunc(sdk, data)
}


// ContactRestore returns a ContactRestore entity bound to this client.
// Idiomatic usage: client.ContactRestore(nil).List(nil, nil) or
// client.ContactRestore(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) ContactRestore(data map[string]any) LumaEntityBase {
	return NewContactRestoreEntityFunc(sdk, data)
}


// ContactTag returns a ContactTag entity bound to this client.
// Idiomatic usage: client.ContactTag(nil).List(nil, nil) or
// client.ContactTag(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) ContactTag(data map[string]any) LumaEntityBase {
	return NewContactTagEntityFunc(sdk, data)
}


// ContactTagAssignment returns a ContactTagAssignment entity bound to this client.
// Idiomatic usage: client.ContactTagAssignment(nil).List(nil, nil) or
// client.ContactTagAssignment(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) ContactTagAssignment(data map[string]any) LumaEntityBase {
	return NewContactTagAssignmentEntityFunc(sdk, data)
}


// CoverImage returns a CoverImage entity bound to this client.
// Idiomatic usage: client.CoverImage(nil).List(nil, nil) or
// client.CoverImage(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) CoverImage(data map[string]any) LumaEntityBase {
	return NewCoverImageEntityFunc(sdk, data)
}


// EntityLookup returns a EntityLookup entity bound to this client.
// Idiomatic usage: client.EntityLookup(nil).List(nil, nil) or
// client.EntityLookup(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) EntityLookup(data map[string]any) LumaEntityBase {
	return NewEntityLookupEntityFunc(sdk, data)
}


// Event returns a Event entity bound to this client.
// Idiomatic usage: client.Event(nil).List(nil, nil) or
// client.Event(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) Event(data map[string]any) LumaEntityBase {
	return NewEventEntityFunc(sdk, data)
}


// EventBlast returns a EventBlast entity bound to this client.
// Idiomatic usage: client.EventBlast(nil).List(nil, nil) or
// client.EventBlast(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) EventBlast(data map[string]any) LumaEntityBase {
	return NewEventBlastEntityFunc(sdk, data)
}


// EventCancelRequest returns a EventCancelRequest entity bound to this client.
// Idiomatic usage: client.EventCancelRequest(nil).List(nil, nil) or
// client.EventCancelRequest(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) EventCancelRequest(data map[string]any) LumaEntityBase {
	return NewEventCancelRequestEntityFunc(sdk, data)
}


// EventCoupon returns a EventCoupon entity bound to this client.
// Idiomatic usage: client.EventCoupon(nil).List(nil, nil) or
// client.EventCoupon(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) EventCoupon(data map[string]any) LumaEntityBase {
	return NewEventCouponEntityFunc(sdk, data)
}


// EventTag returns a EventTag entity bound to this client.
// Idiomatic usage: client.EventTag(nil).List(nil, nil) or
// client.EventTag(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) EventTag(data map[string]any) LumaEntityBase {
	return NewEventTagEntityFunc(sdk, data)
}


// EventTagAssignment returns a EventTagAssignment entity bound to this client.
// Idiomatic usage: client.EventTagAssignment(nil).List(nil, nil) or
// client.EventTagAssignment(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) EventTagAssignment(data map[string]any) LumaEntityBase {
	return NewEventTagAssignmentEntityFunc(sdk, data)
}


// Guest returns a Guest entity bound to this client.
// Idiomatic usage: client.Guest(nil).List(nil, nil) or
// client.Guest(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) Guest(data map[string]any) LumaEntityBase {
	return NewGuestEntityFunc(sdk, data)
}


// GuestInvite returns a GuestInvite entity bound to this client.
// Idiomatic usage: client.GuestInvite(nil).List(nil, nil) or
// client.GuestInvite(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) GuestInvite(data map[string]any) LumaEntityBase {
	return NewGuestInviteEntityFunc(sdk, data)
}


// GuestTicket returns a GuestTicket entity bound to this client.
// Idiomatic usage: client.GuestTicket(nil).List(nil, nil) or
// client.GuestTicket(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) GuestTicket(data map[string]any) LumaEntityBase {
	return NewGuestTicketEntityFunc(sdk, data)
}


// Host returns a Host entity bound to this client.
// Idiomatic usage: client.Host(nil).List(nil, nil) or
// client.Host(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) Host(data map[string]any) LumaEntityBase {
	return NewHostEntityFunc(sdk, data)
}


// ImageUpload returns a ImageUpload entity bound to this client.
// Idiomatic usage: client.ImageUpload(nil).List(nil, nil) or
// client.ImageUpload(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) ImageUpload(data map[string]any) LumaEntityBase {
	return NewImageUploadEntityFunc(sdk, data)
}


// Member returns a Member entity bound to this client.
// Idiomatic usage: client.Member(nil).List(nil, nil) or
// client.Member(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) Member(data map[string]any) LumaEntityBase {
	return NewMemberEntityFunc(sdk, data)
}


// MembershipTier returns a MembershipTier entity bound to this client.
// Idiomatic usage: client.MembershipTier(nil).List(nil, nil) or
// client.MembershipTier(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) MembershipTier(data map[string]any) LumaEntityBase {
	return NewMembershipTierEntityFunc(sdk, data)
}


// OrganizationAdmin returns a OrganizationAdmin entity bound to this client.
// Idiomatic usage: client.OrganizationAdmin(nil).List(nil, nil) or
// client.OrganizationAdmin(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) OrganizationAdmin(data map[string]any) LumaEntityBase {
	return NewOrganizationAdminEntityFunc(sdk, data)
}


// OrganizationCalendar returns a OrganizationCalendar entity bound to this client.
// Idiomatic usage: client.OrganizationCalendar(nil).List(nil, nil) or
// client.OrganizationCalendar(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) OrganizationCalendar(data map[string]any) LumaEntityBase {
	return NewOrganizationCalendarEntityFunc(sdk, data)
}


// OrganizationEvent returns a OrganizationEvent entity bound to this client.
// Idiomatic usage: client.OrganizationEvent(nil).List(nil, nil) or
// client.OrganizationEvent(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) OrganizationEvent(data map[string]any) LumaEntityBase {
	return NewOrganizationEventEntityFunc(sdk, data)
}


// OrganizationEventTransfer returns a OrganizationEventTransfer entity bound to this client.
// Idiomatic usage: client.OrganizationEventTransfer(nil).List(nil, nil) or
// client.OrganizationEventTransfer(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) OrganizationEventTransfer(data map[string]any) LumaEntityBase {
	return NewOrganizationEventTransferEntityFunc(sdk, data)
}


// Place returns a Place entity bound to this client.
// Idiomatic usage: client.Place(nil).List(nil, nil) or
// client.Place(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) Place(data map[string]any) LumaEntityBase {
	return NewPlaceEntityFunc(sdk, data)
}


// TicketType returns a TicketType entity bound to this client.
// Idiomatic usage: client.TicketType(nil).List(nil, nil) or
// client.TicketType(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) TicketType(data map[string]any) LumaEntityBase {
	return NewTicketTypeEntityFunc(sdk, data)
}


// User returns a User entity bound to this client.
// Idiomatic usage: client.User(nil).List(nil, nil) or
// client.User(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) User(data map[string]any) LumaEntityBase {
	return NewUserEntityFunc(sdk, data)
}


// Webhook returns a Webhook entity bound to this client.
// Idiomatic usage: client.Webhook(nil).List(nil, nil) or
// client.Webhook(nil).Load(map[string]any{"id": ...}, nil).
func (sdk *LumaSDK) Webhook(data map[string]any) LumaEntityBase {
	return NewWebhookEntityFunc(sdk, data)
}



func TestSDK(testopts map[string]any, sdkopts map[string]any) *LumaSDK {
	if sdkopts == nil {
		sdkopts = map[string]any{}
	}
	sdkopts = vs.Clone(sdkopts).(map[string]any)

	if testopts == nil {
		testopts = map[string]any{}
	}
	testopts = vs.Clone(testopts).(map[string]any)
	testopts["active"] = true

	vs.SetPath(sdkopts, []any{"feature", "test"}, testopts)

	sdk, err := NewLumaSDK(sdkopts)
	if err != nil {
		// Test mode fills every server variable, so only a custom makeOptions refuses.
		panic(err)
	}
	sdk.Mode = "test"

	return sdk
}
