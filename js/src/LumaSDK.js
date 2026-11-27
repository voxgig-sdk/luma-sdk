// Luma JavaScript SDK

const { ApiKeyEntity } = require('./entity/ApiKeyEntity')
const { CalendarEntity } = require('./entity/CalendarEntity')
const { CalendarAdminEntity } = require('./entity/CalendarAdminEntity')
const { CalendarCouponEntity } = require('./entity/CalendarCouponEntity')
const { CalendarEventEntity } = require('./entity/CalendarEventEntity')
const { CalendarEventApprovalEntity } = require('./entity/CalendarEventApprovalEntity')
const { CalendarEventRejectionEntity } = require('./entity/CalendarEventRejectionEntity')
const { ContactEntity } = require('./entity/ContactEntity')
const { ContactBlockEntity } = require('./entity/ContactBlockEntity')
const { ContactRestoreEntity } = require('./entity/ContactRestoreEntity')
const { ContactTagEntity } = require('./entity/ContactTagEntity')
const { ContactTagAssignmentEntity } = require('./entity/ContactTagAssignmentEntity')
const { CoverImageEntity } = require('./entity/CoverImageEntity')
const { EntityLookupEntity } = require('./entity/EntityLookupEntity')
const { EventEntity } = require('./entity/EventEntity')
const { EventBlastEntity } = require('./entity/EventBlastEntity')
const { EventCancelRequestEntity } = require('./entity/EventCancelRequestEntity')
const { EventCouponEntity } = require('./entity/EventCouponEntity')
const { EventTagEntity } = require('./entity/EventTagEntity')
const { EventTagAssignmentEntity } = require('./entity/EventTagAssignmentEntity')
const { GuestEntity } = require('./entity/GuestEntity')
const { GuestInviteEntity } = require('./entity/GuestInviteEntity')
const { GuestTicketEntity } = require('./entity/GuestTicketEntity')
const { HostEntity } = require('./entity/HostEntity')
const { ImageUploadEntity } = require('./entity/ImageUploadEntity')
const { MemberEntity } = require('./entity/MemberEntity')
const { MembershipTierEntity } = require('./entity/MembershipTierEntity')
const { OrganizationAdminEntity } = require('./entity/OrganizationAdminEntity')
const { OrganizationCalendarEntity } = require('./entity/OrganizationCalendarEntity')
const { OrganizationEventEntity } = require('./entity/OrganizationEventEntity')
const { OrganizationEventTransferEntity } = require('./entity/OrganizationEventTransferEntity')
const { PlaceEntity } = require('./entity/PlaceEntity')
const { TicketTypeEntity } = require('./entity/TicketTypeEntity')
const { UserEntity } = require('./entity/UserEntity')
const { WebhookEntity } = require('./entity/WebhookEntity')


const { inspect } = require('node:util')

const { config } = require('./Config')
const { Utility } = require('./utility/Utility')
const { unreadableBody } = require('./utility/ResultBodyUtility')
const { abortError } = require('./utility/MakeRequestUtility')
const { allowed } = require('./utility/PrepareMethodUtility')
const { LumaEntityBase } = require('./LumaEntityBase')


const { BaseFeature } = require('./feature/base/BaseFeature')
const sekreto = require('./feature/secrets/sekreto')



const stdutil = new Utility()


class LumaSDK {
  _mode = 'live'
  _options
  _utility = new Utility()
  _features
  _rootctx
  _secrets


  constructor(options) {

    this._rootctx = this._utility.makeContext({
      client: this,
      utility: this._utility,
      config,
      options,
      shared: new WeakMap()
    })

    this._options = this._utility.makeOptions(this._rootctx)

    // Each can hold a credential; feature state a resolved or bought one.
    // toJSON and inspect already leave them out; a spread or a structured
    // logger walking own properties must too.
    for (const key of ['_options', '_rootctx', '_features']) {
      Object.defineProperty(this, key, {
        value: this[key], enumerable: false, writable: true, configurable: true
      })
    }

    const struct = this._utility.struct
    const getpath = struct.getpath

    if (true === getpath(this._options.feature, 'test.active')) {
      this._mode = 'test'
    }

    this._rootctx.options = this._options

    this._features = []

    const featureAdd = this._utility.featureAdd
    const featureInit = this._utility.featureInit

    // Add features in the resolved order (makeOptions puts an explicit
    // array order first, else defaults to test-first). Ordering matters:
    // the `test` feature installs the base mock transport and the features
    // whose model declares `transport: 'wrap'` wrap whatever is current,
    // so `test` must be added before them to sit at the base of the chain.
    const extend = this._options.extend || []

    const featureorder = getpath(this._options, '__derived__.featureorder') || []
    for (const fname of featureorder) {
      const fopts = this._options.feature[fname] || {}
      if (fopts.active) {
        // An active name with no generated class is legal when an
        // extend-supplied instance carries that name (station's adopt
        // path): the instance is added below, positioned by its own
        // __after__ entry, so skip it here rather than fail construction.
        if (!this._rootctx.config.hasFeature(fname) &&
          extend.some((f) => fname === f.name)) {
          continue
        }
        featureAdd(this._rootctx, this._rootctx.config.makeFeature(fname))
      }
    }

    for (let f of extend) {
      featureAdd(this._rootctx, f)
    }

    for (let f of this._features) {
      featureInit(this._rootctx, f)
    }

    const featureHook = this._utility.featureHook
    featureHook(this._rootctx, 'PostConstruct')
  }


  options() {
    return this._utility.struct.clone(this._options)
  }


  utility() {
    return this._utility.struct.clone(this._utility)
  }

  
secrets() {
  return this._secrets && this._secrets.sekreto()
}



  async prepare(fetchargs) {
    const utility = this._utility
    const struct = utility.struct
    const clone = struct.clone

    const {
      makeContext,
      makeFetchDef,
      prepareHeaders,
      prepareAuth,
    } = utility

    fetchargs = fetchargs || {}

    let ctx = makeContext({
      opname: 'prepare',
      ctrl: fetchargs.ctrl || {},
    }, this._rootctx)

    const options = this._options
    const method = String(fetchargs.method || 'GET').toUpperCase()

    if (!allowed(options.allow.method, method)) {
      return ctx.error('spec_method_allow', 'Method "' + method +
        '" not allowed by SDK option allow.method value: "' + options.allow.method + '"')
    }

    // Build spec directly from SDK options + user-provided fetch args.
    const spec = {
      base: options.base,
      prefix: options.prefix,
      suffix: options.suffix,
      path: fetchargs.path || '',
      method,
      params: fetchargs.params || {},
      query: fetchargs.query || {},
      headers: prepareHeaders(ctx),
      body: fetchargs.body,
      step: 'start',
    }

    ctx.spec = spec

    // Merge user-provided headers over SDK defaults.
    if (fetchargs.headers) {
      const uheaders = fetchargs.headers
      for (let key in uheaders) {
        spec.headers[key] = uheaders[key]
      }
    }

    // A raw request has no point to declare its response type, so it asks
    // for the JSON it reads: an API that negotiates on Accept otherwise
    // answers in its own default format. A caller's own accept wins.
    if (!Object.keys(spec.headers).some((key) => 'accept' === key.toLowerCase())) {
      spec.headers.accept = 'application/json'
    }

    
if (null != this._secrets) {
  try {
    await this._secrets.resolve()
  }
  catch (err) {
    return err instanceof Error ? err : new Error(String(err))
  }
}


    // Apply SDK auth (apikey, auth prefix, etc.)
    const authResult = prepareAuth(ctx)
    if (authResult instanceof Error) {
      return authResult
    }

    return makeFetchDef(ctx)
  }


  // Raw endpoint access is operator-controllable, like every entity op.
  // Blocking it means denying BOTH the 'direct' and 'graphql' tokens, since
  // either one reaches the same endpoint.
  async direct(fetchargs) {
    if (!allowed(this._options.allow.op, 'direct')) {
      return {
        ok: false,
        err: new Error('LumaSDK: direct: operation not allowed by' +
          ' SDK option allow.op value: "' + this._options.allow.op + '"'),
      }
    }

    return this._rawRequest(fetchargs)
  }


  // Ungated request path shared by direct() and graphql(), each of which
  // checks its own allow.op token first. Private, rather than a flag on
  // fetchargs: a caller-supplied marker would let anyone opt straight back
  // out of the gate by passing it.
  async _rawRequest(fetchargs) {
    const utility = this._utility

    const fetcher = utility.fetcher
    const makeContext = utility.makeContext

    const fetchdef = await this.prepare(fetchargs)
    if (fetchdef instanceof Error) {
      return { ok: false, err: utility.clean(this._rootctx, fetchdef) }
    }

    let ctx = makeContext({
      opname: 'direct',
      ctrl: (fetchargs || {}).ctrl || {},
    }, this._rootctx)

    try {
      if (true === fetchdef.signal?.aborted) {
        throw fetchdef.signal.reason
      }

      const fetched = await fetcher(ctx, fetchdef.url, fetchdef)

      if (null == fetched) {
        return { ok: false, err: ctx.error('direct_no_response', 'response: undefined') }
      }
      else if (fetched instanceof Error) {
        return { ok: false, err: utility.clean(ctx, abortError(ctx, fetched)) }
      }

      const status = fetched.status

      // No body responses (204 No Content, 304 Not Modified) and explicit
      // zero content-length must skip JSON parsing — fetched.json() would
      // throw `Unexpected end of JSON input` on an empty body.
      const headers = fetched.headers
      const contentLength = headers && 'function' === typeof headers.get
        ? headers.get('content-length')
        : (headers || {})['content-length']
      const noBody = 204 === status || 304 === status || '0' === String(contentLength)

      let json = undefined
      let err = undefined
      if (!noBody) {
        let text = undefined
        try {
          const raw = fetched
          if ('function' === typeof raw.text) {
            text = await raw.text()
            json = '' === text.trim() ? undefined : JSON.parse(text)
          }
          else {
            json = 'function' === typeof fetched.json ? await fetched.json() : fetched.json
          }
        }
        catch (parseErr) {
          if ('SyntaxError' !== parseErr?.name) {
            throw parseErr
          }
          err = unreadableBody(ctx, {
            status, headers, text: text ?? parseErr.text, sent: fetchdef.headers,
            failed: 200 <= status && status < 300 ? undefined :
              ctx.error('request_status', 'request: ' + status + ': ' + fetched.statusText),
          })
        }
      }

      return {
        ok: null == err && status >= 200 && status < 300,
        status,
        headers: fetched.headers,
        data: json,
        ...(null == err ? {} : { err: utility.clean(ctx, err) }),
      }
    }
    catch (err) {
      return { ok: false, err: utility.clean(ctx, abortError(ctx, err)) }
    }
  }



  // Raw GraphQL access: the pressure valve that makes the generated
  // surface's deliberate omissions (per-call selection sets, typed filter
  // builders, batching, subscriptions) livable — the whole schema stays
  // reachable.
  //
  // Thin wrapper over the same prepare/fetch path `direct` uses, with the
  // one thing raw `direct` cannot do for GraphQL: a GraphQL failure rides
  // HTTP 200 as a top-level `errors` array, so status alone would report a
  // failed query as ok.
  //
  // NOTE: like `direct`, this bypasses the feature pipeline: no feature
  // hook runs on this path.
  async graphql(query, variables, ctrl) {
    const options = this._options

    if (!allowed(options.allow.op, 'graphql')) {
      return {
        ok: false,
        err: new Error('LumaSDK: graphql: operation not allowed by' +
          ' SDK option allow.op value: "' + options.allow.op + '"'),
      }
    }

    const res = await this._rawRequest({
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: { query, variables: variables || {} },
      ctrl,
    })

    // Errors are read BEFORE any status check: a GraphQL parse or validation
    // failure comes back as HTTP 400 carrying the standard { errors: [...] }
    // body, and the raw path represents a non-2xx as { ok: false } with no
    // err — so returning early on status would discard the server's own
    // diagnostics, which are the only useful part of that response.
    const errors = null == res.data ? undefined : res.data.errors

    if (null != errors && Array.isArray(errors) && 0 < errors.length) {
      const first = errors[0] || {}
      const err = new Error('LumaSDK: graphql: ' +
        (first.message || 'graphql error'))
      err.graphql = errors
      return { ok: false, status: res.status, headers: res.headers, err, data: res.data }
    }

    return res
  }



  // Entity access: `client.ApiKey().list()` / `client.ApiKey().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  ApiKey(entopts) {
    const self = this
    return new ApiKeyEntity(self, entopts)
  }


  // Entity access: `client.Calendar().list()` / `client.Calendar().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  Calendar(entopts) {
    const self = this
    return new CalendarEntity(self, entopts)
  }


  // Entity access: `client.CalendarAdmin().list()` / `client.CalendarAdmin().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  CalendarAdmin(entopts) {
    const self = this
    return new CalendarAdminEntity(self, entopts)
  }


  // Entity access: `client.CalendarCoupon().list()` / `client.CalendarCoupon().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  CalendarCoupon(entopts) {
    const self = this
    return new CalendarCouponEntity(self, entopts)
  }


  // Entity access: `client.CalendarEvent().list()` / `client.CalendarEvent().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  CalendarEvent(entopts) {
    const self = this
    return new CalendarEventEntity(self, entopts)
  }


  // Entity access: `client.CalendarEventApproval().list()` / `client.CalendarEventApproval().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  CalendarEventApproval(entopts) {
    const self = this
    return new CalendarEventApprovalEntity(self, entopts)
  }


  // Entity access: `client.CalendarEventRejection().list()` / `client.CalendarEventRejection().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  CalendarEventRejection(entopts) {
    const self = this
    return new CalendarEventRejectionEntity(self, entopts)
  }


  // Entity access: `client.Contact().list()` / `client.Contact().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  Contact(entopts) {
    const self = this
    return new ContactEntity(self, entopts)
  }


  // Entity access: `client.ContactBlock().list()` / `client.ContactBlock().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  ContactBlock(entopts) {
    const self = this
    return new ContactBlockEntity(self, entopts)
  }


  // Entity access: `client.ContactRestore().list()` / `client.ContactRestore().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  ContactRestore(entopts) {
    const self = this
    return new ContactRestoreEntity(self, entopts)
  }


  // Entity access: `client.ContactTag().list()` / `client.ContactTag().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  ContactTag(entopts) {
    const self = this
    return new ContactTagEntity(self, entopts)
  }


  // Entity access: `client.ContactTagAssignment().list()` / `client.ContactTagAssignment().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  ContactTagAssignment(entopts) {
    const self = this
    return new ContactTagAssignmentEntity(self, entopts)
  }


  // Entity access: `client.CoverImage().list()` / `client.CoverImage().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  CoverImage(entopts) {
    const self = this
    return new CoverImageEntity(self, entopts)
  }


  // Entity access: `client.EntityLookup().list()` / `client.EntityLookup().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  EntityLookup(entopts) {
    const self = this
    return new EntityLookupEntity(self, entopts)
  }


  // Entity access: `client.Event().list()` / `client.Event().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  Event(entopts) {
    const self = this
    return new EventEntity(self, entopts)
  }


  // Entity access: `client.EventBlast().list()` / `client.EventBlast().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  EventBlast(entopts) {
    const self = this
    return new EventBlastEntity(self, entopts)
  }


  // Entity access: `client.EventCancelRequest().list()` / `client.EventCancelRequest().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  EventCancelRequest(entopts) {
    const self = this
    return new EventCancelRequestEntity(self, entopts)
  }


  // Entity access: `client.EventCoupon().list()` / `client.EventCoupon().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  EventCoupon(entopts) {
    const self = this
    return new EventCouponEntity(self, entopts)
  }


  // Entity access: `client.EventTag().list()` / `client.EventTag().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  EventTag(entopts) {
    const self = this
    return new EventTagEntity(self, entopts)
  }


  // Entity access: `client.EventTagAssignment().list()` / `client.EventTagAssignment().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  EventTagAssignment(entopts) {
    const self = this
    return new EventTagAssignmentEntity(self, entopts)
  }


  // Entity access: `client.Guest().list()` / `client.Guest().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  Guest(entopts) {
    const self = this
    return new GuestEntity(self, entopts)
  }


  // Entity access: `client.GuestInvite().list()` / `client.GuestInvite().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  GuestInvite(entopts) {
    const self = this
    return new GuestInviteEntity(self, entopts)
  }


  // Entity access: `client.GuestTicket().list()` / `client.GuestTicket().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  GuestTicket(entopts) {
    const self = this
    return new GuestTicketEntity(self, entopts)
  }


  // Entity access: `client.Host().list()` / `client.Host().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  Host(entopts) {
    const self = this
    return new HostEntity(self, entopts)
  }


  // Entity access: `client.ImageUpload().list()` / `client.ImageUpload().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  ImageUpload(entopts) {
    const self = this
    return new ImageUploadEntity(self, entopts)
  }


  // Entity access: `client.Member().list()` / `client.Member().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  Member(entopts) {
    const self = this
    return new MemberEntity(self, entopts)
  }


  // Entity access: `client.MembershipTier().list()` / `client.MembershipTier().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  MembershipTier(entopts) {
    const self = this
    return new MembershipTierEntity(self, entopts)
  }


  // Entity access: `client.OrganizationAdmin().list()` / `client.OrganizationAdmin().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  OrganizationAdmin(entopts) {
    const self = this
    return new OrganizationAdminEntity(self, entopts)
  }


  // Entity access: `client.OrganizationCalendar().list()` / `client.OrganizationCalendar().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  OrganizationCalendar(entopts) {
    const self = this
    return new OrganizationCalendarEntity(self, entopts)
  }


  // Entity access: `client.OrganizationEvent().list()` / `client.OrganizationEvent().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  OrganizationEvent(entopts) {
    const self = this
    return new OrganizationEventEntity(self, entopts)
  }


  // Entity access: `client.OrganizationEventTransfer().list()` / `client.OrganizationEventTransfer().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  OrganizationEventTransfer(entopts) {
    const self = this
    return new OrganizationEventTransferEntity(self, entopts)
  }


  // Entity access: `client.Place().list()` / `client.Place().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  Place(entopts) {
    const self = this
    return new PlaceEntity(self, entopts)
  }


  // Entity access: `client.TicketType().list()` / `client.TicketType().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  TicketType(entopts) {
    const self = this
    return new TicketTypeEntity(self, entopts)
  }


  // Entity access: `client.User().list()` / `client.User().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  User(entopts) {
    const self = this
    return new UserEntity(self, entopts)
  }


  // Entity access: `client.Webhook().list()` / `client.Webhook().load({ id })`.
  // The argument is the entity OPTIONS object (passed to the entity
  // constructor as entopts), not initial entity data.
  Webhook(entopts) {
    const self = this
    return new WebhookEntity(self, entopts)
  }




  static test(testoptsarg, sdkoptsarg) {
    const struct = stdutil.struct
    const setpath = struct.setpath
    const getdef = struct.getdef
    const clone = struct.clone
    const setprop = struct.setprop

    const sdkopts = getdef(clone(sdkoptsarg), {})
    const testopts = getdef(clone(testoptsarg), {})
    setprop(testopts, 'active', true)
    setpath(sdkopts, 'feature.test', testopts)

    const testsdk = new LumaSDK(sdkopts)
    testsdk._mode = 'test'

    return testsdk
  }


  tester(testopts, sdkopts) {
    return LumaSDK.test(testopts, sdkopts)
  }


  toJSON() {
    return { name: 'Luma' }
  }

  toString() {
    return 'Luma ' + this._utility.struct.jsonify(this.toJSON())
  }

  [inspect.custom]() {
    return this.toString()
  }

}




const SDK = LumaSDK


module.exports = {
  stdutil,
  config,
  sekreto,


  BaseFeature,
  LumaEntityBase,

  LumaSDK,
  SDK,
}

