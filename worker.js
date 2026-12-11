var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// ../../node_modules/.pnpm/hono@4.6.14/node_modules/hono/dist/utils/body.js
var parseBody = /* @__PURE__ */ __name(async (request, options = /* @__PURE__ */ Object.create(null)) => {
  const { all = false, dot = false } = options;
  const headers = request instanceof HonoRequest ? request.raw.headers : request.headers;
  const contentType = headers.get("Content-Type");
  if (contentType?.startsWith("multipart/form-data") || contentType?.startsWith("application/x-www-form-urlencoded")) {
    return parseFormData(request, { all, dot });
  }
  return {};
}, "parseBody");
async function parseFormData(request, options) {
  const formData = await request.formData();
  if (formData) {
    return convertFormDataToBodyData(formData, options);
  }
  return {};
}
__name(parseFormData, "parseFormData");
function convertFormDataToBodyData(formData, options) {
  const form = /* @__PURE__ */ Object.create(null);
  formData.forEach((value, key) => {
    const shouldParseAllValues = options.all || key.endsWith("[]");
    if (!shouldParseAllValues) {
      form[key] = value;
    } else {
      handleParsingAllValues(form, key, value);
    }
  });
  if (options.dot) {
    Object.entries(form).forEach(([key, value]) => {
      const shouldParseDotValues = key.includes(".");
      if (shouldParseDotValues) {
        handleParsingNestedValues(form, key, value);
        delete form[key];
      }
    });
  }
  return form;
}
__name(convertFormDataToBodyData, "convertFormDataToBodyData");
var handleParsingAllValues = /* @__PURE__ */ __name((form, key, value) => {
  if (form[key] !== void 0) {
    if (Array.isArray(form[key])) {
      ;
      form[key].push(value);
    } else {
      form[key] = [form[key], value];
    }
  } else {
    form[key] = value;
  }
}, "handleParsingAllValues");
var handleParsingNestedValues = /* @__PURE__ */ __name((form, key, value) => {
  let nestedForm = form;
  const keys = key.split(".");
  keys.forEach((key2, index) => {
    if (index === keys.length - 1) {
      nestedForm[key2] = value;
    } else {
      if (!nestedForm[key2] || typeof nestedForm[key2] !== "object" || Array.isArray(nestedForm[key2]) || nestedForm[key2] instanceof File) {
        nestedForm[key2] = /* @__PURE__ */ Object.create(null);
      }
      nestedForm = nestedForm[key2];
    }
  });
}, "handleParsingNestedValues");

// ../../node_modules/.pnpm/hono@4.6.14/node_modules/hono/dist/utils/url.js
var splitPath = /* @__PURE__ */ __name((path) => {
  const paths = path.split("/");
  if (paths[0] === "") {
    paths.shift();
  }
  return paths;
}, "splitPath");
var splitRoutingPath = /* @__PURE__ */ __name((routePath) => {
  const { groups, path } = extractGroupsFromPath(routePath);
  const paths = splitPath(path);
  return replaceGroupMarks(paths, groups);
}, "splitRoutingPath");
var extractGroupsFromPath = /* @__PURE__ */ __name((path) => {
  const groups = [];
  path = path.replace(/\{[^}]+\}/g, (match, index) => {
    const mark = `@${index}`;
    groups.push([mark, match]);
    return mark;
  });
  return { groups, path };
}, "extractGroupsFromPath");
var replaceGroupMarks = /* @__PURE__ */ __name((paths, groups) => {
  for (let i = groups.length - 1; i >= 0; i--) {
    const [mark] = groups[i];
    for (let j = paths.length - 1; j >= 0; j--) {
      if (paths[j].includes(mark)) {
        paths[j] = paths[j].replace(mark, groups[i][1]);
        break;
      }
    }
  }
  return paths;
}, "replaceGroupMarks");
var patternCache = {};
var getPattern = /* @__PURE__ */ __name((label) => {
  if (label === "*") {
    return "*";
  }
  const match = label.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
  if (match) {
    if (!patternCache[label]) {
      if (match[2]) {
        patternCache[label] = [label, match[1], new RegExp("^" + match[2] + "$")];
      } else {
        patternCache[label] = [label, match[1], true];
      }
    }
    return patternCache[label];
  }
  return null;
}, "getPattern");
var tryDecode = /* @__PURE__ */ __name((str, decoder) => {
  try {
    return decoder(str);
  } catch {
    return str.replace(/(?:%[0-9A-Fa-f]{2})+/g, (match) => {
      try {
        return decoder(match);
      } catch {
        return match;
      }
    });
  }
}, "tryDecode");
var tryDecodeURI = /* @__PURE__ */ __name((str) => tryDecode(str, decodeURI), "tryDecodeURI");
var getPath = /* @__PURE__ */ __name((request) => {
  const url = request.url;
  const start = url.indexOf("/", 8);
  let i = start;
  for (; i < url.length; i++) {
    const charCode = url.charCodeAt(i);
    if (charCode === 37) {
      const queryIndex = url.indexOf("?", i);
      const path = url.slice(start, queryIndex === -1 ? void 0 : queryIndex);
      return tryDecodeURI(path.includes("%25") ? path.replace(/%25/g, "%2525") : path);
    } else if (charCode === 63) {
      break;
    }
  }
  return url.slice(start, i);
}, "getPath");
var getPathNoStrict = /* @__PURE__ */ __name((request) => {
  const result = getPath(request);
  return result.length > 1 && result.at(-1) === "/" ? result.slice(0, -1) : result;
}, "getPathNoStrict");
var mergePath = /* @__PURE__ */ __name((...paths) => {
  let p = "";
  let endsWithSlash = false;
  for (let path of paths) {
    if (p.at(-1) === "/") {
      p = p.slice(0, -1);
      endsWithSlash = true;
    }
    if (path[0] !== "/") {
      path = `/${path}`;
    }
    if (path === "/" && endsWithSlash) {
      p = `${p}/`;
    } else if (path !== "/") {
      p = `${p}${path}`;
    }
    if (path === "/" && p === "") {
      p = "/";
    }
  }
  return p;
}, "mergePath");
var checkOptionalParameter = /* @__PURE__ */ __name((path) => {
  if (!path.match(/\:.+\?$/)) {
    return null;
  }
  const segments = path.split("/");
  const results = [];
  let basePath = "";
  segments.forEach((segment) => {
    if (segment !== "" && !/\:/.test(segment)) {
      basePath += "/" + segment;
    } else if (/\:/.test(segment)) {
      if (/\?/.test(segment)) {
        if (results.length === 0 && basePath === "") {
          results.push("/");
        } else {
          results.push(basePath);
        }
        const optionalSegment = segment.replace("?", "");
        basePath += "/" + optionalSegment;
        results.push(basePath);
      } else {
        basePath += "/" + segment;
      }
    }
  });
  return results.filter((v, i, a) => a.indexOf(v) === i);
}, "checkOptionalParameter");
var _decodeURI = /* @__PURE__ */ __name((value) => {
  if (!/[%+]/.test(value)) {
    return value;
  }
  if (value.indexOf("+") !== -1) {
    value = value.replace(/\+/g, " ");
  }
  return value.indexOf("%") !== -1 ? decodeURIComponent_(value) : value;
}, "_decodeURI");
var _getQueryParam = /* @__PURE__ */ __name((url, key, multiple) => {
  let encoded;
  if (!multiple && key && !/[%+]/.test(key)) {
    let keyIndex2 = url.indexOf(`?${key}`, 8);
    if (keyIndex2 === -1) {
      keyIndex2 = url.indexOf(`&${key}`, 8);
    }
    while (keyIndex2 !== -1) {
      const trailingKeyCode = url.charCodeAt(keyIndex2 + key.length + 1);
      if (trailingKeyCode === 61) {
        const valueIndex = keyIndex2 + key.length + 2;
        const endIndex = url.indexOf("&", valueIndex);
        return _decodeURI(url.slice(valueIndex, endIndex === -1 ? void 0 : endIndex));
      } else if (trailingKeyCode == 38 || isNaN(trailingKeyCode)) {
        return "";
      }
      keyIndex2 = url.indexOf(`&${key}`, keyIndex2 + 1);
    }
    encoded = /[%+]/.test(url);
    if (!encoded) {
      return void 0;
    }
  }
  const results = {};
  encoded ??= /[%+]/.test(url);
  let keyIndex = url.indexOf("?", 8);
  while (keyIndex !== -1) {
    const nextKeyIndex = url.indexOf("&", keyIndex + 1);
    let valueIndex = url.indexOf("=", keyIndex);
    if (valueIndex > nextKeyIndex && nextKeyIndex !== -1) {
      valueIndex = -1;
    }
    let name = url.slice(
      keyIndex + 1,
      valueIndex === -1 ? nextKeyIndex === -1 ? void 0 : nextKeyIndex : valueIndex
    );
    if (encoded) {
      name = _decodeURI(name);
    }
    keyIndex = nextKeyIndex;
    if (name === "") {
      continue;
    }
    let value;
    if (valueIndex === -1) {
      value = "";
    } else {
      value = url.slice(valueIndex + 1, nextKeyIndex === -1 ? void 0 : nextKeyIndex);
      if (encoded) {
        value = _decodeURI(value);
      }
    }
    if (multiple) {
      if (!(results[name] && Array.isArray(results[name]))) {
        results[name] = [];
      }
      ;
      results[name].push(value);
    } else {
      results[name] ??= value;
    }
  }
  return key ? results[key] : results;
}, "_getQueryParam");
var getQueryParam = _getQueryParam;
var getQueryParams = /* @__PURE__ */ __name((url, key) => {
  return _getQueryParam(url, key, true);
}, "getQueryParams");
var decodeURIComponent_ = decodeURIComponent;

// ../../node_modules/.pnpm/hono@4.6.14/node_modules/hono/dist/request.js
var tryDecodeURIComponent = /* @__PURE__ */ __name((str) => tryDecode(str, decodeURIComponent_), "tryDecodeURIComponent");
var HonoRequest = class {
  static {
    __name(this, "HonoRequest");
  }
  raw;
  #validatedData;
  #matchResult;
  routeIndex = 0;
  path;
  bodyCache = {};
  constructor(request, path = "/", matchResult = [[]]) {
    this.raw = request;
    this.path = path;
    this.#matchResult = matchResult;
    this.#validatedData = {};
  }
  param(key) {
    return key ? this.#getDecodedParam(key) : this.#getAllDecodedParams();
  }
  #getDecodedParam(key) {
    const paramKey = this.#matchResult[0][this.routeIndex][1][key];
    const param = this.#getParamValue(paramKey);
    return param ? /\%/.test(param) ? tryDecodeURIComponent(param) : param : void 0;
  }
  #getAllDecodedParams() {
    const decoded = {};
    const keys = Object.keys(this.#matchResult[0][this.routeIndex][1]);
    for (const key of keys) {
      const value = this.#getParamValue(this.#matchResult[0][this.routeIndex][1][key]);
      if (value && typeof value === "string") {
        decoded[key] = /\%/.test(value) ? tryDecodeURIComponent(value) : value;
      }
    }
    return decoded;
  }
  #getParamValue(paramKey) {
    return this.#matchResult[1] ? this.#matchResult[1][paramKey] : paramKey;
  }
  query(key) {
    return getQueryParam(this.url, key);
  }
  queries(key) {
    return getQueryParams(this.url, key);
  }
  header(name) {
    if (name) {
      return this.raw.headers.get(name.toLowerCase()) ?? void 0;
    }
    const headerData = {};
    this.raw.headers.forEach((value, key) => {
      headerData[key] = value;
    });
    return headerData;
  }
  async parseBody(options) {
    return this.bodyCache.parsedBody ??= await parseBody(this, options);
  }
  #cachedBody = /* @__PURE__ */ __name((key) => {
    const { bodyCache, raw: raw2 } = this;
    const cachedBody = bodyCache[key];
    if (cachedBody) {
      return cachedBody;
    }
    const anyCachedKey = Object.keys(bodyCache)[0];
    if (anyCachedKey) {
      return bodyCache[anyCachedKey].then((body) => {
        if (anyCachedKey === "json") {
          body = JSON.stringify(body);
        }
        return new Response(body)[key]();
      });
    }
    return bodyCache[key] = raw2[key]();
  }, "#cachedBody");
  json() {
    return this.#cachedBody("json");
  }
  text() {
    return this.#cachedBody("text");
  }
  arrayBuffer() {
    return this.#cachedBody("arrayBuffer");
  }
  blob() {
    return this.#cachedBody("blob");
  }
  formData() {
    return this.#cachedBody("formData");
  }
  addValidatedData(target, data) {
    this.#validatedData[target] = data;
  }
  valid(target) {
    return this.#validatedData[target];
  }
  get url() {
    return this.raw.url;
  }
  get method() {
    return this.raw.method;
  }
  get matchedRoutes() {
    return this.#matchResult[0].map(([[, route]]) => route);
  }
  get routePath() {
    return this.#matchResult[0].map(([[, route]]) => route)[this.routeIndex].path;
  }
};

// ../../node_modules/.pnpm/hono@4.6.14/node_modules/hono/dist/utils/html.js
var HtmlEscapedCallbackPhase = {
  Stringify: 1,
  BeforeStream: 2,
  Stream: 3
};
var raw = /* @__PURE__ */ __name((value, callbacks) => {
  const escapedString = new String(value);
  escapedString.isEscaped = true;
  escapedString.callbacks = callbacks;
  return escapedString;
}, "raw");
var resolveCallback = /* @__PURE__ */ __name(async (str, phase, preserveCallbacks, context, buffer) => {
  if (typeof str === "object" && !(str instanceof String)) {
    if (!(str instanceof Promise)) {
      str = str.toString();
    }
    if (str instanceof Promise) {
      str = await str;
    }
  }
  const callbacks = str.callbacks;
  if (!callbacks?.length) {
    return Promise.resolve(str);
  }
  if (buffer) {
    buffer[0] += str;
  } else {
    buffer = [str];
  }
  const resStr = Promise.all(callbacks.map((c) => c({ phase, buffer, context }))).then(
    (res) => Promise.all(
      res.filter(Boolean).map((str2) => resolveCallback(str2, phase, false, context, buffer))
    ).then(() => buffer[0])
  );
  if (preserveCallbacks) {
    return raw(await resStr, callbacks);
  } else {
    return resStr;
  }
}, "resolveCallback");

// ../../node_modules/.pnpm/hono@4.6.14/node_modules/hono/dist/context.js
var TEXT_PLAIN = "text/plain; charset=UTF-8";
var setHeaders = /* @__PURE__ */ __name((headers, map = {}) => {
  for (const key of Object.keys(map)) {
    headers.set(key, map[key]);
  }
  return headers;
}, "setHeaders");
var Context = class {
  static {
    __name(this, "Context");
  }
  #rawRequest;
  #req;
  env = {};
  #var;
  finalized = false;
  error;
  #status = 200;
  #executionCtx;
  #headers;
  #preparedHeaders;
  #res;
  #isFresh = true;
  #layout;
  #renderer;
  #notFoundHandler;
  #matchResult;
  #path;
  constructor(req, options) {
    this.#rawRequest = req;
    if (options) {
      this.#executionCtx = options.executionCtx;
      this.env = options.env;
      this.#notFoundHandler = options.notFoundHandler;
      this.#path = options.path;
      this.#matchResult = options.matchResult;
    }
  }
  get req() {
    this.#req ??= new HonoRequest(this.#rawRequest, this.#path, this.#matchResult);
    return this.#req;
  }
  get event() {
    if (this.#executionCtx && "respondWith" in this.#executionCtx) {
      return this.#executionCtx;
    } else {
      throw Error("This context has no FetchEvent");
    }
  }
  get executionCtx() {
    if (this.#executionCtx) {
      return this.#executionCtx;
    } else {
      throw Error("This context has no ExecutionContext");
    }
  }
  get res() {
    this.#isFresh = false;
    return this.#res ||= new Response("404 Not Found", { status: 404 });
  }
  set res(_res) {
    this.#isFresh = false;
    if (this.#res && _res) {
      try {
        for (const [k, v] of this.#res.headers.entries()) {
          if (k === "content-type") {
            continue;
          }
          if (k === "set-cookie") {
            const cookies = this.#res.headers.getSetCookie();
            _res.headers.delete("set-cookie");
            for (const cookie of cookies) {
              _res.headers.append("set-cookie", cookie);
            }
          } else {
            _res.headers.set(k, v);
          }
        }
      } catch (e) {
        if (e instanceof TypeError && e.message.includes("immutable")) {
          this.res = new Response(_res.body, {
            headers: _res.headers,
            status: _res.status
          });
          return;
        } else {
          throw e;
        }
      }
    }
    this.#res = _res;
    this.finalized = true;
  }
  render = /* @__PURE__ */ __name((...args) => {
    this.#renderer ??= (content) => this.html(content);
    return this.#renderer(...args);
  }, "render");
  setLayout = /* @__PURE__ */ __name((layout) => this.#layout = layout, "setLayout");
  getLayout = /* @__PURE__ */ __name(() => this.#layout, "getLayout");
  setRenderer = /* @__PURE__ */ __name((renderer) => {
    this.#renderer = renderer;
  }, "setRenderer");
  header = /* @__PURE__ */ __name((name, value, options) => {
    if (value === void 0) {
      if (this.#headers) {
        this.#headers.delete(name);
      } else if (this.#preparedHeaders) {
        delete this.#preparedHeaders[name.toLocaleLowerCase()];
      }
      if (this.finalized) {
        this.res.headers.delete(name);
      }
      return;
    }
    if (options?.append) {
      if (!this.#headers) {
        this.#isFresh = false;
        this.#headers = new Headers(this.#preparedHeaders);
        this.#preparedHeaders = {};
      }
      this.#headers.append(name, value);
    } else {
      if (this.#headers) {
        this.#headers.set(name, value);
      } else {
        this.#preparedHeaders ??= {};
        this.#preparedHeaders[name.toLowerCase()] = value;
      }
    }
    if (this.finalized) {
      if (options?.append) {
        this.res.headers.append(name, value);
      } else {
        this.res.headers.set(name, value);
      }
    }
  }, "header");
  status = /* @__PURE__ */ __name((status) => {
    this.#isFresh = false;
    this.#status = status;
  }, "status");
  set = /* @__PURE__ */ __name((key, value) => {
    this.#var ??= /* @__PURE__ */ new Map();
    this.#var.set(key, value);
  }, "set");
  get = /* @__PURE__ */ __name((key) => {
    return this.#var ? this.#var.get(key) : void 0;
  }, "get");
  get var() {
    if (!this.#var) {
      return {};
    }
    return Object.fromEntries(this.#var);
  }
  #newResponse(data, arg, headers) {
    if (this.#isFresh && !headers && !arg && this.#status === 200) {
      return new Response(data, {
        headers: this.#preparedHeaders
      });
    }
    if (arg && typeof arg !== "number") {
      const header = new Headers(arg.headers);
      if (this.#headers) {
        this.#headers.forEach((v, k) => {
          if (k === "set-cookie") {
            header.append(k, v);
          } else {
            header.set(k, v);
          }
        });
      }
      const headers2 = setHeaders(header, this.#preparedHeaders);
      return new Response(data, {
        headers: headers2,
        status: arg.status ?? this.#status
      });
    }
    const status = typeof arg === "number" ? arg : this.#status;
    this.#preparedHeaders ??= {};
    this.#headers ??= new Headers();
    setHeaders(this.#headers, this.#preparedHeaders);
    if (this.#res) {
      this.#res.headers.forEach((v, k) => {
        if (k === "set-cookie") {
          this.#headers?.append(k, v);
        } else {
          this.#headers?.set(k, v);
        }
      });
      setHeaders(this.#headers, this.#preparedHeaders);
    }
    headers ??= {};
    for (const [k, v] of Object.entries(headers)) {
      if (typeof v === "string") {
        this.#headers.set(k, v);
      } else {
        this.#headers.delete(k);
        for (const v2 of v) {
          this.#headers.append(k, v2);
        }
      }
    }
    return new Response(data, {
      status,
      headers: this.#headers
    });
  }
  newResponse = /* @__PURE__ */ __name((...args) => this.#newResponse(...args), "newResponse");
  body = /* @__PURE__ */ __name((data, arg, headers) => {
    return typeof arg === "number" ? this.#newResponse(data, arg, headers) : this.#newResponse(data, arg);
  }, "body");
  text = /* @__PURE__ */ __name((text, arg, headers) => {
    if (!this.#preparedHeaders) {
      if (this.#isFresh && !headers && !arg) {
        return new Response(text);
      }
      this.#preparedHeaders = {};
    }
    this.#preparedHeaders["content-type"] = TEXT_PLAIN;
    return typeof arg === "number" ? this.#newResponse(text, arg, headers) : this.#newResponse(text, arg);
  }, "text");
  json = /* @__PURE__ */ __name((object, arg, headers) => {
    const body = JSON.stringify(object);
    this.#preparedHeaders ??= {};
    this.#preparedHeaders["content-type"] = "application/json";
    return typeof arg === "number" ? this.#newResponse(body, arg, headers) : this.#newResponse(body, arg);
  }, "json");
  html = /* @__PURE__ */ __name((html, arg, headers) => {
    this.#preparedHeaders ??= {};
    this.#preparedHeaders["content-type"] = "text/html; charset=UTF-8";
    if (typeof html === "object") {
      return resolveCallback(html, HtmlEscapedCallbackPhase.Stringify, false, {}).then((html2) => {
        return typeof arg === "number" ? this.#newResponse(html2, arg, headers) : this.#newResponse(html2, arg);
      });
    }
    return typeof arg === "number" ? this.#newResponse(html, arg, headers) : this.#newResponse(html, arg);
  }, "html");
  redirect = /* @__PURE__ */ __name((location, status) => {
    this.#headers ??= new Headers();
    this.#headers.set("Location", String(location));
    return this.newResponse(null, status ?? 302);
  }, "redirect");
  notFound = /* @__PURE__ */ __name(() => {
    this.#notFoundHandler ??= () => new Response();
    return this.#notFoundHandler(this);
  }, "notFound");
};

// ../../node_modules/.pnpm/hono@4.6.14/node_modules/hono/dist/compose.js
var compose = /* @__PURE__ */ __name((middleware, onError, onNotFound) => {
  return (context, next) => {
    let index = -1;
    const isContext = context instanceof Context;
    return dispatch(0);
    async function dispatch(i) {
      if (i <= index) {
        throw new Error("next() called multiple times");
      }
      index = i;
      let res;
      let isError = false;
      let handler;
      if (middleware[i]) {
        handler = middleware[i][0][0];
        if (isContext) {
          context.req.routeIndex = i;
        }
      } else {
        handler = i === middleware.length && next || void 0;
      }
      if (!handler) {
        if (isContext && context.finalized === false && onNotFound) {
          res = await onNotFound(context);
        }
      } else {
        try {
          res = await handler(context, () => {
            return dispatch(i + 1);
          });
        } catch (err) {
          if (err instanceof Error && isContext && onError) {
            context.error = err;
            res = await onError(err, context);
            isError = true;
          } else {
            throw err;
          }
        }
      }
      if (res && (context.finalized === false || isError)) {
        context.res = res;
      }
      return context;
    }
    __name(dispatch, "dispatch");
  };
}, "compose");

// ../../node_modules/.pnpm/hono@4.6.14/node_modules/hono/dist/router.js
var METHOD_NAME_ALL = "ALL";
var METHOD_NAME_ALL_LOWERCASE = "all";
var METHODS = ["get", "post", "put", "delete", "options", "patch"];
var MESSAGE_MATCHER_IS_ALREADY_BUILT = "Can not add a route since the matcher is already built.";
var UnsupportedPathError = class extends Error {
  static {
    __name(this, "UnsupportedPathError");
  }
};

// ../../node_modules/.pnpm/hono@4.6.14/node_modules/hono/dist/hono-base.js
var COMPOSED_HANDLER = /* @__PURE__ */ Symbol("composedHandler");
var notFoundHandler = /* @__PURE__ */ __name((c) => {
  return c.text("404 Not Found", 404);
}, "notFoundHandler");
var errorHandler = /* @__PURE__ */ __name((err, c) => {
  if ("getResponse" in err) {
    return err.getResponse();
  }
  console.error(err);
  return c.text("Internal Server Error", 500);
}, "errorHandler");
var Hono = class {
  static {
    __name(this, "Hono");
  }
  get;
  post;
  put;
  delete;
  options;
  patch;
  all;
  on;
  use;
  router;
  getPath;
  _basePath = "/";
  #path = "/";
  routes = [];
  constructor(options = {}) {
    const allMethods = [...METHODS, METHOD_NAME_ALL_LOWERCASE];
    allMethods.forEach((method) => {
      this[method] = (args1, ...args) => {
        if (typeof args1 === "string") {
          this.#path = args1;
        } else {
          this.#addRoute(method, this.#path, args1);
        }
        args.forEach((handler) => {
          this.#addRoute(method, this.#path, handler);
        });
        return this;
      };
    });
    this.on = (method, path, ...handlers) => {
      for (const p of [path].flat()) {
        this.#path = p;
        for (const m of [method].flat()) {
          handlers.map((handler) => {
            this.#addRoute(m.toUpperCase(), this.#path, handler);
          });
        }
      }
      return this;
    };
    this.use = (arg1, ...handlers) => {
      if (typeof arg1 === "string") {
        this.#path = arg1;
      } else {
        this.#path = "*";
        handlers.unshift(arg1);
      }
      handlers.forEach((handler) => {
        this.#addRoute(METHOD_NAME_ALL, this.#path, handler);
      });
      return this;
    };
    const strict = options.strict ?? true;
    delete options.strict;
    Object.assign(this, options);
    this.getPath = strict ? options.getPath ?? getPath : getPathNoStrict;
  }
  #clone() {
    const clone2 = new Hono({
      router: this.router,
      getPath: this.getPath
    });
    clone2.routes = this.routes;
    return clone2;
  }
  #notFoundHandler = notFoundHandler;
  errorHandler = errorHandler;
  route(path, app) {
    const subApp = this.basePath(path);
    app.routes.map((r) => {
      let handler;
      if (app.errorHandler === errorHandler) {
        handler = r.handler;
      } else {
        handler = /* @__PURE__ */ __name(async (c, next) => (await compose([], app.errorHandler)(c, () => r.handler(c, next))).res, "handler");
        handler[COMPOSED_HANDLER] = r.handler;
      }
      subApp.#addRoute(r.method, r.path, handler);
    });
    return this;
  }
  basePath(path) {
    const subApp = this.#clone();
    subApp._basePath = mergePath(this._basePath, path);
    return subApp;
  }
  onError = /* @__PURE__ */ __name((handler) => {
    this.errorHandler = handler;
    return this;
  }, "onError");
  notFound = /* @__PURE__ */ __name((handler) => {
    this.#notFoundHandler = handler;
    return this;
  }, "notFound");
  mount(path, applicationHandler, options) {
    let replaceRequest;
    let optionHandler;
    if (options) {
      if (typeof options === "function") {
        optionHandler = options;
      } else {
        optionHandler = options.optionHandler;
        replaceRequest = options.replaceRequest;
      }
    }
    const getOptions = optionHandler ? (c) => {
      const options2 = optionHandler(c);
      return Array.isArray(options2) ? options2 : [options2];
    } : (c) => {
      let executionContext = void 0;
      try {
        executionContext = c.executionCtx;
      } catch {
      }
      return [c.env, executionContext];
    };
    replaceRequest ||= (() => {
      const mergedPath = mergePath(this._basePath, path);
      const pathPrefixLength = mergedPath === "/" ? 0 : mergedPath.length;
      return (request) => {
        const url = new URL(request.url);
        url.pathname = url.pathname.slice(pathPrefixLength) || "/";
        return new Request(url, request);
      };
    })();
    const handler = /* @__PURE__ */ __name(async (c, next) => {
      const res = await applicationHandler(replaceRequest(c.req.raw), ...getOptions(c));
      if (res) {
        return res;
      }
      await next();
    }, "handler");
    this.#addRoute(METHOD_NAME_ALL, mergePath(path, "*"), handler);
    return this;
  }
  #addRoute(method, path, handler) {
    method = method.toUpperCase();
    path = mergePath(this._basePath, path);
    const r = { path, method, handler };
    this.router.add(method, path, [handler, r]);
    this.routes.push(r);
  }
  #handleError(err, c) {
    if (err instanceof Error) {
      return this.errorHandler(err, c);
    }
    throw err;
  }
  #dispatch(request, executionCtx, env, method) {
    if (method === "HEAD") {
      return (async () => new Response(null, await this.#dispatch(request, executionCtx, env, "GET")))();
    }
    const path = this.getPath(request, { env });
    const matchResult = this.router.match(method, path);
    const c = new Context(request, {
      path,
      matchResult,
      env,
      executionCtx,
      notFoundHandler: this.#notFoundHandler
    });
    if (matchResult[0].length === 1) {
      let res;
      try {
        res = matchResult[0][0][0][0](c, async () => {
          c.res = await this.#notFoundHandler(c);
        });
      } catch (err) {
        return this.#handleError(err, c);
      }
      return res instanceof Promise ? res.then(
        (resolved) => resolved || (c.finalized ? c.res : this.#notFoundHandler(c))
      ).catch((err) => this.#handleError(err, c)) : res ?? this.#notFoundHandler(c);
    }
    const composed = compose(matchResult[0], this.errorHandler, this.#notFoundHandler);
    return (async () => {
      try {
        const context = await composed(c);
        if (!context.finalized) {
          throw new Error(
            "Context is not finalized. Did you forget to return a Response object or `await next()`?"
          );
        }
        return context.res;
      } catch (err) {
        return this.#handleError(err, c);
      }
    })();
  }
  fetch = /* @__PURE__ */ __name((request, ...rest) => {
    return this.#dispatch(request, rest[1], rest[0], request.method);
  }, "fetch");
  request = /* @__PURE__ */ __name((input, requestInit, Env, executionCtx) => {
    if (input instanceof Request) {
      return this.fetch(requestInit ? new Request(input, requestInit) : input, Env, executionCtx);
    }
    input = input.toString();
    return this.fetch(
      new Request(
        /^https?:\/\//.test(input) ? input : `http://localhost${mergePath("/", input)}`,
        requestInit
      ),
      Env,
      executionCtx
    );
  }, "request");
  fire = /* @__PURE__ */ __name(() => {
    addEventListener("fetch", (event) => {
      event.respondWith(this.#dispatch(event.request, event, void 0, event.request.method));
    });
  }, "fire");
};

// ../../node_modules/.pnpm/hono@4.6.14/node_modules/hono/dist/router/reg-exp-router/node.js
var LABEL_REG_EXP_STR = "[^/]+";
var ONLY_WILDCARD_REG_EXP_STR = ".*";
var TAIL_WILDCARD_REG_EXP_STR = "(?:|/.*)";
var PATH_ERROR = /* @__PURE__ */ Symbol();
var regExpMetaChars = new Set(".\\+*[^]$()");
function compareKey(a, b) {
  if (a.length === 1) {
    return b.length === 1 ? a < b ? -1 : 1 : -1;
  }
  if (b.length === 1) {
    return 1;
  }
  if (a === ONLY_WILDCARD_REG_EXP_STR || a === TAIL_WILDCARD_REG_EXP_STR) {
    return 1;
  } else if (b === ONLY_WILDCARD_REG_EXP_STR || b === TAIL_WILDCARD_REG_EXP_STR) {
    return -1;
  }
  if (a === LABEL_REG_EXP_STR) {
    return 1;
  } else if (b === LABEL_REG_EXP_STR) {
    return -1;
  }
  return a.length === b.length ? a < b ? -1 : 1 : b.length - a.length;
}
__name(compareKey, "compareKey");
var Node = class {
  static {
    __name(this, "Node");
  }
  #index;
  #varIndex;
  #children = /* @__PURE__ */ Object.create(null);
  insert(tokens, index, paramMap, context, pathErrorCheckOnly) {
    if (tokens.length === 0) {
      if (this.#index !== void 0) {
        throw PATH_ERROR;
      }
      if (pathErrorCheckOnly) {
        return;
      }
      this.#index = index;
      return;
    }
    const [token, ...restTokens] = tokens;
    const pattern = token === "*" ? restTokens.length === 0 ? ["", "", ONLY_WILDCARD_REG_EXP_STR] : ["", "", LABEL_REG_EXP_STR] : token === "/*" ? ["", "", TAIL_WILDCARD_REG_EXP_STR] : token.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
    let node;
    if (pattern) {
      const name = pattern[1];
      let regexpStr = pattern[2] || LABEL_REG_EXP_STR;
      if (name && pattern[2]) {
        regexpStr = regexpStr.replace(/^\((?!\?:)(?=[^)]+\)$)/, "(?:");
        if (/\((?!\?:)/.test(regexpStr)) {
          throw PATH_ERROR;
        }
      }
      node = this.#children[regexpStr];
      if (!node) {
        if (Object.keys(this.#children).some(
          (k) => k !== ONLY_WILDCARD_REG_EXP_STR && k !== TAIL_WILDCARD_REG_EXP_STR
        )) {
          throw PATH_ERROR;
        }
        if (pathErrorCheckOnly) {
          return;
        }
        node = this.#children[regexpStr] = new Node();
        if (name !== "") {
          node.#varIndex = context.varIndex++;
        }
      }
      if (!pathErrorCheckOnly && name !== "") {
        paramMap.push([name, node.#varIndex]);
      }
    } else {
      node = this.#children[token];
      if (!node) {
        if (Object.keys(this.#children).some(
          (k) => k.length > 1 && k !== ONLY_WILDCARD_REG_EXP_STR && k !== TAIL_WILDCARD_REG_EXP_STR
        )) {
          throw PATH_ERROR;
        }
        if (pathErrorCheckOnly) {
          return;
        }
        node = this.#children[token] = new Node();
      }
    }
    node.insert(restTokens, index, paramMap, context, pathErrorCheckOnly);
  }
  buildRegExpStr() {
    const childKeys = Object.keys(this.#children).sort(compareKey);
    const strList = childKeys.map((k) => {
      const c = this.#children[k];
      return (typeof c.#varIndex === "number" ? `(${k})@${c.#varIndex}` : regExpMetaChars.has(k) ? `\\${k}` : k) + c.buildRegExpStr();
    });
    if (typeof this.#index === "number") {
      strList.unshift(`#${this.#index}`);
    }
    if (strList.length === 0) {
      return "";
    }
    if (strList.length === 1) {
      return strList[0];
    }
    return "(?:" + strList.join("|") + ")";
  }
};

// ../../node_modules/.pnpm/hono@4.6.14/node_modules/hono/dist/router/reg-exp-router/trie.js
var Trie = class {
  static {
    __name(this, "Trie");
  }
  #context = { varIndex: 0 };
  #root = new Node();
  insert(path, index, pathErrorCheckOnly) {
    const paramAssoc = [];
    const groups = [];
    for (let i = 0; ; ) {
      let replaced = false;
      path = path.replace(/\{[^}]+\}/g, (m) => {
        const mark = `@\\${i}`;
        groups[i] = [mark, m];
        i++;
        replaced = true;
        return mark;
      });
      if (!replaced) {
        break;
      }
    }
    const tokens = path.match(/(?::[^\/]+)|(?:\/\*$)|./g) || [];
    for (let i = groups.length - 1; i >= 0; i--) {
      const [mark] = groups[i];
      for (let j = tokens.length - 1; j >= 0; j--) {
        if (tokens[j].indexOf(mark) !== -1) {
          tokens[j] = tokens[j].replace(mark, groups[i][1]);
          break;
        }
      }
    }
    this.#root.insert(tokens, index, paramAssoc, this.#context, pathErrorCheckOnly);
    return paramAssoc;
  }
  buildRegExp() {
    let regexp = this.#root.buildRegExpStr();
    if (regexp === "") {
      return [/^$/, [], []];
    }
    let captureIndex = 0;
    const indexReplacementMap = [];
    const paramReplacementMap = [];
    regexp = regexp.replace(/#(\d+)|@(\d+)|\.\*\$/g, (_, handlerIndex, paramIndex) => {
      if (handlerIndex !== void 0) {
        indexReplacementMap[++captureIndex] = Number(handlerIndex);
        return "$()";
      }
      if (paramIndex !== void 0) {
        paramReplacementMap[Number(paramIndex)] = ++captureIndex;
        return "";
      }
      return "";
    });
    return [new RegExp(`^${regexp}`), indexReplacementMap, paramReplacementMap];
  }
};

// ../../node_modules/.pnpm/hono@4.6.14/node_modules/hono/dist/router/reg-exp-router/router.js
var emptyParam = [];
var nullMatcher = [/^$/, [], /* @__PURE__ */ Object.create(null)];
var wildcardRegExpCache = /* @__PURE__ */ Object.create(null);
function buildWildcardRegExp(path) {
  return wildcardRegExpCache[path] ??= new RegExp(
    path === "*" ? "" : `^${path.replace(
      /\/\*$|([.\\+*[^\]$()])/g,
      (_, metaChar) => metaChar ? `\\${metaChar}` : "(?:|/.*)"
    )}$`
  );
}
__name(buildWildcardRegExp, "buildWildcardRegExp");
function clearWildcardRegExpCache() {
  wildcardRegExpCache = /* @__PURE__ */ Object.create(null);
}
__name(clearWildcardRegExpCache, "clearWildcardRegExpCache");
function buildMatcherFromPreprocessedRoutes(routes) {
  const trie = new Trie();
  const handlerData = [];
  if (routes.length === 0) {
    return nullMatcher;
  }
  const routesWithStaticPathFlag = routes.map(
    (route) => [!/\*|\/:/.test(route[0]), ...route]
  ).sort(
    ([isStaticA, pathA], [isStaticB, pathB]) => isStaticA ? 1 : isStaticB ? -1 : pathA.length - pathB.length
  );
  const staticMap = /* @__PURE__ */ Object.create(null);
  for (let i = 0, j = -1, len = routesWithStaticPathFlag.length; i < len; i++) {
    const [pathErrorCheckOnly, path, handlers] = routesWithStaticPathFlag[i];
    if (pathErrorCheckOnly) {
      staticMap[path] = [handlers.map(([h]) => [h, /* @__PURE__ */ Object.create(null)]), emptyParam];
    } else {
      j++;
    }
    let paramAssoc;
    try {
      paramAssoc = trie.insert(path, j, pathErrorCheckOnly);
    } catch (e) {
      throw e === PATH_ERROR ? new UnsupportedPathError(path) : e;
    }
    if (pathErrorCheckOnly) {
      continue;
    }
    handlerData[j] = handlers.map(([h, paramCount]) => {
      const paramIndexMap = /* @__PURE__ */ Object.create(null);
      paramCount -= 1;
      for (; paramCount >= 0; paramCount--) {
        const [key, value] = paramAssoc[paramCount];
        paramIndexMap[key] = value;
      }
      return [h, paramIndexMap];
    });
  }
  const [regexp, indexReplacementMap, paramReplacementMap] = trie.buildRegExp();
  for (let i = 0, len = handlerData.length; i < len; i++) {
    for (let j = 0, len2 = handlerData[i].length; j < len2; j++) {
      const map = handlerData[i][j]?.[1];
      if (!map) {
        continue;
      }
      const keys = Object.keys(map);
      for (let k = 0, len3 = keys.length; k < len3; k++) {
        map[keys[k]] = paramReplacementMap[map[keys[k]]];
      }
    }
  }
  const handlerMap = [];
  for (const i in indexReplacementMap) {
    handlerMap[i] = handlerData[indexReplacementMap[i]];
  }
  return [regexp, handlerMap, staticMap];
}
__name(buildMatcherFromPreprocessedRoutes, "buildMatcherFromPreprocessedRoutes");
function findMiddleware(middleware, path) {
  if (!middleware) {
    return void 0;
  }
  for (const k of Object.keys(middleware).sort((a, b) => b.length - a.length)) {
    if (buildWildcardRegExp(k).test(path)) {
      return [...middleware[k]];
    }
  }
  return void 0;
}
__name(findMiddleware, "findMiddleware");
var RegExpRouter = class {
  static {
    __name(this, "RegExpRouter");
  }
  name = "RegExpRouter";
  #middleware;
  #routes;
  constructor() {
    this.#middleware = { [METHOD_NAME_ALL]: /* @__PURE__ */ Object.create(null) };
    this.#routes = { [METHOD_NAME_ALL]: /* @__PURE__ */ Object.create(null) };
  }
  add(method, path, handler) {
    const middleware = this.#middleware;
    const routes = this.#routes;
    if (!middleware || !routes) {
      throw new Error(MESSAGE_MATCHER_IS_ALREADY_BUILT);
    }
    if (!middleware[method]) {
      ;
      [middleware, routes].forEach((handlerMap) => {
        handlerMap[method] = /* @__PURE__ */ Object.create(null);
        Object.keys(handlerMap[METHOD_NAME_ALL]).forEach((p) => {
          handlerMap[method][p] = [...handlerMap[METHOD_NAME_ALL][p]];
        });
      });
    }
    if (path === "/*") {
      path = "*";
    }
    const paramCount = (path.match(/\/:/g) || []).length;
    if (/\*$/.test(path)) {
      const re = buildWildcardRegExp(path);
      if (method === METHOD_NAME_ALL) {
        Object.keys(middleware).forEach((m) => {
          middleware[m][path] ||= findMiddleware(middleware[m], path) || findMiddleware(middleware[METHOD_NAME_ALL], path) || [];
        });
      } else {
        middleware[method][path] ||= findMiddleware(middleware[method], path) || findMiddleware(middleware[METHOD_NAME_ALL], path) || [];
      }
      Object.keys(middleware).forEach((m) => {
        if (method === METHOD_NAME_ALL || method === m) {
          Object.keys(middleware[m]).forEach((p) => {
            re.test(p) && middleware[m][p].push([handler, paramCount]);
          });
        }
      });
      Object.keys(routes).forEach((m) => {
        if (method === METHOD_NAME_ALL || method === m) {
          Object.keys(routes[m]).forEach(
            (p) => re.test(p) && routes[m][p].push([handler, paramCount])
          );
        }
      });
      return;
    }
    const paths = checkOptionalParameter(path) || [path];
    for (let i = 0, len = paths.length; i < len; i++) {
      const path2 = paths[i];
      Object.keys(routes).forEach((m) => {
        if (method === METHOD_NAME_ALL || method === m) {
          routes[m][path2] ||= [
            ...findMiddleware(middleware[m], path2) || findMiddleware(middleware[METHOD_NAME_ALL], path2) || []
          ];
          routes[m][path2].push([handler, paramCount - len + i + 1]);
        }
      });
    }
  }
  match(method, path) {
    clearWildcardRegExpCache();
    const matchers = this.#buildAllMatchers();
    this.match = (method2, path2) => {
      const matcher = matchers[method2] || matchers[METHOD_NAME_ALL];
      const staticMatch = matcher[2][path2];
      if (staticMatch) {
        return staticMatch;
      }
      const match = path2.match(matcher[0]);
      if (!match) {
        return [[], emptyParam];
      }
      const index = match.indexOf("", 1);
      return [matcher[1][index], match];
    };
    return this.match(method, path);
  }
  #buildAllMatchers() {
    const matchers = /* @__PURE__ */ Object.create(null);
    Object.keys(this.#routes).concat(Object.keys(this.#middleware)).forEach((method) => {
      matchers[method] ||= this.#buildMatcher(method);
    });
    this.#middleware = this.#routes = void 0;
    return matchers;
  }
  #buildMatcher(method) {
    const routes = [];
    let hasOwnRoute = method === METHOD_NAME_ALL;
    [this.#middleware, this.#routes].forEach((r) => {
      const ownRoute = r[method] ? Object.keys(r[method]).map((path) => [path, r[method][path]]) : [];
      if (ownRoute.length !== 0) {
        hasOwnRoute ||= true;
        routes.push(...ownRoute);
      } else if (method !== METHOD_NAME_ALL) {
        routes.push(
          ...Object.keys(r[METHOD_NAME_ALL]).map((path) => [path, r[METHOD_NAME_ALL][path]])
        );
      }
    });
    if (!hasOwnRoute) {
      return null;
    } else {
      return buildMatcherFromPreprocessedRoutes(routes);
    }
  }
};

// ../../node_modules/.pnpm/hono@4.6.14/node_modules/hono/dist/router/smart-router/router.js
var SmartRouter = class {
  static {
    __name(this, "SmartRouter");
  }
  name = "SmartRouter";
  #routers = [];
  #routes = [];
  constructor(init) {
    this.#routers = init.routers;
  }
  add(method, path, handler) {
    if (!this.#routes) {
      throw new Error(MESSAGE_MATCHER_IS_ALREADY_BUILT);
    }
    this.#routes.push([method, path, handler]);
  }
  match(method, path) {
    if (!this.#routes) {
      throw new Error("Fatal error");
    }
    const routers = this.#routers;
    const routes = this.#routes;
    const len = routers.length;
    let i = 0;
    let res;
    for (; i < len; i++) {
      const router = routers[i];
      try {
        for (let i2 = 0, len2 = routes.length; i2 < len2; i2++) {
          router.add(...routes[i2]);
        }
        res = router.match(method, path);
      } catch (e) {
        if (e instanceof UnsupportedPathError) {
          continue;
        }
        throw e;
      }
      this.match = router.match.bind(router);
      this.#routers = [router];
      this.#routes = void 0;
      break;
    }
    if (i === len) {
      throw new Error("Fatal error");
    }
    this.name = `SmartRouter + ${this.activeRouter.name}`;
    return res;
  }
  get activeRouter() {
    if (this.#routes || this.#routers.length !== 1) {
      throw new Error("No active router has been determined yet.");
    }
    return this.#routers[0];
  }
};

// ../../node_modules/.pnpm/hono@4.6.14/node_modules/hono/dist/router/trie-router/node.js
var emptyParams = /* @__PURE__ */ Object.create(null);
var Node2 = class {
  static {
    __name(this, "Node");
  }
  #methods;
  #children;
  #patterns;
  #order = 0;
  #params = emptyParams;
  constructor(method, handler, children) {
    this.#children = children || /* @__PURE__ */ Object.create(null);
    this.#methods = [];
    if (method && handler) {
      const m = /* @__PURE__ */ Object.create(null);
      m[method] = { handler, possibleKeys: [], score: 0 };
      this.#methods = [m];
    }
    this.#patterns = [];
  }
  insert(method, path, handler) {
    this.#order = ++this.#order;
    let curNode = this;
    const parts = splitRoutingPath(path);
    const possibleKeys = [];
    for (let i = 0, len = parts.length; i < len; i++) {
      const p = parts[i];
      if (Object.keys(curNode.#children).includes(p)) {
        curNode = curNode.#children[p];
        const pattern2 = getPattern(p);
        if (pattern2) {
          possibleKeys.push(pattern2[1]);
        }
        continue;
      }
      curNode.#children[p] = new Node2();
      const pattern = getPattern(p);
      if (pattern) {
        curNode.#patterns.push(pattern);
        possibleKeys.push(pattern[1]);
      }
      curNode = curNode.#children[p];
    }
    const m = /* @__PURE__ */ Object.create(null);
    const handlerSet = {
      handler,
      possibleKeys: possibleKeys.filter((v, i, a) => a.indexOf(v) === i),
      score: this.#order
    };
    m[method] = handlerSet;
    curNode.#methods.push(m);
    return curNode;
  }
  #getHandlerSets(node, method, nodeParams, params) {
    const handlerSets = [];
    for (let i = 0, len = node.#methods.length; i < len; i++) {
      const m = node.#methods[i];
      const handlerSet = m[method] || m[METHOD_NAME_ALL];
      const processedSet = {};
      if (handlerSet !== void 0) {
        handlerSet.params = /* @__PURE__ */ Object.create(null);
        handlerSets.push(handlerSet);
        if (nodeParams !== emptyParams || params && params !== emptyParams) {
          for (let i2 = 0, len2 = handlerSet.possibleKeys.length; i2 < len2; i2++) {
            const key = handlerSet.possibleKeys[i2];
            const processed = processedSet[handlerSet.score];
            handlerSet.params[key] = params?.[key] && !processed ? params[key] : nodeParams[key] ?? params?.[key];
            processedSet[handlerSet.score] = true;
          }
        }
      }
    }
    return handlerSets;
  }
  search(method, path) {
    const handlerSets = [];
    this.#params = emptyParams;
    const curNode = this;
    let curNodes = [curNode];
    const parts = splitPath(path);
    for (let i = 0, len = parts.length; i < len; i++) {
      const part = parts[i];
      const isLast = i === len - 1;
      const tempNodes = [];
      for (let j = 0, len2 = curNodes.length; j < len2; j++) {
        const node = curNodes[j];
        const nextNode = node.#children[part];
        if (nextNode) {
          nextNode.#params = node.#params;
          if (isLast) {
            if (nextNode.#children["*"]) {
              handlerSets.push(
                ...this.#getHandlerSets(nextNode.#children["*"], method, node.#params)
              );
            }
            handlerSets.push(...this.#getHandlerSets(nextNode, method, node.#params));
          } else {
            tempNodes.push(nextNode);
          }
        }
        for (let k = 0, len3 = node.#patterns.length; k < len3; k++) {
          const pattern = node.#patterns[k];
          const params = node.#params === emptyParams ? {} : { ...node.#params };
          if (pattern === "*") {
            const astNode = node.#children["*"];
            if (astNode) {
              handlerSets.push(...this.#getHandlerSets(astNode, method, node.#params));
              tempNodes.push(astNode);
            }
            continue;
          }
          if (part === "") {
            continue;
          }
          const [key, name, matcher] = pattern;
          const child = node.#children[key];
          const restPathString = parts.slice(i).join("/");
          if (matcher instanceof RegExp && matcher.test(restPathString)) {
            params[name] = restPathString;
            handlerSets.push(...this.#getHandlerSets(child, method, node.#params, params));
            continue;
          }
          if (matcher === true || matcher.test(part)) {
            params[name] = part;
            if (isLast) {
              handlerSets.push(...this.#getHandlerSets(child, method, params, node.#params));
              if (child.#children["*"]) {
                handlerSets.push(
                  ...this.#getHandlerSets(child.#children["*"], method, params, node.#params)
                );
              }
            } else {
              child.#params = params;
              tempNodes.push(child);
            }
          }
        }
      }
      curNodes = tempNodes;
    }
    if (handlerSets.length > 1) {
      handlerSets.sort((a, b) => {
        return a.score - b.score;
      });
    }
    return [handlerSets.map(({ handler, params }) => [handler, params])];
  }
};

// ../../node_modules/.pnpm/hono@4.6.14/node_modules/hono/dist/router/trie-router/router.js
var TrieRouter = class {
  static {
    __name(this, "TrieRouter");
  }
  name = "TrieRouter";
  #node;
  constructor() {
    this.#node = new Node2();
  }
  add(method, path, handler) {
    const results = checkOptionalParameter(path);
    if (results) {
      for (let i = 0, len = results.length; i < len; i++) {
        this.#node.insert(method, results[i], handler);
      }
      return;
    }
    this.#node.insert(method, path, handler);
  }
  match(method, path) {
    return this.#node.search(method, path);
  }
};

// ../../node_modules/.pnpm/hono@4.6.14/node_modules/hono/dist/hono.js
var Hono2 = class extends Hono {
  static {
    __name(this, "Hono");
  }
  constructor(options = {}) {
    super(options);
    this.router = options.router ?? new SmartRouter({
      routers: [new RegExpRouter(), new TrieRouter()]
    });
  }
};

// ../../node_modules/.pnpm/hono@4.6.14/node_modules/hono/dist/middleware/cors/index.js
var cors = /* @__PURE__ */ __name((options) => {
  const defaults = {
    origin: "*",
    allowMethods: ["GET", "HEAD", "PUT", "POST", "DELETE", "PATCH"],
    allowHeaders: [],
    exposeHeaders: []
  };
  const opts = {
    ...defaults,
    ...options
  };
  const findAllowOrigin = ((optsOrigin) => {
    if (typeof optsOrigin === "string") {
      if (optsOrigin === "*") {
        return () => optsOrigin;
      } else {
        return (origin) => optsOrigin === origin ? origin : null;
      }
    } else if (typeof optsOrigin === "function") {
      return optsOrigin;
    } else {
      return (origin) => optsOrigin.includes(origin) ? origin : null;
    }
  })(opts.origin);
  return /* @__PURE__ */ __name(async function cors2(c, next) {
    function set(key, value) {
      c.res.headers.set(key, value);
    }
    __name(set, "set");
    const allowOrigin = findAllowOrigin(c.req.header("origin") || "", c);
    if (allowOrigin) {
      set("Access-Control-Allow-Origin", allowOrigin);
    }
    if (opts.origin !== "*") {
      const existingVary = c.req.header("Vary");
      if (existingVary) {
        set("Vary", existingVary);
      } else {
        set("Vary", "Origin");
      }
    }
    if (opts.credentials) {
      set("Access-Control-Allow-Credentials", "true");
    }
    if (opts.exposeHeaders?.length) {
      set("Access-Control-Expose-Headers", opts.exposeHeaders.join(","));
    }
    if (c.req.method === "OPTIONS") {
      if (opts.maxAge != null) {
        set("Access-Control-Max-Age", opts.maxAge.toString());
      }
      if (opts.allowMethods?.length) {
        set("Access-Control-Allow-Methods", opts.allowMethods.join(","));
      }
      let headers = opts.allowHeaders;
      if (!headers?.length) {
        const requestHeaders = c.req.header("Access-Control-Request-Headers");
        if (requestHeaders) {
          headers = requestHeaders.split(/\s*,\s*/);
        }
      }
      if (headers?.length) {
        set("Access-Control-Allow-Headers", headers.join(","));
        c.res.headers.append("Vary", "Access-Control-Request-Headers");
      }
      c.res.headers.delete("Content-Length");
      c.res.headers.delete("Content-Type");
      return new Response(null, {
        headers: c.res.headers,
        status: 204,
        statusText: "No Content"
      });
    }
    await next();
  }, "cors2");
}, "cors");

// ../../node_modules/.pnpm/zod@3.24.1/node_modules/zod/lib/index.mjs
var util;
(function(util2) {
  util2.assertEqual = (val) => val;
  function assertIs(_arg) {
  }
  __name(assertIs, "assertIs");
  util2.assertIs = assertIs;
  function assertNever(_x) {
    throw new Error();
  }
  __name(assertNever, "assertNever");
  util2.assertNever = assertNever;
  util2.arrayToEnum = (items) => {
    const obj = {};
    for (const item of items) {
      obj[item] = item;
    }
    return obj;
  };
  util2.getValidEnumValues = (obj) => {
    const validKeys = util2.objectKeys(obj).filter((k) => typeof obj[obj[k]] !== "number");
    const filtered = {};
    for (const k of validKeys) {
      filtered[k] = obj[k];
    }
    return util2.objectValues(filtered);
  };
  util2.objectValues = (obj) => {
    return util2.objectKeys(obj).map(function(e) {
      return obj[e];
    });
  };
  util2.objectKeys = typeof Object.keys === "function" ? (obj) => Object.keys(obj) : (object) => {
    const keys = [];
    for (const key in object) {
      if (Object.prototype.hasOwnProperty.call(object, key)) {
        keys.push(key);
      }
    }
    return keys;
  };
  util2.find = (arr, checker) => {
    for (const item of arr) {
      if (checker(item))
        return item;
    }
    return void 0;
  };
  util2.isInteger = typeof Number.isInteger === "function" ? (val) => Number.isInteger(val) : (val) => typeof val === "number" && isFinite(val) && Math.floor(val) === val;
  function joinValues(array, separator = " | ") {
    return array.map((val) => typeof val === "string" ? `'${val}'` : val).join(separator);
  }
  __name(joinValues, "joinValues");
  util2.joinValues = joinValues;
  util2.jsonStringifyReplacer = (_, value) => {
    if (typeof value === "bigint") {
      return value.toString();
    }
    return value;
  };
})(util || (util = {}));
var objectUtil;
(function(objectUtil2) {
  objectUtil2.mergeShapes = (first, second) => {
    return {
      ...first,
      ...second
      // second overwrites first
    };
  };
})(objectUtil || (objectUtil = {}));
var ZodParsedType = util.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]);
var getParsedType = /* @__PURE__ */ __name((data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return ZodParsedType.undefined;
    case "string":
      return ZodParsedType.string;
    case "number":
      return isNaN(data) ? ZodParsedType.nan : ZodParsedType.number;
    case "boolean":
      return ZodParsedType.boolean;
    case "function":
      return ZodParsedType.function;
    case "bigint":
      return ZodParsedType.bigint;
    case "symbol":
      return ZodParsedType.symbol;
    case "object":
      if (Array.isArray(data)) {
        return ZodParsedType.array;
      }
      if (data === null) {
        return ZodParsedType.null;
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return ZodParsedType.promise;
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return ZodParsedType.map;
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return ZodParsedType.set;
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return ZodParsedType.date;
      }
      return ZodParsedType.object;
    default:
      return ZodParsedType.unknown;
  }
}, "getParsedType");
var ZodIssueCode = util.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
var quotelessJson = /* @__PURE__ */ __name((obj) => {
  const json = JSON.stringify(obj, null, 2);
  return json.replace(/"([^"]+)":/g, "$1:");
}, "quotelessJson");
var ZodError = class _ZodError extends Error {
  static {
    __name(this, "ZodError");
  }
  get errors() {
    return this.issues;
  }
  constructor(issues) {
    super();
    this.issues = [];
    this.addIssue = (sub) => {
      this.issues = [...this.issues, sub];
    };
    this.addIssues = (subs = []) => {
      this.issues = [...this.issues, ...subs];
    };
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    } else {
      this.__proto__ = actualProto;
    }
    this.name = "ZodError";
    this.issues = issues;
  }
  format(_mapper) {
    const mapper = _mapper || function(issue) {
      return issue.message;
    };
    const fieldErrors = { _errors: [] };
    const processError = /* @__PURE__ */ __name((error) => {
      for (const issue of error.issues) {
        if (issue.code === "invalid_union") {
          issue.unionErrors.map(processError);
        } else if (issue.code === "invalid_return_type") {
          processError(issue.returnTypeError);
        } else if (issue.code === "invalid_arguments") {
          processError(issue.argumentsError);
        } else if (issue.path.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < issue.path.length) {
            const el = issue.path[i];
            const terminal = i === issue.path.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    }, "processError");
    processError(this);
    return fieldErrors;
  }
  static assert(value) {
    if (!(value instanceof _ZodError)) {
      throw new Error(`Not a ZodError: ${value}`);
    }
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, util.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(mapper = (issue) => issue.message) {
    const fieldErrors = {};
    const formErrors = [];
    for (const sub of this.issues) {
      if (sub.path.length > 0) {
        fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
        fieldErrors[sub.path[0]].push(mapper(sub));
      } else {
        formErrors.push(mapper(sub));
      }
    }
    return { formErrors, fieldErrors };
  }
  get formErrors() {
    return this.flatten();
  }
};
ZodError.create = (issues) => {
  const error = new ZodError(issues);
  return error;
};
var errorMap = /* @__PURE__ */ __name((issue, _ctx) => {
  let message;
  switch (issue.code) {
    case ZodIssueCode.invalid_type:
      if (issue.received === ZodParsedType.undefined) {
        message = "Required";
      } else {
        message = `Expected ${issue.expected}, received ${issue.received}`;
      }
      break;
    case ZodIssueCode.invalid_literal:
      message = `Invalid literal value, expected ${JSON.stringify(issue.expected, util.jsonStringifyReplacer)}`;
      break;
    case ZodIssueCode.unrecognized_keys:
      message = `Unrecognized key(s) in object: ${util.joinValues(issue.keys, ", ")}`;
      break;
    case ZodIssueCode.invalid_union:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_union_discriminator:
      message = `Invalid discriminator value. Expected ${util.joinValues(issue.options)}`;
      break;
    case ZodIssueCode.invalid_enum_value:
      message = `Invalid enum value. Expected ${util.joinValues(issue.options)}, received '${issue.received}'`;
      break;
    case ZodIssueCode.invalid_arguments:
      message = `Invalid function arguments`;
      break;
    case ZodIssueCode.invalid_return_type:
      message = `Invalid function return type`;
      break;
    case ZodIssueCode.invalid_date:
      message = `Invalid date`;
      break;
    case ZodIssueCode.invalid_string:
      if (typeof issue.validation === "object") {
        if ("includes" in issue.validation) {
          message = `Invalid input: must include "${issue.validation.includes}"`;
          if (typeof issue.validation.position === "number") {
            message = `${message} at one or more positions greater than or equal to ${issue.validation.position}`;
          }
        } else if ("startsWith" in issue.validation) {
          message = `Invalid input: must start with "${issue.validation.startsWith}"`;
        } else if ("endsWith" in issue.validation) {
          message = `Invalid input: must end with "${issue.validation.endsWith}"`;
        } else {
          util.assertNever(issue.validation);
        }
      } else if (issue.validation !== "regex") {
        message = `Invalid ${issue.validation}`;
      } else {
        message = "Invalid";
      }
      break;
    case ZodIssueCode.too_small:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `more than`} ${issue.minimum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `over`} ${issue.minimum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(issue.minimum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.too_big:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `less than`} ${issue.maximum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `under`} ${issue.maximum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "bigint")
        message = `BigInt must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly` : issue.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(issue.maximum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.custom:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_intersection_types:
      message = `Intersection results could not be merged`;
      break;
    case ZodIssueCode.not_multiple_of:
      message = `Number must be a multiple of ${issue.multipleOf}`;
      break;
    case ZodIssueCode.not_finite:
      message = "Number must be finite";
      break;
    default:
      message = _ctx.defaultError;
      util.assertNever(issue);
  }
  return { message };
}, "errorMap");
var overrideErrorMap = errorMap;
function setErrorMap(map) {
  overrideErrorMap = map;
}
__name(setErrorMap, "setErrorMap");
function getErrorMap() {
  return overrideErrorMap;
}
__name(getErrorMap, "getErrorMap");
var makeIssue = /* @__PURE__ */ __name((params) => {
  const { data, path, errorMaps, issueData } = params;
  const fullPath = [...path, ...issueData.path || []];
  const fullIssue = {
    ...issueData,
    path: fullPath
  };
  if (issueData.message !== void 0) {
    return {
      ...issueData,
      path: fullPath,
      message: issueData.message
    };
  }
  let errorMessage = "";
  const maps = errorMaps.filter((m) => !!m).slice().reverse();
  for (const map of maps) {
    errorMessage = map(fullIssue, { data, defaultError: errorMessage }).message;
  }
  return {
    ...issueData,
    path: fullPath,
    message: errorMessage
  };
}, "makeIssue");
var EMPTY_PATH = [];
function addIssueToContext(ctx, issueData) {
  const overrideMap = getErrorMap();
  const issue = makeIssue({
    issueData,
    data: ctx.data,
    path: ctx.path,
    errorMaps: [
      ctx.common.contextualErrorMap,
      // contextual error map is first priority
      ctx.schemaErrorMap,
      // then schema-bound map if available
      overrideMap,
      // then global override map
      overrideMap === errorMap ? void 0 : errorMap
      // then global default map
    ].filter((x) => !!x)
  });
  ctx.common.issues.push(issue);
}
__name(addIssueToContext, "addIssueToContext");
var ParseStatus = class _ParseStatus {
  static {
    __name(this, "ParseStatus");
  }
  constructor() {
    this.value = "valid";
  }
  dirty() {
    if (this.value === "valid")
      this.value = "dirty";
  }
  abort() {
    if (this.value !== "aborted")
      this.value = "aborted";
  }
  static mergeArray(status, results) {
    const arrayValue = [];
    for (const s of results) {
      if (s.status === "aborted")
        return INVALID;
      if (s.status === "dirty")
        status.dirty();
      arrayValue.push(s.value);
    }
    return { status: status.value, value: arrayValue };
  }
  static async mergeObjectAsync(status, pairs) {
    const syncPairs = [];
    for (const pair of pairs) {
      const key = await pair.key;
      const value = await pair.value;
      syncPairs.push({
        key,
        value
      });
    }
    return _ParseStatus.mergeObjectSync(status, syncPairs);
  }
  static mergeObjectSync(status, pairs) {
    const finalObject = {};
    for (const pair of pairs) {
      const { key, value } = pair;
      if (key.status === "aborted")
        return INVALID;
      if (value.status === "aborted")
        return INVALID;
      if (key.status === "dirty")
        status.dirty();
      if (value.status === "dirty")
        status.dirty();
      if (key.value !== "__proto__" && (typeof value.value !== "undefined" || pair.alwaysSet)) {
        finalObject[key.value] = value.value;
      }
    }
    return { status: status.value, value: finalObject };
  }
};
var INVALID = Object.freeze({
  status: "aborted"
});
var DIRTY = /* @__PURE__ */ __name((value) => ({ status: "dirty", value }), "DIRTY");
var OK = /* @__PURE__ */ __name((value) => ({ status: "valid", value }), "OK");
var isAborted = /* @__PURE__ */ __name((x) => x.status === "aborted", "isAborted");
var isDirty = /* @__PURE__ */ __name((x) => x.status === "dirty", "isDirty");
var isValid = /* @__PURE__ */ __name((x) => x.status === "valid", "isValid");
var isAsync = /* @__PURE__ */ __name((x) => typeof Promise !== "undefined" && x instanceof Promise, "isAsync");
function __classPrivateFieldGet(receiver, state, kind, f) {
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
}
__name(__classPrivateFieldGet, "__classPrivateFieldGet");
function __classPrivateFieldSet(receiver, state, value, kind, f) {
  if (kind === "m") throw new TypeError("Private method is not writable");
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value), value;
}
__name(__classPrivateFieldSet, "__classPrivateFieldSet");
var errorUtil;
(function(errorUtil2) {
  errorUtil2.errToObj = (message) => typeof message === "string" ? { message } : message || {};
  errorUtil2.toString = (message) => typeof message === "string" ? message : message === null || message === void 0 ? void 0 : message.message;
})(errorUtil || (errorUtil = {}));
var _ZodEnum_cache;
var _ZodNativeEnum_cache;
var ParseInputLazyPath = class {
  static {
    __name(this, "ParseInputLazyPath");
  }
  constructor(parent, value, path, key) {
    this._cachedPath = [];
    this.parent = parent;
    this.data = value;
    this._path = path;
    this._key = key;
  }
  get path() {
    if (!this._cachedPath.length) {
      if (this._key instanceof Array) {
        this._cachedPath.push(...this._path, ...this._key);
      } else {
        this._cachedPath.push(...this._path, this._key);
      }
    }
    return this._cachedPath;
  }
};
var handleResult = /* @__PURE__ */ __name((ctx, result) => {
  if (isValid(result)) {
    return { success: true, data: result.value };
  } else {
    if (!ctx.common.issues.length) {
      throw new Error("Validation failed but no issues detected.");
    }
    return {
      success: false,
      get error() {
        if (this._error)
          return this._error;
        const error = new ZodError(ctx.common.issues);
        this._error = error;
        return this._error;
      }
    };
  }
}, "handleResult");
function processCreateParams(params) {
  if (!params)
    return {};
  const { errorMap: errorMap2, invalid_type_error, required_error, description } = params;
  if (errorMap2 && (invalid_type_error || required_error)) {
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  }
  if (errorMap2)
    return { errorMap: errorMap2, description };
  const customMap = /* @__PURE__ */ __name((iss, ctx) => {
    var _a, _b;
    const { message } = params;
    if (iss.code === "invalid_enum_value") {
      return { message: message !== null && message !== void 0 ? message : ctx.defaultError };
    }
    if (typeof ctx.data === "undefined") {
      return { message: (_a = message !== null && message !== void 0 ? message : required_error) !== null && _a !== void 0 ? _a : ctx.defaultError };
    }
    if (iss.code !== "invalid_type")
      return { message: ctx.defaultError };
    return { message: (_b = message !== null && message !== void 0 ? message : invalid_type_error) !== null && _b !== void 0 ? _b : ctx.defaultError };
  }, "customMap");
  return { errorMap: customMap, description };
}
__name(processCreateParams, "processCreateParams");
var ZodType = class {
  static {
    __name(this, "ZodType");
  }
  get description() {
    return this._def.description;
  }
  _getType(input) {
    return getParsedType(input.data);
  }
  _getOrReturnCtx(input, ctx) {
    return ctx || {
      common: input.parent.common,
      data: input.data,
      parsedType: getParsedType(input.data),
      schemaErrorMap: this._def.errorMap,
      path: input.path,
      parent: input.parent
    };
  }
  _processInputParams(input) {
    return {
      status: new ParseStatus(),
      ctx: {
        common: input.parent.common,
        data: input.data,
        parsedType: getParsedType(input.data),
        schemaErrorMap: this._def.errorMap,
        path: input.path,
        parent: input.parent
      }
    };
  }
  _parseSync(input) {
    const result = this._parse(input);
    if (isAsync(result)) {
      throw new Error("Synchronous parse encountered promise.");
    }
    return result;
  }
  _parseAsync(input) {
    const result = this._parse(input);
    return Promise.resolve(result);
  }
  parse(data, params) {
    const result = this.safeParse(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  safeParse(data, params) {
    var _a;
    const ctx = {
      common: {
        issues: [],
        async: (_a = params === null || params === void 0 ? void 0 : params.async) !== null && _a !== void 0 ? _a : false,
        contextualErrorMap: params === null || params === void 0 ? void 0 : params.errorMap
      },
      path: (params === null || params === void 0 ? void 0 : params.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const result = this._parseSync({ data, path: ctx.path, parent: ctx });
    return handleResult(ctx, result);
  }
  "~validate"(data) {
    var _a, _b;
    const ctx = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    if (!this["~standard"].async) {
      try {
        const result = this._parseSync({ data, path: [], parent: ctx });
        return isValid(result) ? {
          value: result.value
        } : {
          issues: ctx.common.issues
        };
      } catch (err) {
        if ((_b = (_a = err === null || err === void 0 ? void 0 : err.message) === null || _a === void 0 ? void 0 : _a.toLowerCase()) === null || _b === void 0 ? void 0 : _b.includes("encountered")) {
          this["~standard"].async = true;
        }
        ctx.common = {
          issues: [],
          async: true
        };
      }
    }
    return this._parseAsync({ data, path: [], parent: ctx }).then((result) => isValid(result) ? {
      value: result.value
    } : {
      issues: ctx.common.issues
    });
  }
  async parseAsync(data, params) {
    const result = await this.safeParseAsync(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  async safeParseAsync(data, params) {
    const ctx = {
      common: {
        issues: [],
        contextualErrorMap: params === null || params === void 0 ? void 0 : params.errorMap,
        async: true
      },
      path: (params === null || params === void 0 ? void 0 : params.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const maybeAsyncResult = this._parse({ data, path: ctx.path, parent: ctx });
    const result = await (isAsync(maybeAsyncResult) ? maybeAsyncResult : Promise.resolve(maybeAsyncResult));
    return handleResult(ctx, result);
  }
  refine(check, message) {
    const getIssueProperties = /* @__PURE__ */ __name((val) => {
      if (typeof message === "string" || typeof message === "undefined") {
        return { message };
      } else if (typeof message === "function") {
        return message(val);
      } else {
        return message;
      }
    }, "getIssueProperties");
    return this._refinement((val, ctx) => {
      const result = check(val);
      const setError = /* @__PURE__ */ __name(() => ctx.addIssue({
        code: ZodIssueCode.custom,
        ...getIssueProperties(val)
      }), "setError");
      if (typeof Promise !== "undefined" && result instanceof Promise) {
        return result.then((data) => {
          if (!data) {
            setError();
            return false;
          } else {
            return true;
          }
        });
      }
      if (!result) {
        setError();
        return false;
      } else {
        return true;
      }
    });
  }
  refinement(check, refinementData) {
    return this._refinement((val, ctx) => {
      if (!check(val)) {
        ctx.addIssue(typeof refinementData === "function" ? refinementData(val, ctx) : refinementData);
        return false;
      } else {
        return true;
      }
    });
  }
  _refinement(refinement) {
    return new ZodEffects({
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "refinement", refinement }
    });
  }
  superRefine(refinement) {
    return this._refinement(refinement);
  }
  constructor(def) {
    this.spa = this.safeParseAsync;
    this._def = def;
    this.parse = this.parse.bind(this);
    this.safeParse = this.safeParse.bind(this);
    this.parseAsync = this.parseAsync.bind(this);
    this.safeParseAsync = this.safeParseAsync.bind(this);
    this.spa = this.spa.bind(this);
    this.refine = this.refine.bind(this);
    this.refinement = this.refinement.bind(this);
    this.superRefine = this.superRefine.bind(this);
    this.optional = this.optional.bind(this);
    this.nullable = this.nullable.bind(this);
    this.nullish = this.nullish.bind(this);
    this.array = this.array.bind(this);
    this.promise = this.promise.bind(this);
    this.or = this.or.bind(this);
    this.and = this.and.bind(this);
    this.transform = this.transform.bind(this);
    this.brand = this.brand.bind(this);
    this.default = this.default.bind(this);
    this.catch = this.catch.bind(this);
    this.describe = this.describe.bind(this);
    this.pipe = this.pipe.bind(this);
    this.readonly = this.readonly.bind(this);
    this.isNullable = this.isNullable.bind(this);
    this.isOptional = this.isOptional.bind(this);
    this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: /* @__PURE__ */ __name((data) => this["~validate"](data), "validate")
    };
  }
  optional() {
    return ZodOptional.create(this, this._def);
  }
  nullable() {
    return ZodNullable.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ZodArray.create(this);
  }
  promise() {
    return ZodPromise.create(this, this._def);
  }
  or(option) {
    return ZodUnion.create([this, option], this._def);
  }
  and(incoming) {
    return ZodIntersection.create(this, incoming, this._def);
  }
  transform(transform) {
    return new ZodEffects({
      ...processCreateParams(this._def),
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "transform", transform }
    });
  }
  default(def) {
    const defaultValueFunc = typeof def === "function" ? def : () => def;
    return new ZodDefault({
      ...processCreateParams(this._def),
      innerType: this,
      defaultValue: defaultValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodDefault
    });
  }
  brand() {
    return new ZodBranded({
      typeName: ZodFirstPartyTypeKind.ZodBranded,
      type: this,
      ...processCreateParams(this._def)
    });
  }
  catch(def) {
    const catchValueFunc = typeof def === "function" ? def : () => def;
    return new ZodCatch({
      ...processCreateParams(this._def),
      innerType: this,
      catchValue: catchValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodCatch
    });
  }
  describe(description) {
    const This = this.constructor;
    return new This({
      ...this._def,
      description
    });
  }
  pipe(target) {
    return ZodPipeline.create(this, target);
  }
  readonly() {
    return ZodReadonly.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
};
var cuidRegex = /^c[^\s-]{8,}$/i;
var cuid2Regex = /^[0-9a-z]+$/;
var ulidRegex = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
var uuidRegex = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
var nanoidRegex = /^[a-z0-9_-]{21}$/i;
var jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
var durationRegex = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var emailRegex = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
var _emojiRegex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
var emojiRegex;
var ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv4CidrRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
var ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
var ipv6CidrRegex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64Regex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
var base64urlRegex = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
var dateRegexSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
var dateRegex = new RegExp(`^${dateRegexSource}$`);
function timeRegexSource(args) {
  let regex = `([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d`;
  if (args.precision) {
    regex = `${regex}\\.\\d{${args.precision}}`;
  } else if (args.precision == null) {
    regex = `${regex}(\\.\\d+)?`;
  }
  return regex;
}
__name(timeRegexSource, "timeRegexSource");
function timeRegex(args) {
  return new RegExp(`^${timeRegexSource(args)}$`);
}
__name(timeRegex, "timeRegex");
function datetimeRegex(args) {
  let regex = `${dateRegexSource}T${timeRegexSource(args)}`;
  const opts = [];
  opts.push(args.local ? `Z?` : `Z`);
  if (args.offset)
    opts.push(`([+-]\\d{2}:?\\d{2})`);
  regex = `${regex}(${opts.join("|")})`;
  return new RegExp(`^${regex}$`);
}
__name(datetimeRegex, "datetimeRegex");
function isValidIP(ip, version) {
  if ((version === "v4" || !version) && ipv4Regex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6Regex.test(ip)) {
    return true;
  }
  return false;
}
__name(isValidIP, "isValidIP");
function isValidJWT(jwt, alg) {
  if (!jwtRegex.test(jwt))
    return false;
  try {
    const [header] = jwt.split(".");
    const base64 = header.replace(/-/g, "+").replace(/_/g, "/").padEnd(header.length + (4 - header.length % 4) % 4, "=");
    const decoded = JSON.parse(atob(base64));
    if (typeof decoded !== "object" || decoded === null)
      return false;
    if (!decoded.typ || !decoded.alg)
      return false;
    if (alg && decoded.alg !== alg)
      return false;
    return true;
  } catch (_a) {
    return false;
  }
}
__name(isValidJWT, "isValidJWT");
function isValidCidr(ip, version) {
  if ((version === "v4" || !version) && ipv4CidrRegex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6CidrRegex.test(ip)) {
    return true;
  }
  return false;
}
__name(isValidCidr, "isValidCidr");
var ZodString = class _ZodString extends ZodType {
  static {
    __name(this, "ZodString");
  }
  _parse(input) {
    if (this._def.coerce) {
      input.data = String(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.string) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.string,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.length < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.length > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "length") {
        const tooBig = input.data.length > check.value;
        const tooSmall = input.data.length < check.value;
        if (tooBig || tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          if (tooBig) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_big,
              maximum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          } else if (tooSmall) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_small,
              minimum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          }
          status.dirty();
        }
      } else if (check.kind === "email") {
        if (!emailRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "email",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "emoji") {
        if (!emojiRegex) {
          emojiRegex = new RegExp(_emojiRegex, "u");
        }
        if (!emojiRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "emoji",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "uuid") {
        if (!uuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "uuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "nanoid") {
        if (!nanoidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "nanoid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid") {
        if (!cuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid2") {
        if (!cuid2Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid2",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ulid") {
        if (!ulidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ulid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "url") {
        try {
          new URL(input.data);
        } catch (_a) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "regex") {
        check.regex.lastIndex = 0;
        const testResult = check.regex.test(input.data);
        if (!testResult) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "regex",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "trim") {
        input.data = input.data.trim();
      } else if (check.kind === "includes") {
        if (!input.data.includes(check.value, check.position)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { includes: check.value, position: check.position },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "toLowerCase") {
        input.data = input.data.toLowerCase();
      } else if (check.kind === "toUpperCase") {
        input.data = input.data.toUpperCase();
      } else if (check.kind === "startsWith") {
        if (!input.data.startsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { startsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "endsWith") {
        if (!input.data.endsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { endsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "datetime") {
        const regex = datetimeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "datetime",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "date") {
        const regex = dateRegex;
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "date",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "time") {
        const regex = timeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "time",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "duration") {
        if (!durationRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "duration",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ip") {
        if (!isValidIP(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ip",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "jwt") {
        if (!isValidJWT(input.data, check.alg)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "jwt",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cidr") {
        if (!isValidCidr(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cidr",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64") {
        if (!base64Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64url") {
        if (!base64urlRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _regex(regex, validation, message) {
    return this.refinement((data) => regex.test(data), {
      validation,
      code: ZodIssueCode.invalid_string,
      ...errorUtil.errToObj(message)
    });
  }
  _addCheck(check) {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  email(message) {
    return this._addCheck({ kind: "email", ...errorUtil.errToObj(message) });
  }
  url(message) {
    return this._addCheck({ kind: "url", ...errorUtil.errToObj(message) });
  }
  emoji(message) {
    return this._addCheck({ kind: "emoji", ...errorUtil.errToObj(message) });
  }
  uuid(message) {
    return this._addCheck({ kind: "uuid", ...errorUtil.errToObj(message) });
  }
  nanoid(message) {
    return this._addCheck({ kind: "nanoid", ...errorUtil.errToObj(message) });
  }
  cuid(message) {
    return this._addCheck({ kind: "cuid", ...errorUtil.errToObj(message) });
  }
  cuid2(message) {
    return this._addCheck({ kind: "cuid2", ...errorUtil.errToObj(message) });
  }
  ulid(message) {
    return this._addCheck({ kind: "ulid", ...errorUtil.errToObj(message) });
  }
  base64(message) {
    return this._addCheck({ kind: "base64", ...errorUtil.errToObj(message) });
  }
  base64url(message) {
    return this._addCheck({
      kind: "base64url",
      ...errorUtil.errToObj(message)
    });
  }
  jwt(options) {
    return this._addCheck({ kind: "jwt", ...errorUtil.errToObj(options) });
  }
  ip(options) {
    return this._addCheck({ kind: "ip", ...errorUtil.errToObj(options) });
  }
  cidr(options) {
    return this._addCheck({ kind: "cidr", ...errorUtil.errToObj(options) });
  }
  datetime(options) {
    var _a, _b;
    if (typeof options === "string") {
      return this._addCheck({
        kind: "datetime",
        precision: null,
        offset: false,
        local: false,
        message: options
      });
    }
    return this._addCheck({
      kind: "datetime",
      precision: typeof (options === null || options === void 0 ? void 0 : options.precision) === "undefined" ? null : options === null || options === void 0 ? void 0 : options.precision,
      offset: (_a = options === null || options === void 0 ? void 0 : options.offset) !== null && _a !== void 0 ? _a : false,
      local: (_b = options === null || options === void 0 ? void 0 : options.local) !== null && _b !== void 0 ? _b : false,
      ...errorUtil.errToObj(options === null || options === void 0 ? void 0 : options.message)
    });
  }
  date(message) {
    return this._addCheck({ kind: "date", message });
  }
  time(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "time",
        precision: null,
        message: options
      });
    }
    return this._addCheck({
      kind: "time",
      precision: typeof (options === null || options === void 0 ? void 0 : options.precision) === "undefined" ? null : options === null || options === void 0 ? void 0 : options.precision,
      ...errorUtil.errToObj(options === null || options === void 0 ? void 0 : options.message)
    });
  }
  duration(message) {
    return this._addCheck({ kind: "duration", ...errorUtil.errToObj(message) });
  }
  regex(regex, message) {
    return this._addCheck({
      kind: "regex",
      regex,
      ...errorUtil.errToObj(message)
    });
  }
  includes(value, options) {
    return this._addCheck({
      kind: "includes",
      value,
      position: options === null || options === void 0 ? void 0 : options.position,
      ...errorUtil.errToObj(options === null || options === void 0 ? void 0 : options.message)
    });
  }
  startsWith(value, message) {
    return this._addCheck({
      kind: "startsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  endsWith(value, message) {
    return this._addCheck({
      kind: "endsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  min(minLength, message) {
    return this._addCheck({
      kind: "min",
      value: minLength,
      ...errorUtil.errToObj(message)
    });
  }
  max(maxLength, message) {
    return this._addCheck({
      kind: "max",
      value: maxLength,
      ...errorUtil.errToObj(message)
    });
  }
  length(len, message) {
    return this._addCheck({
      kind: "length",
      value: len,
      ...errorUtil.errToObj(message)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(message) {
    return this.min(1, errorUtil.errToObj(message));
  }
  trim() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((ch) => ch.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((ch) => ch.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((ch) => ch.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((ch) => ch.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((ch) => ch.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((ch) => ch.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((ch) => ch.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((ch) => ch.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((ch) => ch.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((ch) => ch.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((ch) => ch.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((ch) => ch.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((ch) => ch.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((ch) => ch.kind === "base64url");
  }
  get minLength() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxLength() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodString.create = (params) => {
  var _a;
  return new ZodString({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodString,
    coerce: (_a = params === null || params === void 0 ? void 0 : params.coerce) !== null && _a !== void 0 ? _a : false,
    ...processCreateParams(params)
  });
};
function floatSafeRemainder(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / Math.pow(10, decCount);
}
__name(floatSafeRemainder, "floatSafeRemainder");
var ZodNumber = class _ZodNumber extends ZodType {
  static {
    __name(this, "ZodNumber");
  }
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
    this.step = this.multipleOf;
  }
  _parse(input) {
    if (this._def.coerce) {
      input.data = Number(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.number) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.number,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "int") {
        if (!util.isInteger(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: "integer",
            received: "float",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (floatSafeRemainder(input.data, check.value) !== 0) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "finite") {
        if (!Number.isFinite(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_finite,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodNumber({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodNumber({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  int(message) {
    return this._addCheck({
      kind: "int",
      message: errorUtil.toString(message)
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  finite(message) {
    return this._addCheck({
      kind: "finite",
      message: errorUtil.toString(message)
    });
  }
  safe(message) {
    return this._addCheck({
      kind: "min",
      inclusive: true,
      value: Number.MIN_SAFE_INTEGER,
      message: errorUtil.toString(message)
    })._addCheck({
      kind: "max",
      inclusive: true,
      value: Number.MAX_SAFE_INTEGER,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
  get isInt() {
    return !!this._def.checks.find((ch) => ch.kind === "int" || ch.kind === "multipleOf" && util.isInteger(ch.value));
  }
  get isFinite() {
    let max = null, min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "finite" || ch.kind === "int" || ch.kind === "multipleOf") {
        return true;
      } else if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      } else if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return Number.isFinite(min) && Number.isFinite(max);
  }
};
ZodNumber.create = (params) => {
  return new ZodNumber({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodNumber,
    coerce: (params === null || params === void 0 ? void 0 : params.coerce) || false,
    ...processCreateParams(params)
  });
};
var ZodBigInt = class _ZodBigInt extends ZodType {
  static {
    __name(this, "ZodBigInt");
  }
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
  }
  _parse(input) {
    if (this._def.coerce) {
      try {
        input.data = BigInt(input.data);
      } catch (_a) {
        return this._getInvalidInput(input);
      }
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.bigint) {
      return this._getInvalidInput(input);
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            type: "bigint",
            minimum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            type: "bigint",
            maximum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (input.data % check.value !== BigInt(0)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _getInvalidInput(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.bigint,
      received: ctx.parsedType
    });
    return INVALID;
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodBigInt({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodBigInt({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodBigInt.create = (params) => {
  var _a;
  return new ZodBigInt({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodBigInt,
    coerce: (_a = params === null || params === void 0 ? void 0 : params.coerce) !== null && _a !== void 0 ? _a : false,
    ...processCreateParams(params)
  });
};
var ZodBoolean = class extends ZodType {
  static {
    __name(this, "ZodBoolean");
  }
  _parse(input) {
    if (this._def.coerce) {
      input.data = Boolean(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.boolean) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.boolean,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodBoolean.create = (params) => {
  return new ZodBoolean({
    typeName: ZodFirstPartyTypeKind.ZodBoolean,
    coerce: (params === null || params === void 0 ? void 0 : params.coerce) || false,
    ...processCreateParams(params)
  });
};
var ZodDate = class _ZodDate extends ZodType {
  static {
    __name(this, "ZodDate");
  }
  _parse(input) {
    if (this._def.coerce) {
      input.data = new Date(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.date) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.date,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    if (isNaN(input.data.getTime())) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_date
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.getTime() < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            message: check.message,
            inclusive: true,
            exact: false,
            minimum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.getTime() > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            message: check.message,
            inclusive: true,
            exact: false,
            maximum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return {
      status: status.value,
      value: new Date(input.data.getTime())
    };
  }
  _addCheck(check) {
    return new _ZodDate({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  min(minDate, message) {
    return this._addCheck({
      kind: "min",
      value: minDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  max(maxDate, message) {
    return this._addCheck({
      kind: "max",
      value: maxDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  get minDate() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min != null ? new Date(min) : null;
  }
  get maxDate() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max != null ? new Date(max) : null;
  }
};
ZodDate.create = (params) => {
  return new ZodDate({
    checks: [],
    coerce: (params === null || params === void 0 ? void 0 : params.coerce) || false,
    typeName: ZodFirstPartyTypeKind.ZodDate,
    ...processCreateParams(params)
  });
};
var ZodSymbol = class extends ZodType {
  static {
    __name(this, "ZodSymbol");
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.symbol) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.symbol,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodSymbol.create = (params) => {
  return new ZodSymbol({
    typeName: ZodFirstPartyTypeKind.ZodSymbol,
    ...processCreateParams(params)
  });
};
var ZodUndefined = class extends ZodType {
  static {
    __name(this, "ZodUndefined");
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.undefined,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodUndefined.create = (params) => {
  return new ZodUndefined({
    typeName: ZodFirstPartyTypeKind.ZodUndefined,
    ...processCreateParams(params)
  });
};
var ZodNull = class extends ZodType {
  static {
    __name(this, "ZodNull");
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.null) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.null,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodNull.create = (params) => {
  return new ZodNull({
    typeName: ZodFirstPartyTypeKind.ZodNull,
    ...processCreateParams(params)
  });
};
var ZodAny = class extends ZodType {
  static {
    __name(this, "ZodAny");
  }
  constructor() {
    super(...arguments);
    this._any = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodAny.create = (params) => {
  return new ZodAny({
    typeName: ZodFirstPartyTypeKind.ZodAny,
    ...processCreateParams(params)
  });
};
var ZodUnknown = class extends ZodType {
  static {
    __name(this, "ZodUnknown");
  }
  constructor() {
    super(...arguments);
    this._unknown = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodUnknown.create = (params) => {
  return new ZodUnknown({
    typeName: ZodFirstPartyTypeKind.ZodUnknown,
    ...processCreateParams(params)
  });
};
var ZodNever = class extends ZodType {
  static {
    __name(this, "ZodNever");
  }
  _parse(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.never,
      received: ctx.parsedType
    });
    return INVALID;
  }
};
ZodNever.create = (params) => {
  return new ZodNever({
    typeName: ZodFirstPartyTypeKind.ZodNever,
    ...processCreateParams(params)
  });
};
var ZodVoid = class extends ZodType {
  static {
    __name(this, "ZodVoid");
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.void,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodVoid.create = (params) => {
  return new ZodVoid({
    typeName: ZodFirstPartyTypeKind.ZodVoid,
    ...processCreateParams(params)
  });
};
var ZodArray = class _ZodArray extends ZodType {
  static {
    __name(this, "ZodArray");
  }
  _parse(input) {
    const { ctx, status } = this._processInputParams(input);
    const def = this._def;
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (def.exactLength !== null) {
      const tooBig = ctx.data.length > def.exactLength.value;
      const tooSmall = ctx.data.length < def.exactLength.value;
      if (tooBig || tooSmall) {
        addIssueToContext(ctx, {
          code: tooBig ? ZodIssueCode.too_big : ZodIssueCode.too_small,
          minimum: tooSmall ? def.exactLength.value : void 0,
          maximum: tooBig ? def.exactLength.value : void 0,
          type: "array",
          inclusive: true,
          exact: true,
          message: def.exactLength.message
        });
        status.dirty();
      }
    }
    if (def.minLength !== null) {
      if (ctx.data.length < def.minLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.minLength.message
        });
        status.dirty();
      }
    }
    if (def.maxLength !== null) {
      if (ctx.data.length > def.maxLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.maxLength.message
        });
        status.dirty();
      }
    }
    if (ctx.common.async) {
      return Promise.all([...ctx.data].map((item, i) => {
        return def.type._parseAsync(new ParseInputLazyPath(ctx, item, ctx.path, i));
      })).then((result2) => {
        return ParseStatus.mergeArray(status, result2);
      });
    }
    const result = [...ctx.data].map((item, i) => {
      return def.type._parseSync(new ParseInputLazyPath(ctx, item, ctx.path, i));
    });
    return ParseStatus.mergeArray(status, result);
  }
  get element() {
    return this._def.type;
  }
  min(minLength, message) {
    return new _ZodArray({
      ...this._def,
      minLength: { value: minLength, message: errorUtil.toString(message) }
    });
  }
  max(maxLength, message) {
    return new _ZodArray({
      ...this._def,
      maxLength: { value: maxLength, message: errorUtil.toString(message) }
    });
  }
  length(len, message) {
    return new _ZodArray({
      ...this._def,
      exactLength: { value: len, message: errorUtil.toString(message) }
    });
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodArray.create = (schema, params) => {
  return new ZodArray({
    type: schema,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: ZodFirstPartyTypeKind.ZodArray,
    ...processCreateParams(params)
  });
};
function deepPartialify(schema) {
  if (schema instanceof ZodObject) {
    const newShape = {};
    for (const key in schema.shape) {
      const fieldSchema = schema.shape[key];
      newShape[key] = ZodOptional.create(deepPartialify(fieldSchema));
    }
    return new ZodObject({
      ...schema._def,
      shape: /* @__PURE__ */ __name(() => newShape, "shape")
    });
  } else if (schema instanceof ZodArray) {
    return new ZodArray({
      ...schema._def,
      type: deepPartialify(schema.element)
    });
  } else if (schema instanceof ZodOptional) {
    return ZodOptional.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodNullable) {
    return ZodNullable.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodTuple) {
    return ZodTuple.create(schema.items.map((item) => deepPartialify(item)));
  } else {
    return schema;
  }
}
__name(deepPartialify, "deepPartialify");
var ZodObject = class _ZodObject extends ZodType {
  static {
    __name(this, "ZodObject");
  }
  constructor() {
    super(...arguments);
    this._cached = null;
    this.nonstrict = this.passthrough;
    this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const shape = this._def.shape();
    const keys = util.objectKeys(shape);
    return this._cached = { shape, keys };
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.object) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const { status, ctx } = this._processInputParams(input);
    const { shape, keys: shapeKeys } = this._getCached();
    const extraKeys = [];
    if (!(this._def.catchall instanceof ZodNever && this._def.unknownKeys === "strip")) {
      for (const key in ctx.data) {
        if (!shapeKeys.includes(key)) {
          extraKeys.push(key);
        }
      }
    }
    const pairs = [];
    for (const key of shapeKeys) {
      const keyValidator = shape[key];
      const value = ctx.data[key];
      pairs.push({
        key: { status: "valid", value: key },
        value: keyValidator._parse(new ParseInputLazyPath(ctx, value, ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (this._def.catchall instanceof ZodNever) {
      const unknownKeys = this._def.unknownKeys;
      if (unknownKeys === "passthrough") {
        for (const key of extraKeys) {
          pairs.push({
            key: { status: "valid", value: key },
            value: { status: "valid", value: ctx.data[key] }
          });
        }
      } else if (unknownKeys === "strict") {
        if (extraKeys.length > 0) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.unrecognized_keys,
            keys: extraKeys
          });
          status.dirty();
        }
      } else if (unknownKeys === "strip") ;
      else {
        throw new Error(`Internal ZodObject error: invalid unknownKeys value.`);
      }
    } else {
      const catchall = this._def.catchall;
      for (const key of extraKeys) {
        const value = ctx.data[key];
        pairs.push({
          key: { status: "valid", value: key },
          value: catchall._parse(
            new ParseInputLazyPath(ctx, value, ctx.path, key)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: key in ctx.data
        });
      }
    }
    if (ctx.common.async) {
      return Promise.resolve().then(async () => {
        const syncPairs = [];
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          syncPairs.push({
            key,
            value,
            alwaysSet: pair.alwaysSet
          });
        }
        return syncPairs;
      }).then((syncPairs) => {
        return ParseStatus.mergeObjectSync(status, syncPairs);
      });
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get shape() {
    return this._def.shape();
  }
  strict(message) {
    errorUtil.errToObj;
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strict",
      ...message !== void 0 ? {
        errorMap: /* @__PURE__ */ __name((issue, ctx) => {
          var _a, _b, _c, _d;
          const defaultError = (_c = (_b = (_a = this._def).errorMap) === null || _b === void 0 ? void 0 : _b.call(_a, issue, ctx).message) !== null && _c !== void 0 ? _c : ctx.defaultError;
          if (issue.code === "unrecognized_keys")
            return {
              message: (_d = errorUtil.errToObj(message).message) !== null && _d !== void 0 ? _d : defaultError
            };
          return {
            message: defaultError
          };
        }, "errorMap")
      } : {}
    });
  }
  strip() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(augmentation) {
    return new _ZodObject({
      ...this._def,
      shape: /* @__PURE__ */ __name(() => ({
        ...this._def.shape(),
        ...augmentation
      }), "shape")
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(merging) {
    const merged = new _ZodObject({
      unknownKeys: merging._def.unknownKeys,
      catchall: merging._def.catchall,
      shape: /* @__PURE__ */ __name(() => ({
        ...this._def.shape(),
        ...merging._def.shape()
      }), "shape"),
      typeName: ZodFirstPartyTypeKind.ZodObject
    });
    return merged;
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(key, schema) {
    return this.augment({ [key]: schema });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(index) {
    return new _ZodObject({
      ...this._def,
      catchall: index
    });
  }
  pick(mask) {
    const shape = {};
    util.objectKeys(mask).forEach((key) => {
      if (mask[key] && this.shape[key]) {
        shape[key] = this.shape[key];
      }
    });
    return new _ZodObject({
      ...this._def,
      shape: /* @__PURE__ */ __name(() => shape, "shape")
    });
  }
  omit(mask) {
    const shape = {};
    util.objectKeys(this.shape).forEach((key) => {
      if (!mask[key]) {
        shape[key] = this.shape[key];
      }
    });
    return new _ZodObject({
      ...this._def,
      shape: /* @__PURE__ */ __name(() => shape, "shape")
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return deepPartialify(this);
  }
  partial(mask) {
    const newShape = {};
    util.objectKeys(this.shape).forEach((key) => {
      const fieldSchema = this.shape[key];
      if (mask && !mask[key]) {
        newShape[key] = fieldSchema;
      } else {
        newShape[key] = fieldSchema.optional();
      }
    });
    return new _ZodObject({
      ...this._def,
      shape: /* @__PURE__ */ __name(() => newShape, "shape")
    });
  }
  required(mask) {
    const newShape = {};
    util.objectKeys(this.shape).forEach((key) => {
      if (mask && !mask[key]) {
        newShape[key] = this.shape[key];
      } else {
        const fieldSchema = this.shape[key];
        let newField = fieldSchema;
        while (newField instanceof ZodOptional) {
          newField = newField._def.innerType;
        }
        newShape[key] = newField;
      }
    });
    return new _ZodObject({
      ...this._def,
      shape: /* @__PURE__ */ __name(() => newShape, "shape")
    });
  }
  keyof() {
    return createZodEnum(util.objectKeys(this.shape));
  }
};
ZodObject.create = (shape, params) => {
  return new ZodObject({
    shape: /* @__PURE__ */ __name(() => shape, "shape"),
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.strictCreate = (shape, params) => {
  return new ZodObject({
    shape: /* @__PURE__ */ __name(() => shape, "shape"),
    unknownKeys: "strict",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.lazycreate = (shape, params) => {
  return new ZodObject({
    shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
var ZodUnion = class extends ZodType {
  static {
    __name(this, "ZodUnion");
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const options = this._def.options;
    function handleResults(results) {
      for (const result of results) {
        if (result.result.status === "valid") {
          return result.result;
        }
      }
      for (const result of results) {
        if (result.result.status === "dirty") {
          ctx.common.issues.push(...result.ctx.common.issues);
          return result.result;
        }
      }
      const unionErrors = results.map((result) => new ZodError(result.ctx.common.issues));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
    __name(handleResults, "handleResults");
    if (ctx.common.async) {
      return Promise.all(options.map(async (option) => {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await option._parseAsync({
            data: ctx.data,
            path: ctx.path,
            parent: childCtx
          }),
          ctx: childCtx
        };
      })).then(handleResults);
    } else {
      let dirty = void 0;
      const issues = [];
      for (const option of options) {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        const result = option._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: childCtx
        });
        if (result.status === "valid") {
          return result;
        } else if (result.status === "dirty" && !dirty) {
          dirty = { result, ctx: childCtx };
        }
        if (childCtx.common.issues.length) {
          issues.push(childCtx.common.issues);
        }
      }
      if (dirty) {
        ctx.common.issues.push(...dirty.ctx.common.issues);
        return dirty.result;
      }
      const unionErrors = issues.map((issues2) => new ZodError(issues2));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
  }
  get options() {
    return this._def.options;
  }
};
ZodUnion.create = (types, params) => {
  return new ZodUnion({
    options: types,
    typeName: ZodFirstPartyTypeKind.ZodUnion,
    ...processCreateParams(params)
  });
};
var getDiscriminator = /* @__PURE__ */ __name((type) => {
  if (type instanceof ZodLazy) {
    return getDiscriminator(type.schema);
  } else if (type instanceof ZodEffects) {
    return getDiscriminator(type.innerType());
  } else if (type instanceof ZodLiteral) {
    return [type.value];
  } else if (type instanceof ZodEnum) {
    return type.options;
  } else if (type instanceof ZodNativeEnum) {
    return util.objectValues(type.enum);
  } else if (type instanceof ZodDefault) {
    return getDiscriminator(type._def.innerType);
  } else if (type instanceof ZodUndefined) {
    return [void 0];
  } else if (type instanceof ZodNull) {
    return [null];
  } else if (type instanceof ZodOptional) {
    return [void 0, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodNullable) {
    return [null, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodBranded) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodReadonly) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodCatch) {
    return getDiscriminator(type._def.innerType);
  } else {
    return [];
  }
}, "getDiscriminator");
var ZodDiscriminatedUnion = class _ZodDiscriminatedUnion extends ZodType {
  static {
    __name(this, "ZodDiscriminatedUnion");
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const discriminator = this.discriminator;
    const discriminatorValue = ctx.data[discriminator];
    const option = this.optionsMap.get(discriminatorValue);
    if (!option) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union_discriminator,
        options: Array.from(this.optionsMap.keys()),
        path: [discriminator]
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return option._parseAsync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    } else {
      return option._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    }
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(discriminator, options, params) {
    const optionsMap = /* @__PURE__ */ new Map();
    for (const type of options) {
      const discriminatorValues = getDiscriminator(type.shape[discriminator]);
      if (!discriminatorValues.length) {
        throw new Error(`A discriminator value for key \`${discriminator}\` could not be extracted from all schema options`);
      }
      for (const value of discriminatorValues) {
        if (optionsMap.has(value)) {
          throw new Error(`Discriminator property ${String(discriminator)} has duplicate value ${String(value)}`);
        }
        optionsMap.set(value, type);
      }
    }
    return new _ZodDiscriminatedUnion({
      typeName: ZodFirstPartyTypeKind.ZodDiscriminatedUnion,
      discriminator,
      options,
      optionsMap,
      ...processCreateParams(params)
    });
  }
};
function mergeValues(a, b) {
  const aType = getParsedType(a);
  const bType = getParsedType(b);
  if (a === b) {
    return { valid: true, data: a };
  } else if (aType === ZodParsedType.object && bType === ZodParsedType.object) {
    const bKeys = util.objectKeys(b);
    const sharedKeys = util.objectKeys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  } else if (aType === ZodParsedType.array && bType === ZodParsedType.array) {
    if (a.length !== b.length) {
      return { valid: false };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  } else if (aType === ZodParsedType.date && bType === ZodParsedType.date && +a === +b) {
    return { valid: true, data: a };
  } else {
    return { valid: false };
  }
}
__name(mergeValues, "mergeValues");
var ZodIntersection = class extends ZodType {
  static {
    __name(this, "ZodIntersection");
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const handleParsed = /* @__PURE__ */ __name((parsedLeft, parsedRight) => {
      if (isAborted(parsedLeft) || isAborted(parsedRight)) {
        return INVALID;
      }
      const merged = mergeValues(parsedLeft.value, parsedRight.value);
      if (!merged.valid) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.invalid_intersection_types
        });
        return INVALID;
      }
      if (isDirty(parsedLeft) || isDirty(parsedRight)) {
        status.dirty();
      }
      return { status: status.value, value: merged.data };
    }, "handleParsed");
    if (ctx.common.async) {
      return Promise.all([
        this._def.left._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        }),
        this._def.right._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        })
      ]).then(([left, right]) => handleParsed(left, right));
    } else {
      return handleParsed(this._def.left._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }), this._def.right._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }));
    }
  }
};
ZodIntersection.create = (left, right, params) => {
  return new ZodIntersection({
    left,
    right,
    typeName: ZodFirstPartyTypeKind.ZodIntersection,
    ...processCreateParams(params)
  });
};
var ZodTuple = class _ZodTuple extends ZodType {
  static {
    __name(this, "ZodTuple");
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (ctx.data.length < this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_small,
        minimum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      return INVALID;
    }
    const rest = this._def.rest;
    if (!rest && ctx.data.length > this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_big,
        maximum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      status.dirty();
    }
    const items = [...ctx.data].map((item, itemIndex) => {
      const schema = this._def.items[itemIndex] || this._def.rest;
      if (!schema)
        return null;
      return schema._parse(new ParseInputLazyPath(ctx, item, ctx.path, itemIndex));
    }).filter((x) => !!x);
    if (ctx.common.async) {
      return Promise.all(items).then((results) => {
        return ParseStatus.mergeArray(status, results);
      });
    } else {
      return ParseStatus.mergeArray(status, items);
    }
  }
  get items() {
    return this._def.items;
  }
  rest(rest) {
    return new _ZodTuple({
      ...this._def,
      rest
    });
  }
};
ZodTuple.create = (schemas, params) => {
  if (!Array.isArray(schemas)) {
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  }
  return new ZodTuple({
    items: schemas,
    typeName: ZodFirstPartyTypeKind.ZodTuple,
    rest: null,
    ...processCreateParams(params)
  });
};
var ZodRecord = class _ZodRecord extends ZodType {
  static {
    __name(this, "ZodRecord");
  }
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const pairs = [];
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    for (const key in ctx.data) {
      pairs.push({
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, key)),
        value: valueType._parse(new ParseInputLazyPath(ctx, ctx.data[key], ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (ctx.common.async) {
      return ParseStatus.mergeObjectAsync(status, pairs);
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get element() {
    return this._def.valueType;
  }
  static create(first, second, third) {
    if (second instanceof ZodType) {
      return new _ZodRecord({
        keyType: first,
        valueType: second,
        typeName: ZodFirstPartyTypeKind.ZodRecord,
        ...processCreateParams(third)
      });
    }
    return new _ZodRecord({
      keyType: ZodString.create(),
      valueType: first,
      typeName: ZodFirstPartyTypeKind.ZodRecord,
      ...processCreateParams(second)
    });
  }
};
var ZodMap = class extends ZodType {
  static {
    __name(this, "ZodMap");
  }
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.map) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.map,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    const pairs = [...ctx.data.entries()].map(([key, value], index) => {
      return {
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, [index, "key"])),
        value: valueType._parse(new ParseInputLazyPath(ctx, value, ctx.path, [index, "value"]))
      };
    });
    if (ctx.common.async) {
      const finalMap = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          if (key.status === "aborted" || value.status === "aborted") {
            return INVALID;
          }
          if (key.status === "dirty" || value.status === "dirty") {
            status.dirty();
          }
          finalMap.set(key.value, value.value);
        }
        return { status: status.value, value: finalMap };
      });
    } else {
      const finalMap = /* @__PURE__ */ new Map();
      for (const pair of pairs) {
        const key = pair.key;
        const value = pair.value;
        if (key.status === "aborted" || value.status === "aborted") {
          return INVALID;
        }
        if (key.status === "dirty" || value.status === "dirty") {
          status.dirty();
        }
        finalMap.set(key.value, value.value);
      }
      return { status: status.value, value: finalMap };
    }
  }
};
ZodMap.create = (keyType, valueType, params) => {
  return new ZodMap({
    valueType,
    keyType,
    typeName: ZodFirstPartyTypeKind.ZodMap,
    ...processCreateParams(params)
  });
};
var ZodSet = class _ZodSet extends ZodType {
  static {
    __name(this, "ZodSet");
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.set) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.set,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const def = this._def;
    if (def.minSize !== null) {
      if (ctx.data.size < def.minSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.minSize.message
        });
        status.dirty();
      }
    }
    if (def.maxSize !== null) {
      if (ctx.data.size > def.maxSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.maxSize.message
        });
        status.dirty();
      }
    }
    const valueType = this._def.valueType;
    function finalizeSet(elements2) {
      const parsedSet = /* @__PURE__ */ new Set();
      for (const element of elements2) {
        if (element.status === "aborted")
          return INVALID;
        if (element.status === "dirty")
          status.dirty();
        parsedSet.add(element.value);
      }
      return { status: status.value, value: parsedSet };
    }
    __name(finalizeSet, "finalizeSet");
    const elements = [...ctx.data.values()].map((item, i) => valueType._parse(new ParseInputLazyPath(ctx, item, ctx.path, i)));
    if (ctx.common.async) {
      return Promise.all(elements).then((elements2) => finalizeSet(elements2));
    } else {
      return finalizeSet(elements);
    }
  }
  min(minSize, message) {
    return new _ZodSet({
      ...this._def,
      minSize: { value: minSize, message: errorUtil.toString(message) }
    });
  }
  max(maxSize, message) {
    return new _ZodSet({
      ...this._def,
      maxSize: { value: maxSize, message: errorUtil.toString(message) }
    });
  }
  size(size, message) {
    return this.min(size, message).max(size, message);
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodSet.create = (valueType, params) => {
  return new ZodSet({
    valueType,
    minSize: null,
    maxSize: null,
    typeName: ZodFirstPartyTypeKind.ZodSet,
    ...processCreateParams(params)
  });
};
var ZodFunction = class _ZodFunction extends ZodType {
  static {
    __name(this, "ZodFunction");
  }
  constructor() {
    super(...arguments);
    this.validate = this.implement;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.function) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.function,
        received: ctx.parsedType
      });
      return INVALID;
    }
    function makeArgsIssue(args, error) {
      return makeIssue({
        data: args,
        path: ctx.path,
        errorMaps: [
          ctx.common.contextualErrorMap,
          ctx.schemaErrorMap,
          getErrorMap(),
          errorMap
        ].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_arguments,
          argumentsError: error
        }
      });
    }
    __name(makeArgsIssue, "makeArgsIssue");
    function makeReturnsIssue(returns, error) {
      return makeIssue({
        data: returns,
        path: ctx.path,
        errorMaps: [
          ctx.common.contextualErrorMap,
          ctx.schemaErrorMap,
          getErrorMap(),
          errorMap
        ].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_return_type,
          returnTypeError: error
        }
      });
    }
    __name(makeReturnsIssue, "makeReturnsIssue");
    const params = { errorMap: ctx.common.contextualErrorMap };
    const fn = ctx.data;
    if (this._def.returns instanceof ZodPromise) {
      const me = this;
      return OK(async function(...args) {
        const error = new ZodError([]);
        const parsedArgs = await me._def.args.parseAsync(args, params).catch((e) => {
          error.addIssue(makeArgsIssue(args, e));
          throw error;
        });
        const result = await Reflect.apply(fn, this, parsedArgs);
        const parsedReturns = await me._def.returns._def.type.parseAsync(result, params).catch((e) => {
          error.addIssue(makeReturnsIssue(result, e));
          throw error;
        });
        return parsedReturns;
      });
    } else {
      const me = this;
      return OK(function(...args) {
        const parsedArgs = me._def.args.safeParse(args, params);
        if (!parsedArgs.success) {
          throw new ZodError([makeArgsIssue(args, parsedArgs.error)]);
        }
        const result = Reflect.apply(fn, this, parsedArgs.data);
        const parsedReturns = me._def.returns.safeParse(result, params);
        if (!parsedReturns.success) {
          throw new ZodError([makeReturnsIssue(result, parsedReturns.error)]);
        }
        return parsedReturns.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...items) {
    return new _ZodFunction({
      ...this._def,
      args: ZodTuple.create(items).rest(ZodUnknown.create())
    });
  }
  returns(returnType) {
    return new _ZodFunction({
      ...this._def,
      returns: returnType
    });
  }
  implement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  strictImplement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  static create(args, returns, params) {
    return new _ZodFunction({
      args: args ? args : ZodTuple.create([]).rest(ZodUnknown.create()),
      returns: returns || ZodUnknown.create(),
      typeName: ZodFirstPartyTypeKind.ZodFunction,
      ...processCreateParams(params)
    });
  }
};
var ZodLazy = class extends ZodType {
  static {
    __name(this, "ZodLazy");
  }
  get schema() {
    return this._def.getter();
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const lazySchema = this._def.getter();
    return lazySchema._parse({ data: ctx.data, path: ctx.path, parent: ctx });
  }
};
ZodLazy.create = (getter, params) => {
  return new ZodLazy({
    getter,
    typeName: ZodFirstPartyTypeKind.ZodLazy,
    ...processCreateParams(params)
  });
};
var ZodLiteral = class extends ZodType {
  static {
    __name(this, "ZodLiteral");
  }
  _parse(input) {
    if (input.data !== this._def.value) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_literal,
        expected: this._def.value
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
  get value() {
    return this._def.value;
  }
};
ZodLiteral.create = (value, params) => {
  return new ZodLiteral({
    value,
    typeName: ZodFirstPartyTypeKind.ZodLiteral,
    ...processCreateParams(params)
  });
};
function createZodEnum(values, params) {
  return new ZodEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodEnum,
    ...processCreateParams(params)
  });
}
__name(createZodEnum, "createZodEnum");
var ZodEnum = class _ZodEnum extends ZodType {
  static {
    __name(this, "ZodEnum");
  }
  constructor() {
    super(...arguments);
    _ZodEnum_cache.set(this, void 0);
  }
  _parse(input) {
    if (typeof input.data !== "string") {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!__classPrivateFieldGet(this, _ZodEnum_cache, "f")) {
      __classPrivateFieldSet(this, _ZodEnum_cache, new Set(this._def.values), "f");
    }
    if (!__classPrivateFieldGet(this, _ZodEnum_cache, "f").has(input.data)) {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Values() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  extract(values, newDef = this._def) {
    return _ZodEnum.create(values, {
      ...this._def,
      ...newDef
    });
  }
  exclude(values, newDef = this._def) {
    return _ZodEnum.create(this.options.filter((opt) => !values.includes(opt)), {
      ...this._def,
      ...newDef
    });
  }
};
_ZodEnum_cache = /* @__PURE__ */ new WeakMap();
ZodEnum.create = createZodEnum;
var ZodNativeEnum = class extends ZodType {
  static {
    __name(this, "ZodNativeEnum");
  }
  constructor() {
    super(...arguments);
    _ZodNativeEnum_cache.set(this, void 0);
  }
  _parse(input) {
    const nativeEnumValues = util.getValidEnumValues(this._def.values);
    const ctx = this._getOrReturnCtx(input);
    if (ctx.parsedType !== ZodParsedType.string && ctx.parsedType !== ZodParsedType.number) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!__classPrivateFieldGet(this, _ZodNativeEnum_cache, "f")) {
      __classPrivateFieldSet(this, _ZodNativeEnum_cache, new Set(util.getValidEnumValues(this._def.values)), "f");
    }
    if (!__classPrivateFieldGet(this, _ZodNativeEnum_cache, "f").has(input.data)) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get enum() {
    return this._def.values;
  }
};
_ZodNativeEnum_cache = /* @__PURE__ */ new WeakMap();
ZodNativeEnum.create = (values, params) => {
  return new ZodNativeEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodNativeEnum,
    ...processCreateParams(params)
  });
};
var ZodPromise = class extends ZodType {
  static {
    __name(this, "ZodPromise");
  }
  unwrap() {
    return this._def.type;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.promise && ctx.common.async === false) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.promise,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const promisified = ctx.parsedType === ZodParsedType.promise ? ctx.data : Promise.resolve(ctx.data);
    return OK(promisified.then((data) => {
      return this._def.type.parseAsync(data, {
        path: ctx.path,
        errorMap: ctx.common.contextualErrorMap
      });
    }));
  }
};
ZodPromise.create = (schema, params) => {
  return new ZodPromise({
    type: schema,
    typeName: ZodFirstPartyTypeKind.ZodPromise,
    ...processCreateParams(params)
  });
};
var ZodEffects = class extends ZodType {
  static {
    __name(this, "ZodEffects");
  }
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ZodFirstPartyTypeKind.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const effect = this._def.effect || null;
    const checkCtx = {
      addIssue: /* @__PURE__ */ __name((arg) => {
        addIssueToContext(ctx, arg);
        if (arg.fatal) {
          status.abort();
        } else {
          status.dirty();
        }
      }, "addIssue"),
      get path() {
        return ctx.path;
      }
    };
    checkCtx.addIssue = checkCtx.addIssue.bind(checkCtx);
    if (effect.type === "preprocess") {
      const processed = effect.transform(ctx.data, checkCtx);
      if (ctx.common.async) {
        return Promise.resolve(processed).then(async (processed2) => {
          if (status.value === "aborted")
            return INVALID;
          const result = await this._def.schema._parseAsync({
            data: processed2,
            path: ctx.path,
            parent: ctx
          });
          if (result.status === "aborted")
            return INVALID;
          if (result.status === "dirty")
            return DIRTY(result.value);
          if (status.value === "dirty")
            return DIRTY(result.value);
          return result;
        });
      } else {
        if (status.value === "aborted")
          return INVALID;
        const result = this._def.schema._parseSync({
          data: processed,
          path: ctx.path,
          parent: ctx
        });
        if (result.status === "aborted")
          return INVALID;
        if (result.status === "dirty")
          return DIRTY(result.value);
        if (status.value === "dirty")
          return DIRTY(result.value);
        return result;
      }
    }
    if (effect.type === "refinement") {
      const executeRefinement = /* @__PURE__ */ __name((acc) => {
        const result = effect.refinement(acc, checkCtx);
        if (ctx.common.async) {
          return Promise.resolve(result);
        }
        if (result instanceof Promise) {
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        }
        return acc;
      }, "executeRefinement");
      if (ctx.common.async === false) {
        const inner = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inner.status === "aborted")
          return INVALID;
        if (inner.status === "dirty")
          status.dirty();
        executeRefinement(inner.value);
        return { status: status.value, value: inner.value };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((inner) => {
          if (inner.status === "aborted")
            return INVALID;
          if (inner.status === "dirty")
            status.dirty();
          return executeRefinement(inner.value).then(() => {
            return { status: status.value, value: inner.value };
          });
        });
      }
    }
    if (effect.type === "transform") {
      if (ctx.common.async === false) {
        const base = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (!isValid(base))
          return base;
        const result = effect.transform(base.value, checkCtx);
        if (result instanceof Promise) {
          throw new Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);
        }
        return { status: status.value, value: result };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((base) => {
          if (!isValid(base))
            return base;
          return Promise.resolve(effect.transform(base.value, checkCtx)).then((result) => ({ status: status.value, value: result }));
        });
      }
    }
    util.assertNever(effect);
  }
};
ZodEffects.create = (schema, effect, params) => {
  return new ZodEffects({
    schema,
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    effect,
    ...processCreateParams(params)
  });
};
ZodEffects.createWithPreprocess = (preprocess, schema, params) => {
  return new ZodEffects({
    schema,
    effect: { type: "preprocess", transform: preprocess },
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    ...processCreateParams(params)
  });
};
var ZodOptional = class extends ZodType {
  static {
    __name(this, "ZodOptional");
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.undefined) {
      return OK(void 0);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodOptional.create = (type, params) => {
  return new ZodOptional({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodOptional,
    ...processCreateParams(params)
  });
};
var ZodNullable = class extends ZodType {
  static {
    __name(this, "ZodNullable");
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.null) {
      return OK(null);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodNullable.create = (type, params) => {
  return new ZodNullable({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodNullable,
    ...processCreateParams(params)
  });
};
var ZodDefault = class extends ZodType {
  static {
    __name(this, "ZodDefault");
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    let data = ctx.data;
    if (ctx.parsedType === ZodParsedType.undefined) {
      data = this._def.defaultValue();
    }
    return this._def.innerType._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
};
ZodDefault.create = (type, params) => {
  return new ZodDefault({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodDefault,
    defaultValue: typeof params.default === "function" ? params.default : () => params.default,
    ...processCreateParams(params)
  });
};
var ZodCatch = class extends ZodType {
  static {
    __name(this, "ZodCatch");
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const newCtx = {
      ...ctx,
      common: {
        ...ctx.common,
        issues: []
      }
    };
    const result = this._def.innerType._parse({
      data: newCtx.data,
      path: newCtx.path,
      parent: {
        ...newCtx
      }
    });
    if (isAsync(result)) {
      return result.then((result2) => {
        return {
          status: "valid",
          value: result2.status === "valid" ? result2.value : this._def.catchValue({
            get error() {
              return new ZodError(newCtx.common.issues);
            },
            input: newCtx.data
          })
        };
      });
    } else {
      return {
        status: "valid",
        value: result.status === "valid" ? result.value : this._def.catchValue({
          get error() {
            return new ZodError(newCtx.common.issues);
          },
          input: newCtx.data
        })
      };
    }
  }
  removeCatch() {
    return this._def.innerType;
  }
};
ZodCatch.create = (type, params) => {
  return new ZodCatch({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodCatch,
    catchValue: typeof params.catch === "function" ? params.catch : () => params.catch,
    ...processCreateParams(params)
  });
};
var ZodNaN = class extends ZodType {
  static {
    __name(this, "ZodNaN");
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.nan) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.nan,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
};
ZodNaN.create = (params) => {
  return new ZodNaN({
    typeName: ZodFirstPartyTypeKind.ZodNaN,
    ...processCreateParams(params)
  });
};
var BRAND = /* @__PURE__ */ Symbol("zod_brand");
var ZodBranded = class extends ZodType {
  static {
    __name(this, "ZodBranded");
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const data = ctx.data;
    return this._def.type._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  unwrap() {
    return this._def.type;
  }
};
var ZodPipeline = class _ZodPipeline extends ZodType {
  static {
    __name(this, "ZodPipeline");
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.common.async) {
      const handleAsync = /* @__PURE__ */ __name(async () => {
        const inResult = await this._def.in._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inResult.status === "aborted")
          return INVALID;
        if (inResult.status === "dirty") {
          status.dirty();
          return DIRTY(inResult.value);
        } else {
          return this._def.out._parseAsync({
            data: inResult.value,
            path: ctx.path,
            parent: ctx
          });
        }
      }, "handleAsync");
      return handleAsync();
    } else {
      const inResult = this._def.in._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
      if (inResult.status === "aborted")
        return INVALID;
      if (inResult.status === "dirty") {
        status.dirty();
        return {
          status: "dirty",
          value: inResult.value
        };
      } else {
        return this._def.out._parseSync({
          data: inResult.value,
          path: ctx.path,
          parent: ctx
        });
      }
    }
  }
  static create(a, b) {
    return new _ZodPipeline({
      in: a,
      out: b,
      typeName: ZodFirstPartyTypeKind.ZodPipeline
    });
  }
};
var ZodReadonly = class extends ZodType {
  static {
    __name(this, "ZodReadonly");
  }
  _parse(input) {
    const result = this._def.innerType._parse(input);
    const freeze = /* @__PURE__ */ __name((data) => {
      if (isValid(data)) {
        data.value = Object.freeze(data.value);
      }
      return data;
    }, "freeze");
    return isAsync(result) ? result.then((data) => freeze(data)) : freeze(result);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodReadonly.create = (type, params) => {
  return new ZodReadonly({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodReadonly,
    ...processCreateParams(params)
  });
};
function custom(check, params = {}, fatal) {
  if (check)
    return ZodAny.create().superRefine((data, ctx) => {
      var _a, _b;
      if (!check(data)) {
        const p = typeof params === "function" ? params(data) : typeof params === "string" ? { message: params } : params;
        const _fatal = (_b = (_a = p.fatal) !== null && _a !== void 0 ? _a : fatal) !== null && _b !== void 0 ? _b : true;
        const p2 = typeof p === "string" ? { message: p } : p;
        ctx.addIssue({ code: "custom", ...p2, fatal: _fatal });
      }
    });
  return ZodAny.create();
}
__name(custom, "custom");
var late = {
  object: ZodObject.lazycreate
};
var ZodFirstPartyTypeKind;
(function(ZodFirstPartyTypeKind2) {
  ZodFirstPartyTypeKind2["ZodString"] = "ZodString";
  ZodFirstPartyTypeKind2["ZodNumber"] = "ZodNumber";
  ZodFirstPartyTypeKind2["ZodNaN"] = "ZodNaN";
  ZodFirstPartyTypeKind2["ZodBigInt"] = "ZodBigInt";
  ZodFirstPartyTypeKind2["ZodBoolean"] = "ZodBoolean";
  ZodFirstPartyTypeKind2["ZodDate"] = "ZodDate";
  ZodFirstPartyTypeKind2["ZodSymbol"] = "ZodSymbol";
  ZodFirstPartyTypeKind2["ZodUndefined"] = "ZodUndefined";
  ZodFirstPartyTypeKind2["ZodNull"] = "ZodNull";
  ZodFirstPartyTypeKind2["ZodAny"] = "ZodAny";
  ZodFirstPartyTypeKind2["ZodUnknown"] = "ZodUnknown";
  ZodFirstPartyTypeKind2["ZodNever"] = "ZodNever";
  ZodFirstPartyTypeKind2["ZodVoid"] = "ZodVoid";
  ZodFirstPartyTypeKind2["ZodArray"] = "ZodArray";
  ZodFirstPartyTypeKind2["ZodObject"] = "ZodObject";
  ZodFirstPartyTypeKind2["ZodUnion"] = "ZodUnion";
  ZodFirstPartyTypeKind2["ZodDiscriminatedUnion"] = "ZodDiscriminatedUnion";
  ZodFirstPartyTypeKind2["ZodIntersection"] = "ZodIntersection";
  ZodFirstPartyTypeKind2["ZodTuple"] = "ZodTuple";
  ZodFirstPartyTypeKind2["ZodRecord"] = "ZodRecord";
  ZodFirstPartyTypeKind2["ZodMap"] = "ZodMap";
  ZodFirstPartyTypeKind2["ZodSet"] = "ZodSet";
  ZodFirstPartyTypeKind2["ZodFunction"] = "ZodFunction";
  ZodFirstPartyTypeKind2["ZodLazy"] = "ZodLazy";
  ZodFirstPartyTypeKind2["ZodLiteral"] = "ZodLiteral";
  ZodFirstPartyTypeKind2["ZodEnum"] = "ZodEnum";
  ZodFirstPartyTypeKind2["ZodEffects"] = "ZodEffects";
  ZodFirstPartyTypeKind2["ZodNativeEnum"] = "ZodNativeEnum";
  ZodFirstPartyTypeKind2["ZodOptional"] = "ZodOptional";
  ZodFirstPartyTypeKind2["ZodNullable"] = "ZodNullable";
  ZodFirstPartyTypeKind2["ZodDefault"] = "ZodDefault";
  ZodFirstPartyTypeKind2["ZodCatch"] = "ZodCatch";
  ZodFirstPartyTypeKind2["ZodPromise"] = "ZodPromise";
  ZodFirstPartyTypeKind2["ZodBranded"] = "ZodBranded";
  ZodFirstPartyTypeKind2["ZodPipeline"] = "ZodPipeline";
  ZodFirstPartyTypeKind2["ZodReadonly"] = "ZodReadonly";
})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
var instanceOfType = /* @__PURE__ */ __name((cls, params = {
  message: `Input not instance of ${cls.name}`
}) => custom((data) => data instanceof cls, params), "instanceOfType");
var stringType = ZodString.create;
var numberType = ZodNumber.create;
var nanType = ZodNaN.create;
var bigIntType = ZodBigInt.create;
var booleanType = ZodBoolean.create;
var dateType = ZodDate.create;
var symbolType = ZodSymbol.create;
var undefinedType = ZodUndefined.create;
var nullType = ZodNull.create;
var anyType = ZodAny.create;
var unknownType = ZodUnknown.create;
var neverType = ZodNever.create;
var voidType = ZodVoid.create;
var arrayType = ZodArray.create;
var objectType = ZodObject.create;
var strictObjectType = ZodObject.strictCreate;
var unionType = ZodUnion.create;
var discriminatedUnionType = ZodDiscriminatedUnion.create;
var intersectionType = ZodIntersection.create;
var tupleType = ZodTuple.create;
var recordType = ZodRecord.create;
var mapType = ZodMap.create;
var setType = ZodSet.create;
var functionType = ZodFunction.create;
var lazyType = ZodLazy.create;
var literalType = ZodLiteral.create;
var enumType = ZodEnum.create;
var nativeEnumType = ZodNativeEnum.create;
var promiseType = ZodPromise.create;
var effectsType = ZodEffects.create;
var optionalType = ZodOptional.create;
var nullableType = ZodNullable.create;
var preprocessType = ZodEffects.createWithPreprocess;
var pipelineType = ZodPipeline.create;
var ostring = /* @__PURE__ */ __name(() => stringType().optional(), "ostring");
var onumber = /* @__PURE__ */ __name(() => numberType().optional(), "onumber");
var oboolean = /* @__PURE__ */ __name(() => booleanType().optional(), "oboolean");
var coerce = {
  string: /* @__PURE__ */ __name(((arg) => ZodString.create({ ...arg, coerce: true })), "string"),
  number: /* @__PURE__ */ __name(((arg) => ZodNumber.create({ ...arg, coerce: true })), "number"),
  boolean: /* @__PURE__ */ __name(((arg) => ZodBoolean.create({
    ...arg,
    coerce: true
  })), "boolean"),
  bigint: /* @__PURE__ */ __name(((arg) => ZodBigInt.create({ ...arg, coerce: true })), "bigint"),
  date: /* @__PURE__ */ __name(((arg) => ZodDate.create({ ...arg, coerce: true })), "date")
};
var NEVER = INVALID;
var z = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  defaultErrorMap: errorMap,
  setErrorMap,
  getErrorMap,
  makeIssue,
  EMPTY_PATH,
  addIssueToContext,
  ParseStatus,
  INVALID,
  DIRTY,
  OK,
  isAborted,
  isDirty,
  isValid,
  isAsync,
  get util() {
    return util;
  },
  get objectUtil() {
    return objectUtil;
  },
  ZodParsedType,
  getParsedType,
  ZodType,
  datetimeRegex,
  ZodString,
  ZodNumber,
  ZodBigInt,
  ZodBoolean,
  ZodDate,
  ZodSymbol,
  ZodUndefined,
  ZodNull,
  ZodAny,
  ZodUnknown,
  ZodNever,
  ZodVoid,
  ZodArray,
  ZodObject,
  ZodUnion,
  ZodDiscriminatedUnion,
  ZodIntersection,
  ZodTuple,
  ZodRecord,
  ZodMap,
  ZodSet,
  ZodFunction,
  ZodLazy,
  ZodLiteral,
  ZodEnum,
  ZodNativeEnum,
  ZodPromise,
  ZodEffects,
  ZodTransformer: ZodEffects,
  ZodOptional,
  ZodNullable,
  ZodDefault,
  ZodCatch,
  ZodNaN,
  BRAND,
  ZodBranded,
  ZodPipeline,
  ZodReadonly,
  custom,
  Schema: ZodType,
  ZodSchema: ZodType,
  late,
  get ZodFirstPartyTypeKind() {
    return ZodFirstPartyTypeKind;
  },
  coerce,
  any: anyType,
  array: arrayType,
  bigint: bigIntType,
  boolean: booleanType,
  date: dateType,
  discriminatedUnion: discriminatedUnionType,
  effect: effectsType,
  "enum": enumType,
  "function": functionType,
  "instanceof": instanceOfType,
  intersection: intersectionType,
  lazy: lazyType,
  literal: literalType,
  map: mapType,
  nan: nanType,
  nativeEnum: nativeEnumType,
  never: neverType,
  "null": nullType,
  nullable: nullableType,
  number: numberType,
  object: objectType,
  oboolean,
  onumber,
  optional: optionalType,
  ostring,
  pipeline: pipelineType,
  preprocess: preprocessType,
  promise: promiseType,
  record: recordType,
  set: setType,
  strictObject: strictObjectType,
  string: stringType,
  symbol: symbolType,
  transformer: effectsType,
  tuple: tupleType,
  "undefined": undefinedType,
  union: unionType,
  unknown: unknownType,
  "void": voidType,
  NEVER,
  ZodIssueCode,
  quotelessJson,
  ZodError
});

// ../../packages/engine/src/types.ts
var ENGINE_VERSION = "1.1.0";
var EngineError = class extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
  code;
  static {
    __name(this, "EngineError");
  }
};

// ../../packages/schema/src/index.ts
var SCHEMA_VERSION = "1.0.0";
var MAX_MONEY_CENTS = 1e12;
var Cents = z.number().int().min(-MAX_MONEY_CENTS).max(MAX_MONEY_CENTS);
var NonNegCents = z.number().int().min(0).max(MAX_MONEY_CENTS);
var Index = z.number().int().min(0).max(1e4);
var Bp = z.number().int().min(0).max(1e4);
var Units = z.number().int().min(0).max(1e9);
var Id = z.string().regex(/^[a-z0-9][a-z0-9_-]{0,63}$/, "ids are lowercase slugs");
var COMPANY_FIELDS = [
  "cashCents",
  "debtCents",
  "priceCents",
  "unitCostCents",
  "fixedCostCents",
  "capacity",
  "awareness",
  "loyalty",
  "trust",
  "innovation",
  "distribution",
  "risk"
];
var CompanyField = z.enum(COMPANY_FIELDS);
var MARKET_FIELDS = ["demandModifierBp"];
var MarketField = z.enum(MARKET_FIELDS);
var Target = z.enum(["self", "rival", "other", "all_brands", "market"]);
var Condition = z.lazy(
  () => z.discriminatedUnion("kind", [
    z.object({ kind: z.literal("minCash"), cents: NonNegCents }),
    z.object({ kind: z.literal("flag"), flag: Id, present: z.boolean() }),
    z.object({ kind: z.literal("rivalFlag"), flag: Id, present: z.boolean() }),
    z.object({ kind: z.literal("globalFlag"), flag: Id, present: z.boolean() }),
    z.object({ kind: z.literal("metricAtLeast"), field: CompanyField, value: z.number().int() }),
    z.object({ kind: z.literal("metricAtMost"), field: CompanyField, value: z.number().int() }),
    z.object({ kind: z.literal("roundAtLeast"), round: z.number().int().min(1).max(50) }),
    z.object({ kind: z.literal("roundAtMost"), round: z.number().int().min(1).max(50) })
  ])
);
var ADD_LIMIT = 1e9;
var Effect = z.lazy(
  () => z.discriminatedUnion("op", [
    z.object({
      op: z.literal("add"),
      target: Target,
      field: z.union([CompanyField, MarketField]),
      value: z.number().int().min(-ADD_LIMIT).max(ADD_LIMIT)
    }),
    z.object({
      op: z.literal("multiply"),
      target: Target,
      field: z.union([CompanyField, MarketField]),
      factorBp: z.number().int().min(0).max(3e4)
    }),
    z.object({ op: z.literal("setFlag"), target: z.enum(["self", "rival", "global"]), flag: Id, on: z.boolean() }),
    z.object({
      op: z.literal("schedule"),
      delay: z.number().int().min(1).max(12),
      label: z.string().min(1).max(160),
      effects: z.array(Effect).min(1).max(12)
    }),
    z.object({
      op: z.literal("conditional"),
      if: z.array(Condition).min(1).max(6),
      then: z.array(Effect).max(12),
      else: z.array(Effect).max(12).optional()
    }),
    z.object({ op: z.literal("borrow"), cents: NonNegCents })
  ])
);
var Risk = z.object({
  chanceBp: Bp,
  label: z.string().max(200),
  effects: z.array(Effect).max(12)
});
var AdvisorRole = z.enum(["cfo", "cmo", "coo", "legal", "innovation"]);
var Option = z.object({
  id: Id,
  title: z.string().min(1).max(80),
  text: z.string().min(1).max(400),
  tags: z.array(Id).max(8),
  costCents: NonNegCents,
  costKind: z.enum(["opex", "capex"]),
  effects: z.array(Effect).max(16),
  requirements: z.array(Condition).max(6).default([]),
  risk: Risk.optional(),
  tradeoff: z.string().max(300),
  advisorNotes: z.record(AdvisorRole, z.string().max(300)).default({}),
  /** Limit to these playable companies (historic campaigns are asymmetric). Omit = either side. */
  sides: z.array(Id).max(6).optional(),
  /** Spec section 6: implementation time and reversibility shown to the player. */
  timeToImpact: z.enum(["immediate", "next_round", "two_rounds"]).optional(),
  reversible: z.boolean().optional()
});
var ScenarioEvent = z.object({
  id: Id,
  headline: z.string().min(1).max(140),
  body: z.string().max(500),
  weight: z.number().int().min(0).max(1e4),
  requirements: z.array(Condition).max(6).default([]),
  /** Effects resolve with the player as "self". */
  effects: z.array(Effect).max(12),
  once: z.boolean().default(true)
});
var Round = z.object({
  id: Id,
  title: z.string().max(80),
  brief: z.string().max(800),
  /** Optional per-side briefing (historic campaigns). Falls back to brief. */
  sideBriefs: z.record(z.string(), z.string().max(800)).optional(),
  /** Historic campaigns: the in-world date of this decision point, e.g. "1975". */
  date: z.string().max(40).optional(),
  options: z.array(Option).min(3).max(16),
  events: z.array(ScenarioEvent).max(12).default([]),
  /** Weight of "no event this round" in the event draw. */
  quietWeight: z.number().int().min(0).max(1e4).default(0)
});
var RivalAction = z.object({
  id: Id,
  label: z.string().max(80),
  headline: z.string().max(140),
  tags: z.array(Id).max(8),
  costCents: NonNegCents,
  costKind: z.enum(["opex", "capex"]),
  effects: z.array(Effect).max(12),
  requirements: z.array(Condition).max(6).default([]),
  baseWeight: z.number().int().min(0).max(1e4),
  /** Limit to these companies when they are the rival. Omit = any rival. */
  sides: z.array(Id).max(6).optional(),
  /** Weight adjustments. `whenPlayerTag` reacts to the player's last move; aggression scales with difficulty. */
  modifiers: z.array(z.object({
    whenPlayerTag: Id.optional(),
    when: z.array(Condition).max(4).optional(),
    addWeight: z.number().int().min(-1e4).max(1e4)
  })).max(8).default([]),
  aggressive: z.boolean().default(false)
});
var Company = z.object({
  id: Id,
  name: z.string().min(1).max(60),
  tagline: z.string().max(120),
  playable: z.boolean(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  /** Real companies only. Logo file path under apps/web/public/logos, shown only once supplied. */
  logo: z.object({ file: z.string().max(120).optional(), rights: z.enum(["not_reviewed", "pending", "cleared"]) }).optional(),
  initial: z.object({
    cashCents: Cents,
    debtCents: NonNegCents,
    priceCents: NonNegCents,
    unitCostCents: NonNegCents,
    fixedCostCents: NonNegCents,
    capacity: Units,
    awareness: Index,
    loyalty: Index,
    trust: Index,
    innovation: Index,
    distribution: Index,
    risk: Index
  })
});
var Segment = z.object({
  id: Id,
  name: z.string().max(40),
  weightBp: Bp,
  referencePriceCents: z.number().int().min(1).max(MAX_MONEY_CENTS),
  /** How strongly price differences move attraction, in bp (10000 = 1.0). */
  priceSensitivityBp: z.number().int().min(0).max(4e4)
});
var ObjectiveMetric = z.enum([
  "cumulativeOperatingProfitCents",
  "finalShareBp",
  "finalCashCents",
  "cashRetainedBp",
  "shareGainBp",
  "finalTrust",
  "finalInnovation",
  "finalAwareness"
]);
var Objective = z.object({
  metric: ObjectiveMetric,
  label: z.string().max(80),
  baseline: z.number().int(),
  target: z.number().int(),
  direction: z.enum(["higher", "lower"]),
  weight: z.number().int().min(0).max(100)
});
var Difficulty = z.enum(["explorer", "competitor", "executive", "legend"]);
var DifficultyProfile = z.object({
  label: z.string(),
  description: z.string(),
  startingCashBp: z.number().int().min(1e3).max(3e4),
  /** Scales the player's overhead (fixed cost per round). 10000 = unchanged. */
  fixedCostBp: z.number().int().min(5e3).max(2e4).default(1e4),
  /** Optional per-company override of fixedCostBp, so one difficulty can fit a large leader and a small challenger. */
  sideFixedCostBp: z.record(z.string(), z.number().int().min(5e3).max(25e3)).optional(),
  /**
   * Full campaigns only, stages after the first: a bridge loan for the player, added to cash and debt at the
   * start of the stage and repaid in full at the end of its last round, keyed by company. Only when no earlier
   * loan is still outstanding. Keeps Executive pressure on after the leveraged first stage without taking cash.
   */
  sideCampaignLoanCents: z.record(z.string(), NonNegCents).optional(),
  /** Optional starting loan for the player: cash and debt rise at start, full principal is repaid at the end of dueRound. */
  loan: z.object({ principalCents: NonNegCents, dueRound: z.number().int().min(1).max(12) }).optional(),
  rivalAggressionBp: z.number().int().min(0).max(3e4),
  /** Scales how strongly the rival reacts to the player's last move (modifier weights). 10000 = unchanged. */
  rivalCounterBp: z.number().int().min(0).max(5e4).default(1e4),
  /** Scales the weight of the rival's "holds course" action. 0 = the rival never passes. */
  rivalPassBp: z.number().int().min(0).max(1e4).default(1e4),
  eventSeverityBp: z.number().int().min(0).max(3e4),
  estimates: z.enum(["numeric", "directional", "hidden"]),
  definitions: z.boolean()
});
var Source = z.object({
  id: Id,
  url: z.string().url(),
  title: z.string(),
  publisher: z.string(),
  publishedDate: z.string().optional(),
  eventDate: z.string().optional(),
  accessDate: z.string(),
  locator: z.string().optional(),
  excerpt: z.string().max(400).optional(),
  confidence: z.enum(["high", "medium", "low"])
});
var Scenario = z.object({
  schemaVersion: z.literal(SCHEMA_VERSION),
  id: Id,
  slug: Id,
  version: z.number().int().min(1),
  status: z.enum(["draft", "review", "approved", "published", "retired"]),
  mode: z.enum(["historic", "personal", "imagined"]),
  fictional: z.boolean(),
  title: z.string().max(80),
  subtitle: z.string().max(160),
  industry: z.string().max(40),
  era: z.string().max(60),
  jurisdiction: z.string().max(60),
  currency: z.literal("USD"),
  estimatedMinutes: z.number().int().min(1).max(120),
  formats: z.array(z.enum(["quick", "campaign", "daily"])).min(1),
  companies: z.array(Company).min(2).max(6),
  segments: z.array(Segment).min(1).max(6),
  market: z.object({
    baseDemandUnits: Units,
    interestRateBpPerRound: z.number().int().min(0).max(5e3),
    /** Competitive sensitivity: attraction is raised to this integer power before normalizing (1 = linear). */
    attractionExponent: z.number().int().min(1).max(3).default(1)
  }),
  objectives: z.array(Objective).min(1).max(6),
  rounds: z.array(Round).min(1).max(12),
  /** Stable scenario ID within its campaign, e.g. BB001-S01. Never changes when display order changes. */
  scenarioId: z.string().regex(/^BB\d{3}-S\d{2}$/).optional(),
  /** Strategic skills practised, for the scenario library filters. */
  skills: z.array(z.string().max(40)).max(8).optional(),
  /**
   * Rules applied when this scenario starts from a carried-forward campaign state instead of its own
   * starting conditions. Era changes (inflation, a new market) and consequences of earlier choices.
   */
  campaignEntry: z.object({
    notes: z.string().max(400),
    adjust: z.array(z.object({
      note: z.string().max(200),
      target: z.enum(["player", "rival", "both"]),
      /** Restrict the rule to one company, whichever side the player chose. */
      companyId: Id.optional(),
      when: z.array(Condition).max(6).optional(),
      effects: z.array(Effect).min(1).max(8)
    })).max(10)
  }).optional(),
  /** Commercial sponsor of this scenario, if any. Never shown during an active decision. */
  sponsor: z.object({ name: z.string().max(60), url: z.string().url().optional() }).optional(),
  /**
   * Optional per-format cut of the rounds (by id, in play order) and scoring targets.
   * A format without an entry plays every round with the base objectives.
   * Campaign format must play 8 to 12 rounds.
   */
  formatConfig: z.record(z.enum(["quick", "campaign", "daily"]), z.object({
    rounds: z.array(Id).min(1).max(12),
    objectives: z.array(Objective).min(1).max(6).optional(),
    label: z.string().max(40).optional()
  })).optional(),
  rivalPolicy: z.array(RivalAction).min(1).max(16),
  difficultyProfiles: z.record(Difficulty, DifficultyProfile),
  sources: z.array(Source).default([]),
  factualClaims: z.array(z.object({ text: z.string(), sourceIds: z.array(Id).min(1), asOf: z.string() })).default([]),
  assumptionNotes: z.array(z.string()).default([]),
  /** Historic campaigns: the documented record, shown only after the player decides (no hindsight). */
  history: z.object({
    periodStart: z.string(),
    periodEnd: z.string(),
    summary: z.string().max(1200),
    rounds: z.record(z.string(), z.object({ date: z.string(), actual: z.string().max(800), sourceIds: z.array(Id).min(1) })),
    timeline: z.array(z.object({ date: z.string(), event: z.string().max(300), sourceIds: z.array(Id).min(1) })).max(40),
    outcome: z.object({ text: z.string().max(1200), sourceIds: z.array(Id).min(1) }),
    contested: z.array(z.string().max(400)).default([]),
    discussion: z.array(z.string().max(300)).default([])
  }).optional(),
  campaignId: z.string().regex(/^BB\d{3}$/).optional(),
  /** Presentation-only briefing copy. Never affects simulation results. */
  briefing: z.object({
    situation: z.string().max(600),
    challenges: z.array(z.string().max(160)).max(6),
    opportunities: z.array(z.string().max(160)).max(6),
    companyNotes: z.record(z.string(), z.array(z.string().max(120)).max(4))
  }).optional(),
  lessonMetadata: z.object({ objectives: z.array(z.string()), vocabulary: z.record(z.string(), z.string()) }).optional(),
  authorId: z.string(),
  visibility: z.enum(["public", "private", "class"])
}).superRefine((s, ctx) => {
  const roundIds = new Set(s.rounds.map((r) => r.id));
  for (const [k, p] of Object.entries(s.difficultyProfiles)) {
    if (p?.loan && p.loan.dueRound > s.rounds.length) ctx.addIssue({ code: "custom", message: `${k} loan is due after the last round` });
  }
  for (const f of s.formats) {
    const cfg = s.formatConfig?.[f];
    const n = cfg ? cfg.rounds.length : s.rounds.length;
    if (f === "campaign" && (n < 8 || n > 12)) ctx.addIssue({ code: "custom", message: `campaign format must play 8 to 12 rounds (got ${n})` });
    if (cfg) {
      for (const id of cfg.rounds) if (!roundIds.has(id)) ctx.addIssue({ code: "custom", message: `formatConfig.${f} references unknown round ${id}` });
      if (new Set(cfg.rounds).size !== cfg.rounds.length) ctx.addIssue({ code: "custom", message: `formatConfig.${f} repeats a round` });
      if (cfg.objectives && cfg.objectives.reduce((a, o) => a + o.weight, 0) !== 100) ctx.addIssue({ code: "custom", message: `formatConfig.${f} objective weights must total 100` });
    }
  }
  const total = s.objectives.reduce((a, o) => a + o.weight, 0);
  if (total !== 100) ctx.addIssue({ code: "custom", message: `objective weights must total 100 (got ${total})` });
  const segTotal = s.segments.reduce((a, g) => a + g.weightBp, 0);
  if (segTotal !== 1e4) ctx.addIssue({ code: "custom", message: `segment weights must total 10000 bp (got ${segTotal})` });
  if (s.companies.filter((c) => c.playable).length < 2) ctx.addIssue({ code: "custom", message: "need two playable companies" });
  if (!s.fictional && s.factualClaims.length === 0) ctx.addIssue({ code: "custom", message: "non-fictional scenarios require sourced factual claims" });
  const sourceIds = new Set(s.sources.map((x) => x.id));
  for (const c of s.factualClaims) for (const id of c.sourceIds) if (!sourceIds.has(id)) ctx.addIssue({ code: "custom", message: `claim references unknown source ${id}` });
  if (s.history) {
    const refs = [...Object.values(s.history.rounds).flatMap((r) => r.sourceIds), ...s.history.timeline.flatMap((t) => t.sourceIds), ...s.history.outcome.sourceIds];
    for (const id of refs) if (!sourceIds.has(id)) ctx.addIssue({ code: "custom", message: `history references unknown source ${id}` });
    for (const r of s.rounds) if (!s.history.rounds[r.id]) ctx.addIssue({ code: "custom", message: `history missing actual record for round ${r.id}` });
  }
  if (s.mode === "historic" && !s.history) ctx.addIssue({ code: "custom", message: "historic scenarios require a history record" });
  const playableIds = new Set(s.companies.filter((c) => c.playable).map((c) => c.id));
  for (const r of s.rounds) for (const pid of playableIds) {
    const n = r.options.filter((o) => !o.sides || o.sides.includes(pid)).length;
    if (n < 3) ctx.addIssue({ code: "custom", message: `round ${r.id} offers ${pid} only ${n} options` });
  }
  const ids = /* @__PURE__ */ new Set();
  for (const r of s.rounds) for (const o of r.options) {
    const key = `${r.id}:${o.id}`;
    if (ids.has(key)) ctx.addIssue({ code: "custom", message: `duplicate option ${key}` });
    ids.add(key);
  }
  for (const d of ["explorer", "competitor", "executive"]) {
    const prof = s.difficultyProfiles[d];
    if (!prof) ctx.addIssue({ code: "custom", message: `missing difficulty profile ${d}` });
    else if (prof.loan && prof.loan.dueRound > s.rounds.length) ctx.addIssue({ code: "custom", message: `${d} loan is due after the last round` });
  }
});
var Collection = z.object({
  id: z.string(),
  phase: z.number().int().min(1).max(6),
  title: z.string(),
  subtitle: z.string(),
  firstId: z.string().regex(/^BB\d{3}$/),
  lastId: z.string().regex(/^BB\d{3}$/)
});
var CampaignDetail = z.object({
  id: z.string().regex(/^BB\d{3}$/),
  version: z.number().int().min(1),
  overview: z.string().max(1500),
  companies: z.array(z.object({ id: Id, name: z.string(), color: z.string(), logo: z.string().optional() })).min(2).max(4),
  scenarios: z.array(z.object({
    scenarioId: z.string().regex(/^BB\d{3}-S\d{2}$/),
    slug: z.string(),
    order: z.number().int().min(1),
    title: z.string(),
    /** Scenario IDs that must be completed earlier in the same campaign run. */
    prerequisites: z.array(z.string()).default([]),
    /** Conditions on the carried player state; the scenario is skipped in a campaign run when they fail. */
    when: z.array(Condition).max(6).optional(),
    /** If set, this scenario replaces the named one when its conditions pass (a branch). */
    branchOf: z.string().optional()
  })).min(1),
  timeline: z.array(z.object({ date: z.string(), event: z.string(), sourceIds: z.array(Id).default([]) })),
  objectives: z.array(z.string()).min(1).max(6),
  outcome: z.string().max(1200),
  sources: z.array(Source).default([]),
  quickBattleSlug: z.string().optional()
}).superRefine((c, ctx) => {
  const ids = new Set(c.scenarios.map((x) => x.scenarioId));
  for (const x of c.scenarios) {
    if (!x.scenarioId.startsWith(c.id + "-")) ctx.addIssue({ code: "custom", message: `${x.scenarioId} is not in campaign ${c.id}` });
    for (const p of x.prerequisites) if (!ids.has(p)) ctx.addIssue({ code: "custom", message: `${x.scenarioId} prerequisite ${p} unknown` });
    if (x.branchOf && !ids.has(x.branchOf)) ctx.addIssue({ code: "custom", message: `${x.scenarioId} branches from unknown ${x.branchOf}` });
  }
  if (ids.size !== c.scenarios.length) ctx.addIssue({ code: "custom", message: "duplicate scenario IDs" });
});
var CampaignRecord = z.object({
  id: z.string().regex(/^BB\d{3}$/),
  priority: z.number().int().min(1),
  phase: z.number().int().min(1).max(6),
  startYear: z.number().int().min(1800).max(2100),
  strategicChallenge: z.string(),
  /** Logo keys (apps/web/public/logos/<key>) for the companies named in the title, in order. */
  logos: z.array(z.string()).default([]),
  title: z.string(),
  subtitle: z.string(),
  industry: z.string(),
  collection: z.string(),
  periodStart: z.string().nullable(),
  periodEnd: z.string().nullable(),
  playableCompanies: z.array(z.string()),
  nonPlayable: z.array(z.string()),
  difficultyRating: z.number().int().min(1).max(5).nullable(),
  estimatedMinutes: z.number().int().nullable(),
  modes: z.array(z.string()),
  mechanics: z.array(z.string()),
  scenarioSlug: z.string().nullable(),
  status: z.enum(["planned", "researching", "research_verified", "scenario_development", "financial_modeling", "visual_development", "playtesting", "ready_for_approval", "published", "archived"]),
  contentVerification: z.enum(["not_started", "in_progress", "sources_cited_pending_review", "verified"]),
  rightsReview: z.enum(["not_started", "pending", "cleared", "not_required"]),
  researchReferences: z.array(z.object({ title: z.string(), url: z.string().url() })),
  notes: z.string().default(""),
  versionHistory: z.array(z.object({ date: z.string(), change: z.string() }))
});
function legendProfile(exec) {
  return {
    ...exec,
    label: "Legend",
    description: "Executive money, and a rival that never takes a round off and answers every move you make.",
    rivalAggressionBp: Math.min(3e4, Math.floor(exec.rivalAggressionBp * 5 / 4)),
    eventSeverityBp: Math.min(3e4, Math.floor(exec.eventSeverityBp * 5 / 4)),
    rivalCounterBp: 3e4,
    rivalPassBp: 0,
    estimates: "hidden",
    definitions: false
  };
}
__name(legendProfile, "legendProfile");
function parseScenario(input) {
  const s = Scenario.parse(input);
  if (!s.difficultyProfiles.legend) s.difficultyProfiles.legend = legendProfile(s.difficultyProfiles.executive);
  return s;
}
__name(parseScenario, "parseScenario");
var isoDay = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
var Isbn13 = z.string().regex(/^97[89]\d{10}$/).refine((v) => {
  const sum = [...v].slice(0, 12).reduce((a, d, i) => a + Number(d) * (i % 2 ? 3 : 1), 0);
  return (10 - sum % 10) % 10 === Number(v[12]);
}, "ISBN-13 check digit does not match");
var MediaVideo = z.object({
  id: z.string().min(1),
  youtubeId: z.string().regex(/^[A-Za-z0-9_-]{11}$/),
  title: z.string().min(1),
  /** The YouTube channel that uploaded it, exactly as YouTube reports it. */
  channel: z.string().min(1),
  /** True when the uploader made or owns the footage (the company, the network, the publisher). */
  official: z.boolean(),
  kind: z.enum(["news", "commercial", "documentary", "explainer", "interview"]),
  /** When the footage is from, e.g. "1985" or "1975 to 1983". */
  year: z.string().min(1),
  startSec: z.number().int().min(0).optional(),
  endSec: z.number().int().min(1).optional(),
  minutes: z.number().int().min(1).optional(),
  /** Why it belongs here, in one line (shown to players). */
  note: z.string().min(1),
  verifiedOn: isoDay
});
var MediaBook = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  authors: z.array(z.string().min(1)).min(1),
  publisher: z.string().min(1),
  year: z.number().int().min(1800).max(2100),
  isbn13: Isbn13,
  note: z.string().min(1),
  verifiedOn: isoDay,
  /** Date this ISBN was confirmed for sale on Bookshop.org (the product page loads). Omit when it is not sold there: no buy link is shown. */
  bookshopVerifiedOn: isoDay.optional()
});
var CampaignMedia = z.object({
  campaignId: z.string().regex(/^BB\d{3}$/),
  clips: z.array(MediaVideo.extend({ scenarioId: z.string().regex(/^BB\d{3}-S\d{2}$/), roundId: z.string().min(1) })),
  videos: z.array(MediaVideo),
  books: z.array(MediaBook)
});

// ../../packages/engine/src/math.ts
var clamp = /* @__PURE__ */ __name((v, lo, hi) => v < lo ? lo : v > hi ? hi : v, "clamp");
var clampIndex = /* @__PURE__ */ __name((v) => clamp(Math.trunc(v), 0, 1e4), "clampIndex");
function mulDivFloor(a, b, d) {
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b) || !Number.isSafeInteger(d) || d === 0) {
    throw new RangeError(`mulDivFloor requires safe integers (got ${a}, ${b}, ${d})`);
  }
  const n = BigInt(a) * BigInt(b);
  const D = BigInt(d);
  let q = n / D;
  if (n % D !== 0n && n < 0n !== D < 0n) q -= 1n;
  const r = Number(q);
  if (!Number.isSafeInteger(r)) throw new RangeError("mulDivFloor overflow");
  return r;
}
__name(mulDivFloor, "mulDivFloor");
function mulExact(a, b) {
  const r = BigInt(a) * BigInt(b);
  const n = Number(r);
  if (!Number.isSafeInteger(n)) throw new RangeError("mulExact overflow");
  return n;
}
__name(mulExact, "mulExact");
function largestRemainder(total, weights) {
  const n = weights.length;
  const out = new Array(n).fill(0);
  if (total <= 0 || n === 0) return out;
  let W = 0;
  for (const w of weights) {
    if (!(w >= 0) || !Number.isFinite(w)) throw new RangeError("largestRemainder: invalid weight");
    W += w;
  }
  if (W <= 0) return out;
  const fracs = [];
  let assigned = 0;
  for (let i = 0; i < n; i++) {
    const exact = total * weights[i] / W;
    const fl = Math.floor(exact);
    out[i] = fl;
    assigned += fl;
    fracs.push({ i, f: exact - fl });
  }
  fracs.sort((a, b) => b.f !== a.f ? b.f - a.f : a.i - b.i);
  let k = 0;
  while (assigned < total && fracs.length) {
    const idx = fracs[k % fracs.length].i;
    if (weights[idx] > 0) {
      out[idx] = out[idx] + 1;
      assigned++;
    }
    k++;
  }
  return out;
}
__name(largestRemainder, "largestRemainder");

// ../../packages/engine/src/prng.ts
function xmur3(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = h << 13 | h >>> 19;
  }
  return () => {
    h = Math.imul(h ^ h >>> 16, 2246822507);
    h = Math.imul(h ^ h >>> 13, 3266489909);
    return (h ^= h >>> 16) >>> 0;
  };
}
__name(xmur3, "xmur3");
function makeRng(seed, ns, round) {
  const h = xmur3(`${seed}|${ns}|${round}`);
  let a = h(), b = h(), c = h(), d = h();
  const nextU32 = /* @__PURE__ */ __name(() => {
    a >>>= 0;
    b >>>= 0;
    c >>>= 0;
    d >>>= 0;
    let t = a + b | 0;
    a = b ^ b >>> 9;
    b = c + (c << 3) | 0;
    c = c << 21 | c >>> 11;
    d = d + 1 | 0;
    t = t + d | 0;
    c = c + t | 0;
    return t >>> 0;
  }, "nextU32");
  for (let i = 0; i < 12; i++) nextU32();
  return {
    nextU32,
    nextInt(n) {
      if (!Number.isInteger(n) || n <= 0 || n > 4294967296) throw new RangeError("nextInt range");
      const limit = 4294967296 - 4294967296 % n;
      let x = nextU32();
      while (x >= limit) x = nextU32();
      return x % n;
    }
  };
}
__name(makeRng, "makeRng");
function weightedPick(rng, weights) {
  let total = 0;
  for (const w of weights) total += Math.max(0, Math.trunc(w));
  if (total <= 0) return -1;
  let r = rng.nextInt(total);
  for (let i = 0; i < weights.length; i++) {
    const w = Math.max(0, Math.trunc(weights[i]));
    if (r < w) return i;
    r -= w;
  }
  return weights.length - 1;
}
__name(weightedPick, "weightedPick");

// ../../packages/engine/src/hash.ts
function stableStringify(value) {
  if (value === null || typeof value !== "object") {
    if (typeof value === "number" && !Number.isFinite(value)) throw new RangeError("non-finite number in state");
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  const obj = value;
  const keys = Object.keys(obj).filter((k) => obj[k] !== void 0).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${stableStringify(obj[k])}`).join(",")}}`;
}
__name(stableStringify, "stableStringify");
function fnv1a32(str, seed) {
  let h = seed >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
__name(fnv1a32, "fnv1a32");
function fingerprint(value) {
  const s = stableStringify(value);
  const a = fnv1a32(s, 2166136261).toString(16).padStart(8, "0");
  const b = fnv1a32(s, 2166136261 ^ 1540483477).toString(16).padStart(8, "0");
  return a + b;
}
__name(fingerprint, "fingerprint");

// ../../packages/engine/src/engine.ts
var INDEX_FIELDS = /* @__PURE__ */ new Set(["awareness", "loyalty", "trust", "innovation", "distribution", "risk"]);
var clone = /* @__PURE__ */ __name((v) => JSON.parse(JSON.stringify(v)), "clone");
var projected = /* @__PURE__ */ new WeakMap();
function forFormat(scenario, format) {
  const cfg = scenario.formatConfig?.[format];
  if (!cfg) return scenario;
  let byFormat = projected.get(scenario);
  if (!byFormat) {
    byFormat = /* @__PURE__ */ new Map();
    projected.set(scenario, byFormat);
  }
  const hit = byFormat.get(format);
  if (hit) return hit;
  const out = {
    ...scenario,
    rounds: cfg.rounds.map((id) => scenario.rounds.find((r) => r.id === id)),
    objectives: cfg.objectives ?? scenario.objectives,
    formatConfig: void 0
  };
  byFormat.set(format, out);
  projected.set(out, /* @__PURE__ */ new Map([[format, out]]));
  return out;
}
__name(forFormat, "forFormat");
function createSession(baseScenario, setup, carry) {
  const scenario = forFormat(baseScenario, setup.format);
  const side = scenario.companies.find((c) => c.id === setup.side && c.playable);
  if (!side) throw new EngineError("invalid_setup", `side ${setup.side} is not a playable company`);
  if (!scenario.difficultyProfiles[setup.difficulty]) throw new EngineError("invalid_setup", "unknown difficulty");
  if (!scenario.formats.includes(setup.format)) throw new EngineError("invalid_setup", `format ${setup.format} not offered`);
  if (typeof setup.seed !== "string" || setup.seed.length < 1 || setup.seed.length > 64) throw new EngineError("invalid_setup", "seed must be 1-64 chars");
  const rival = scenario.companies.find((c) => c.playable && c.id !== side.id);
  if (!rival) throw new EngineError("invalid_setup", "no rival");
  const extras = scenario.companies.filter((c) => c.playable && c.id !== side.id && c.id !== rival.id).map((c) => c.id);
  const profile = scenario.difficultyProfiles[setup.difficulty];
  if (carry && !carry.companies[side.id]) throw new EngineError("invalid_setup", "campaign carry has no state for the player company");
  const companies = scenario.companies.map((c) => {
    const carried = carry?.companies[c.id];
    if (carried) {
      const k = { id: c.id, ...carried, flags: [...carried.flags], unitsSold: 0, shareBp: null, operatingProfitCents: 0, cumulativeOperatingProfitCents: 0 };
      normalizeCompany(k);
      return k;
    }
    const i = c.initial;
    const isPlayer = c.id === side.id;
    const cash = isPlayer ? mulDivFloor(i.cashCents, profile.startingCashBp, 1e4) : i.cashCents;
    const fixed = isPlayer ? mulDivFloor(i.fixedCostCents, profile.sideFixedCostBp?.[c.id] ?? profile.fixedCostBp, 1e4) : i.fixedCostCents;
    return {
      id: c.id,
      cashCents: cash,
      debtCents: i.debtCents,
      priceCents: i.priceCents,
      unitCostCents: i.unitCostCents,
      fixedCostCents: fixed,
      capacity: i.capacity,
      awareness: i.awareness,
      loyalty: i.loyalty,
      trust: i.trust,
      innovation: i.innovation,
      distribution: i.distribution,
      risk: i.risk,
      flags: [],
      unitsSold: 0,
      shareBp: null,
      operatingProfitCents: 0,
      cumulativeOperatingProfitCents: 0
    };
  });
  if (carry && scenario.campaignEntry) {
    const tmp = { companies, market: { demandModifierBp: 1e4 }, globalFlags: [...carry.globalFlags], side: side.id, rivalId: rival.id, round: 0 };
    const ctx = { state: tmp, round: 1, other: /* @__PURE__ */ new Map(), borrow: /* @__PURE__ */ new Map(), negativeScaleBp: 1e4 };
    for (const a of scenario.campaignEntry.adjust) {
      const actors = a.target === "both" ? [side.id, rival.id, ...extras] : [a.target === "player" ? side.id : rival.id];
      for (const actor of actors) {
        if (a.companyId && a.companyId !== actor) continue;
        if (a.when && !allConditions(tmp, actor, a.when, 1)) continue;
        applyEffects(ctx, actor, a.effects);
      }
    }
  }
  const startAlloc = allocateMarket(scenario, { companies, market: { demandModifierBp: 1e4 } });
  const startSold = startAlloc.unitsByCompany.reduce((a, b) => a + b, 0);
  const startShares = startSold > 0 ? largestRemainder(1e4, startAlloc.unitsByCompany) : companies.map(() => 0);
  const playerStartShareBp = startShares[companies.findIndex((c) => c.id === side.id)] ?? 0;
  const bridge = carry && !carry.loan ? profile.sideCampaignLoanCents?.[side.id] ?? 0 : 0;
  const loan = carry ? carry.loan ? { principalCents: carry.loan.principalCents, dueRound: Math.min(carry.loan.roundsFromNow, scenario.rounds.length) } : bridge > 0 ? { principalCents: bridge, dueRound: scenario.rounds.length } : null : profile.loan ? { principalCents: profile.loan.principalCents, dueRound: profile.loan.dueRound } : null;
  const drawn = carry ? bridge : profile.loan?.principalCents ?? 0;
  if (drawn > 0) {
    const p = companies.find((c) => c.id === side.id);
    p.cashCents += drawn;
    p.debtCents += drawn;
  }
  return {
    engineVersion: ENGINE_VERSION,
    scenarioId: scenario.id,
    scenarioVersion: scenario.version,
    seed: setup.seed,
    side: side.id,
    rivalId: rival.id,
    ...extras.length ? { extraRivalIds: extras } : {},
    difficulty: setup.difficulty,
    format: setup.format,
    round: 0,
    totalRounds: scenario.rounds.length,
    playerStartCashCents: companies.find((c) => c.id === side.id).cashCents - (loan?.principalCents ?? 0),
    playerStartShareBp,
    loan,
    status: "active",
    ...carry ? { carriedFrom: carry.fromScenarioId } : {},
    companies,
    market: { demandModifierBp: 1e4 },
    globalFlags: carry ? [...carry.globalFlags] : [],
    pending: carry ? carry.pending.map((p) => ({ dueRound: Math.max(1, p.roundsFromNow), actorId: p.actorId, label: p.label, effects: p.effects })) : [],
    firedEvents: [],
    choices: [],
    lastPlayerTags: [],
    lastRivalActionId: null
  };
}
__name(createSession, "createSession");
function company(state, id) {
  const c = state.companies.find((x) => x.id === id);
  if (!c) throw new EngineError("invalid_state", `unknown company ${id}`);
  return c;
}
__name(company, "company");
function opponentOf(state, id) {
  return id === state.side ? state.rivalId : state.side;
}
__name(opponentOf, "opponentOf");
function snapshot(c) {
  return {
    id: c.id,
    cashCents: c.cashCents,
    debtCents: c.debtCents,
    priceCents: c.priceCents,
    unitCostCents: c.unitCostCents,
    capacity: c.capacity,
    awareness: c.awareness,
    loyalty: c.loyalty,
    trust: c.trust,
    innovation: c.innovation,
    distribution: c.distribution,
    risk: c.risk,
    shareBp: c.shareBp,
    unitsSold: c.unitsSold
  };
}
__name(snapshot, "snapshot");
function checkCondition(state, actorId, cond, roundNumber) {
  const actor = company(state, actorId);
  switch (cond.kind) {
    case "minCash":
      return actor.cashCents >= cond.cents;
    case "flag":
      return actor.flags.includes(cond.flag) === cond.present;
    case "rivalFlag":
      return company(state, opponentOf(state, actorId)).flags.includes(cond.flag) === cond.present;
    case "globalFlag":
      return state.globalFlags.includes(cond.flag) === cond.present;
    case "metricAtLeast":
      return actor[cond.field] >= cond.value;
    case "metricAtMost":
      return actor[cond.field] <= cond.value;
    case "roundAtLeast":
      return roundNumber >= cond.round;
    case "roundAtMost":
      return roundNumber <= cond.round;
  }
}
__name(checkCondition, "checkCondition");
var allConditions = /* @__PURE__ */ __name((state, actorId, conds, round) => conds.every((c) => checkCondition(state, actorId, c, round)), "allConditions");
function targetsFor(state, actorId, target) {
  switch (target) {
    case "self":
      return [company(state, actorId)];
    case "rival":
      return [company(state, opponentOf(state, actorId))];
    case "other":
      return state.companies.filter((c) => c.id !== state.side && c.id !== state.rivalId);
    case "all_brands":
      return state.companies.slice();
    default:
      return [];
  }
}
__name(targetsFor, "targetsFor");
function normalizeCompany(c) {
  for (const f of INDEX_FIELDS) c[f] = clampIndex(c[f]);
  c.priceCents = clamp(c.priceCents, 1, MAX_MONEY_CENTS);
  c.unitCostCents = clamp(c.unitCostCents, 0, MAX_MONEY_CENTS);
  c.fixedCostCents = clamp(c.fixedCostCents, 0, MAX_MONEY_CENTS);
  c.capacity = clamp(c.capacity, 0, 1e9);
  c.debtCents = clamp(c.debtCents, 0, MAX_MONEY_CENTS);
  c.cashCents = clamp(c.cashCents, -MAX_MONEY_CENTS, MAX_MONEY_CENTS);
}
__name(normalizeCompany, "normalizeCompany");
function applyEffects(ctx, actorId, effects) {
  for (const e of effects) applyEffect(ctx, actorId, e);
}
__name(applyEffects, "applyEffects");
function applyEffect(ctx, actorId, e) {
  const { state } = ctx;
  switch (e.op) {
    case "add":
    case "multiply": {
      if (e.target === "market") {
        if (e.field !== "demandModifierBp") throw new EngineError("invalid_state", "bad market field");
        const cur = state.market.demandModifierBp;
        const v = e.op === "add" ? cur + scaleNeg(ctx, e.value) : mulDivFloor(cur, e.factorBp, 1e4);
        state.market.demandModifierBp = clamp(v, 1e3, 3e4);
        return;
      }
      if (e.field === "demandModifierBp") throw new EngineError("invalid_state", "demandModifierBp requires market target");
      for (const c of targetsFor(state, actorId, e.target)) {
        const rec = c;
        const cur = rec[e.field];
        const next = e.op === "add" ? cur + scaleNeg(ctx, e.value) : mulDivFloor(cur, e.factorBp, 1e4);
        if (e.field === "cashCents") ctx.other.set(c.id, (ctx.other.get(c.id) ?? 0) + (next - cur));
        rec[e.field] = next;
        normalizeCompany(c);
      }
      return;
    }
    case "setFlag": {
      if (e.target === "global") {
        state.globalFlags = toggle(state.globalFlags, e.flag, e.on);
      } else {
        const c = company(state, e.target === "self" ? actorId : opponentOf(state, actorId));
        c.flags = toggle(c.flags, e.flag, e.on);
      }
      return;
    }
    case "schedule":
      state.pending.push({ dueRound: ctx.round + e.delay, actorId, label: e.label, effects: clone(e.effects) });
      return;
    case "conditional": {
      const ok = allConditions(state, actorId, e.if, ctx.round);
      applyEffects(ctx, actorId, ok ? e.then : e.else ?? []);
      return;
    }
    case "borrow": {
      const c = company(state, actorId);
      c.debtCents += e.cents;
      c.cashCents += e.cents;
      ctx.borrow.set(c.id, (ctx.borrow.get(c.id) ?? 0) + e.cents);
      normalizeCompany(c);
      return;
    }
  }
}
__name(applyEffect, "applyEffect");
function scaleNeg(ctx, v) {
  return v < 0 ? mulDivFloor(v, ctx.negativeScaleBp, 1e4) : v;
}
__name(scaleNeg, "scaleNeg");
function toggle(list, flag, on) {
  const s = new Set(list);
  if (on) s.add(flag);
  else s.delete(flag);
  return [...s].sort();
}
__name(toggle, "toggle");
function attraction(c, seg, exponent = 1) {
  const ref = seg.referencePriceCents;
  const sens = seg.priceSensitivityBp / 1e4;
  const pc = clamp(0.5 + sens * (ref - c.priceCents) / ref, 0, 1);
  const a = 0.3 * pc + 0.2 * (c.awareness / 1e4) + 0.2 * (c.loyalty / 1e4) + 0.15 * (c.distribution / 1e4) + 0.1 * (c.innovation / 1e4) + 0.05 * (c.trust / 1e4);
  const base = a < 0.01 ? 0.01 : a;
  let out = base;
  for (let i = 1; i < exponent; i++) out *= base;
  return out;
}
__name(attraction, "attraction");
function allocateMarket(scenario, state) {
  const totalDemand = mulDivFloor(scenario.market.baseDemandUnits, state.market.demandModifierBp, 1e4);
  const segUnits = largestRemainder(totalDemand, scenario.segments.map((s) => s.weightBp));
  const cs = state.companies;
  const n = cs.length;
  const alloc = cs.map(() => new Array(scenario.segments.length).fill(0));
  const attr = cs.map((c) => scenario.segments.map((s) => attraction(c, s, scenario.market.attractionExponent)));
  scenario.segments.forEach((_, s) => {
    const split = largestRemainder(segUnits[s], cs.map((_c, ci) => attr[ci][s]));
    split.forEach((u, ci) => {
      alloc[ci][s] = u;
    });
  });
  const total = /* @__PURE__ */ __name((ci) => alloc[ci].reduce((a, b) => a + b, 0), "total");
  let unmet = 0;
  for (let pass = 0; pass <= n; pass++) {
    const freed = new Array(scenario.segments.length).fill(0);
    let anyOver = false;
    for (let ci = 0; ci < n; ci++) {
      const cap = cs[ci].capacity;
      if (total(ci) > cap) {
        anyOver = true;
        const kept = largestRemainder(cap, alloc[ci]);
        kept.forEach((k, s) => {
          freed[s] = freed[s] + alloc[ci][s] - k;
          alloc[ci][s] = k;
        });
      }
    }
    if (!anyOver) break;
    const isLastPass = pass === n;
    freed.forEach((units, s) => {
      if (units <= 0) return;
      const spare = cs.map((c, ci) => Math.max(0, c.capacity - total(ci)));
      const eligibleWeights = cs.map((_c, ci) => spare[ci] > 0 && !isLastPass ? attr[ci][s] : 0);
      if (eligibleWeights.every((w) => w === 0)) {
        unmet += units;
        return;
      }
      const give = largestRemainder(units, eligibleWeights);
      give.forEach((g, ci) => {
        alloc[ci][s] = alloc[ci][s] + g;
      });
    });
  }
  for (let ci = 0; ci < n; ci++) {
    const over = total(ci) - cs[ci].capacity;
    if (over > 0) {
      const kept = largestRemainder(cs[ci].capacity, alloc[ci]);
      alloc[ci] = kept;
      unmet += over;
    }
  }
  const unitsByCompany = cs.map((_c, ci) => total(ci));
  const sold = unitsByCompany.reduce((a, b) => a + b, 0);
  unmet = totalDemand - sold;
  return { totalDemand, unitsByCompany, unmet };
}
__name(allocateMarket, "allocateMarket");
function rivalWeights(scenario, state, roundNumber, aggressionBp, counterBp = 1e4, passBp = 1e4, actorId) {
  const rivalId = actorId ?? state.rivalId;
  const rival = company(state, rivalId);
  return scenario.rivalPolicy.filter((a) => (!a.sides || a.sides.includes(rivalId)) && allConditions(state, rivalId, a.requirements, roundNumber) && rival.cashCents >= a.costCents).map((a) => {
    let w = a.baseWeight;
    for (const m of a.modifiers) {
      const tagOk = m.whenPlayerTag ? state.lastPlayerTags.includes(m.whenPlayerTag) : true;
      const condOk = m.when ? allConditions(state, rivalId, m.when, roundNumber) : true;
      if (tagOk && condOk) w += mulDivFloor(m.addWeight, counterBp, 1e4);
    }
    if (a.aggressive) w = mulDivFloor(Math.max(0, w), aggressionBp, 1e4);
    if (a.id === "hold") w = mulDivFloor(Math.max(0, w), passBp, 1e4);
    return { action: a, weight: Math.max(0, w) };
  });
}
__name(rivalWeights, "rivalWeights");
function eligibleEvents(scenario, state, roundNumber) {
  const round = scenario.rounds[roundNumber - 1];
  return round.events.filter((ev) => (!ev.once || !state.firedEvents.includes(ev.id)) && allConditions(state, state.side, ev.requirements, roundNumber));
}
__name(eligibleEvents, "eligibleEvents");
function applyTurn(baseScenario, prev, optionId, opts = {}) {
  const scenario = forFormat(baseScenario, prev.format);
  if (prev.status !== "active") throw new EngineError("game_over", "session is finished");
  if (prev.scenarioId !== scenario.id || prev.scenarioVersion !== scenario.version) throw new EngineError("invalid_state", "scenario version mismatch");
  const round = scenario.rounds[prev.round];
  if (!round) throw new EngineError("game_over", "no rounds remaining");
  const n = prev.round + 1;
  const profile = scenario.difficultyProfiles[prev.difficulty];
  if (typeof optionId !== "string") throw new EngineError("invalid_option", "option id required");
  const option = round.options.find((o) => o.id === optionId);
  if (!option) throw new EngineError("invalid_option", `unknown option ${optionId}`);
  if (option.sides && !option.sides.includes(prev.side)) throw new EngineError("ineligible", `option ${optionId} is not available to this side`);
  if (!allConditions(prev, prev.side, option.requirements, n)) throw new EngineError("ineligible", `option ${optionId} is not available`);
  if (company(prev, prev.side).cashCents < option.costCents) throw new EngineError("unaffordable", `option ${optionId} costs more than available cash`);
  const state = clone(prev);
  const ctx = { state, round: n, other: /* @__PURE__ */ new Map(), borrow: /* @__PURE__ */ new Map(), negativeScaleBp: 1e4 };
  const before = state.companies.map(snapshot);
  const cashStart = new Map(state.companies.map((c) => [c.id, c.cashCents]));
  const actionOpex = /* @__PURE__ */ new Map();
  const capex = /* @__PURE__ */ new Map();
  const explanations = [];
  const debit = /* @__PURE__ */ __name((id, cents, kind) => {
    const c = company(state, id);
    c.cashCents -= cents;
    const m = kind === "opex" ? actionOpex : capex;
    m.set(id, (m.get(id) ?? 0) + cents);
  }, "debit");
  debit(state.side, option.costCents, option.costKind);
  const dueEffects = [];
  const due = state.pending.filter((p) => p.dueRound === n);
  state.pending = state.pending.filter((p) => p.dueRound !== n);
  for (const p of due) {
    applyEffects(ctx, p.actorId, p.effects);
    dueEffects.push({ actorId: p.actorId, label: p.label });
  }
  applyEffects(ctx, state.side, option.effects);
  let rivalAction = null;
  let extraRivalActions;
  if (!opts.preview) {
    const weighted = rivalWeights(scenario, state, n, profile.rivalAggressionBp, profile.rivalCounterBp, profile.rivalPassBp);
    const idx = weightedPick(makeRng(state.seed, "rival", n), weighted.map((w) => w.weight));
    if (idx >= 0) {
      const a = weighted[idx].action;
      debit(state.rivalId, a.costCents, a.costKind);
      applyEffects(ctx, state.rivalId, a.effects);
      rivalAction = { id: a.id, label: a.label, headline: a.headline };
      state.lastRivalActionId = a.id;
    } else {
      state.lastRivalActionId = null;
    }
    for (const xid of state.extraRivalIds ?? []) {
      if (company(state, xid).cashCents < 0) continue;
      const xw = rivalWeights(scenario, state, n, profile.rivalAggressionBp, profile.rivalCounterBp, profile.rivalPassBp, xid);
      const xi = weightedPick(makeRng(state.seed, `rival:${xid}`, n), xw.map((w) => w.weight));
      if (xi < 0) continue;
      const xa = xw[xi].action;
      debit(xid, xa.costCents, xa.costKind);
      applyEffects(ctx, xid, xa.effects);
      (extraRivalActions ??= []).push({ companyId: xid, id: xa.id, label: xa.label, headline: xa.headline });
    }
  }
  let event = null;
  if (!opts.preview) {
    const evs = eligibleEvents(scenario, state, n);
    const weights = [round.quietWeight, ...evs.map((e) => e.weight)];
    const pick = weightedPick(makeRng(state.seed, "event", n), weights);
    if (pick > 0) {
      const ev = evs[pick - 1];
      ctx.negativeScaleBp = profile.eventSeverityBp;
      applyEffects(ctx, state.side, ev.effects);
      ctx.negativeScaleBp = 1e4;
      state.firedEvents.push(ev.id);
      event = { id: ev.id, headline: ev.headline, body: ev.body };
    }
  }
  let riskTriggered = null;
  if (!opts.preview && option.risk && option.risk.chanceBp > 0) {
    const playerRisk = company(state, state.side).risk;
    const chance = clamp(option.risk.chanceBp + mulDivFloor(playerRisk - 5e3, 2500, 1e4), 0, 1e4);
    const roll = makeRng(state.seed, "risk", n).nextInt(1e4);
    if (roll < chance) {
      ctx.negativeScaleBp = profile.eventSeverityBp;
      applyEffects(ctx, state.side, option.risk.effects);
      ctx.negativeScaleBp = 1e4;
      riskTriggered = { label: option.risk.label };
    }
  }
  const alloc = allocateMarket(scenario, state);
  const totalSold = alloc.unitsByCompany.reduce((a, b) => a + b, 0);
  const shares = totalSold > 0 ? largestRemainder(1e4, alloc.unitsByCompany) : null;
  const ledgers = state.companies.map((c, ci) => {
    const units = alloc.unitsByCompany[ci];
    const revenue = mulExact(units, c.priceCents);
    const cogs = mulExact(units, c.unitCostCents);
    const gross = revenue - cogs;
    const interest = mulDivFloor(c.debtCents, scenario.market.interestRateBpPerRound, 1e4);
    const opex = actionOpex.get(c.id) ?? 0;
    const other = ctx.other.get(c.id) ?? 0;
    const operating = gross - c.fixedCostCents - opex - interest + other;
    const repayment = state.loan && c.id === state.side && state.loan.dueRound === n ? Math.min(c.debtCents, state.loan.principalCents) : 0;
    c.debtCents -= repayment;
    c.cashCents = c.cashCents + revenue - cogs - c.fixedCostCents - interest - repayment;
    normalizeCompany(c);
    c.unitsSold = units;
    c.shareBp = shares ? shares[ci] : null;
    c.operatingProfitCents = operating;
    c.cumulativeOperatingProfitCents += operating;
    return {
      companyId: c.id,
      cashStartCents: cashStart.get(c.id),
      actionOpexCents: opex,
      capexCents: capex.get(c.id) ?? 0,
      revenueCents: revenue,
      cogsCents: cogs,
      grossProfitCents: gross,
      fixedCostCents: c.fixedCostCents,
      interestCents: interest,
      otherItemsCents: other,
      operatingProfitCents: operating,
      borrowingCents: ctx.borrow.get(c.id) ?? 0,
      debtRepaymentCents: repayment,
      cashEndCents: c.cashCents,
      unitsSold: units,
      capacity: c.capacity,
      priceCents: c.priceCents,
      unitCostCents: c.unitCostCents
    };
  });
  for (const c of state.companies) {
    c.awareness = clampIndex(c.awareness - mulDivFloor(c.awareness, 400, 1e4));
    c.loyalty = clampIndex(c.loyalty + mulDivFloor(c.trust - c.loyalty, 800, 1e4));
  }
  state.round = n;
  state.choices.push(option.id);
  state.lastPlayerTags = option.tags.slice();
  const player = company(state, state.side);
  if (player.cashCents < 0) state.status = "insolvent";
  else if (state.round >= state.totalRounds) state.status = "complete";
  explanations.push(...explain(scenario, state, option, ledgers, alloc, before));
  const result = {
    round: n,
    roundId: round.id,
    optionId: option.id,
    optionTitle: option.title,
    rivalAction,
    ...extraRivalActions ? { extraRivalActions } : {},
    event,
    riskTriggered,
    dueEffects,
    before,
    after: state.companies.map(snapshot),
    ledgers,
    totalDemandUnits: alloc.totalDemand,
    totalUnitsSold: totalSold,
    unmetDemandUnits: alloc.unmet,
    explanations,
    status: state.status,
    stateHash: hashState(state)
  };
  return { state, result };
}
__name(applyTurn, "applyTurn");
function hashState(state) {
  return fingerprint(state);
}
__name(hashState, "hashState");
function explain(scenario, state, option, ledgers, alloc, before) {
  const out = [];
  const pi = state.companies.findIndex((c) => c.id === state.side);
  const L = ledgers[pi];
  const p = state.companies[pi];
  const b = before[pi];
  out.push(`${option.title}: ${option.tradeoff}`);
  if (L.unitsSold >= L.capacity && L.capacity > 0) out.push("You sold every unit you could make. Capacity, not demand, limited revenue this round.");
  if (alloc.unmet > 0) out.push(`${alloc.unmet.toLocaleString("en-US")} units of demand went unserved across the market because brands ran out of capacity.`);
  if (b.shareBp !== null && p.shareBp !== null) {
    const d = p.shareBp - b.shareBp;
    if (Math.abs(d) >= 50) out.push(`Your share ${d > 0 ? "rose" : "fell"} ${(Math.abs(d) / 100).toFixed(1)} points as customers compared price, awareness, loyalty and reach.`);
  }
  if (L.actionOpexCents > 0) out.push("One-time spending was booked as an operating expense this round, so profit dips now even if the benefit lands later.");
  if (L.capexCents > 0 && !option.tradeoff.includes("not an operating expense")) out.push("Capital spending reduced cash but is not an operating expense, so it does not reduce operating profit.");
  if (L.debtRepaymentCents > 0) out.push(`Your loan came due: ${"$"}${(L.debtRepaymentCents / 100).toLocaleString("en-US")} left your cash this round. Repaying debt is a financing cash flow, so it reduces cash but not operating profit.`);
  if (state.loan && state.loan.dueRound > state.round && state.status === "active") out.push(`Your loan of ${"$"}${(state.loan.principalCents / 100).toLocaleString("en-US")} is due at the end of round ${state.loan.dueRound}. Keep enough cash to pay it.`);
  if (state.pending.some((x) => x.actorId === state.side)) out.push("You have effects still in motion. Watch for them in future rounds.");
  void scenario;
  return out;
}
__name(explain, "explain");
function replay(scenario, setup, choices, carry) {
  let state = createSession(scenario, setup, carry);
  const results = [];
  for (const id of choices) {
    const r = applyTurn(scenario, state, id);
    state = r.state;
    results.push(r.result);
  }
  return { state, results };
}
__name(replay, "replay");

// ../../packages/engine/src/score.ts
var INSOLVENCY_SCORE_CAP = 250;
function metricValue(state, metric) {
  const p = state.companies.find((c) => c.id === state.side);
  switch (metric) {
    case "cumulativeOperatingProfitCents":
      return p.cumulativeOperatingProfitCents;
    case "finalShareBp":
      return p.shareBp ?? 0;
    case "finalCashCents":
      return p.cashCents;
    case "shareGainBp":
      return (p.shareBp ?? 0) - state.playerStartShareBp;
    // Net of any debt still owed, so borrowing can never pad the score.
    case "cashRetainedBp":
      return state.playerStartCashCents > 0 ? mulDivFloor(Math.max(0, p.cashCents - p.debtCents), 1e4, state.playerStartCashCents) : 0;
    case "finalTrust":
      return p.trust;
    case "finalInnovation":
      return p.innovation;
    case "finalAwareness":
      return p.awareness;
    default:
      throw new RangeError(`unknown metric ${metric}`);
  }
}
__name(metricValue, "metricValue");
function scoreSession(baseScenario, state) {
  const scenario = forFormat(baseScenario, state.format);
  const components = scenario.objectives.map((o) => {
    const value = metricValue(state, o.metric);
    const span = o.target - o.baseline;
    let att = span === 0 ? value >= o.target ? 1e4 : 0 : mulDivFloor(value - o.baseline, 1e4, span);
    att = clamp(att, 0, 1e4);
    if (o.direction === "lower") att = 1e4 - att;
    const points = mulDivFloor(o.weight, att, 1e3);
    return { metric: o.metric, label: o.label, value, baseline: o.baseline, target: o.target, weight: o.weight, attainmentBp: att, points };
  });
  let score = components.reduce((a, c) => a + c.points, 0);
  const capped = state.status === "insolvent" && score > INSOLVENCY_SCORE_CAP;
  if (capped) score = INSOLVENCY_SCORE_CAP;
  return {
    score,
    maxScore: 1e3,
    components,
    capped,
    rule: "Each objective earns weight x attainment (0 to 100% between baseline and target), totaling up to 1000. Points round down. Insolvency caps the score at 250."
  };
}
__name(scoreSession, "scoreSession");

// ../../packages/engine/src/index.ts
function cohortKey(slug, version, setup, dailyDate) {
  return `${slug}@${version}|${setup.side}|${setup.difficulty}|${setup.format}${dailyDate ? `|${dailyDate}` : ""}`;
}
__name(cohortKey, "cohortKey");

// src/aliases.ts
var ADJECTIVES = [
  "Bold",
  "Bright",
  "Brisk",
  "Calm",
  "Clever",
  "Crimson",
  "Daring",
  "Electric",
  "Fearless",
  "Fierce",
  "Golden",
  "Grand",
  "Keen",
  "Lucky",
  "Lunar",
  "Mighty",
  "Neon",
  "Nimble",
  "Noble",
  "Quick",
  "Quiet",
  "Rapid",
  "Royal",
  "Sharp",
  "Silent",
  "Sly",
  "Solar",
  "Steady",
  "Swift",
  "Velvet",
  "Violet",
  "Wild",
  "Wise",
  "Cosmic",
  "Magenta",
  "Iron",
  "Silver",
  "Stellar",
  "True",
  "Prime"
];
var NOUNS = [
  "Analyst",
  "Architect",
  "Banker",
  "Builder",
  "Captain",
  "Challenger",
  "Closer",
  "Comet",
  "Founder",
  "Falcon",
  "Fox",
  "Hawk",
  "Lion",
  "Maverick",
  "Merchant",
  "Navigator",
  "Operator",
  "Owl",
  "Panther",
  "Pilot",
  "Rival",
  "Rocket",
  "Scout",
  "Strategist",
  "Tiger",
  "Titan",
  "Trader",
  "Tycoon",
  "Visionary",
  "Wolf",
  "Dealmaker",
  "Marketer",
  "Brandsmith",
  "Disruptor",
  "Contender",
  "Champion",
  "Planner",
  "Pioneer",
  "Ranger",
  "Sage"
];
function makeAlias(bytes) {
  const a = ADJECTIVES[bytes[0] % ADJECTIVES.length];
  const n = NOUNS[bytes[1] % NOUNS.length];
  const d = bytes[2] % 90 + 10;
  return `${a} ${n} ${d}`;
}
__name(makeAlias, "makeAlias");

// src/scenarios.ts
async function sha256Hex(data) {
  const bytes = typeof data === "string" ? new TextEncoder().encode(data) : data;
  const d = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(sha256Hex, "sha256Hex");
function remoteSource(manifest, origin, fetcher = fetch) {
  const cache = /* @__PURE__ */ new Map();
  const load = /* @__PURE__ */ __name(async (slug) => {
    const entry = manifest.scenarios[slug];
    if (!entry) return void 0;
    const res = await fetcher(`${origin.replace(/\/$/, "")}/data/scenarios/${encodeURIComponent(slug)}.json`, { cf: { cacheTtl: 3600 } });
    if (!res.ok) throw new Error(`content_fetch_${res.status}`);
    const text = await res.text();
    if (await sha256Hex(text) !== entry.sha256) throw new Error("content_hash_mismatch");
    const s = parseScenario(JSON.parse(text));
    if (s.version !== entry.version || s.slug !== slug) throw new Error("content_manifest_mismatch");
    return s;
  }, "load");
  return {
    get(slug) {
      let p = cache.get(slug);
      if (!p) {
        p = load(slug);
        cache.set(slug, p);
        p.catch(() => cache.delete(slug));
      }
      return p;
    },
    dailySlug: /* @__PURE__ */ __name(() => manifest.dailySlug, "dailySlug")
  };
}
__name(remoteSource, "remoteSource");

// src/app.ts
var MAX_BODY = 8 * 1024;
var MAX_REROLLS = 5;
var Difficulty2 = z.enum(["explorer", "competitor", "executive", "legend"]);
var Setup = z.object({
  seed: z.string().min(1).max(64),
  side: z.string().min(1).max(64),
  difficulty: Difficulty2,
  format: z.enum(["quick", "campaign", "daily"])
}).strict();
var VerifyBody = z.object({
  scenarioId: z.string().max(64),
  version: z.number().int().min(1),
  setup: Setup,
  choices: z.array(z.string().max(64)).max(12),
  claimedStateHash: z.string().max(64).optional(),
  claimedScore: z.number().int().optional()
}).strict();
var RunBody = z.object({
  slug: z.string().min(1).max(80),
  version: z.number().int().min(1),
  setup: Setup,
  choices: z.array(z.string().max(64)).min(1).max(12),
  dailyDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional()
}).strict();
var b64url = /* @__PURE__ */ __name((b) => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), "b64url");
var day = /* @__PURE__ */ __name((d) => d.toISOString().slice(0, 10), "day");
function createApp(deps) {
  const now = deps.now ?? (() => /* @__PURE__ */ new Date());
  const random = deps.random ?? ((n) => crypto.getRandomValues(new Uint8Array(n)));
  const runsPerHour = deps.runsPerHour ?? 60;
  const app = new Hono2();
  app.use("/api/*", cors({
    origin: /* @__PURE__ */ __name((o) => (deps.allowedOrigins ?? []).includes(o) ? o : null, "origin"),
    allowMethods: ["GET", "POST", "DELETE", "OPTIONS"],
    allowHeaders: ["content-type", "authorization"],
    maxAge: 86400
  }));
  app.use("*", async (c, next) => {
    await next();
    c.header("X-Content-Type-Options", "nosniff");
    if (!c.res.headers.get("Cache-Control")) c.header("Cache-Control", "no-store");
  });
  app.use("/api/*", async (c, next) => {
    const auth = c.req.header("authorization");
    const token = auth?.startsWith("Bearer ") ? auth.slice(7).trim() : "";
    c.set("player", token && token.length <= 64 ? await deps.store.playerByTokenHash(await sha256Hex(token)) : null);
    await next();
  });
  async function body(c, schema) {
    if (Number(c.req.header("content-length") ?? "0") > MAX_BODY) return { ok: false, error: "payload_too_large", status: 413 };
    let raw2;
    try {
      raw2 = await c.req.json();
    } catch {
      return { ok: false, error: "invalid_json", status: 400 };
    }
    const p = schema.safeParse(raw2);
    return p.success ? { ok: true, data: p.data } : { ok: false, error: "invalid_request", status: 400 };
  }
  __name(body, "body");
  app.get("/api/health", (c) => c.json({ ok: true, engineVersion: ENGINE_VERSION }));
  app.post("/api/players", async (c) => {
    const token = b64url(random(32));
    const p = { id: b64url(random(12)), alias: makeAlias(random(3)), tokenHash: await sha256Hex(token), rerolls: 0, createdAt: now().toISOString() };
    await deps.store.createPlayer(p);
    return c.json({ token, alias: p.alias, rerollsLeft: MAX_REROLLS }, 201);
  });
  app.get("/api/me", async (c) => {
    const p = c.get("player");
    if (!p) return c.json({ error: "unauthenticated" }, 401);
    return c.json({ alias: p.alias, rerollsLeft: Math.max(0, MAX_REROLLS - p.rerolls), createdAt: p.createdAt });
  });
  app.post("/api/me/alias", async (c) => {
    const p = c.get("player");
    if (!p) return c.json({ error: "unauthenticated" }, 401);
    if (p.rerolls >= MAX_REROLLS) return c.json({ error: "no_rerolls_left" }, 429);
    const alias = makeAlias(random(3));
    await deps.store.updateAlias(p.id, alias, p.rerolls + 1);
    return c.json({ alias, rerollsLeft: MAX_REROLLS - p.rerolls - 1 });
  });
  app.get("/api/me/export", async (c) => {
    const p = c.get("player");
    if (!p) return c.json({ error: "unauthenticated" }, 401);
    const runs = await deps.store.runsForPlayer(p.id);
    return c.json({ alias: p.alias, createdAt: p.createdAt, runs: runs.map(({ playerId: _x, id: _y, ...r }) => r) });
  });
  app.delete("/api/me", async (c) => {
    const p = c.get("player");
    if (!p) return c.json({ error: "unauthenticated" }, 401);
    await deps.store.deletePlayer(p.id);
    return c.json({ deleted: true });
  });
  app.post("/api/verify", async (c) => {
    const b = await body(c, VerifyBody);
    if (!b.ok) return c.json({ error: b.error }, b.status);
    const s = await deps.scenarios.get(b.data.scenarioId);
    if (!s) return c.json({ error: "unknown_scenario" }, 404);
    if (s.version !== b.data.version) return c.json({ error: "version_mismatch", current: s.version }, 409);
    try {
      const { state } = replay(s, b.data.setup, b.data.choices);
      const score = scoreSession(s, state);
      const stateHash = hashState(state);
      return c.json({
        verified: true,
        complete: state.status !== "active",
        status: state.status,
        stateHash,
        score: score.score,
        components: score.components,
        hashMatches: b.data.claimedStateHash ? b.data.claimedStateHash === stateHash : null,
        scoreMatches: b.data.claimedScore !== void 0 ? b.data.claimedScore === score.score : null
      });
    } catch (e) {
      if (e instanceof EngineError) return c.json({ verified: false, error: e.code, message: e.message }, 400);
      throw e;
    }
  });
  app.post("/api/runs", async (c) => {
    const p = c.get("player");
    if (!p) return c.json({ error: "unauthenticated" }, 401);
    const b = await body(c, RunBody);
    if (!b.ok) return c.json({ error: b.error }, b.status);
    const { slug, version, setup, choices, dailyDate } = b.data;
    const t = now();
    const isDaily = setup.format === "daily";
    if (isDaily !== !!dailyDate) return c.json({ error: "invalid_request" }, 400);
    if (isDaily) {
      const today = day(t), yesterday = day(new Date(t.getTime() - 864e5));
      if (dailyDate !== today && dailyDate !== yesterday) return c.json({ error: "daily_closed" }, 409);
      if (slug !== deps.scenarios.dailySlug() || setup.seed !== `daily-${dailyDate}-${setup.difficulty}`) return c.json({ error: "not_the_daily" }, 400);
    }
    const s = await deps.scenarios.get(slug);
    if (!s) return c.json({ error: "unknown_scenario" }, 404);
    if (s.version !== version) return c.json({ error: "version_mismatch", current: s.version }, 409);
    if (!s.formats.includes(setup.format)) return c.json({ error: "format_not_offered" }, 400);
    const runKey = await sha256Hex(JSON.stringify([slug, version, setup, choices]));
    const cohort = cohortKey(slug, version, setup, dailyDate);
    const existing = await deps.store.runByKey(p.id, runKey);
    if (!existing) {
      if (await deps.store.countRunsSince(p.id, new Date(t.getTime() - 36e5).toISOString()) >= runsPerHour) return c.json({ error: "rate_limited" }, 429);
      let state;
      try {
        state = replay(s, setup, choices).state;
      } catch (e) {
        if (e instanceof EngineError) return c.json({ error: e.code, message: e.message }, 400);
        throw e;
      }
      if (state.status === "active") return c.json({ error: "run_not_finished" }, 400);
      await deps.store.insertRun({
        id: b64url(random(12)),
        playerId: p.id,
        cohort,
        slug,
        version,
        side: setup.side,
        difficulty: setup.difficulty,
        format: setup.format,
        dailyDate: dailyDate ?? null,
        seed: setup.seed,
        choices: JSON.stringify(choices),
        runKey,
        stateHash: hashState(state),
        score: scoreSession(s, state).score,
        status: state.status,
        createdAt: t.toISOString()
      });
    }
    const run = existing ?? await deps.store.runByKey(p.id, runKey);
    const entry = await deps.store.playerEntry(p.id, cohort, isDaily);
    const pos = await deps.store.position(cohort, isDaily, entry.score, entry.createdAt);
    return c.json({
      cohort,
      score: run.score,
      status: run.status,
      counted: entry.id === run.id,
      /** Daily: only the first finished run counts. Others: your best run counts. */
      entryScore: entry.score,
      rank: pos.above + 1,
      players: pos.total,
      alias: p.alias
    }, existing ? 200 : 201);
  });
  app.get("/api/rankings", async (c) => {
    const cohort = c.req.query("cohort") ?? "";
    if (!/^[a-z0-9-]+@\d+\|[a-z0-9-]+\|(explorer|competitor|executive|legend)\|(quick|campaign|daily)(\|\d{4}-\d{2}-\d{2})?$/.test(cohort)) return c.json({ error: "invalid_cohort" }, 400);
    const daily = cohort.includes("|daily|");
    const limit = Math.min(100, Math.max(1, Number(c.req.query("limit") ?? 25) || 25));
    const rows = await deps.store.rankings(cohort, daily, limit);
    const me = c.get("player");
    let you = null;
    if (me) {
      const e = await deps.store.playerEntry(me.id, cohort, daily);
      if (e) you = { rank: (await deps.store.position(cohort, daily, e.score, e.createdAt)).above + 1, score: e.score };
    }
    const total = rows.length ? (await deps.store.position(cohort, daily, -1, "")).total : 0;
    c.header("Cache-Control", me ? "no-store" : "public, max-age=30");
    return c.json({ cohort, players: total, rows: rows.map((r, i) => ({ rank: i + 1, alias: r.alias, score: r.score, you: !!me && r.playerId === me.id })), you });
  });
  app.notFound((c) => c.json({ error: "not_found" }, 404));
  app.onError((_e, c) => c.json({ error: "internal" }, 500));
  return app;
}
__name(createApp, "createApp");

// src/d1store.ts
var toRun = /* @__PURE__ */ __name((r) => ({
  id: r.id,
  playerId: r.player_id,
  cohort: r.cohort,
  slug: r.slug,
  version: r.version,
  side: r.side,
  difficulty: r.difficulty,
  format: r.format,
  dailyDate: r.daily_date,
  seed: r.seed,
  choices: r.choices,
  runKey: r.run_key,
  stateHash: r.state_hash,
  score: r.score,
  status: r.status,
  createdAt: r.created_at
}), "toRun");
var ORDER = /* @__PURE__ */ __name((daily) => daily ? "created_at ASC, id ASC" : "score DESC, created_at ASC, id ASC", "ORDER");
var ENTRIES = /* @__PURE__ */ __name((daily) => `SELECT * FROM (SELECT runs.*, ROW_NUMBER() OVER (PARTITION BY player_id ORDER BY ${ORDER(daily)}) AS rn FROM runs WHERE cohort = ?1) WHERE rn = 1`, "ENTRIES");
var D1Store = class {
  constructor(db) {
    this.db = db;
  }
  db;
  static {
    __name(this, "D1Store");
  }
  async createPlayer(p) {
    await this.db.prepare("INSERT INTO players (id, alias, token_hash, rerolls, created_at) VALUES (?1, ?2, ?3, ?4, ?5)").bind(p.id, p.alias, p.tokenHash, p.rerolls, p.createdAt).run();
  }
  async playerByTokenHash(h) {
    const r = await this.db.prepare("SELECT id, alias, token_hash, rerolls, created_at FROM players WHERE token_hash = ?1").bind(h).first();
    return r ? { id: r.id, alias: r.alias, tokenHash: r.token_hash, rerolls: r.rerolls, createdAt: r.created_at } : null;
  }
  async updateAlias(id, alias, rerolls) {
    await this.db.prepare("UPDATE players SET alias = ?2, rerolls = ?3 WHERE id = ?1").bind(id, alias, rerolls).run();
  }
  async deletePlayer(id) {
    await this.db.prepare("DELETE FROM runs WHERE player_id = ?1").bind(id).run();
    await this.db.prepare("DELETE FROM players WHERE id = ?1").bind(id).run();
  }
  async runByKey(playerId, key) {
    const r = await this.db.prepare("SELECT * FROM runs WHERE player_id = ?1 AND run_key = ?2").bind(playerId, key).first();
    return r ? toRun(r) : null;
  }
  async playerEntry(playerId, cohort, daily) {
    const r = await this.db.prepare(`SELECT * FROM runs WHERE cohort = ?1 AND player_id = ?2 ORDER BY ${ORDER(daily)} LIMIT 1`).bind(cohort, playerId).first();
    return r ? toRun(r) : null;
  }
  async countRunsSince(playerId, since) {
    const r = await this.db.prepare("SELECT COUNT(*) AS n FROM runs WHERE player_id = ?1 AND created_at >= ?2").bind(playerId, since).first();
    return r?.n ?? 0;
  }
  async insertRun(r) {
    await this.db.prepare("INSERT INTO runs (id, player_id, cohort, slug, version, side, difficulty, format, daily_date, seed, choices, run_key, state_hash, score, status, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16)").bind(r.id, r.playerId, r.cohort, r.slug, r.version, r.side, r.difficulty, r.format, r.dailyDate, r.seed, r.choices, r.runKey, r.stateHash, r.score, r.status, r.createdAt).run();
  }
  async rankings(cohort, daily, limit) {
    const { results } = await this.db.prepare(`SELECT e.player_id, p.alias, e.score, e.created_at FROM (${ENTRIES(daily)}) e JOIN players p ON p.id = e.player_id ORDER BY e.score DESC, e.created_at ASC LIMIT ?2`).bind(cohort, limit).all();
    return results.map((r) => ({ playerId: r.player_id, alias: r.alias, score: r.score, createdAt: r.created_at }));
  }
  async position(cohort, daily, score, createdAt) {
    const r = await this.db.prepare(`SELECT SUM(CASE WHEN score > ?2 OR (score = ?2 AND created_at < ?3) THEN 1 ELSE 0 END) AS above, COUNT(*) AS total FROM (${ENTRIES(daily)})`).bind(cohort, score, createdAt).first();
    return { above: r?.above ?? 0, total: r?.total ?? 0 };
  }
  async runsForPlayer(playerId) {
    const { results } = await this.db.prepare("SELECT * FROM runs WHERE player_id = ?1 ORDER BY created_at").bind(playerId).all();
    return results.map(toRun);
  }
};

// src/manifest.json
var manifest_default = {
  dailySlug: "fizz-frontier",
  scenarios: {
    "fizz-frontier": {
      id: "fizz-frontier",
      version: 3,
      sha256: "4eed0a5e034f1c4a44afe0b27e5485c028c94e58a2876c2fd26caf2aa2ae8c48",
      formats: [
        "quick",
        "campaign",
        "daily"
      ],
      fictional: true
    },
    "coca-cola-vs-pepsi": {
      id: "cola-wars-1975",
      version: 1,
      sha256: "5e3a5d68e24e9e252297b21dcbc1c5b82372a718dd45d0d7ba2c0f9ca1f79a2a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "nike-vs-adidas": {
      id: "sneaker-wars-1984",
      version: 1,
      sha256: "c5d98081d879689830b809deea33eeaeca397a0406d2cc92e81e53076d3ee047",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "spin-cycle": {
      id: "spin-cycle",
      version: 1,
      sha256: "3c3268947e9ae0528997d5c9dc46febbe940f9d471ea7b61b1f15b47262966ad",
      formats: [
        "quick"
      ],
      fictional: true
    },
    "heat-check": {
      id: "heat-check",
      version: 1,
      sha256: "0552958d785efe76125f77c94a7143e934dce1a0886a18cdf75ee94173598d7d",
      formats: [
        "quick"
      ],
      fictional: true
    },
    "bb001-s01-pepsi-challenge": {
      id: "bb001-s01-pepsi-challenge",
      version: 1,
      sha256: "e7a4c81df932930216f049a509c85e78b772f60bbcae353b08e706bd00359588",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb001-s02-diet-cola-battle": {
      id: "bb001-s02-diet-cola-battle",
      version: 2,
      sha256: "b9fa0b0722a0dba9351068207fe13d0ef3a831bb3ac1016812acad201af9b240",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb001-s03-celebrity-advantage": {
      id: "bb001-s03-celebrity-advantage",
      version: 2,
      sha256: "4b94b317e28d4cefa57e28edd3728f300b1ffab8528ce932fcf47b544e679a75",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb001-s04-new-coke-decision": {
      id: "bb001-s04-new-coke-decision",
      version: 2,
      sha256: "b38ccec302b008506ad65f45a5c5f7e05e7739522b6b8101a80cd8e438471b07",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb001-s05-global-domination": {
      id: "bb001-s05-global-domination",
      version: 2,
      sha256: "1c5cd14620d1ba2cb5a6105d1edb43682f205e3c4a5efb4b540536e073a5be7a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb002-s01-the-rookie": {
      id: "bb002-s01-the-rookie",
      version: 1,
      sha256: "fec5ef863f5d66d052d6f518257dab302f94b34232875e1ea8a4081d2bbedb44",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb002-s02-aerobics-and-air": {
      id: "bb002-s02-aerobics-and-air",
      version: 1,
      sha256: "bfa0680494e3c9336478997bc773548f72a8a9f317e04a78c5345cd3ef59505b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb002-s03-just-do-it": {
      id: "bb002-s03-just-do-it",
      version: 1,
      sha256: "5fd19dc2aaeed11f45b1e97035101e56d5ec8d86a1691113bb2fb54847db8ca3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb002-s04-the-turnaround": {
      id: "bb002-s04-the-turnaround",
      version: 1,
      sha256: "f7331d90a7713f8f3cc6fc7762dc12bddccd1aef6eb31d7fb3f0f4999dd5a6e7",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb002-s05-the-world-game": {
      id: "bb002-s05-the-world-game",
      version: 1,
      sha256: "3c51d5537f95d78d53579f3da4f0de7ebdd645d0c1406071394abebe25f82da3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb003-s01-subscription-bet": {
      id: "bb003-s01-subscription-bet",
      version: 1,
      sha256: "d8ba9de9b8490256f23db0fba3781169803bbbb42690c79190208fd7f144fe9e",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb003-s02-mailbox-vs-megastore": {
      id: "bb003-s02-mailbox-vs-megastore",
      version: 2,
      sha256: "5ddb25b5eeed5386ccd3101beb9fb6375ab8afc50a7daef5fb1fc3b29fc1720d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb003-s03-late-fee-war": {
      id: "bb003-s03-late-fee-war",
      version: 2,
      sha256: "3bc0d1d9cbaae0997ad2406d07ebe827db2d26040675285006167c154ec98e26",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb003-s04-total-access": {
      id: "bb003-s04-total-access",
      version: 2,
      sha256: "49fc0005f5661628f875797770cfcd74dd59b7e0663c293cb9a2001a8bfca4ef",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb003-s05-streams-and-kiosks": {
      id: "bb003-s05-streams-and-kiosks",
      version: 2,
      sha256: "9233cba77b62109a54d26b50f5d49c9215fe499d740b411fe4bb50c74ce8ff77",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb004-s01-have-it-your-way": {
      id: "bb004-s01-have-it-your-way",
      version: 1,
      sha256: "3029b2b349d34d888d9e9b7397985ee7d871425dc6c8875c5875d20add4c4fd9",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb004-s02-battle-of-the-burgers": {
      id: "bb004-s02-battle-of-the-burgers",
      version: 2,
      sha256: "7aab2943f4bec1c4cad953c9ec42d49c74c08e27104c2ea1ce80e8a11b33b74d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb004-s03-wheres-herb": {
      id: "bb004-s03-wheres-herb",
      version: 2,
      sha256: "cfebf4717f43c84a76ca2d683a6c04d545a3b6f798f914034e529af73e89fb62",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb004-s04-new-owners": {
      id: "bb004-s04-new-owners",
      version: 2,
      sha256: "294beaec1cf056f2fadecf7caba9f6ee8fc727f8f00255bc6703841c003e8a4d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb004-s05-grown-up-burgers": {
      id: "bb004-s05-grown-up-burgers",
      version: 2,
      sha256: "21ebc7a4e52a7a6b7526d10acc5c8741976f9ff6764e51f78ac3e1af5f9d787a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb005-s01-two-ninety-nine": {
      id: "bb005-s01-two-ninety-nine",
      version: 1,
      sha256: "92c2fcaefa24ec19b92cfb59107ff37e1be16f3671bdc9b67bc1ce29732472cc",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb005-s02-final-fantasy-moves": {
      id: "bb005-s02-final-fantasy-moves",
      version: 2,
      sha256: "31644187b42696b58197c737bad3484e2ed9cf8663787022ae6b6f545aeeea02",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb005-s03-the-dvd-player": {
      id: "bb005-s03-the-dvd-player",
      version: 2,
      sha256: "85a9a8438518da3f5ebcb164a2fa4e71291321fea8163eabba221846bb19d212",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb005-s04-motion-vs-power": {
      id: "bb005-s04-motion-vs-power",
      version: 2,
      sha256: "bc2044ee58211b5623adca3ee3611bfa7b4f470bfd3b2e5d64593ebf716a117d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb005-s05-the-switch": {
      id: "bb005-s05-the-switch",
      version: 2,
      sha256: "d4e9d7d459a680786893e0eac691579e8fb575a54be7e8d2ec8ce65cacf1cb63",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb006-s01-america-runs-on-dunkin": {
      id: "bb006-s01-america-runs-on-dunkin",
      version: 1,
      sha256: "c861a80e865e287e20dc24e63c0f8eb8c298ce32d43227b195fa315c8aa2d4e0",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb006-s02-back-to-basics": {
      id: "bb006-s02-back-to-basics",
      version: 2,
      sha256: "106ce9e074e32fc0215cda22667362fa3e3fd60a1bbf16a085e43fbda47dbdeb",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb006-s03-going-public": {
      id: "bb006-s03-going-public",
      version: 2,
      sha256: "5ade01f66f1e6f547a0d263e18b5ab0a2badef1329da1331fa1e7470c95168d7",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb006-s04-the-app": {
      id: "bb006-s04-the-app",
      version: 2,
      sha256: "d3c339a930dc16cdc53860645f4c1b6c8c20b9fa0c789be5a4dfb554f86aad9f",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb006-s05-dropping-the-donuts": {
      id: "bb006-s05-dropping-the-donuts",
      version: 2,
      sha256: "01b2f60162327378641908fd8291e9f6085195271d24930cd0135c8f5d92b526",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb007-s01-nineteen-eighty-four": {
      id: "bb007-s01-nineteen-eighty-four",
      version: 1,
      sha256: "cfa4b6f6cc610b81e3d84996cdc48c324f8b98fcb2fb8b1691ac535d01928604",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb007-s02-look-and-feel": {
      id: "bb007-s02-look-and-feel",
      version: 2,
      sha256: "43fb701cb2d86dd23038da383d00e231f1f19b093b1952900a3156f4ffdda9da",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb007-s03-windows-95": {
      id: "bb007-s03-windows-95",
      version: 2,
      sha256: "edb81ed56ca9f929173218a40013e9e5da445f2ee192adbb0f618c1cc2e3f209",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb007-s04-the-investment": {
      id: "bb007-s04-the-investment",
      version: 2,
      sha256: "76d1d5e79c9545d874a433580ace44f30a0efd895362c5475fbfcb4c3468e802",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb007-s05-pockets": {
      id: "bb007-s05-pockets",
      version: 2,
      sha256: "b499dfd781e4c083cadc04327647c6c8a6fe66a6bc547011ace36951a48c55db",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb008-s01-the-marvel-age": {
      id: "bb008-s01-the-marvel-age",
      version: 1,
      sha256: "252cd482c52fea9da48dd39e8421bfcc4cc3d8c74b41320fa5805b750d1a053b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb008-s02-hollywood-calling": {
      id: "bb008-s02-hollywood-calling",
      version: 2,
      sha256: "f8254489b144197e59eecaae86eab23a3ebeb8f574f0a78be3b38b4a3503d09d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb008-s03-boom-and-bust": {
      id: "bb008-s03-boom-and-bust",
      version: 2,
      sha256: "f46c958a41bd2b72b0f5603628fc434ba9ba5b63316e90923a34a52da34144fc",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb008-s04-betting-the-characters": {
      id: "bb008-s04-betting-the-characters",
      version: 2,
      sha256: "e3714bd7c391961ae300db54d7c5c31812a7eac3067d57802ccb35df82ed8647",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb008-s05-shared-universes": {
      id: "bb008-s05-shared-universes",
      version: 2,
      sha256: "3bfe1a897dfbd8a71d3fb0f7c41c79452956faa7630d8207e087a71231b83193",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb009-s01-the-diaper-war": {
      id: "bb009-s01-the-diaper-war",
      version: 1,
      sha256: "084eef70e8d1619317de5f4923f333733e5dc3f1ec20c4f851ce9c83eeb308e2",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb009-s02-buying-jet": {
      id: "bb009-s02-buying-jet",
      version: 1,
      sha256: "c87cbab7dbdc9e4a1a645bf8a6e17ddb191062205be3fcc72914147477629193",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb009-s03-whole-foods": {
      id: "bb009-s03-whole-foods",
      version: 1,
      sha256: "01665007f2c1ee3429f851c23a09c1fbaa3d551957419fd41ec1cd63dbbf8c06",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb009-s04-one-day": {
      id: "bb009-s04-one-day",
      version: 1,
      sha256: "54e72c2293589c3ab92374476e1eee8c29ca6a7a54ac3a304290e30653c540cb",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb009-s05-walmart-plus": {
      id: "bb009-s05-walmart-plus",
      version: 1,
      sha256: "f6bca748fde23da6d6178f4f2f732368bca5339376128c2fe82d566aff08af8a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb010-s01-the-touchscreen": {
      id: "bb010-s01-the-touchscreen",
      version: 1,
      sha256: "e52e27ac9c752e1ff3e531da61b433d2897c216a3fb47d19fc70b95717da6e92",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb010-s02-the-app-store": {
      id: "bb010-s02-the-app-store",
      version: 2,
      sha256: "abc1720ef6088ae5ca432f622a9d67237ba2d1ad7ea1766daf907158ea12df82",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb010-s03-the-peak": {
      id: "bb010-s03-the-peak",
      version: 2,
      sha256: "1f43f0947127009591e13176f8aefb6824429c6a20d20749ffc28dbc6e608ecf",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb010-s04-the-outage": {
      id: "bb010-s04-the-outage",
      version: 2,
      sha256: "86170e047dc7d3190a3887bb2e52c81d5de4aa1489848a1b433a89f68422db6c",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb010-s05-blackberry-10": {
      id: "bb010-s05-blackberry-10",
      version: 2,
      sha256: "a228c0ede30c727407a26ef2933073187dab1299ae8ec7c5504822e57f6d89b3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb011-s01-thirty-minutes": {
      id: "bb011-s01-thirty-minutes",
      version: 1,
      sha256: "055fab88fc2ec5cc0db854e01199587787f13067f7eda083a9b74d18075efa47",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb011-s02-pizza-wars": {
      id: "bb011-s02-pizza-wars",
      version: 2,
      sha256: "10671e083855f677b5b8ad84c9249dbd3ba44709ae1f500696ca7a9224657973",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb011-s03-stuffed-crust": {
      id: "bb011-s03-stuffed-crust",
      version: 2,
      sha256: "5e08ed5c5c0c82fc5072bcac7a8b9241ad8ea005acd4de6cebf3fe6f37c735c7",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb011-s04-oh-yes-we-did": {
      id: "bb011-s04-oh-yes-we-did",
      version: 2,
      sha256: "42c9a3bb10950c534fd8fccbf27f5343693ab94f747780d33361a01b15415e01",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb011-s05-pizza-tech": {
      id: "bb011-s05-pizza-tech",
      version: 2,
      sha256: "3af588ab2c2d262594efc6024463bfec96e54d62aca8f742d402240ca6eab433",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb012-s01-gives-you-wings": {
      id: "bb012-s01-gives-you-wings",
      version: 1,
      sha256: "93d8abfefa251e8eb18fe987db511806f601c8548e35b10e8304a23fca0c39fc",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb012-s02-unleash-the-beast": {
      id: "bb012-s02-unleash-the-beast",
      version: 2,
      sha256: "f88a42514bf3651b45a39f2b65be60cb6a7cd730dde92a7089eec8969735f092",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb012-s03-distribution-wars": {
      id: "bb012-s03-distribution-wars",
      version: 2,
      sha256: "98e3685068fca8a53617aeff52e8a1caa641620394d52b04a5462ffb09781b1c",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb012-s04-edge-of-space": {
      id: "bb012-s04-edge-of-space",
      version: 2,
      sha256: "3ac0b139ba760e188e2228fae3f85abf0a04087e84d0269b68f5bebdc958e7d2",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb012-s05-the-coca-cola-deal": {
      id: "bb012-s05-the-coca-cola-deal",
      version: 2,
      sha256: "fdad42615dbcc55c8929520b46cc9ec554bfcf6ff8c1f30cedccbc465e3718a6",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb013-s01-opening-day": {
      id: "bb013-s01-opening-day",
      version: 1,
      sha256: "bf46e48a90b0ac3968e9612b08deb39831f7f3bead77616718af5f1f294f1b77",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb013-s02-billion-dollar-discounters": {
      id: "bb013-s02-billion-dollar-discounters",
      version: 1,
      sha256: "0183c25cbc5a6f38724512c9c9e4c08eb460d3c05c0d909e3f4dfc7971ff8297",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb013-s03-supercenters": {
      id: "bb013-s03-supercenters",
      version: 1,
      sha256: "bff070b7bb998aabd008aca70e0c7ea5fc7764fd28be0e5281d040ebaa4d6439",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb013-s04-expect-more": {
      id: "bb013-s04-expect-more",
      version: 1,
      sha256: "5e2a3eecb8bd4e3b4bfaab4bb1ad74ad77dacdaf2279977864612a8f03ef5057",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb013-s05-same-day": {
      id: "bb013-s05-same-day",
      version: 1,
      sha256: "03e97f54eb4a7eaf905dca716c7936a236301c2553299d1464d1dbdb6371dada",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb014-s01-the-colonels-recipe": {
      id: "bb014-s01-the-colonels-recipe",
      version: 1,
      sha256: "735f1b1312054bd0e9b4981414b99b78604057cd086ec8d559c57328c4f51f43",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb014-s02-conglomerate-chicken": {
      id: "bb014-s02-conglomerate-chicken",
      version: 2,
      sha256: "86c3e2ff2f23afdd3aed8823391fe4693ad46b8b2472251049134f5428971be9",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb014-s03-out-of-the-mall": {
      id: "bb014-s03-out-of-the-mall",
      version: 2,
      sha256: "b1d2a8cc39af513d34a4e0ef0db76e3b2cdb587b35f23ee2f9d190ae0c5bafde",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb014-s04-eat-mor-chikin": {
      id: "bb014-s04-eat-mor-chikin",
      version: 2,
      sha256: "370ea78f03f0564b544ce5d740fd054ec2c8271b9f1baad51a395fc7e0b55980",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb014-s05-the-colonel-returns": {
      id: "bb014-s05-the-colonel-returns",
      version: 2,
      sha256: "cf5cedd8395edd46dc3d6ded9d0572208c4f9d5235a6f866990568731847b0a7",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb015-s01-milky-way-to-mms": {
      id: "bb015-s01-milky-way-to-mms",
      version: 1,
      sha256: "a52cbb59662c161ed83b163b5df0b2cfd82671a4e2a3c2620b993955b48ada34",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb015-s02-the-brand-that-didnt-advertise": {
      id: "bb015-s02-the-brand-that-didnt-advertise",
      version: 2,
      sha256: "eb93bfd896ba8ef19baafdf2e7c97161633e3d8cb18b3960424998a7202ffb57",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb015-s03-ets-favorite-candy": {
      id: "bb015-s03-ets-favorite-candy",
      version: 2,
      sha256: "30f9556ac3f5eb4db38f1f922b1755883e106126ef3df634bade8b56641e89e5",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb015-s04-not-for-sale": {
      id: "bb015-s04-not-for-sale",
      version: 2,
      sha256: "f56ef8e328f9d6693aa91e56513f9a59f7e45f662c1fc823f8d026cbcc8e470d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb015-s05-snacking-powerhouse": {
      id: "bb015-s05-snacking-powerhouse",
      version: 2,
      sha256: "1c772e7ea5686786a426dc0290b246e3e614a04c648319cb98899e28aa5067d3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb016-s01-dolls-and-soldiers": {
      id: "bb016-s01-dolls-and-soldiers",
      version: 1,
      sha256: "476cfcec519181881c2d23576b9ec124034be85693621c09ed8d7864103627f9",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb016-s02-small-figures": {
      id: "bb016-s02-small-figures",
      version: 2,
      sha256: "14b91911247b4c9899b989cb8ff94befe5bf4aa6bb1a4e8c32b4b26f6d574fbd",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb016-s03-the-merger-that-wasnt": {
      id: "bb016-s03-the-merger-that-wasnt",
      version: 2,
      sha256: "55c01e524ac2304cd18b98ea3bc1ce56836f5179ef853ce0c71e82112b4760f5",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb016-s04-deals-from-hell": {
      id: "bb016-s04-deals-from-hell",
      version: 2,
      sha256: "de7424730f65a732ef1e4bda097c434b78904c6479de0e290c8249e21564a537",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb016-s05-princesses": {
      id: "bb016-s05-princesses",
      version: 3,
      sha256: "0c2b2b6fd92b918f167dbfcaa66bbb25986d67d8505a9abf37cf7752464c338f",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb017-s01-fifty-nine-cents": {
      id: "bb017-s01-fifty-nine-cents",
      version: 1,
      sha256: "50b5a43221e9945697920770a059493b1f7484c2d3ba73899f304705285736f2",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb017-s02-the-mcdonalds-money": {
      id: "bb017-s02-the-mcdonalds-money",
      version: 2,
      sha256: "33fc72f858fafbca706d2b8a40ec2b828d517fd273c8c0c2ed9c2b1266b607ea",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb017-s03-going-public": {
      id: "bb017-s03-going-public",
      version: 2,
      sha256: "2a95ca7edcc08239ba83da5735f6bc0fb547c30d082c7c8ca0915641306314b5",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb017-s04-doritos-locos": {
      id: "bb017-s04-doritos-locos",
      version: 2,
      sha256: "29fc14fa0a4c73fd57e23bfbcf4f0fae42ede0efbb6c6b0a6fe0c8d6c508edb3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb017-s05-the-ceo-switch": {
      id: "bb017-s05-the-ceo-switch",
      version: 2,
      sha256: "0721b1cb17ac79508e2e38bbe7785d7b13a9fd2f8c8ba42e57e55f29684ad9eb",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb018-s01-made-up-names": {
      id: "bb018-s01-made-up-names",
      version: 1,
      sha256: "6901dbd985d3c8be6ab893c6a892a8b151857752f0c5b8f68cb7ba04a5018fbf",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb018-s02-the-doughboy": {
      id: "bb018-s02-the-doughboy",
      version: 2,
      sha256: "8e6397acc68b9d3010c14444469542c904b86dc1d8c2dbe4565d703cc6f6ffe4",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb018-s03-growing-pains": {
      id: "bb018-s03-growing-pains",
      version: 2,
      sha256: "3acfa5b4389a560adc437d6a5c3cb183f55d91f6ab3ab6df7cb9b598339ce1f0",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb018-s04-sold": {
      id: "bb018-s04-sold",
      version: 2,
      sha256: "036aa7e0877a35b586f41a559da705dcbd830d9ed97191e11c0c30647b1fd2b6",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb018-s05-pints-under-pressure": {
      id: "bb018-s05-pints-under-pressure",
      version: 2,
      sha256: "fb681360ee20da86c17ed65c27894c6ba3a8e89d5e8fd59f71f3e772cc663b78",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb019-s01-two-shops": {
      id: "bb019-s01-two-shops",
      version: 1,
      sha256: "7bc7d3a69b3d7b93cfaf36a0a8d564bed82843c8fd563f4ae02faabd6cf2b0cf",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb019-s02-fleece": {
      id: "bb019-s02-fleece",
      version: 2,
      sha256: "1b6d32450de35eeab30ff285f725698871a1164aa6f588ab82fe19544bae91ad",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb019-s03-street-and-organic": {
      id: "bb019-s03-street-and-organic",
      version: 2,
      sha256: "f7f0e7ceae7eb7528263e218b6493d12bcfb6aff119f84023c71960baf8b4585",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb019-s04-restated": {
      id: "bb019-s04-restated",
      version: 2,
      sha256: "c942eef7c13cdf25fcbb76a982053f606ec9c12afb3c5fb68a02ea1e88ecc69f",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb019-s05-dont-buy-this-jacket": {
      id: "bb019-s05-dont-buy-this-jacket",
      version: 2,
      sha256: "670f67fac99ab2cd3644f3bfc282a01dcd97dd0ffb10b318798d272b3b6c7ee5",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb020-s01-battle-creek": {
      id: "bb020-s01-battle-creek",
      version: 1,
      sha256: "ab255af2153ab0f4f18b2a1e33c7c0a8904325b343e57687dc0da49463f3c265",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb020-s02-breakfast-of-champions": {
      id: "bb020-s02-breakfast-of-champions",
      version: 2,
      sha256: "918bbda339750749973636466b3512a58e4b9b0d53a1e118cba755650f840825",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb020-s03-theyre-great": {
      id: "bb020-s03-theyre-great",
      version: 2,
      sha256: "2c2c2db7c0b0bf9d0e347e6959a00b85fee459e12d288ea500c092853ef45e60",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb020-s04-shared-monopoly": {
      id: "bb020-s04-shared-monopoly",
      version: 2,
      sha256: "8cef9c6f846e087fd90a617545c4f6dc103bdbb2b6d9f9a2f105f4eb6dfcd189",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb020-s05-price-war": {
      id: "bb020-s05-price-war",
      version: 2,
      sha256: "e57ad4c5a88e9baeea0ba2bcf5012c2b2ba54413721ce618f9e6af1d8e3944ba",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb021-s01-pizza-marines": {
      id: "bb021-s01-pizza-marines",
      version: 1,
      sha256: "abb96f8393bf246577fbcd7312f711ed557aa991d52b68831f5a5589e6617256",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb021-s02-toasty": {
      id: "bb021-s02-toasty",
      version: 2,
      sha256: "f5b3704b62081d2dd364c0a60eaae5ac0e164aca690714ec32239308f60deed3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb021-s03-the-ovens": {
      id: "bb021-s03-the-ovens",
      version: 2,
      sha256: "7de9479c254641bcc345e34f31148d2536346d6cf39d7976d26f0d750b54d8a0",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb021-s04-meat-no-meat": {
      id: "bb021-s04-meat-no-meat",
      version: 2,
      sha256: "018822b3b3632b4193f945874cd96dce2d02fe1862f63e0c88ef0ab7b657429f",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb021-s05-franchisees": {
      id: "bb021-s05-franchisees",
      version: 2,
      sha256: "42485e65e37cb78b8fb315029b5d6a6fe440e70c7233e863dfb5a0e0697fe9bd",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb022-s01-rivets": {
      id: "bb022-s01-rivets",
      version: 1,
      sha256: "886f1a61f63f85708362028d74920dadd21ab7f455588ea1fb7477ad635ed6ba",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb022-s02-zippers-and-cowboys": {
      id: "bb022-s02-zippers-and-cowboys",
      version: 2,
      sha256: "edd306e3e64de152c28d6351e74f7ab15e1e005ba1a3376526f6154099d2577a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb022-s03-blue-jean-nation": {
      id: "bb022-s03-blue-jean-nation",
      version: 2,
      sha256: "b0ea73422f6be5b70c0b8969a579f2338db53273d8163d1f96f20e99fd05bc13",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb022-s04-501-blues": {
      id: "bb022-s04-501-blues",
      version: 2,
      sha256: "629b7a29b5a0642eec9df477db0edce797397b5e07a2020ad43a837510a60b1d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb022-s05-squeezed": {
      id: "bb022-s05-squeezed",
      version: 2,
      sha256: "129b1aae3a70a9643b56c55a63bf3e232501218dc373fafc30cbbee90d76eb38",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb023-s01-salon-to-saks": {
      id: "bb023-s01-salon-to-saks",
      version: 1,
      sha256: "14b349e92c2f988dead5189b43cd5aafdfb3c2ca6c058a7d928a9ab353e32daa",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb023-s02-science-of-beauty": {
      id: "bb023-s02-science-of-beauty",
      version: 2,
      sha256: "5e8d974fc7c5c8c7c4077339d7e48643b6fdbf985eee32a781bf0bc2345eb816",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb023-s03-worth-it": {
      id: "bb023-s03-worth-it",
      version: 2,
      sha256: "3bad08aa1e3a17b0bc50e41519d0557a8c318e33bb7d6cf780a1455a25752ce3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb023-s04-buying-brands": {
      id: "bb023-s04-buying-brands",
      version: 2,
      sha256: "57011ff8d4ba66295432a98cf2c4c01b9b33feeee87cc5e64892116dff586bd7",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb023-s05-arms-race": {
      id: "bb023-s05-arms-race",
      version: 2,
      sha256: "ff4b42a0ffb8b30862a033f5135b182e90a30bfafaae860a4e2c07d4a36e6677",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb024-s01-trunks": {
      id: "bb024-s01-trunks",
      version: 1,
      sha256: "d167fb9fd1d0602799256d2ccb251c271b38e7050d34f357b1a65312016d35c9",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb024-s02-bamboo": {
      id: "bb024-s02-bamboo",
      version: 2,
      sha256: "39fa7ef0d481a335d39545075d4da2887c00080e557ce6dd28ee359abb9e872d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb024-s03-family-feuds": {
      id: "bb024-s03-family-feuds",
      version: 2,
      sha256: "a33d34c7422536abf5e43a7c5cfb7af94dd5d557a7cb5f6567f992bb7f46bc60",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb024-s04-runways": {
      id: "bb024-s04-runways",
      version: 2,
      sha256: "2a8892af7f28c1a0105ca2e4bb2f146e500f927a463b65597dbea2f0e9ea0251",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb024-s05-handbag-war": {
      id: "bb024-s05-handbag-war",
      version: 3,
      sha256: "1aa388a5074e44b76ba73b5be14cb39288050521d6161e319ead400c47d08222",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb025-s01-wings-and-weck": {
      id: "bb025-s01-wings-and-weck",
      version: 1,
      sha256: "b8d995adc62c50854619f162b8cd9019cda8296b33a85d5053be227f53a8c0ae",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb025-s02-new-names": {
      id: "bb025-s02-new-names",
      version: 2,
      sha256: "04c2e3057656b836a0a893d1e6b839118eda9e59e29d90007dcb3d9ce4eddbcb",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb025-s03-boneless": {
      id: "bb025-s03-boneless",
      version: 2,
      sha256: "21e34afd270da559e186c22e4ec3d9bfae52ab64c27ed747fcfef368418574ce",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb025-s04-activists": {
      id: "bb025-s04-activists",
      version: 2,
      sha256: "2933cccd53fc9e1f84815b40e5ade4ece44178d67a8dc0dbf3ee8bb8aebe4520",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb025-s05-wing-prices": {
      id: "bb025-s05-wing-prices",
      version: 2,
      sha256: "9e7a428c9c9dd4cfe54b56af38bd3d6c3e7113d0e0c87db60b37801062738c10",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb026-s01-the-black-box": {
      id: "bb026-s01-the-black-box",
      version: 1,
      sha256: "4d0de18198fa87d0ebdf9ce1f84c759868c5d72192cd141c28c66dbce51534d0",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb026-s02-head-start": {
      id: "bb026-s02-head-start",
      version: 2,
      sha256: "4178de2a2a09b4c15d6a7e5f3092a11fda7618eaf7bef89ede6b37473d2719b2",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb026-s03-motion-and-outage": {
      id: "bb026-s03-motion-and-outage",
      version: 2,
      sha256: "55817f6bbe51784cbea09d3fb9474ca14bf6c0192a68893cd0813db37a6b12c1",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb026-s04-e3-2013": {
      id: "bb026-s04-e3-2013",
      version: 2,
      sha256: "8d5137656818f3ca49e9a03621c54ec623d3928b6964a7de8f6ff275af0d1745",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb026-s05-buying-the-library": {
      id: "bb026-s05-buying-the-library",
      version: 2,
      sha256: "6817a0b34300441f2d5c0f0b878d56572e45a03c7afea9e579eaf369174b566b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb027-s01-black-cars": {
      id: "bb027-s01-black-cars",
      version: 1,
      sha256: "538b84c5b66b919ef9a62c73333020a31a7ec8abadecb76f815ce293294a8f57",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb027-s02-dirty-tricks": {
      id: "bb027-s02-dirty-tricks",
      version: 1,
      sha256: "b44928867cb29673cf30cc59ed7e19983f7c1565871e085b036ff7a510f197f0",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb027-s03-deleteuber": {
      id: "bb027-s03-deleteuber",
      version: 1,
      sha256: "d390e9968fbdfc4b3ddc7462d37b896c649999a7bb64b5ffaba47eb83416963a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb027-s04-going-public": {
      id: "bb027-s04-going-public",
      version: 1,
      sha256: "de3495ae1966c060b334d441d9764b7a7c444a1c6d5c4667bbdf05c6c2712d83",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb027-s05-contractors": {
      id: "bb027-s05-contractors",
      version: 1,
      sha256: "ceaa7ea23eee92d3e34c36dfe76c36555a32bf326032353a97e02437ff715068",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb028-s01-disappearing": {
      id: "bb028-s01-disappearing",
      version: 1,
      sha256: "342186c031d631506b146f7efd895a6e7cf15d349aa2e462a0111411a492279e",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb028-s02-three-billion": {
      id: "bb028-s02-three-billion",
      version: 1,
      sha256: "9e1a6283ff3ee6dd61f0b28c66b8d1b2da193948a77fb4187b4910f0d62113e1",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb028-s03-clones": {
      id: "bb028-s03-clones",
      version: 1,
      sha256: "462cdfae83517069f8721b11c8c37cdcd9f32e1fe9151291fcd9b039f74b71ae",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb028-s04-ipo": {
      id: "bb028-s04-ipo",
      version: 1,
      sha256: "e5f6700a5630191763ddb113113920ceaa6ff1ca21c392f97ee5eb5f48a7d762",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb028-s05-redesign": {
      id: "bb028-s05-redesign",
      version: 1,
      sha256: "c625ef7ad236536460ba5d45f37de83eb61099a235949a32eb1495f6300df08c",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb029-s01-lip-sync": {
      id: "bb029-s01-lip-sync",
      version: 1,
      sha256: "c015fb80e7b1353e0263de44d11ab9dfd7774e1d50d8d30ea85314f6dcbcf35d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb029-s02-the-merger": {
      id: "bb029-s02-the-merger",
      version: 2,
      sha256: "060b1b491661aab9ca39b9996c22efb28818b854a9ae7c20e2a449a8fd7d8cf5",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb029-s03-reels": {
      id: "bb029-s03-reels",
      version: 2,
      sha256: "f007521facbe585e6275ea609fd0279055867c7ccb0e14d70a61d53b2f1ba35a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb029-s04-a-billion-each": {
      id: "bb029-s04-a-billion-each",
      version: 2,
      sha256: "95ad557e8238dde631000c4e3614532fe52d638f3702c008b79647ce041a904c",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb029-s05-sell-or-ban": {
      id: "bb029-s05-sell-or-ban",
      version: 2,
      sha256: "07499402ff66d08327ea4ad82e062bb45d5be1c172546a8fc94e5f75e45c116e",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb030-s01-tidal-wave": {
      id: "bb030-s01-tidal-wave",
      version: 1,
      sha256: "aa1c188e2f2272c10d82f12a15ca5745a77a97f78b73901843186bd642043834",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb030-s02-catching-up": {
      id: "bb030-s02-catching-up",
      version: 2,
      sha256: "2d90ffcdad99b0671fe1abc90170fd4ed763a3572f0a5182e26784b7bd6584f4",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb030-s03-free": {
      id: "bb030-s03-free",
      version: 2,
      sha256: "c3fa09fe902b41c960189a5a63f017620cb3cef4989eab6ec0939ad0a745427b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb030-s04-the-trial": {
      id: "bb030-s04-the-trial",
      version: 2,
      sha256: "0e9dd4f132d578c523b53847f2320c0d28ab6e0f822ca03111f1a1d47f7637e7",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb030-s05-remedies": {
      id: "bb030-s05-remedies",
      version: 2,
      sha256: "113256d670d23d680ad432823c5291a5d08a0f1d5583abe40475399d36faded0",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb031-s01-auctionweb": {
      id: "bb031-s01-auctionweb",
      version: 1,
      sha256: "d62c373ddf63202eb035d98ffcc3111b488a2ff5f4252d57fa4d42721a1ad2b0",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb031-s02-billpoint": {
      id: "bb031-s02-billpoint",
      version: 1,
      sha256: "c6ec0fc7190f3d4750fe96b179f9169381e537a8af4666b8c6a46b55325eee6c",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb031-s03-buy-the-rival": {
      id: "bb031-s03-buy-the-rival",
      version: 1,
      sha256: "ad82bcd7097431100bce59920951c2c8f63a25b1cf599bdac60dcd1f3b59be40",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb031-s04-parent-and-child": {
      id: "bb031-s04-parent-and-child",
      version: 1,
      sha256: "9aa8372a29a19c89ca5f0d181e391effe5af25572c34650a46ff4ac0a2de640f",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb031-s05-the-divorce": {
      id: "bb031-s05-the-divorce",
      version: 1,
      sha256: "0e311e872ff320e9d639ef0d3a8c13027a6cb5ab8a57ea08aa65b5cc6a9e4d7a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb032-s01-dorm-room": {
      id: "bb032-s01-dorm-room",
      version: 1,
      sha256: "b9ec9b2ef96fa93dad901a7bd5c24fa27e9ad35656766e6022425a2ec051f7ed",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb032-s02-metallica": {
      id: "bb032-s02-metallica",
      version: 2,
      sha256: "b0132c0b022ab4d7e9ed1d8a17e8a06efb5f9877a57838cd213065475e645fff",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb032-s03-the-ruling": {
      id: "bb032-s03-the-ruling",
      version: 2,
      sha256: "398d296454fa0c26ff755e8984e553a095a4242e0cb301e3e5c3699e3ca94668",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb032-s04-ninety-nine-cents": {
      id: "bb032-s04-ninety-nine-cents",
      version: 2,
      sha256: "f66f4a8aa1eae05bd7c29e1634a01451c9b813a664869408a5bff0047044423b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb032-s05-suing-fans": {
      id: "bb032-s05-suing-fans",
      version: 2,
      sha256: "2c7d1fea36c4e21f3af568d28ff6fcf3d0593a7a5a6f8c81a2c96c03384d3691",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb033-s01-after-eniac": {
      id: "bb033-s01-after-eniac",
      version: 1,
      sha256: "acd7b078bb6c52ed76b443b06688ffd501cfa392044f2185bd7a163077808103",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb033-s02-election-night": {
      id: "bb033-s02-election-night",
      version: 2,
      sha256: "469fdd3a9bcbd1a52c588a71e268f661fb2a56e4cdf79a5b351d42ff8e5f94d8",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb033-s03-the-workhorse": {
      id: "bb033-s03-the-workhorse",
      version: 2,
      sha256: "338a50aad7f07754e194040dea94bb40fa80c3229709636fe503649def027805",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb033-s04-five-billion": {
      id: "bb033-s04-five-billion",
      version: 2,
      sha256: "a6cc67e214324e2647cdc973d605bfdd657105eff064cb9f8f3ae3e70a1db5d0",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb033-s05-the-bunch": {
      id: "bb033-s05-the-bunch",
      version: 2,
      sha256: "eab88b2cf7718ba590ce7fd774b97a790ea7dbf46fcd09033cae4b9ccb17eb02",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb034-s01-roadster": {
      id: "bb034-s01-roadster",
      version: 1,
      sha256: "95a2b35eb26b3be1783938207b34da24a51a66e4876788ae8fbe6c9282af609c",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb034-s02-silicon-valley": {
      id: "bb034-s02-silicon-valley",
      version: 2,
      sha256: "1a579a8f90a56725cfc02c678ddb2260588bf479f32794820e89690571dd532d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb034-s03-model-s": {
      id: "bb034-s03-model-s",
      version: 2,
      sha256: "7e5ea1e9a85c683cefcd2b6673813708a341d7af510ed7e710e7ee0b0281d607",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb034-s04-model-3-and-bolt": {
      id: "bb034-s04-model-3-and-bolt",
      version: 2,
      sha256: "74ad7697505f63812bcf6114bfb0c9780247a1f9b3c26f93d75733cf65f98fce",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb034-s05-price-war": {
      id: "bb034-s05-price-war",
      version: 2,
      sha256: "adb433fcf41d3d3f421724da1b278bb6a8759af0953f4fae24d6dbef56bdb1d1",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb035-s01-three-failures": {
      id: "bb035-s01-three-failures",
      version: 1,
      sha256: "078bccef6fff5d9bd3f6cbcf173483d86b637bc2cf1e720634966bcbd46ab9a9",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb035-s02-welcome-to-the-club": {
      id: "bb035-s02-welcome-to-the-club",
      version: 2,
      sha256: "5fdaa1db79f5824ce1615e5356992a6890d06fae4adc8b0a494cbd8cb662612f",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb035-s03-fly-it-again": {
      id: "bb035-s03-fly-it-again",
      version: 2,
      sha256: "0181bcf340c9810b1d878c83bc516488e96dc4c46ba10ed0c46d038dfffefdef",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb035-s04-the-moon-contract": {
      id: "bb035-s04-the-moon-contract",
      version: 2,
      sha256: "ebabf5566f60f71e9f81cb2e2265273a7fb6baadcb50f81a2e7a3909221f68b6",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb035-s05-new-glenn": {
      id: "bb035-s05-new-glenn",
      version: 2,
      sha256: "94aab3e16a041bea2aa966e97a2123f833a1773d0181e58b0d393ce9abe66b04",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb036-s01-palo-alto-delivery": {
      id: "bb036-s01-palo-alto-delivery",
      version: 1,
      sha256: "5362b2252c4b78697080bdd5b50eb2a5d070e30db3a0c88aa7952af4c1db5a7d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb036-s02-who-delivers": {
      id: "bb036-s02-who-delivers",
      version: 2,
      sha256: "03fa01d16ef879a97389c023f2372f622a7e5a600db05c6924b28141bedf4ba8",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb036-s03-taking-the-lead": {
      id: "bb036-s03-taking-the-lead",
      version: 2,
      sha256: "789649a1e2d32831d2ef997490c4f28495bf30aa85ac1b531e4f4dd2d5270d0a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb036-s04-pandemic-deals": {
      id: "bb036-s04-pandemic-deals",
      version: 2,
      sha256: "9ca5af2b83a907f388d8f54b61d9ee5ad03774808f6df53984d0301841dca51b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb036-s05-ninety-one-percent": {
      id: "bb036-s05-ninety-one-percent",
      version: 2,
      sha256: "4291d93bd59ceda67cd0255b01d48fbf87501ef7da168b80284e6b1dedbb5811",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb037-s01-the-swipe": {
      id: "bb037-s01-the-swipe",
      version: 1,
      sha256: "82410945156d97349b7762d2440b114b6692bff67f2901c4308e0d00fbe9be7b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb037-s02-first-move": {
      id: "bb037-s02-first-move",
      version: 1,
      sha256: "b383e600b218617c02556c93b506f2261b5a9560797092423c49e42044d37603",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb037-s03-gold": {
      id: "bb037-s03-gold",
      version: 1,
      sha256: "495bd3d49802c471070d2a0c7bc8c8c65348e9c53349499e8fa5eed9ebc013b3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb037-s04-lawsuits": {
      id: "bb037-s04-lawsuits",
      version: 1,
      sha256: "4683d18acc80242b8879d9c595345317547b768513b6c5eda6a937c95a4ddac8",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb037-s05-swipe-fatigue": {
      id: "bb037-s05-swipe-fatigue",
      version: 1,
      sha256: "41f427ca207b14f8d7baa64a6696d7543b61f1fdf097a107ed40b2e14e345c29",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb038-s01-the-transformer": {
      id: "bb038-s01-the-transformer",
      version: 1,
      sha256: "619f088b92b6bd8476d5c289121fc8fa3380713763a7a752e7c17eb6f5f3e59c",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb038-s02-scale": {
      id: "bb038-s02-scale",
      version: 2,
      sha256: "052e7548021d40ea1c4be2dfd158cdb0a3ea5a9fac599c77f924897f136fb4ab",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb038-s03-code-red": {
      id: "bb038-s03-code-red",
      version: 2,
      sha256: "9efa2ed384769aac3a53ba445627bdaadb7a26169a0214a731463deca402748d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb038-s04-gemini": {
      id: "bb038-s04-gemini",
      version: 2,
      sha256: "9fb04e2ac747eb4317bf322f1e47114e6d3d05d585699c3334a4f24b876a8a54",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb038-s05-code-red-again": {
      id: "bb038-s05-code-red-again",
      version: 2,
      sha256: "101fb097af4e79727118a512bfae6424de6f54ddf152629e0de2edcd0ee91d8b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb039-s01-as-much-as-an-iphone": {
      id: "bb039-s01-as-much-as-an-iphone",
      version: 1,
      sha256: "26570370db3ac5e01de415f36816e84f355374b747900a9956879ffa44b343e4",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb039-s02-showrooms": {
      id: "bb039-s02-showrooms",
      version: 2,
      sha256: "b897f47102ca5b0246949f282b9a96eaa3f3dbd8aebfb753e51335e9caa7b523",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb039-s03-a-million-pairs": {
      id: "bb039-s03-a-million-pairs",
      version: 2,
      sha256: "1dce059ecc0f7646019b215f2a64f39daf425793ce590ec261762c635e9be10b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb039-s04-direct-listing": {
      id: "bb039-s04-direct-listing",
      version: 2,
      sha256: "517b52c234ed7467ed80d749ca238383bebf90bd6cd4a8f1b2dd6b7239bdf6cf",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb039-s05-smart-frames": {
      id: "bb039-s05-smart-frames",
      version: 2,
      sha256: "edf2780655bc309c775858b661dd1727efb767a5632368c897ef620f1821f5b7",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb040-s01-glass": {
      id: "bb040-s01-glass",
      version: 1,
      sha256: "48655fe1054e5b38018baa3c54cf2fbc4475c15c90dbe48b5bccd9316ec50e5d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb040-s02-enterprise": {
      id: "bb040-s02-enterprise",
      version: 2,
      sha256: "634019b59546a3dce6a2eee90e155436cc93f5221808ec5ad3a5628dd3f08c8c",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb040-s03-stories": {
      id: "bb040-s03-stories",
      version: 2,
      sha256: "b854fde1891278df332581c9834f0acad0f2e16d6efc488729678a66587e4b45",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb040-s04-ray-ban-meta": {
      id: "bb040-s04-ray-ban-meta",
      version: 2,
      sha256: "bc2b232a7aa00713c87741312ef79216f6c30983312321ec51a739cac485f2a8",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb040-s05-the-display": {
      id: "bb040-s05-the-display",
      version: 2,
      sha256: "6af7bc72859356f702e2d3bf95ea40eb3c68a8afb18b9d9b03ab68aa6f8bef20",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb041-s01-the-chronic": {
      id: "bb041-s01-the-chronic",
      version: 1,
      sha256: "da76e507437e4f5967798487f238ad45e9f8db56348183fe590c71519c8a00d4",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb041-s02-ready-to-die": {
      id: "bb041-s02-ready-to-die",
      version: 1,
      sha256: "94f08542914a14534a4b2df835058e03a247e73a0df98369b960dfa0ed9aa110",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb041-s03-source-awards": {
      id: "bb041-s03-source-awards",
      version: 1,
      sha256: "e0c0816d674ced35989f970d364ebd8602c0dee637dd2a811fb16f2c0d7d03b1",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb041-s04-two-losses": {
      id: "bb041-s04-two-losses",
      version: 1,
      sha256: "7ba8489f7cf3f99e7845bbde48729fb286f9c4c908e765b03ad231a660109f88",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb041-s05-the-masters": {
      id: "bb041-s05-the-masters",
      version: 1,
      sha256: "c14a0bd7c985cd1e9560d2ce526e0efdb7c447b0ff43af9a50a1b306119134c3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb042-s01-turner-buys-in": {
      id: "bb042-s01-turner-buys-in",
      version: 1,
      sha256: "29310b7af309a1cfb64938b9a0aadd36799a3283b56055a95d5e85ee14566ac4",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb042-s02-nitro": {
      id: "bb042-s02-nitro",
      version: 2,
      sha256: "b14323c71583e6c8c1693f19e406c731abc22dc2160be20b93e9b40969073a14",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb042-s03-attitude": {
      id: "bb042-s03-attitude",
      version: 2,
      sha256: "877b5ab945e0f53769f3e4dcc8c258dfa6937296caeebfec685bb06031f42f7b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb042-s04-wall-street": {
      id: "bb042-s04-wall-street",
      version: 2,
      sha256: "d2f9e52460ec3f367389f9202ce5d57d682b00bc1cbe1b02c1142f08e8d48620",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb042-s05-the-sale": {
      id: "bb042-s05-the-sale",
      version: 2,
      sha256: "299ea5c1db3e3ab137955baf438db1c3af190f7a531b0e41ed8fb2c6c415c451",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb043-s01-spring-football": {
      id: "bb043-s01-spring-football",
      version: 1,
      sha256: "5626f81b369216311405c3d39a140414253019ed25cd6d8d8839fa421951f3fd",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb043-s02-new-owners": {
      id: "bb043-s02-new-owners",
      version: 1,
      sha256: "ab198e852444acf268c0f62cc7fcb9a167bc0a352a9b802688bad2383a152c14",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb043-s03-the-vote": {
      id: "bb043-s03-the-vote",
      version: 1,
      sha256: "3d6548e27c55fe289d480002a33df16c4cbf32b352b7c5917cea3d55ddbe0912",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb043-s04-lame-duck": {
      id: "bb043-s04-lame-duck",
      version: 1,
      sha256: "fe6b81b2f8fc1a6c3cb1c3848bd77fa0effeb3cbf128596bf391c62df0d81e92",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb043-s05-one-dollar": {
      id: "bb043-s05-one-dollar",
      version: 1,
      sha256: "084f724bb55a6227532407a15715f10f51c5406b0b00b2cdaea4f1e43c9b0251",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb044-s01-toy-story": {
      id: "bb044-s01-toy-story",
      version: 1,
      sha256: "9566ab58eaa9c18708f64492c1e29895059136afe7a94fb9d09bbac14c2061f3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb044-s02-bug-wars": {
      id: "bb044-s02-bug-wars",
      version: 1,
      sha256: "b36624ddf7ac23277e286464dc02e3422043fc5a00e831254277a454998e3722",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb044-s03-shrek": {
      id: "bb044-s03-shrek",
      version: 1,
      sha256: "40a589c469d75ad6d66156a6439832556da988cbfe9bc5facaec6e111b218350",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb044-s04-the-breakup": {
      id: "bb044-s04-the-breakup",
      version: 1,
      sha256: "384a5d3e4e8c989aa698658b2abd8876dcad1b506333b7af92af3e50f589530a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb044-s05-franchises": {
      id: "bb044-s05-franchises",
      version: 1,
      sha256: "13d8e1d2b3afc56da359a7f87368b06912023155581812e346d1176850f01ada",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb045-s01-studio-parks": {
      id: "bb045-s01-studio-parks",
      version: 1,
      sha256: "228c15a7ee4c29b0225590fddf6a57102941531f1a31b085e1e7de9b7deee23b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb045-s02-a-second-gate": {
      id: "bb045-s02-a-second-gate",
      version: 1,
      sha256: "44258c977642b7f8dcd1b965ea766876e8f0f652caf0921922af6eb5205db411",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb045-s03-harry-potter": {
      id: "bb045-s03-harry-potter",
      version: 1,
      sha256: "d48422ba734beaf2f37b58da0012864bcb186b7456385cf6218a15aa4b09dd68",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb045-s04-arms-race": {
      id: "bb045-s04-arms-race",
      version: 1,
      sha256: "53560896dbae2098d05c12f51e5ed07d250e76d584ecd52a49ad38f05c7d3e0e",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb045-s05-epic-universe": {
      id: "bb045-s05-epic-universe",
      version: 1,
      sha256: "e6f5e599f3beb57daccf7d2ee428f588431959984ec07ea578b1c3df8bf5f8a3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb046-s01-watch-instantly": {
      id: "bb046-s01-watch-instantly",
      version: 1,
      sha256: "23db11c1bc3e054fe474fbeb2b365147f73be21b8d1797f27844db2ee20eb2ab",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb046-s02-house-of-cards": {
      id: "bb046-s02-house-of-cards",
      version: 2,
      sha256: "043878136b43494bd0ca715f4b4b36fd540747fe7698a338b475f107acf006c7",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb046-s03-hbo-now": {
      id: "bb046-s03-hbo-now",
      version: 2,
      sha256: "16b051ae5d6d351a734b252d95355b7895e2b4b1f8213271cafde6245fa5aca4",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb046-s04-the-emmys": {
      id: "bb046-s04-the-emmys",
      version: 2,
      sha256: "45b80b2cc2f8a9486f4204f0077879c901150ba47e95d2d6afbcb9662795be1e",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb046-s05-the-bid": {
      id: "bb046-s05-the-bid",
      version: 2,
      sha256: "f684a315418c3ddb6b97ef57f11f44a0f916e1e68920829b62922a4af8c583d4",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb047-s01-the-nfc": {
      id: "bb047-s01-the-nfc",
      version: 1,
      sha256: "2bcb9cef9498cbe335d715b1611b010d09efa81ba3fe669c0bd41841bbf069d8",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb047-s02-regional": {
      id: "bb047-s02-regional",
      version: 2,
      sha256: "f3262568682def105477520b4b11e079ccc6c3b98d57fbe8673997b7d4741056",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb047-s03-fs1": {
      id: "bb047-s03-fs1",
      version: 2,
      sha256: "b3b4bad8d839118c802519483b875aee480c7722afa306bf1d49682e0ace33a3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb047-s04-the-deal": {
      id: "bb047-s04-the-deal",
      version: 2,
      sha256: "9aef7dbde6410e1e31ec8f9196bfd907e6dbb076d701bd3f162a5b2bad6c8cf5",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb047-s05-venu": {
      id: "bb047-s05-venu",
      version: 2,
      sha256: "d85a194c2d8dcdd42c99a4b95ee1cd9158f54b0c5b7e1e801cf2f3cc773406e7",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb048-s01-free-agent": {
      id: "bb048-s01-free-agent",
      version: 1,
      sha256: "d2e0cc65c2406bfc9aebb534c6fe6e39e46a0b5775476f2d3d8ece836820e66e",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb048-s02-the-sale": {
      id: "bb048-s02-the-sale",
      version: 2,
      sha256: "0c969928df235c1b1c3139cc4615ec91c778b87e5320f0b27e2ab08a17b7c165",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb048-s03-shamrock": {
      id: "bb048-s03-shamrock",
      version: 2,
      sha256: "979df5d7de5fdfc0c43bf4e1414de8d8a038355d65feb4c8360880bab6ec6fa9",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb048-s04-taylors-version": {
      id: "bb048-s04-taylors-version",
      version: 2,
      sha256: "1ff1a13e810fc6fc07b3836ca40fea6d407aee4d6e493a18894bbfa326489160",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb048-s05-buyback": {
      id: "bb048-s05-buyback",
      version: 2,
      sha256: "cbc25452e3578ceae298a7a8d85931f67a46349a4a2debba42d7727fdc60c554",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb049-s01-succession": {
      id: "bb049-s01-succession",
      version: 1,
      sha256: "aaccb5f3db65ec2137b550c94cac05e6850dc094d90af0c70012a8338f9088bb",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb049-s02-the-turn": {
      id: "bb049-s02-the-turn",
      version: 2,
      sha256: "353cd7f0c25c90dbac971a40b20038f408126ad7b5ec1d8b8c1d3cf455aad697",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb049-s03-2010": {
      id: "bb049-s03-2010",
      version: 2,
      sha256: "ff40be9b2120afc5244a2db20d706f564c89722557120ca8ef7bf137908a392d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb049-s04-new-hosts": {
      id: "bb049-s04-new-hosts",
      version: 2,
      sha256: "f17ffa934daab7a50380c42240b1ce4204e23291e4508b17187eaf1fee55d5d6",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb049-s05-last-call": {
      id: "bb049-s05-last-call",
      version: 2,
      sha256: "501283255f0ecbe5ea3940f2a43d164dfab9204f8664a721a31fe8ad19a7fed7",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb050-s01-solid-body": {
      id: "bb050-s01-solid-body",
      version: 1,
      sha256: "f87fb958cdd774668104a037333550c28cfe5e53d09c164d476bfca3d50d0901",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb050-s02-cbs": {
      id: "bb050-s02-cbs",
      version: 2,
      sha256: "0a114a976a94a154fcdc12c67688f7981280e06391e8e0bb47763a7a40fc74f1",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb050-s03-buyouts": {
      id: "bb050-s03-buyouts",
      version: 2,
      sha256: "35ef7d9d0f60310166a14aa27d212ffa34ba7d6eb9a548c22f77b8cbdf3e250c",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb050-s04-lifestyle": {
      id: "bb050-s04-lifestyle",
      version: 2,
      sha256: "c439a6f32bb3ddf153d619b243273c4c52d1c970718de907ae0a9dbf92028608",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb050-s05-chapter-11": {
      id: "bb050-s05-chapter-11",
      version: 2,
      sha256: "f3029acc53bd6d748d71c2344ca6c5caf96afe7babcfd8e2519452365fcde3fb",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb051-s01-a-new-name": {
      id: "bb051-s01-a-new-name",
      version: 1,
      sha256: "4b89049e8091de4d062f5bb0f7cc94e6d7607280f9e84ecc0b99e3a7da8f1c29",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb051-s02-countdown": {
      id: "bb051-s02-countdown",
      version: 1,
      sha256: "5d036644ef68904c34b234ddf92a6fce497b8872c7a211695373447e335329c6",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb051-s03-the-ad": {
      id: "bb051-s03-the-ad",
      version: 1,
      sha256: "7f8d4275233c3d51bf57f877a0bd712c2288df99ebdd64148a6380d468162a5a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb051-s04-new-rivals": {
      id: "bb051-s04-new-rivals",
      version: 1,
      sha256: "56aab5acbf2078ec7f339e948c57321a8990f7ff42eab8a593f8949500929cd7",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb051-s05-hallmark-plus": {
      id: "bb051-s05-hallmark-plus",
      version: 1,
      sha256: "3b200e0e9d43d66ec882dbe110785f0051fedd5697e71bf53f85c55889190b9f",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb052-s01-the-world": {
      id: "bb052-s01-the-world",
      version: 1,
      sha256: "98c4c5cd8a62155bb1ab3edb38484c8b80e64e9afb9dd65f74318a9ff8499b82",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb052-s02-one-cent": {
      id: "bb052-s02-one-cent",
      version: 2,
      sha256: "f54be5eedc7ca2312cb42dd6c8b81f52833c177a5784dc8f09e04212f7175efa",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb052-s03-the-maine": {
      id: "bb052-s03-the-maine",
      version: 2,
      sha256: "e869922f6446ea8c201084373f4b463b60cd06c9ad1812b6aa5712e5590df018",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb052-s04-newsboys": {
      id: "bb052-s04-newsboys",
      version: 2,
      sha256: "ba8d098330d48a8116c2261d753fa7f9e7160077c129ab39c586b4adc1e08c70",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb052-s05-legacy": {
      id: "bb052-s05-legacy",
      version: 2,
      sha256: "31ace4c9ef879337356e30d5fe735ee761778101ba2ed597e7bb1ef4db3cb2f3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb053-s01-indianapolis": {
      id: "bb053-s01-indianapolis",
      version: 1,
      sha256: "0ca1f9dc679c428729897d1031bcbba42a5125ecee3520fac7b62bf36525afeb",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb053-s02-liberty": {
      id: "bb053-s02-liberty",
      version: 1,
      sha256: "4e1b24d124ada7cce5ec8cf896bc90d06bdcdf373df03cbfcd75e4d32e341f4c",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb053-s03-drive-to-survive": {
      id: "bb053-s03-drive-to-survive",
      version: 1,
      sha256: "6a6aa90ae05620fe9ea3609362a51b2743540cd26ff54fb4fe5273866c9673a3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb053-s04-street-races": {
      id: "bb053-s04-street-races",
      version: 1,
      sha256: "5532733915ba0d1bf277f780f312f26e45a7c7e598af88dd746f714fa0148f11",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb053-s05-media-rights": {
      id: "bb053-s05-media-rights",
      version: 1,
      sha256: "ab8d8537805583aef8e5469016ac79400cc249efe51eae4913cd9f59f959d91e",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb054-s01-malls-and-boxes": {
      id: "bb054-s01-malls-and-boxes",
      version: 1,
      sha256: "bdf23d0c400d4b06120952b256ac4fc5ed07fe68d230321e982e9d6947a2cd80",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb054-s02-new-owners": {
      id: "bb054-s02-new-owners",
      version: 2,
      sha256: "da708f149cfd825c9a636fe48735e8c4a301cadec043a5c1f5b2ebe2cd063c2a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb054-s03-debt": {
      id: "bb054-s03-debt",
      version: 2,
      sha256: "8eec378a0562fb26c4df82d9b7c41af06e7763a3da6b780464a17ff12f300ed9",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb054-s04-last-holiday": {
      id: "bb054-s04-last-holiday",
      version: 2,
      sha256: "725284662741a8f1ab6c6cd1b103848f729fbad9c0f37d244254827dfc4252c3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb054-s05-game-over": {
      id: "bb054-s05-game-over",
      version: 2,
      sha256: "86c4e231ce762d564a9b9d8682d7dae0c09c013c52f9c8ed4ffc08b9188f1ec9",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb055-s01-the-takeover": {
      id: "bb055-s01-the-takeover",
      version: 1,
      sha256: "51dc06ce29c54145148b6cfa12cba6aff0c3325b614cf2a4eb4876b3c95ac69c",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb055-s02-the-split": {
      id: "bb055-s02-the-split",
      version: 2,
      sha256: "43a78076b6dad7eab659f529ee6cbad6374e8982eb169f9a0ddb5509d819658b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb055-s03-the-lawsuit": {
      id: "bb055-s03-the-lawsuit",
      version: 2,
      sha256: "770af7fee0b09c3a5cec0300ef6ec85bc4bfd655d4f20d7b05460238fc3ad4d5",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb055-s04-skydance": {
      id: "bb055-s04-skydance",
      version: 2,
      sha256: "43d85deef55f31a92829722da23b59f8169e6852fd5566a173faf8a5d36367e3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb055-s05-warner": {
      id: "bb055-s05-warner",
      version: 2,
      sha256: "ac7cbada65cc83938ef61675cf8ba0dfe3c206a8e7a6a4a567a14000d78ab76a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb056-s01-model-t": {
      id: "bb056-s01-model-t",
      version: 1,
      sha256: "07fb54516de983a358b7a0465337a161fa80099d42ea046f878f671a873a8e02",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb056-s02-1927": {
      id: "bb056-s02-1927",
      version: 2,
      sha256: "796770b8690f47b77dad6e9c93c2f3a57b7237bd21bcf49eb4a60d8be3855e81",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb056-s03-pony-cars": {
      id: "bb056-s03-pony-cars",
      version: 2,
      sha256: "212e4a65f395b7094e918a41c1e239dc98c66f0db5edb90cbb422f95073a48df",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb056-s04-mortgage": {
      id: "bb056-s04-mortgage",
      version: 2,
      sha256: "26f6436cf1398868c490353988eccda7a8a5e3d8263fb2f9cb07c1e1f0b5912a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb056-s05-electric": {
      id: "bb056-s05-electric",
      version: 2,
      sha256: "5a5e04b3eb853296decc6fc376a93d3edbca2ccc026f8fdc02b5510d9c3a02af",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb057-s01-cvcc": {
      id: "bb057-s01-cvcc",
      version: 1,
      sha256: "e4b78cfb673812b1d9cc4084fa445b7b8e336935dff1063c878d39fe783201c6",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb057-s02-made-in-ohio": {
      id: "bb057-s02-made-in-ohio",
      version: 2,
      sha256: "3767e653279135bd5974e44e2a5e2a2ab81179b2b818e95d565d84aad0973d48",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb057-s03-lexus": {
      id: "bb057-s03-lexus",
      version: 2,
      sha256: "01923b74b0d7c4d861d6456eb07aa85112d6c5dfc192e099d2ab74ff0c177cfb",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb057-s04-hybrids": {
      id: "bb057-s04-hybrids",
      version: 2,
      sha256: "66758108696a33455dcd8ba05ba46854b6ada17796290526784259ec01ede0a1",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb057-s05-trust-and-scale": {
      id: "bb057-s05-trust-and-scale",
      version: 2,
      sha256: "8a27f8976f6606b1d29d216e65cbcaa8e79440cc309d31338d998fdec48132ff",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb058-s01-the-challenger": {
      id: "bb058-s01-the-challenger",
      version: 1,
      sha256: "088cc8b6269dcaee7933217962673ca2f8d6f117c32c51ca515c786d5bde370c",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb058-s02-crisis": {
      id: "bb058-s02-crisis",
      version: 2,
      sha256: "fa937c4f2dd9e9ebcd2ebfa8c4a7ba9bee0dd44e24a4e4a1ebe9248cd1d74413",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb058-s03-new-owners": {
      id: "bb058-s03-new-owners",
      version: 2,
      sha256: "7a014e9eac712c1e6ae0d519e7e03077c7ef98f1b94e28924a1dca85819f6bb9",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb058-s04-race": {
      id: "bb058-s04-race",
      version: 2,
      sha256: "aa479b8933b00fe0311483b6e4f88f16289e9bec2ac0c8ad4250d0fa80893026",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb058-s05-hybrid-era": {
      id: "bb058-s05-hybrid-era",
      version: 2,
      sha256: "d4d5c97c80e1aaeb0790cfba0527c85fc95e4d2731f49ca451e6eea33917e661",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb059-s01-one-american-maker": {
      id: "bb059-s01-one-american-maker",
      version: 1,
      sha256: "69e1ec21f15a3123f9dc0803612cbdf66f9405a3457a24abcc215dd3bec4e6c7",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb059-s02-super-jumbo": {
      id: "bb059-s02-super-jumbo",
      version: 2,
      sha256: "bd79b1ce77bc207a8de909521258ac95bb98eebd071219e48b088e6a441dc1e4",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb059-s03-neo-and-max": {
      id: "bb059-s03-neo-and-max",
      version: 2,
      sha256: "cd021c944633aa58990236450fc10d22a917cabc9f539800d05728bb923c9383",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb059-s04-grounded": {
      id: "bb059-s04-grounded",
      version: 2,
      sha256: "c4680d4cc9774112ee1f69a50c0802952d3cf0ca28ff7560963defd246ac3302",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb059-s05-recovery": {
      id: "bb059-s05-recovery",
      version: 2,
      sha256: "63dad2e44d5688b214fa57e3e6013d3327856afa6544d0264e3372922553a71b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb060-s01-the-southwest-effect": {
      id: "bb060-s01-the-southwest-effect",
      version: 1,
      sha256: "fe57f64bb2133d9047bae8f6750a21982638e7b24e60b2b40a10b48ea28b6e73",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb060-s02-twa": {
      id: "bb060-s02-twa",
      version: 2,
      sha256: "9051bad89ad82721a98076e5af001458d744b0ee9df73de26f56236d79c096ca",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb060-s03-chapter-11": {
      id: "bb060-s03-chapter-11",
      version: 2,
      sha256: "f0fefdbb75e9e0205a36825bbdf9bebd4b3f2b3ae68acc1ac7113350b48f626d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb060-s04-love-field": {
      id: "bb060-s04-love-field",
      version: 2,
      sha256: "334b8b652a100f015527f60f4d95caab718fc63ea98b32d37ac6f1bee477f01b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb060-s05-meltdown": {
      id: "bb060-s05-meltdown",
      version: 2,
      sha256: "7651c3cea72c933e87a71880118c3390b670e09f077b7d7a77ca0c9fbebae6de",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb061-s01-airlines": {
      id: "bb061-s01-airlines",
      version: 1,
      sha256: "46b47e7ff0efbe307fda4cc63a306014c740db5acc89db8fe0e1ba834602d2db",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb061-s02-the-strike": {
      id: "bb061-s02-the-strike",
      version: 2,
      sha256: "519da4993cdbc88caea6a5acf71ab2850dc009f8b2b83dc25f4d7cace6cc0ac0",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb061-s03-ipo": {
      id: "bb061-s03-ipo",
      version: 2,
      sha256: "8f6d7e76cb0e84b679d583701b6126932ee88bab478fc8efc0253a0d4b03aa1a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb061-s04-amazon": {
      id: "bb061-s04-amazon",
      version: 2,
      sha256: "f54fec1c8457f66cd360743ccd9174465c6efd0f8b736ec05715f683987a9a6a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb061-s05-better-not-bigger": {
      id: "bb061-s05-better-not-bigger",
      version: 2,
      sha256: "e3db66173646ff1cd888d41ac2c2c02ed4426bcb54bfe0d2fda2a8e336014549",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb062-s01-courtyard": {
      id: "bb062-s01-courtyard",
      version: 1,
      sha256: "46eea8e51e0bd0fc60f1eaa9cf97bc7025ccdd9fdc0b03f0ae0e9619d35a83bd",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb062-s02-reunion": {
      id: "bb062-s02-reunion",
      version: 2,
      sha256: "16b4b3a4b0a59a0ffa80acc71dba4be29321b9515ad600f6fad0e70e4c845266",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb062-s03-blackstone": {
      id: "bb062-s03-blackstone",
      version: 2,
      sha256: "88e5e4d8c393b535731311f1681c547adc7184f62ccda1c805af506ff60c7fc2",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb062-s04-starwood": {
      id: "bb062-s04-starwood",
      version: 2,
      sha256: "ad7a5dd8f23c64c8e479adcb50e7b36a87e2fdf871510872ed34ddded14485a9",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb062-s05-the-breach": {
      id: "bb062-s05-the-breach",
      version: 2,
      sha256: "3774361c039a46c52503efbf4b14cc92fffa6590eb5212e200db9a4f4949207a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb063-s01-air-mattress": {
      id: "bb063-s01-air-mattress",
      version: 1,
      sha256: "3c52d8c5f2af4d6f1cf36976a83ef8ba47de83838042191b007aaffa184c76f8",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb063-s02-new-york": {
      id: "bb063-s02-new-york",
      version: 1,
      sha256: "42e86def736a7272ccb35be35ca5c0733edb089a9513511a2114fc4e5bc4e144",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb063-s03-convergence": {
      id: "bb063-s03-convergence",
      version: 1,
      sha256: "d66ae630ed9fe86f8c75dc7c6eb6bd3af9fc1c05c620966eada3a817a1cce1b8",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb063-s04-pandemic": {
      id: "bb063-s04-pandemic",
      version: 1,
      sha256: "b7d3e2146d469c700b8ac1ccc105416c2482e2b0be64736713a6c1b3578f8f45",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb063-s05-local-law-18": {
      id: "bb063-s05-local-law-18",
      version: 1,
      sha256: "4e93f029a4cff55d627d224612d2b7a43e08a914b856e05d969b1972cec3761c",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb064-s01-caremark": {
      id: "bb064-s01-caremark",
      version: 1,
      sha256: "31f67fe424fc5d9b95bc8249a2ca0982ec0cfe9ab5a7714aa4dfaa7740e39485",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb064-s02-tobacco": {
      id: "bb064-s02-tobacco",
      version: 1,
      sha256: "c9ebeb20228f89a26e86e70d1b3ec0b18ef95f8f6466e39272cc091d88e5e026",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb064-s03-rite-aid": {
      id: "bb064-s03-rite-aid",
      version: 1,
      sha256: "47ab4a2ded3787fc8b49f7d3e829d3e632c589af77f27951772c465f202d9668",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb064-s04-aetna": {
      id: "bb064-s04-aetna",
      version: 1,
      sha256: "923d2f5e390336b8a4fceee5666fef49090c7ff8c09301948c42a354a71cd278",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb064-s05-private": {
      id: "bb064-s05-private",
      version: 1,
      sha256: "6198b8806e7bd4f2a2e615fa32e5a05f174a01cefe9d44490eeda742e0d8565f",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb065-s01-herald-square": {
      id: "bb065-s01-herald-square",
      version: 1,
      sha256: "09441957e66baf5059f9e277ca5dd193bc0a8338b13671bf5d68868acd581753",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb065-s02-parades": {
      id: "bb065-s02-parades",
      version: 1,
      sha256: "e3dd369d7a55c39e59e6550a9423133154ebc182d223ad80dd94cb74522ee6d5",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb065-s03-miracle": {
      id: "bb065-s03-miracle",
      version: 1,
      sha256: "88a0a1d0c29fb11286788b7d576b50baa500405def6dd0e66824273e0e53f3a0",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb065-s04-last-sale": {
      id: "bb065-s04-last-sale",
      version: 1,
      sha256: "32ebe0e2658878a06a3654e0c90a945cd57d6cfffb576383418299f13d3936e2",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb065-s05-buyout": {
      id: "bb065-s05-buyout",
      version: 1,
      sha256: "01e15b46afd53592618372296151717fc8e433b8f2137c1ddc5f5f22bc791668",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb066-s01-runway-to-rack": {
      id: "bb066-s01-runway-to-rack",
      version: 1,
      sha256: "b0f4ba7ad8e80d41399da1df1b318556f33ed89409264796188f15c43c67ec10",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb066-s02-collaborations": {
      id: "bb066-s02-collaborations",
      version: 2,
      sha256: "77d8055fb8c0e991cfa5fe4e08924b7da2f159238eddfa01a2f58c595f079be8",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb066-s03-boom": {
      id: "bb066-s03-boom",
      version: 2,
      sha256: "2908ed6596122ec4d46d1cf755d7d546fd5a2ff5444111cd05d7237d18020f5c",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb066-s04-de-minimis": {
      id: "bb066-s04-de-minimis",
      version: 2,
      sha256: "404411699500f66d48f119d1d848fd5f9a6d7b4896e18aba385839755cee738e",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb066-s05-hong-kong": {
      id: "bb066-s05-hong-kong",
      version: 2,
      sha256: "d29acee8c31b61729d91bb063630477f509c573cea4fd190b186bbae1b529968",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb067-s01-lite": {
      id: "bb067-s01-lite",
      version: 1,
      sha256: "005b8a78c5ee5c7e9d7da938cd2228267f320a26ce631f7f588e4ceae5868c9d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb067-s02-light-wars": {
      id: "bb067-s02-light-wars",
      version: 2,
      sha256: "cd97f44a53bc19d4e9f98570d52eafdc74c1791d0f6084fb0e3e99bd828316d4",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb067-s03-top-seller": {
      id: "bb067-s03-top-seller",
      version: 2,
      sha256: "8c758f1a35954ccbae179a0247cc5523aa4757c2e02db00f868d5fbe3b56d29b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb067-s04-takeover": {
      id: "bb067-s04-takeover",
      version: 2,
      sha256: "58b212fb16c901ce5b570199bf551a1b24dc1f4ed22e94ea4893a4c7aa00c93b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb067-s05-corn-syrup": {
      id: "bb067-s05-corn-syrup",
      version: 2,
      sha256: "8a2b9c03cb65edfb3f2608eeb8ae14bec87e8da9ebc6e1761cdead6a93e1b549",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb068-s01-springfield": {
      id: "bb068-s01-springfield",
      version: 1,
      sha256: "2fb79df21b16edabba74890c37927a63428a112b8917b8d514b39eb8ec9a9928",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb068-s02-last-chief": {
      id: "bb068-s02-last-chief",
      version: 1,
      sha256: "58a37e2f5374c6cfc1688344b112bce36fcb4ef49cd9c858810931fd08c0e6b5",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb068-s03-tariff": {
      id: "bb068-s03-tariff",
      version: 1,
      sha256: "a1ef95a29b891dfecc3d0ebcaeeb748527de114cc5f0e678b1e64cfa99d34253",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb068-s04-revival": {
      id: "bb068-s04-revival",
      version: 1,
      sha256: "ab6f5762131b0ec875bd8188fb144eb341e88ba059b013ff011cde0ec7bc47cc",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb068-s05-standalone": {
      id: "bb068-s05-standalone",
      version: 1,
      sha256: "7abd3ef371b40fc22b7b5a8dffc0cc060b515d270fda135c72527b770a2b2a78",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb069-s01-fun-ship": {
      id: "bb069-s01-fun-ship",
      version: 1,
      sha256: "30a3b762ad40704a4f23c373e8dfd8247b0c3506fb21fa9113179f12238881c3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb069-s02-public": {
      id: "bb069-s02-public",
      version: 1,
      sha256: "e80c8f0e8abb0671d7a049c046259226d0313499ee358dbbcf4302216b5c48b8",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb069-s03-princess": {
      id: "bb069-s03-princess",
      version: 1,
      sha256: "5c9ed47153e3592c59e50c4b28d2e1c4f90f5050f8735e8e2b10a1f4edf0af81",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb069-s04-shutdown": {
      id: "bb069-s04-shutdown",
      version: 1,
      sha256: "433531007d6664d35327781a9d2ddc5de07012b2dde4f2b701c61ee7366f737f",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb069-s05-icon": {
      id: "bb069-s05-icon",
      version: 1,
      sha256: "dbf211d1b4235d01a7429f192060279fcab62822e3ba628ad85479ebe292f87e",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb070-s01-platform": {
      id: "bb070-s01-platform",
      version: 1,
      sha256: "71e4e0c841d3e4b15237d7b190e1dbc1e3cec537876b4109dae1416a8d175ad3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb070-s02-warp-speed": {
      id: "bb070-s02-warp-speed",
      version: 2,
      sha256: "d3ba83fffe515a2dfb0c035cfa81892a433476ebb833b9397942a1fba9cb9470",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb070-s03-authorized": {
      id: "bb070-s03-authorized",
      version: 2,
      sha256: "db89694a8fc975ee2ce4e2c1509c903b9e2be342982e5d52a4995efb0a02bf78",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb070-s04-patents": {
      id: "bb070-s04-patents",
      version: 2,
      sha256: "8193449a39411c4c304bf4ac52b90c50e9bd23eeaeffdd0336d01fbf930ab618",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb070-s05-after": {
      id: "bb070-s05-after",
      version: 2,
      sha256: "61b07323bf20e56bfa75db4fbf03f0dd316f7e301cfff433371a07b57ecdabd5",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb071-s01-white-knight": {
      id: "bb071-s01-white-knight",
      version: 1,
      sha256: "30863ef1061354d54be69f0ef1af78600fa528ab1c08d27f03b67e77028edd72",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb071-s02-commissions": {
      id: "bb071-s02-commissions",
      version: 2,
      sha256: "2ae1561d2d78fef8388e46b3d4305354b70ff8fdaa511fb5c9c980b46bee028d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb071-s03-scandal": {
      id: "bb071-s03-scandal",
      version: 2,
      sha256: "6e1cb13681a0fc4ed65e1f8dbee888473d7dd3b916c94332f6ddba2d1d6fd879",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb071-s04-guarantees": {
      id: "bb071-s04-guarantees",
      version: 2,
      sha256: "fe96e84a600cfb9abb2d33f9985f5908623dc1f814364793f152bec3131cf64e",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb071-s05-slump": {
      id: "bb071-s05-slump",
      version: 2,
      sha256: "2dfa919dbdabc3cf819a29ca929902d98379d77c8a709d5852bb952531e111cb",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb072-s01-supplier-of-choice": {
      id: "bb072-s01-supplier-of-choice",
      version: 1,
      sha256: "cd7d38439905dd5f2a98ecfce4c8d4e10fcfdc99247e078fd8a8efb392f7f23e",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb072-s02-fifth-avenue": {
      id: "bb072-s02-fifth-avenue",
      version: 2,
      sha256: "7481e685e184dbb15482036d1ff9fc0b47251476367866ab22389eab64490b9b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb072-s03-anglo": {
      id: "bb072-s03-anglo",
      version: 2,
      sha256: "758326474e6ced64b995842f3cebf254ea4eae5a850141551a4969cd8435193e",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb072-s04-lightbox": {
      id: "bb072-s04-lightbox",
      version: 2,
      sha256: "d09da558248cb94fe89a85722112c5d952f285f5c48e660964ac6b3e136fd788",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb072-s05-for-sale": {
      id: "bb072-s05-for-sale",
      version: 2,
      sha256: "cf1c42ed0cbc3facf1ac5ba7ce36df36241eb461afb6bc5d3978923897119cf0",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb073-s01-joint-venture": {
      id: "bb073-s01-joint-venture",
      version: 1,
      sha256: "14dd2a56f0e627a1e9f4c2fa57303e8f539986b05cca603a41b1ea24d2f399b9",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb073-s02-section-211": {
      id: "bb073-s02-section-211",
      version: 1,
      sha256: "5d61a9a2871ef87c4d54beec1761e4cc33e7eeec13716e41fcbfc31b644e8abe",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb073-s03-refused": {
      id: "bb073-s03-refused",
      version: 1,
      sha256: "e78488f7d4ff77f6b07aa7d206adfc2a7ff30d61f9163f369240d89be09291bd",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb073-s04-renewed": {
      id: "bb073-s04-renewed",
      version: 1,
      sha256: "9ac73544e83a0a130f95c86fde105ad2c23352cf25b0418e85233607230f830b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb073-s05-appeals": {
      id: "bb073-s05-appeals",
      version: 1,
      sha256: "0d4a0cc2684858934e1b02ccbeb68de17a62f1d4f9375e171e7fca54cf9f031d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb074-s01-kraft-plant": {
      id: "bb074-s01-kraft-plant",
      version: 1,
      sha256: "372f88039be1270b93903bee8256239443ac0ca790403789b36df138d16ae47b",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb074-s02-greek-boom": {
      id: "bb074-s02-greek-boom",
      version: 2,
      sha256: "aacdeca16a3546015e1cb2f6622d1bccebdb1a1bb14e834d8d62cb0e9dd03a81",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb074-s03-tpg": {
      id: "bb074-s03-tpg",
      version: 2,
      sha256: "6bbd5d81bf639fa66e180c22f9bb7fe305adda6e8352f46784a7be27948f6ed1",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb074-s04-yoplait-slips": {
      id: "bb074-s04-yoplait-slips",
      version: 2,
      sha256: "824d74c98de11e8ee17af2953a6425129c1de4a125b6da4142aa7d88b774639a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb074-s05-exit": {
      id: "bb074-s05-exit",
      version: 2,
      sha256: "01e8fb5f0dfc5fa85bef2eeb0a5fa3a2d4b994a2f228316215fee907cc5057bc",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb075-s01-community": {
      id: "bb075-s01-community",
      version: 1,
      sha256: "daa4602befe4227e87d893b345fe695a8aaf448451840840d4f2db28c0ece423",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb075-s02-softbank": {
      id: "bb075-s02-softbank",
      version: 1,
      sha256: "e1b6a71c49d1ab2d929a2076f9c4a3a41f99939b6d1e301c301152898f4a30ed",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb075-s03-s-1": {
      id: "bb075-s03-s-1",
      version: 1,
      sha256: "42ddc477641529cc5f9f6f1a3904e38d3ed397254696095b601b98f24533224d",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb075-s04-empty-offices": {
      id: "bb075-s04-empty-offices",
      version: 1,
      sha256: "efe0794a7b35d81ebfe67d930f19bfa2056e608cbe1ace2ecf4ac77dbd4f7e89",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb075-s05-chapter-11": {
      id: "bb075-s05-chapter-11",
      version: 1,
      sha256: "35a284bca2ce8f6a56c3733e48bdabe65870c4dc2856a729762963e839cea593",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb076-s01-roman-empire": {
      id: "bb076-s01-roman-empire",
      version: 1,
      sha256: "db60dcec9b6660637f924d8aaa1dfcf0fefd73a518be381dd6e94d52c4bb55de",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb076-s02-fire": {
      id: "bb076-s02-fire",
      version: 2,
      sha256: "d311afab7cc9487a15aae2308ed8623eaa8e3cc1f9fedf036a5ba3f242703bdc",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb076-s03-megaresorts": {
      id: "bb076-s03-megaresorts",
      version: 2,
      sha256: "e532b7df6a02ed56de25adfdb201d52198c526f8e9a12cf43446375cb9677e1c",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb076-s04-buyout": {
      id: "bb076-s04-buyout",
      version: 2,
      sha256: "c80ae16a68cb812dc4891742cdcdcf90899c60e1dc333b170e462e1fed648684",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb076-s05-reset": {
      id: "bb076-s05-reset",
      version: 2,
      sha256: "b59ccb58064b2b3f50a4545261c8c80fcaa33fcbac1c0ae2c7170a981ca9ac67",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb077-s01-boom": {
      id: "bb077-s01-boom",
      version: 1,
      sha256: "19bef33f240d7f5abaef399cd4547610dd32571d30ff089bdc917d192a80f208",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb077-s02-listing": {
      id: "bb077-s02-listing",
      version: 2,
      sha256: "447e7e614ad4fcc7410fead00f65f421133b4576798eb2f2fc1320e762ec7d12",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb077-s03-ftx": {
      id: "bb077-s03-ftx",
      version: 2,
      sha256: "b50c87028d0d1c8b065ddf3c4cc34fae31cd54ab4ccb27abee3715741f209a1a",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb077-s04-enforcement": {
      id: "bb077-s04-enforcement",
      version: 2,
      sha256: "46aafc207805561bae05688cdc25ca26cd277c96fdfcaa0e0ea3103517983a60",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb077-s05-reversal": {
      id: "bb077-s05-reversal",
      version: 2,
      sha256: "b15e36c3c6bb8919f3ef8c12ed4162be63c0a25f171bd919c455cd9bbe4d8013",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb078-s01-ipo": {
      id: "bb078-s01-ipo",
      version: 1,
      sha256: "99005328bd298837756522b352e77bc987f438ff6328995b98a3718c51017909",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb078-s02-karma": {
      id: "bb078-s02-karma",
      version: 2,
      sha256: "51192072b88cf7ad5ad852c9a203c188d24ae5ae0ec0018a76f3725dd70e29e3",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb078-s03-exit-drones": {
      id: "bb078-s03-exit-drones",
      version: 2,
      sha256: "70856bdf99757fd49c5f1b102aa5d9fc005095af4d7306a2ebf153a146e679fe",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb078-s04-subscribers": {
      id: "bb078-s04-subscribers",
      version: 2,
      sha256: "66a0e2801ab22fab038d854b4f49c62e4fa35d94b537d144c14308ac3fc61099",
      formats: [
        "quick"
      ],
      fictional: false
    },
    "bb078-s05-patents": {
      id: "bb078-s05-patents",
      version: 2,
      sha256: "151cacb4cba7c5007b9427e55cb88fe889192ad6b4894d6f06217142529b2937",
      formats: [
        "quick"
      ],
      fictional: false
    }
  }
};

// src/worker.ts
var cached = null;
var worker_default = {
  fetch(req, env, ctx) {
    const key = `${env.CONTENT_ORIGIN}|${env.ALLOWED_ORIGINS}`;
    if (!cached || cached.key !== key) {
      cached = {
        key,
        app: createApp({
          store: new D1Store(env.DB),
          scenarios: remoteSource(manifest_default, env.CONTENT_ORIGIN),
          allowedOrigins: env.ALLOWED_ORIGINS.split(",").map((s) => s.trim()).filter(Boolean)
        })
      };
    }
    return cached.app.fetch(req, env, ctx);
  }
};
export {
  worker_default as default
};
//# sourceMappingURL=worker.js.map
