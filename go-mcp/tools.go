package main

import (
	"context"
	"encoding/json"
	"fmt"
	"strings"

	"github.com/google/jsonschema-go/jsonschema"
	"github.com/modelcontextprotocol/go-sdk/mcp"
	sdk "github.com/voxgig-sdk/luma-sdk/go"
)

// ListArgs is what an agent sends to luma_list.
type ListArgs struct {
	Entity string         `json:"entity" jsonschema:"one of: calendar_admin | calendar_coupon | calendar_event | contact | contact_tag | cover_image | event_blast | event_coupon | event_tag | guest | membership_tier | organization_admin | organization_calendar | organization_event | place | ticket_type | webhook"`
	Query  map[string]any `json:"query,omitempty" jsonschema:"filter map; cover_image, event_blast, event_coupon, guest, place and ticket_type need one naming the parent, and for the others omit it for the first page"`
}

// LoadArgs is what an agent sends to luma_load.
type LoadArgs struct {
	Entity string         `json:"entity" jsonschema:"one of: api_key | calendar | calendar_event | entity_lookup | event | event_blast | guest | ticket_type | user | webhook"`
	Query  map[string]any `json:"query" jsonschema:"match map naming the record by its identifying fields"`
}

func registerTools(server *mcp.Server, client *sdk.LumaSDK) {
	mcp.AddTool(server, &mcp.Tool{
		Name:        "luma_list",
		Description: "List records from Luma. Args: entity, query (filter map; cover_image, event_blast, event_coupon, guest, place and ticket_type need one naming the parent, and for the others omit it for the first page). Returns the first page of records as JSON.",
		Annotations: &mcp.ToolAnnotations{ReadOnlyHint: true},
		InputSchema: entitySchema[ListArgs]("calendar_admin", "calendar_coupon", "calendar_event", "contact", "contact_tag", "cover_image", "event_blast", "event_coupon", "event_tag", "guest", "membership_tier", "organization_admin", "organization_calendar", "organization_event", "place", "ticket_type", "webhook"),
	}, func(ctx context.Context, req *mcp.CallToolRequest, args ListArgs) (*mcp.CallToolResult, any, error) {
		return runOp(ctx, client, "list", args.Entity, args.Query)
	})
	mcp.AddTool(server, &mcp.Tool{
		Name:        "luma_load",
		Description: "Load one record from Luma. Args: entity, query (match map naming the record by its identifying fields). Returns the record as JSON.",
		Annotations: &mcp.ToolAnnotations{ReadOnlyHint: true},
		InputSchema: entitySchema[LoadArgs]("api_key", "calendar", "calendar_event", "entity_lookup", "event", "event_blast", "guest", "ticket_type", "user", "webhook"),
	}, func(ctx context.Context, req *mcp.CallToolRequest, args LoadArgs) (*mcp.CallToolResult, any, error) {
		return runOp(ctx, client, "load", args.Entity, args.Query)
	})
}

// entitySchema is the schema inferred from In, its entity limited to the
// entities the tool serves.
func entitySchema[In any](names ...string) *jsonschema.Schema {
	schema, err := jsonschema.For[In](nil)
	if err != nil {
		panic(err)
	}
	enum := make([]any, len(names))
	for i, name := range names {
		enum[i] = name
	}
	schema.Properties["entity"].Enum = enum
	return schema
}

func runOp(_ context.Context, client *sdk.LumaSDK, op string, entity string, input map[string]any) (*mcp.CallToolResult, any, error) {
	ent, err := entityFor(client, entity)
	if err != nil {
		return toolError(err.Error())
	}

	var result any
	switch op {
	case "list":
		result, err = ent.List(input, nil)
	case "load":
		result, err = ent.Load(input, nil)
	case "create":
		result, err = ent.Create(input, nil)
	case "update":
		result, err = ent.Update(input, nil)
	case "patch":
		result, err = ent.Patch(input, nil)
	case "remove":
		result, err = ent.Remove(input, nil)
	default:
		return toolError(fmt.Sprintf("unknown op %q", op))
	}
	if err != nil {
		return toolError(err.Error())
	}

	// SDK returns *Entity wrappers; unwrap each via .Data() to get a
	// plain map[string]any (or []any of maps for list) suitable for
	// JSON marshalling.
	data := extractData(result)
	body, err := json.MarshalIndent(data, "", "  ")
	if err != nil {
		return toolError(fmt.Sprintf("marshal: %v", err))
	}
	return &mcp.CallToolResult{
		Content: []mcp.Content{
			&mcp.TextContent{Text: string(body)},
		},
	}, data, nil
}

// entityFor dispatches on the lowercase entity name. The generator
// emits one `case "<name>":` per entity defined in the SDK model.
func entityFor(client *sdk.LumaSDK, name string) (sdk.LumaEntityBase, error) {
	switch strings.ToLower(name) {
	case "api_key":
		return client.ApiKey(nil), nil
	case "calendar":
		return client.Calendar(nil), nil
	case "calendar_admin":
		return client.CalendarAdmin(nil), nil
	case "calendar_coupon":
		return client.CalendarCoupon(nil), nil
	case "calendar_event":
		return client.CalendarEvent(nil), nil
	case "calendar_event_approval":
		return client.CalendarEventApproval(nil), nil
	case "calendar_event_rejection":
		return client.CalendarEventRejection(nil), nil
	case "contact":
		return client.Contact(nil), nil
	case "contact_block":
		return client.ContactBlock(nil), nil
	case "contact_restore":
		return client.ContactRestore(nil), nil
	case "contact_tag":
		return client.ContactTag(nil), nil
	case "contact_tag_assignment":
		return client.ContactTagAssignment(nil), nil
	case "cover_image":
		return client.CoverImage(nil), nil
	case "entity_lookup":
		return client.EntityLookup(nil), nil
	case "event":
		return client.Event(nil), nil
	case "event_blast":
		return client.EventBlast(nil), nil
	case "event_cancel_request":
		return client.EventCancelRequest(nil), nil
	case "event_coupon":
		return client.EventCoupon(nil), nil
	case "event_tag":
		return client.EventTag(nil), nil
	case "event_tag_assignment":
		return client.EventTagAssignment(nil), nil
	case "guest":
		return client.Guest(nil), nil
	case "guest_invite":
		return client.GuestInvite(nil), nil
	case "guest_ticket":
		return client.GuestTicket(nil), nil
	case "host":
		return client.Host(nil), nil
	case "image_upload":
		return client.ImageUpload(nil), nil
	case "member":
		return client.Member(nil), nil
	case "membership_tier":
		return client.MembershipTier(nil), nil
	case "organization_admin":
		return client.OrganizationAdmin(nil), nil
	case "organization_calendar":
		return client.OrganizationCalendar(nil), nil
	case "organization_event":
		return client.OrganizationEvent(nil), nil
	case "organization_event_transfer":
		return client.OrganizationEventTransfer(nil), nil
	case "place":
		return client.Place(nil), nil
	case "ticket_type":
		return client.TicketType(nil), nil
	case "user":
		return client.User(nil), nil
	case "webhook":
		return client.Webhook(nil), nil
	}
	return nil, fmt.Errorf("unknown entity %q", name)
}

func extractData(x any) any {
	switch v := x.(type) {
	case sdk.Entity:
		return extractData(v.Data())
	case []any:
		out := make([]any, len(v))
		for i, e := range v {
			out[i] = extractData(e)
		}
		return out
	case map[string]any:
		out := make(map[string]any, len(v))
		for k, vv := range v {
			out[k] = extractData(vv)
		}
		return out
	}
	return x
}

func toolError(msg string) (*mcp.CallToolResult, any, error) {
	return &mcp.CallToolResult{
		IsError: true,
		Content: []mcp.Content{
			&mcp.TextContent{Text: msg},
		},
	}, nil, nil
}

// hint is an MCP annotation that defaults to true unless stated.
func hint(b bool) *bool {
	return &b
}
