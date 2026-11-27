# Luma SDK

from luma_sdk.utility.voxgig_struct import voxgig_struct as vs
from luma_sdk.core.utility_type import LumaUtility
from luma_sdk.core.spec import LumaSpec
from luma_sdk.core import helpers
from luma_sdk.utility.prepare_method import allowed
from luma_sdk.utility.result_body import unreadable_body

# Load utility registration (populates Utility._registrar)
from luma_sdk.utility import register

# Load features
from luma_sdk.feature.base_feature import LumaBaseFeature
from luma_sdk.features import _has_feature, _make_feature


class LumaSDK:
    # The options hold the credential. A slot keeps them reachable as
    # `client.options` and out of `vars(client)` and every attribute dump;
    # the dict entry keeps the instance open for everything else.
    __slots__ = ("_options", "__dict__")

    def __init__(self, options=None):
        self.mode = "live"
        self.features = []
        self._options = None

        utility = LumaUtility()
        self._utility = utility

        from luma_sdk.config import shared_config
        config = shared_config()

        self._rootctx = utility.make_context({
            "client": self,
            "utility": utility,
            "config": config,
            "options": options if options is not None else {},
            "shared": {},
        }, None)

        self.options = utility.make_options(self._rootctx)

        if vs.getpath(self.options, "feature.test.active") is True:
            self.mode = "test"

        self._rootctx.options = self.options

        # Add features in the resolved order (make_options puts an explicit
        # list order first, else defaults to test-first). Ordering matters: the
        # `test` feature installs the base mock transport and the features
        # whose model declares `transport: 'wrap'` wrap whatever is
        # current, so `test` must be added before them to sit at the base.
        # Extension feature INSTANCES come from the RAW construction
        # options - extend is consumed exactly once, here. make_options
        # strips the key before cloning (vs.clone flattens arbitrary
        # objects), so self.options never carries the instances.
        feature_opts = helpers.to_map(vs.getprop(self.options, "feature"))
        extend = options.get("extend") if isinstance(options, dict) else None
        if not isinstance(extend, list):
            extend = []
        if feature_opts is not None:
            featureorder = vs.getpath(self.options, "__derived__.featureorder")
            if isinstance(featureorder, list):
                for fname in featureorder:
                    fopts = helpers.to_map(feature_opts.get(fname))
                    if fopts is not None and fopts.get("active") is True:
                        # An active name with no generated feature class is
                        # legal when an extend-supplied instance carries that
                        # name (station's adopt path): the instance is added
                        # below, positioned by its own __after__ entry, so
                        # skip it here rather than add a BaseFeature stray
                        # that would silently shift feature positions.
                        if not _has_feature(fname) and any(
                            fname == (f.get("name") if isinstance(f, dict)
                                      else getattr(f, "name", None))
                            for f in extend
                        ):
                            continue
                        utility.feature_add(self._rootctx, _make_feature(fname))

        # Add extension features.
        for f in extend:
            if isinstance(f, dict) or (hasattr(f, "get_name") and callable(f.get_name)):
                utility.feature_add(self._rootctx, f)

        # Initialize features.
        for f in self.features:
            utility.feature_init(self._rootctx, f)

        utility.feature_hook(self._rootctx, "PostConstruct")

    @property
    def options(self):
        return self._options

    @options.setter
    def options(self, value):
        self._options = value

    def __repr__(self):
        return "LumaSDK(mode=" + repr(self.mode) + ")"

    def options_map(self):
        out = vs.clone(self.options)
        if isinstance(out, dict):
            return out
        return {}

    def get_utility(self):
        return LumaUtility.copy(self._utility)

    def get_root_ctx(self):
        return self._rootctx

    def secrets(self):
        _s = getattr(self, "_secrets", None)
        return None if _s is None else _s.sekreto()

    def prepare(self, fetchargs=None):
        utility = self._utility

        if fetchargs is None:
            fetchargs = {}

        ctrl = helpers.to_map(vs.getprop(fetchargs, "ctrl"))
        if ctrl is None:
            ctrl = {}

        ctx = utility.make_context({
            "opname": "prepare",
            "ctrl": ctrl,
        }, self._rootctx)

        if getattr(self, "_secrets", None) is not None:
            self._secrets.resolve()

        options = self.options

        path = vs.getprop(fetchargs, "path") or ""
        if not isinstance(path, str):
            path = ""

        method = vs.getprop(fetchargs, "method") or "GET"
        if not isinstance(method, str):
            method = "GET"
        method = method.upper()

        allow_method = vs.getpath(options, "allow.method")
        if not allowed(allow_method, method):
            raise ctx.make_error("spec_method_allow",
                'Method "' + method +
                '" not allowed by SDK option allow.method value: "' + str(allow_method) + '"')

        params = helpers.to_map(vs.getprop(fetchargs, "params"))
        if params is None:
            params = {}
        query = helpers.to_map(vs.getprop(fetchargs, "query"))
        if query is None:
            query = {}

        headers = utility.prepare_headers(ctx)

        base = vs.getprop(options, "base") or ""
        if not isinstance(base, str):
            base = ""
        prefix = vs.getprop(options, "prefix") or ""
        if not isinstance(prefix, str):
            prefix = ""
        suffix = vs.getprop(options, "suffix") or ""
        if not isinstance(suffix, str):
            suffix = ""

        ctx.spec = LumaSpec({
            "base": base,
            "prefix": prefix,
            "suffix": suffix,
            "path": path,
            "method": method,
            "params": params,
            "query": query,
            "headers": headers,
            "body": vs.getprop(fetchargs, "body"),
            "step": "start",
        })

        # Merge user-provided headers.
        uh = vs.getprop(fetchargs, "headers")
        if isinstance(uh, dict):
            for k, v in uh.items():
                ctx.spec.headers[k] = v

        # A raw request has no point to declare its response type, so it asks
        # for the JSON it reads: an API that negotiates on Accept otherwise
        # answers in its own default format. A caller's own accept wins.
        if not any(str(k).lower() == "accept" for k in ctx.spec.headers):
            ctx.spec.headers["accept"] = "application/json"

        _, err = utility.prepare_auth(ctx)
        if err is not None:
            raise err

        fetchdef, err = utility.make_fetch_def(ctx)
        if err is not None:
            raise err

        return fetchdef

    # Raw endpoint access is operator-controllable, like every entity op.
    # Blocking it means denying BOTH the 'direct' and 'graphql' tokens, since
    # either one reaches the same endpoint.
    def direct(self, fetchargs=None):
        if not self._op_allowed("direct"):
            return self._op_denied("direct")

        return self._raw_request(fetchargs)

    # Is this raw-access op permitted by the SDK's allow.op option?
    def _op_allowed(self, op):
        return allowed(vs.getpath(self.options, "allow.op"), op)

    def _op_denied(self, op):
        allow_op = vs.getpath(self.options, "allow.op")
        return {
            "ok": False,
            "err": Exception(
                "LumaSDK: " + op + ": operation not allowed by"
                ' SDK option allow.op value: "' + str(allow_op) + '"'),
        }

    # Ungated request path shared by direct and graphql, each of which checks
    # its own allow.op token first. Private, rather than a flag on fetchargs:
    # a caller-supplied marker would let anyone opt straight back out of the
    # gate by passing it.
    def _raw_request(self, fetchargs=None):
        utility = self._utility

        try:
            fetchdef = self.prepare(fetchargs)
        except Exception as err:
            # direct() is the raw-HTTP escape hatch: it never raises, it
            # returns a result object callers branch on via result["ok"].
            # That error never passes through make_error, so it is cleaned.
            return {"ok": False, "err": utility.clean(self._rootctx, err)}

        if fetchargs is None:
            fetchargs = {}
        ctrl = helpers.to_map(vs.getprop(fetchargs, "ctrl"))
        if ctrl is None:
            ctrl = {}

        ctx = utility.make_context({
            "opname": "direct",
            "ctrl": ctrl,
        }, self._rootctx)

        url = fetchdef.get("url", "")
        fetched, fetch_err = utility.fetcher(ctx, url, fetchdef)

        if fetch_err is not None:
            return {"ok": False, "err": utility.clean(ctx, fetch_err)}

        if fetched is None:
            return {
                "ok": False,
                "err": ctx.make_error("direct_no_response", "response: undefined"),
            }

        if isinstance(fetched, dict):
            status = helpers.to_int(vs.getprop(fetched, "status"))
            headers = vs.getprop(fetched, "headers") or {}

            # No-body responses (204, 304) and explicit zero content-length
            # must skip JSON parsing — calling json() on an empty body raises.
            content_length = None
            if isinstance(headers, dict):
                content_length = headers.get("content-length")
            no_body = status in (204, 304) or str(content_length) == "0"

            json_data = None
            body_err = None
            if not no_body:
                jf = vs.getprop(fetched, "json")
                if callable(jf):
                    try:
                        json_data = jf()
                    except Exception:
                        # Non-JSON body (e.g. text/plain, text/html). Surface
                        # status + headers but leave data as None.
                        json_data = None
                if vs.getprop(fetched, "unreadable") is True:
                    failed = None if 200 <= status < 300 else ctx.make_error(
                        "request_status",
                        "request: " + str(status) + ": " + str(vs.getprop(fetched, "statusText")))
                    body_err = unreadable_body(ctx, status, headers, vs.getprop(fetched, "body"),
                                               fetchdef.get("headers"), failed)

            out = {
                "ok": body_err is None and status >= 200 and status < 300,
                "status": status,
                "headers": headers,
                "data": json_data,
            }
            if body_err is not None:
                out["err"] = utility.clean(ctx, body_err)
            return out

        return {
            "ok": False,
            "err": ctx.make_error("direct_invalid", "invalid response type"),
        }

    # Raw GraphQL access: the pressure valve that makes the generated
    # surface's deliberate omissions (per-call selection sets, typed filter
    # builders, batching, subscriptions) livable — the whole schema stays
    # reachable.
    #
    # Thin wrapper over the same prepare/fetch path direct uses, with the one
    # thing raw direct cannot do for GraphQL: a GraphQL failure rides HTTP 200
    # as a top-level `errors` array, so status alone would report a failed
    # query as ok.
    #
    # NOTE: like direct, this bypasses the feature pipeline: no feature
    # hook runs on this path.
    def graphql(self, query, variables=None, ctrl=None):
        if not self._op_allowed("graphql"):
            return self._op_denied("graphql")

        res = self._raw_request({
            "method": "POST",
            "headers": {"content-type": "application/json"},
            "body": {"query": query, "variables": variables or {}},
            "ctrl": ctrl or {},
        })

        # Errors are read BEFORE any status check: a GraphQL parse or
        # validation failure comes back as HTTP 400 carrying the standard
        # { errors: [...] } body, and the raw path represents a non-2xx as
        # ok:False with no err — so returning early on status would discard
        # the server's own diagnostics, which are the only useful part of
        # that response.
        errors = vs.getpath(res, "data.errors")

        if isinstance(errors, list) and 0 < len(errors):
            first = errors[0] if isinstance(errors[0], dict) else {}
            msg = first.get("message") or "graphql error"
            res["ok"] = False
            res["err"] = Exception("LumaSDK: graphql: " + str(msg))
            res["graphql"] = errors

        return res


    def ApiKey(self, data=None) -> "ApiKeyEntity":
        """Entity factory: client.ApiKey().list() / client.ApiKey().load({"id": ...})."""
        from luma_sdk.entity.api_key_entity import ApiKeyEntity
        return ApiKeyEntity(self, data)


    def Calendar(self, data=None) -> "CalendarEntity":
        """Entity factory: client.Calendar().list() / client.Calendar().load({"id": ...})."""
        from luma_sdk.entity.calendar_entity import CalendarEntity
        return CalendarEntity(self, data)


    def CalendarAdmin(self, data=None) -> "CalendarAdminEntity":
        """Entity factory: client.CalendarAdmin().list() / client.CalendarAdmin().load({"id": ...})."""
        from luma_sdk.entity.calendar_admin_entity import CalendarAdminEntity
        return CalendarAdminEntity(self, data)


    def CalendarCoupon(self, data=None) -> "CalendarCouponEntity":
        """Entity factory: client.CalendarCoupon().list() / client.CalendarCoupon().load({"id": ...})."""
        from luma_sdk.entity.calendar_coupon_entity import CalendarCouponEntity
        return CalendarCouponEntity(self, data)


    def CalendarEvent(self, data=None) -> "CalendarEventEntity":
        """Entity factory: client.CalendarEvent().list() / client.CalendarEvent().load({"id": ...})."""
        from luma_sdk.entity.calendar_event_entity import CalendarEventEntity
        return CalendarEventEntity(self, data)


    def CalendarEventApproval(self, data=None) -> "CalendarEventApprovalEntity":
        """Entity factory: client.CalendarEventApproval().list() / client.CalendarEventApproval().load({"id": ...})."""
        from luma_sdk.entity.calendar_event_approval_entity import CalendarEventApprovalEntity
        return CalendarEventApprovalEntity(self, data)


    def CalendarEventRejection(self, data=None) -> "CalendarEventRejectionEntity":
        """Entity factory: client.CalendarEventRejection().list() / client.CalendarEventRejection().load({"id": ...})."""
        from luma_sdk.entity.calendar_event_rejection_entity import CalendarEventRejectionEntity
        return CalendarEventRejectionEntity(self, data)


    def Contact(self, data=None) -> "ContactEntity":
        """Entity factory: client.Contact().list() / client.Contact().load({"id": ...})."""
        from luma_sdk.entity.contact_entity import ContactEntity
        return ContactEntity(self, data)


    def ContactBlock(self, data=None) -> "ContactBlockEntity":
        """Entity factory: client.ContactBlock().list() / client.ContactBlock().load({"id": ...})."""
        from luma_sdk.entity.contact_block_entity import ContactBlockEntity
        return ContactBlockEntity(self, data)


    def ContactRestore(self, data=None) -> "ContactRestoreEntity":
        """Entity factory: client.ContactRestore().list() / client.ContactRestore().load({"id": ...})."""
        from luma_sdk.entity.contact_restore_entity import ContactRestoreEntity
        return ContactRestoreEntity(self, data)


    def ContactTag(self, data=None) -> "ContactTagEntity":
        """Entity factory: client.ContactTag().list() / client.ContactTag().load({"id": ...})."""
        from luma_sdk.entity.contact_tag_entity import ContactTagEntity
        return ContactTagEntity(self, data)


    def ContactTagAssignment(self, data=None) -> "ContactTagAssignmentEntity":
        """Entity factory: client.ContactTagAssignment().list() / client.ContactTagAssignment().load({"id": ...})."""
        from luma_sdk.entity.contact_tag_assignment_entity import ContactTagAssignmentEntity
        return ContactTagAssignmentEntity(self, data)


    def CoverImage(self, data=None) -> "CoverImageEntity":
        """Entity factory: client.CoverImage().list() / client.CoverImage().load({"id": ...})."""
        from luma_sdk.entity.cover_image_entity import CoverImageEntity
        return CoverImageEntity(self, data)


    def EntityLookup(self, data=None) -> "EntityLookupEntity":
        """Entity factory: client.EntityLookup().list() / client.EntityLookup().load({"id": ...})."""
        from luma_sdk.entity.entity_lookup_entity import EntityLookupEntity
        return EntityLookupEntity(self, data)


    def Event(self, data=None) -> "EventEntity":
        """Entity factory: client.Event().list() / client.Event().load({"id": ...})."""
        from luma_sdk.entity.event_entity import EventEntity
        return EventEntity(self, data)


    def EventBlast(self, data=None) -> "EventBlastEntity":
        """Entity factory: client.EventBlast().list() / client.EventBlast().load({"id": ...})."""
        from luma_sdk.entity.event_blast_entity import EventBlastEntity
        return EventBlastEntity(self, data)


    def EventCancelRequest(self, data=None) -> "EventCancelRequestEntity":
        """Entity factory: client.EventCancelRequest().list() / client.EventCancelRequest().load({"id": ...})."""
        from luma_sdk.entity.event_cancel_request_entity import EventCancelRequestEntity
        return EventCancelRequestEntity(self, data)


    def EventCoupon(self, data=None) -> "EventCouponEntity":
        """Entity factory: client.EventCoupon().list() / client.EventCoupon().load({"id": ...})."""
        from luma_sdk.entity.event_coupon_entity import EventCouponEntity
        return EventCouponEntity(self, data)


    def EventTag(self, data=None) -> "EventTagEntity":
        """Entity factory: client.EventTag().list() / client.EventTag().load({"id": ...})."""
        from luma_sdk.entity.event_tag_entity import EventTagEntity
        return EventTagEntity(self, data)


    def EventTagAssignment(self, data=None) -> "EventTagAssignmentEntity":
        """Entity factory: client.EventTagAssignment().list() / client.EventTagAssignment().load({"id": ...})."""
        from luma_sdk.entity.event_tag_assignment_entity import EventTagAssignmentEntity
        return EventTagAssignmentEntity(self, data)


    def Guest(self, data=None) -> "GuestEntity":
        """Entity factory: client.Guest().list() / client.Guest().load({"id": ...})."""
        from luma_sdk.entity.guest_entity import GuestEntity
        return GuestEntity(self, data)


    def GuestInvite(self, data=None) -> "GuestInviteEntity":
        """Entity factory: client.GuestInvite().list() / client.GuestInvite().load({"id": ...})."""
        from luma_sdk.entity.guest_invite_entity import GuestInviteEntity
        return GuestInviteEntity(self, data)


    def GuestTicket(self, data=None) -> "GuestTicketEntity":
        """Entity factory: client.GuestTicket().list() / client.GuestTicket().load({"id": ...})."""
        from luma_sdk.entity.guest_ticket_entity import GuestTicketEntity
        return GuestTicketEntity(self, data)


    def Host(self, data=None) -> "HostEntity":
        """Entity factory: client.Host().list() / client.Host().load({"id": ...})."""
        from luma_sdk.entity.host_entity import HostEntity
        return HostEntity(self, data)


    def ImageUpload(self, data=None) -> "ImageUploadEntity":
        """Entity factory: client.ImageUpload().list() / client.ImageUpload().load({"id": ...})."""
        from luma_sdk.entity.image_upload_entity import ImageUploadEntity
        return ImageUploadEntity(self, data)


    def Member(self, data=None) -> "MemberEntity":
        """Entity factory: client.Member().list() / client.Member().load({"id": ...})."""
        from luma_sdk.entity.member_entity import MemberEntity
        return MemberEntity(self, data)


    def MembershipTier(self, data=None) -> "MembershipTierEntity":
        """Entity factory: client.MembershipTier().list() / client.MembershipTier().load({"id": ...})."""
        from luma_sdk.entity.membership_tier_entity import MembershipTierEntity
        return MembershipTierEntity(self, data)


    def OrganizationAdmin(self, data=None) -> "OrganizationAdminEntity":
        """Entity factory: client.OrganizationAdmin().list() / client.OrganizationAdmin().load({"id": ...})."""
        from luma_sdk.entity.organization_admin_entity import OrganizationAdminEntity
        return OrganizationAdminEntity(self, data)


    def OrganizationCalendar(self, data=None) -> "OrganizationCalendarEntity":
        """Entity factory: client.OrganizationCalendar().list() / client.OrganizationCalendar().load({"id": ...})."""
        from luma_sdk.entity.organization_calendar_entity import OrganizationCalendarEntity
        return OrganizationCalendarEntity(self, data)


    def OrganizationEvent(self, data=None) -> "OrganizationEventEntity":
        """Entity factory: client.OrganizationEvent().list() / client.OrganizationEvent().load({"id": ...})."""
        from luma_sdk.entity.organization_event_entity import OrganizationEventEntity
        return OrganizationEventEntity(self, data)


    def OrganizationEventTransfer(self, data=None) -> "OrganizationEventTransferEntity":
        """Entity factory: client.OrganizationEventTransfer().list() / client.OrganizationEventTransfer().load({"id": ...})."""
        from luma_sdk.entity.organization_event_transfer_entity import OrganizationEventTransferEntity
        return OrganizationEventTransferEntity(self, data)


    def Place(self, data=None) -> "PlaceEntity":
        """Entity factory: client.Place().list() / client.Place().load({"id": ...})."""
        from luma_sdk.entity.place_entity import PlaceEntity
        return PlaceEntity(self, data)


    def TicketType(self, data=None) -> "TicketTypeEntity":
        """Entity factory: client.TicketType().list() / client.TicketType().load({"id": ...})."""
        from luma_sdk.entity.ticket_type_entity import TicketTypeEntity
        return TicketTypeEntity(self, data)


    def User(self, data=None) -> "UserEntity":
        """Entity factory: client.User().list() / client.User().load({"id": ...})."""
        from luma_sdk.entity.user_entity import UserEntity
        return UserEntity(self, data)


    def Webhook(self, data=None) -> "WebhookEntity":
        """Entity factory: client.Webhook().list() / client.Webhook().load({"id": ...})."""
        from luma_sdk.entity.webhook_entity import WebhookEntity
        return WebhookEntity(self, data)



    @classmethod
    def test(cls, testopts=None, sdkopts=None) -> "LumaSDK":
        if sdkopts is None:
            sdkopts = {}
        sdkopts = vs.clone(sdkopts)
        if not isinstance(sdkopts, dict):
            sdkopts = {}

        if testopts is None:
            testopts = {}
        testopts = vs.clone(testopts)
        if not isinstance(testopts, dict):
            testopts = {}
        testopts["active"] = True

        vs.setpath(sdkopts, "feature.test", testopts)

        sdk = cls(sdkopts)
        sdk.mode = "test"

        return sdk


from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from luma_sdk.entity.api_key_entity import ApiKeyEntity
    from luma_sdk.entity.calendar_entity import CalendarEntity
    from luma_sdk.entity.calendar_admin_entity import CalendarAdminEntity
    from luma_sdk.entity.calendar_coupon_entity import CalendarCouponEntity
    from luma_sdk.entity.calendar_event_entity import CalendarEventEntity
    from luma_sdk.entity.calendar_event_approval_entity import CalendarEventApprovalEntity
    from luma_sdk.entity.calendar_event_rejection_entity import CalendarEventRejectionEntity
    from luma_sdk.entity.contact_entity import ContactEntity
    from luma_sdk.entity.contact_block_entity import ContactBlockEntity
    from luma_sdk.entity.contact_restore_entity import ContactRestoreEntity
    from luma_sdk.entity.contact_tag_entity import ContactTagEntity
    from luma_sdk.entity.contact_tag_assignment_entity import ContactTagAssignmentEntity
    from luma_sdk.entity.cover_image_entity import CoverImageEntity
    from luma_sdk.entity.entity_lookup_entity import EntityLookupEntity
    from luma_sdk.entity.event_entity import EventEntity
    from luma_sdk.entity.event_blast_entity import EventBlastEntity
    from luma_sdk.entity.event_cancel_request_entity import EventCancelRequestEntity
    from luma_sdk.entity.event_coupon_entity import EventCouponEntity
    from luma_sdk.entity.event_tag_entity import EventTagEntity
    from luma_sdk.entity.event_tag_assignment_entity import EventTagAssignmentEntity
    from luma_sdk.entity.guest_entity import GuestEntity
    from luma_sdk.entity.guest_invite_entity import GuestInviteEntity
    from luma_sdk.entity.guest_ticket_entity import GuestTicketEntity
    from luma_sdk.entity.host_entity import HostEntity
    from luma_sdk.entity.image_upload_entity import ImageUploadEntity
    from luma_sdk.entity.member_entity import MemberEntity
    from luma_sdk.entity.membership_tier_entity import MembershipTierEntity
    from luma_sdk.entity.organization_admin_entity import OrganizationAdminEntity
    from luma_sdk.entity.organization_calendar_entity import OrganizationCalendarEntity
    from luma_sdk.entity.organization_event_entity import OrganizationEventEntity
    from luma_sdk.entity.organization_event_transfer_entity import OrganizationEventTransferEntity
    from luma_sdk.entity.place_entity import PlaceEntity
    from luma_sdk.entity.ticket_type_entity import TicketTypeEntity
    from luma_sdk.entity.user_entity import UserEntity
    from luma_sdk.entity.webhook_entity import WebhookEntity
