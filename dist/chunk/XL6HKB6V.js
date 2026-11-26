import { cn } from './BP5LULVE.js';
import { delegateEvents, createComponent, mergeProps, memo, Portal, use, spread, effect, style, isServer, Dynamic, setAttribute, insert, className, addEventListener, template, setStyleProperty } from 'solid-js/web';
import { createContext, splitProps, createMemo, createSignal, useContext, createEffect, onCleanup, Show, createUniqueId, children, on, Switch, Match, batch, onMount, mergeProps as mergeProps$1, For, createRenderEffect, createComputed, untrack, $TRACK, createRoot, createComponent as createComponent$1, getOwner, DEV } from 'solid-js';

var LocaleContext = createContext(void 0);
function LocaleProvider(props) {
  return createComponent$1(LocaleContext.Provider, {
    value: props.locale,
    get children() {
      return props.children;
    }
  });
}
function useLocaleConfig() {
  return useContext(LocaleContext);
}
function resolveLocale(explicit, contextLocale) {
  return explicit ?? contextLocale ?? "en";
}
var _tmpl$ = /* @__PURE__ */ template(`<svg xmlns=http://www.w3.org/2000/svg viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>`);
var _tmpl$2 = /* @__PURE__ */ template(`<svg><path d="m6 9 6 6 6-6"></svg>`, false, true, false);
var _tmpl$3 = /* @__PURE__ */ template(`<svg><path d="m18 15-6-6-6 6"></svg>`, false, true, false);
var _tmpl$4 = /* @__PURE__ */ template(`<svg><path d="m15 18-6-6 6-6"></svg>`, false, true, false);
var _tmpl$5 = /* @__PURE__ */ template(`<svg><path d="m9 18 6-6-6-6"></svg>`, false, true, false);
var _tmpl$6 = /* @__PURE__ */ template(`<svg><path d="m11 17-5-5 5-5"></svg>`, false, true, false);
var _tmpl$7 = /* @__PURE__ */ template(`<svg><path d="m18 17-5-5 5-5"></svg>`, false, true, false);
var _tmpl$8 = /* @__PURE__ */ template(`<svg><path d="m6 17 5-5-5-5"></svg>`, false, true, false);
var _tmpl$9 = /* @__PURE__ */ template(`<svg><path d="m13 17 5-5-5-5"></svg>`, false, true, false);
var _tmpl$0 = /* @__PURE__ */ template(`<svg><path d="M18 6 6 18"></svg>`, false, true, false);
var _tmpl$1 = /* @__PURE__ */ template(`<svg><path d="m6 6 12 12"></svg>`, false, true, false);
var _tmpl$10 = /* @__PURE__ */ template(`<svg><rect width=14 height=14 x=8 y=8 rx=2 ry=2></svg>`, false, true, false);
var _tmpl$11 = /* @__PURE__ */ template(`<svg><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></svg>`, false, true, false);
var _tmpl$12 = /* @__PURE__ */ template(`<svg><path d="M20 6 9 17l-5-5"></svg>`, false, true, false);
var _tmpl$13 = /* @__PURE__ */ template(`<svg><path d="m21 21-4.34-4.34"></svg>`, false, true, false);
var _tmpl$14 = /* @__PURE__ */ template(`<svg><circle cx=11 cy=11 r=8></svg>`, false, true, false);
var _tmpl$15 = /* @__PURE__ */ template(`<svg><path d="M21 12a9 9 0 1 1-6.219-8.56"></svg>`, false, true, false);
var _tmpl$16 = /* @__PURE__ */ template(`<svg><circle cx=12 cy=12 r=4></svg>`, false, true, false);
var _tmpl$17 = /* @__PURE__ */ template(`<svg><path d="M12 2v2"></svg>`, false, true, false);
var _tmpl$18 = /* @__PURE__ */ template(`<svg><path d="M12 20v2"></svg>`, false, true, false);
var _tmpl$19 = /* @__PURE__ */ template(`<svg><path d="m4.93 4.93 1.41 1.41"></svg>`, false, true, false);
var _tmpl$20 = /* @__PURE__ */ template(`<svg><path d="m17.66 17.66 1.41 1.41"></svg>`, false, true, false);
var _tmpl$21 = /* @__PURE__ */ template(`<svg><path d="M2 12h2"></svg>`, false, true, false);
var _tmpl$22 = /* @__PURE__ */ template(`<svg><path d="M20 12h2"></svg>`, false, true, false);
var _tmpl$23 = /* @__PURE__ */ template(`<svg><path d="m6.34 17.66-1.41 1.41"></svg>`, false, true, false);
var _tmpl$24 = /* @__PURE__ */ template(`<svg><path d="m19.07 4.93-1.41 1.41"></svg>`, false, true, false);
var _tmpl$25 = /* @__PURE__ */ template(`<svg><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9"></svg>`, false, true, false);
var _tmpl$26 = /* @__PURE__ */ template(`<svg><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></svg>`, false, true, false);
var _tmpl$27 = /* @__PURE__ */ template(`<svg><circle cx=12 cy=12 r=3></svg>`, false, true, false);
var _tmpl$28 = /* @__PURE__ */ template(`<svg><path d="m15 18-.722-3.25"></svg>`, false, true, false);
var _tmpl$29 = /* @__PURE__ */ template(`<svg><path d="M2 8a10.645 10.645 0 0 0 20 0"></svg>`, false, true, false);
var _tmpl$30 = /* @__PURE__ */ template(`<svg><path d="m20 15-1.726-2.05"></svg>`, false, true, false);
var _tmpl$31 = /* @__PURE__ */ template(`<svg><path d="m4 15 1.726-2.05"></svg>`, false, true, false);
var _tmpl$32 = /* @__PURE__ */ template(`<svg><path d="m9 18 .722-3.25"></svg>`, false, true, false);
var _tmpl$33 = /* @__PURE__ */ template(`<svg><path d="M5 12h14"></svg>`, false, true, false);
var _tmpl$34 = /* @__PURE__ */ template(`<svg><path d="M12 5v14"></svg>`, false, true, false);
var _tmpl$35 = /* @__PURE__ */ template(`<svg><circle cx=9 cy=12 r=1></svg>`, false, true, false);
var _tmpl$36 = /* @__PURE__ */ template(`<svg><circle cx=9 cy=5 r=1></svg>`, false, true, false);
var _tmpl$37 = /* @__PURE__ */ template(`<svg><circle cx=9 cy=19 r=1></svg>`, false, true, false);
var _tmpl$38 = /* @__PURE__ */ template(`<svg><circle cx=15 cy=12 r=1></svg>`, false, true, false);
var _tmpl$39 = /* @__PURE__ */ template(`<svg><circle cx=15 cy=5 r=1></svg>`, false, true, false);
var _tmpl$40 = /* @__PURE__ */ template(`<svg><circle cx=15 cy=19 r=1></svg>`, false, true, false);
var _tmpl$41 = /* @__PURE__ */ template(`<svg><circle cx=12 cy=12 r=10></svg>`, false, true, false);
var _tmpl$42 = /* @__PURE__ */ template(`<svg><polyline points="12 6 12 12 16 14"></svg>`, false, true, false);
var _tmpl$43 = /* @__PURE__ */ template(`<svg><path d="M8 2v4"></svg>`, false, true, false);
var _tmpl$44 = /* @__PURE__ */ template(`<svg><path d="M16 2v4"></svg>`, false, true, false);
var _tmpl$45 = /* @__PURE__ */ template(`<svg><rect width=18 height=18 x=3 y=4 rx=2></svg>`, false, true, false);
var _tmpl$46 = /* @__PURE__ */ template(`<svg><path d="M3 10h18"></svg>`, false, true, false);
var _tmpl$47 = /* @__PURE__ */ template(`<svg><path d="m12 9-8.414 8.414A2 2 0 0 0 3 18.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 3.828 21h1.344a2 2 0 0 0 1.414-.586L15 12"></svg>`, false, true, false);
var _tmpl$48 = /* @__PURE__ */ template(`<svg><path d="m18 9 .4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4 3.4-3.4a1 1 0 1 1 3 3z"></svg>`, false, true, false);
var _tmpl$49 = /* @__PURE__ */ template(`<svg><path d="m2 22 .414-.414"></svg>`, false, true, false);
var _tmpl$50 = /* @__PURE__ */ template(`<svg><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></svg>`, false, true, false);
var _tmpl$51 = /* @__PURE__ */ template(`<svg><path d="M21 3v5h-5"></svg>`, false, true, false);
var _tmpl$52 = /* @__PURE__ */ template(`<svg><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></svg>`, false, true, false);
var _tmpl$53 = /* @__PURE__ */ template(`<svg><path d="M8 16H3v5"></svg>`, false, true, false);
var _tmpl$54 = /* @__PURE__ */ template(`<svg><path d="M10 11v6"></svg>`, false, true, false);
var _tmpl$55 = /* @__PURE__ */ template(`<svg><path d="M14 11v6"></svg>`, false, true, false);
var _tmpl$56 = /* @__PURE__ */ template(`<svg><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></svg>`, false, true, false);
var _tmpl$57 = /* @__PURE__ */ template(`<svg><path d="M3 6h18"></svg>`, false, true, false);
var _tmpl$58 = /* @__PURE__ */ template(`<svg><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></svg>`, false, true, false);
var _tmpl$59 = /* @__PURE__ */ template(`<svg><path d="M12 17v5"></svg>`, false, true, false);
var _tmpl$60 = /* @__PURE__ */ template(`<svg><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"></svg>`, false, true, false);
var _tmpl$61 = /* @__PURE__ */ template(`<svg><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></svg>`, false, true, false);
var _tmpl$62 = /* @__PURE__ */ template(`<svg><path d="M14 2v5a1 1 0 0 0 1 1h5"></svg>`, false, true, false);
var _tmpl$63 = /* @__PURE__ */ template(`<svg><path d="M10 9H8"></svg>`, false, true, false);
var _tmpl$64 = /* @__PURE__ */ template(`<svg><path d="M16 13H8"></svg>`, false, true, false);
var _tmpl$65 = /* @__PURE__ */ template(`<svg><path d="M16 17H8"></svg>`, false, true, false);
var _tmpl$66 = /* @__PURE__ */ template(`<svg><path d="M10 12.5 8 15l2 2.5"></svg>`, false, true, false);
var _tmpl$67 = /* @__PURE__ */ template(`<svg><path d="m14 12.5 2 2.5-2 2.5"></svg>`, false, true, false);
var _tmpl$68 = /* @__PURE__ */ template(`<svg><circle cx=10 cy=12 r=2></svg>`, false, true, false);
var _tmpl$69 = /* @__PURE__ */ template(`<svg><path d="m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22"></svg>`, false, true, false);
var _tmpl$70 = /* @__PURE__ */ template(`<svg><path d="M15.033 13.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56v-4.704a.645.645 0 0 1 .967-.56z"></svg>`, false, true, false);
var _tmpl$71 = /* @__PURE__ */ template(`<svg><path d="M8 13h2"></svg>`, false, true, false);
var _tmpl$72 = /* @__PURE__ */ template(`<svg><path d="M14 13h2"></svg>`, false, true, false);
var _tmpl$73 = /* @__PURE__ */ template(`<svg><path d="M8 17h2"></svg>`, false, true, false);
var _tmpl$74 = /* @__PURE__ */ template(`<svg><path d="M14 17h2"></svg>`, false, true, false);
var _tmpl$75 = /* @__PURE__ */ template(`<svg><path d="M12 12v6"></svg>`, false, true, false);
var _tmpl$76 = /* @__PURE__ */ template(`<svg><path d="m15 15-3-3-3 3"></svg>`, false, true, false);
var _tmpl$77 = /* @__PURE__ */ template(`<svg><circle cx=15 cy=19 r=2></svg>`, false, true, false);
var _tmpl$78 = /* @__PURE__ */ template(`<svg><path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1"></svg>`, false, true, false);
var _tmpl$79 = /* @__PURE__ */ template(`<svg><path d="M15 11v-1"></svg>`, false, true, false);
var _tmpl$80 = /* @__PURE__ */ template(`<svg><path d="M15 17v-2"></svg>`, false, true, false);
var _tmpl$81 = /* @__PURE__ */ template(`<svg><path d="m9 12 2 2 4-4"></svg>`, false, true, false);
var _tmpl$82 = /* @__PURE__ */ template(`<svg><path d="M12 8v4"></svg>`, false, true, false);
var _tmpl$83 = /* @__PURE__ */ template(`<svg><path d="M12 16h.01"></svg>`, false, true, false);
var _tmpl$84 = /* @__PURE__ */ template(`<svg><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></svg>`, false, true, false);
var _tmpl$85 = /* @__PURE__ */ template(`<svg><path d="M12 9v4"></svg>`, false, true, false);
var _tmpl$86 = /* @__PURE__ */ template(`<svg><path d="M12 17h.01"></svg>`, false, true, false);
var _tmpl$87 = /* @__PURE__ */ template(`<svg><path d="M12 16v-4"></svg>`, false, true, false);
var _tmpl$88 = /* @__PURE__ */ template(`<svg><path d="M12 8h.01"></svg>`, false, true, false);
function icon(getChildren) {
  return (props) => (() => {
    var _el$ = _tmpl$();
    spread(_el$, props, true, true);
    insert(_el$, getChildren);
    return _el$;
  })();
}
var defaultIcons = {
  chevronDown: icon(() => _tmpl$2()),
  chevronUp: icon(() => _tmpl$3()),
  chevronLeft: icon(() => _tmpl$4()),
  chevronRight: icon(() => _tmpl$5()),
  chevronsLeft: icon(() => [_tmpl$6(), _tmpl$7()]),
  chevronsRight: icon(() => [_tmpl$8(), _tmpl$9()]),
  close: icon(() => [_tmpl$0(), _tmpl$1()]),
  copy: icon(() => [_tmpl$10(), _tmpl$11()]),
  check: icon(() => _tmpl$12()),
  search: icon(() => [_tmpl$13(), _tmpl$14()]),
  spinner: icon(() => _tmpl$15()),
  sun: icon(() => [_tmpl$16(), _tmpl$17(), _tmpl$18(), _tmpl$19(), _tmpl$20(), _tmpl$21(), _tmpl$22(), _tmpl$23(), _tmpl$24()]),
  moon: icon(() => _tmpl$25()),
  eye: icon(() => [_tmpl$26(), _tmpl$27()]),
  eyeOff: icon(() => [_tmpl$28(), _tmpl$29(), _tmpl$30(), _tmpl$31(), _tmpl$32()]),
  plus: icon(() => [_tmpl$33(), _tmpl$34()]),
  minus: icon(() => _tmpl$33()),
  dragHandle: icon(() => [_tmpl$35(), _tmpl$36(), _tmpl$37(), _tmpl$38(), _tmpl$39(), _tmpl$40()]),
  clock: icon(() => [_tmpl$41(), _tmpl$42()]),
  calendar: icon(() => [_tmpl$43(), _tmpl$44(), _tmpl$45(), _tmpl$46()]),
  pipette: icon(() => [_tmpl$47(), _tmpl$48(), _tmpl$49()]),
  refresh: icon(() => [_tmpl$50(), _tmpl$51(), _tmpl$52(), _tmpl$53()]),
  trash: icon(() => [_tmpl$54(), _tmpl$55(), _tmpl$56(), _tmpl$57(), _tmpl$58()]),
  pin: icon(() => [_tmpl$59(), _tmpl$60()]),
  file: icon(() => [_tmpl$61(), _tmpl$62()]),
  fileText: icon(() => [_tmpl$61(), _tmpl$62(), _tmpl$63(), _tmpl$64(), _tmpl$65()]),
  fileCode: icon(() => [_tmpl$61(), _tmpl$62(), _tmpl$66(), _tmpl$67()]),
  fileImage: icon(() => [_tmpl$61(), _tmpl$62(), _tmpl$68(), _tmpl$69()]),
  filePlay: icon(() => [_tmpl$61(), _tmpl$62(), _tmpl$70()]),
  fileSpreadsheet: icon(() => [_tmpl$61(), _tmpl$62(), _tmpl$71(), _tmpl$72(), _tmpl$73(), _tmpl$74()]),
  fileUpload: icon(() => [_tmpl$61(), _tmpl$62(), _tmpl$75(), _tmpl$76()]),
  folderArchive: icon(() => [_tmpl$77(), _tmpl$78(), _tmpl$79(), _tmpl$80()]),
  checkCircle: icon(() => [_tmpl$41(), _tmpl$81()]),
  alertCircle: icon(() => [_tmpl$41(), _tmpl$82(), _tmpl$83()]),
  triangleAlert: icon(() => [_tmpl$84(), _tmpl$85(), _tmpl$86()]),
  infoCircle: icon(() => [_tmpl$41(), _tmpl$87(), _tmpl$88()])
};
var IconsContext = createContext(() => defaultIcons);
function useIcons() {
  return useContext(IconsContext)();
}
function IconsProvider(props) {
  const [local] = splitProps(props, ["icons", "children"]);
  const value = createMemo(() => ({
    ...defaultIcons,
    ...local.icons ?? {}
  }));
  return createComponent(IconsContext.Provider, {
    value,
    get children() {
      return local.children;
    }
  });
}

// src/components/feedback/Alert.tsx
var _tmpl$89 = /* @__PURE__ */ template(`<div><div class="min-w-0 flex-1">`);
var _tmpl$210 = /* @__PURE__ */ template(`<span class="shrink-0 [&amp;>svg]:size-4"aria-hidden=true>`);
var _tmpl$310 = /* @__PURE__ */ template(`<div class=font-semibold>`);
var _tmpl$410 = /* @__PURE__ */ template(`<div class=mt-0.5>`);
var _tmpl$510 = /* @__PURE__ */ template(`<div class="flex shrink-0 items-center gap-2">`);
var _tmpl$610 = /* @__PURE__ */ template(`<button type=button class="rounded p-1 opacity-70 hover:opacity-100 outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-inset">`);
var statusAppearanceClasses = {
  error: {
    subtle: "border-danger-500 bg-danger-50 text-danger-700",
    solid: "border-danger-500 bg-danger-500 text-white",
    outline: "border-danger-500 bg-transparent text-danger-700",
    transparent: "border-transparent bg-danger-50 text-danger-800"
  },
  success: {
    subtle: "border-success-500 bg-success-50 text-success-700",
    solid: "border-success-500 bg-success-500 text-white",
    outline: "border-success-500 bg-transparent text-success-700",
    transparent: "border-transparent bg-success-50 text-success-800"
  },
  warning: {
    subtle: "border-warning-500 bg-warning-50 text-warning-700",
    solid: "border-warning-500 bg-warning-500 text-white",
    outline: "border-warning-500 bg-transparent text-warning-700",
    transparent: "border-transparent bg-warning-50 text-warning-800"
  },
  info: {
    subtle: "border-info-500 bg-info-50 text-info-700",
    solid: "border-info-500 bg-info-500 text-white",
    outline: "border-info-500 bg-transparent text-info-700",
    transparent: "border-transparent bg-info-50 text-info-800"
  }
};
function Alert(props) {
  const icons = useIcons();
  const [local, others] = splitProps(props, ["status", "appearance", "icon", "closeable", "onClose", "ariaLive", "role", "colorClass", "actions", "title", "class", "children", "ref"]);
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const status = () => local.status ?? "error";
  const appearance = () => local.appearance ?? "subtle";
  const colorClasses2 = () => local.colorClass ?? statusAppearanceClasses[status()][appearance()];
  const liveMode = () => local.ariaLive ?? "polite";
  const roleAttr = () => {
    const m = liveMode();
    return m === "assertive" ? "alert" : m === "polite" ? "status" : void 0;
  };
  const role = () => local.role ?? roleAttr();
  const ariaLiveAttr = () => liveMode() === "off" ? void 0 : liveMode();
  const showClose = () => local.closeable === true && local.onClose != null;
  const hasActions = () => showClose() || local.actions != null;
  return (() => {
    var _el$ = _tmpl$89(), _el$2 = _el$.firstChild;
    var _ref$ = local.ref;
    typeof _ref$ === "function" ? use(_ref$, _el$) : local.ref = _el$;
    spread(_el$, mergeProps({
      get ["class"]() {
        return cn("flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-sm", colorClasses2(), local.class);
      }
    }, others, {
      get role() {
        return role();
      },
      get ["aria-live"]() {
        return ariaLiveAttr();
      }
    }), false, true);
    insert(_el$, (() => {
      var _c$ = memo(() => local.icon != null);
      return () => _c$() && (() => {
        var _el$3 = _tmpl$210();
        insert(_el$3, () => local.icon);
        return _el$3;
      })();
    })(), _el$2);
    insert(_el$2, (() => {
      var _c$2 = memo(() => local.title != null);
      return () => _c$2() && (() => {
        var _el$4 = _tmpl$310();
        insert(_el$4, () => local.title);
        return _el$4;
      })();
    })(), null);
    insert(_el$2, (() => {
      var _c$3 = memo(() => !!(local.title != null && local.children != null));
      return () => _c$3() && _tmpl$410();
    })(), null);
    insert(_el$2, () => local.children, null);
    insert(_el$, (() => {
      var _c$4 = memo(() => !!hasActions());
      return () => _c$4() && (() => {
        var _el$6 = _tmpl$510();
        insert(_el$6, () => local.actions, null);
        insert(_el$6, (() => {
          var _c$5 = memo(() => !!showClose());
          return () => _c$5() && (() => {
            var _el$7 = _tmpl$610();
            addEventListener(_el$7, "click", local.onClose, true);
            insert(_el$7, () => icons.close({
              class: "size-4",
              "aria-hidden": "true"
            }));
            effect(() => setAttribute(_el$7, "aria-label", zh() ? "\u5173\u95ED" : "Close"));
            return _el$7;
          })();
        })(), null);
        return _el$6;
      })();
    })(), null);
    return _el$;
  })();
}
delegateEvents(["click"]);
var isClient = !isServer;
var isDev = isClient && !!DEV;
var noop = (() => void 0);
var isNonNullable = (i) => i != null;
var filterNonNullable = (arr) => arr.filter(isNonNullable);
function chain(callbacks) {
  return (...args) => {
    for (const callback of callbacks)
      callback && callback(...args);
  };
}
var access = (v) => typeof v === "function" && !v.length ? v() : v;
var asArray = (value) => Array.isArray(value) ? value : value ? [value] : [];
function accessWith(valueOrFn, ...args) {
  return typeof valueOrFn === "function" ? valueOrFn(...args) : valueOrFn;
}
var tryOnCleanup = isDev ? (fn) => getOwner() ? onCleanup(fn) : fn : onCleanup;
function handleDiffArray(current, prev, handleAdded, handleRemoved) {
  const currLength = current.length;
  const prevLength = prev.length;
  let i = 0;
  if (!prevLength) {
    for (; i < currLength; i++)
      handleAdded(current[i]);
    return;
  }
  if (!currLength) {
    for (; i < prevLength; i++)
      handleRemoved(prev[i]);
    return;
  }
  for (; i < prevLength; i++) {
    if (prev[i] !== current[i])
      break;
  }
  let prevEl;
  let currEl;
  prev = prev.slice(i);
  current = current.slice(i);
  for (prevEl of prev) {
    if (!current.includes(prevEl))
      handleRemoved(prevEl);
  }
  for (currEl of current) {
    if (!prev.includes(currEl))
      handleAdded(currEl);
  }
}
function makeEventListener(target, type, handler, options) {
  target.addEventListener(type, handler, options);
  return tryOnCleanup(target.removeEventListener.bind(target, type, handler, options));
}
function createEventListener(targets, type, handler, options) {
  if (isServer)
    return;
  const attachListeners = () => {
    asArray(access(targets)).forEach((el) => {
      if (el)
        asArray(access(type)).forEach((type2) => makeEventListener(el, type2, handler, options));
    });
  };
  if (typeof targets === "function")
    createEffect(attachListeners);
  else
    createRenderEffect(attachListeners);
}
var FALLBACK = /* @__PURE__ */ Symbol("fallback");
function dispose(list) {
  for (const o of list)
    o.dispose();
}
function keyArray(items, keyFn, mapFn, options = {}) {
  if (isServer) {
    const itemsRef = items();
    let s = [];
    if (itemsRef && itemsRef.length) {
      for (let i = 0, len = itemsRef.length; i < len; i++)
        s.push(mapFn(() => itemsRef[i], () => i));
    } else if (options.fallback)
      s = [options.fallback()];
    return () => s;
  }
  const prev = /* @__PURE__ */ new Map();
  onCleanup(() => dispose(prev.values()));
  return () => {
    const list = items() || [];
    list[$TRACK];
    return untrack(() => {
      if (!list.length) {
        dispose(prev.values());
        prev.clear();
        if (!options.fallback)
          return [];
        const fb2 = createRoot((dispose2) => {
          prev.set(FALLBACK, { dispose: dispose2 });
          return options.fallback();
        });
        return [fb2];
      }
      const result = new Array(list.length);
      const fb = prev.get(FALLBACK);
      if (!prev.size || fb) {
        fb?.dispose();
        prev.delete(FALLBACK);
        for (let i = 0; i < list.length; i++) {
          const item = list[i];
          const key = keyFn(item, i);
          addNewItem(result, item, i, key);
        }
        return result;
      }
      const prevKeys = new Set(prev.keys());
      for (let i = 0; i < list.length; i++) {
        const item = list[i];
        const key = keyFn(item, i);
        prevKeys.delete(key);
        const lookup = prev.get(key);
        if (lookup) {
          result[i] = lookup.mapped;
          lookup.setIndex?.(i);
          lookup.setItem(() => item);
        } else
          addNewItem(result, item, i, key);
      }
      for (const key of prevKeys) {
        prev.get(key)?.dispose();
        prev.delete(key);
      }
      return result;
    });
  };
  function addNewItem(list, item, i, key) {
    createRoot((dispose2) => {
      const [getItem, setItem] = createSignal(item);
      const save = { setItem, dispose: dispose2 };
      if (mapFn.length > 1) {
        const [index, setIndex] = createSignal(i);
        save.setIndex = setIndex;
        save.mapped = mapFn(getItem, index);
      } else
        save.mapped = mapFn(getItem);
      prev.set(key, save);
      list[i] = save.mapped;
    });
  }
}
function Key(props) {
  const { by } = props;
  return createMemo(keyArray(() => props.each, typeof by === "function" ? by : (v) => v[by], props.children, "fallback" in props ? { fallback: () => props.fallback } : void 0));
}
var extractCSSregex = /((?:--)?(?:\w+-?)+)\s*:\s*([^;]*)/g;
function stringStyleToObject(style3) {
  const object = {};
  let match;
  while (match = extractCSSregex.exec(style3)) {
    object[match[1]] = match[2];
  }
  return object;
}
function combineStyle(a, b) {
  if (typeof a === "string") {
    if (typeof b === "string")
      return `${a};${b}`;
    a = stringStyleToObject(a);
  } else if (typeof b === "string") {
    b = stringStyleToObject(b);
  }
  return { ...a, ...b };
}
function mergeRefs(...refs) {
  return chain(refs);
}

// node_modules/@kobalte/utils/dist/index.js
function addItemToArray(array, item, index = -1) {
  if (!(index in array)) {
    return [...array, item];
  }
  return [...array.slice(0, index), item, ...array.slice(index)];
}
function removeItemFromArray(array, item) {
  const updatedArray = [...array];
  const index = updatedArray.indexOf(item);
  if (index !== -1) {
    updatedArray.splice(index, 1);
  }
  return updatedArray;
}
function isNumber(value) {
  return typeof value === "number";
}
function isString(value) {
  return Object.prototype.toString.call(value) === "[object String]";
}
function isFunction(value) {
  return typeof value === "function";
}
function createGenerateId(baseId) {
  return (suffix) => `${baseId()}-${suffix}`;
}
function createGlobalListeners() {
  const globalListeners = /* @__PURE__ */ new Map();
  const addGlobalListener = (eventTarget, type, listener, options) => {
    const fn = options?.once ? (...args) => {
      globalListeners.delete(listener);
      listener(...args);
    } : listener;
    globalListeners.set(listener, { type, eventTarget, fn, options });
    eventTarget.addEventListener(type, listener, options);
  };
  const removeGlobalListener = (eventTarget, type, listener, options) => {
    const fn = globalListeners.get(listener)?.fn || listener;
    eventTarget.removeEventListener(type, fn, options);
    globalListeners.delete(listener);
  };
  const removeAllGlobalListeners = () => {
    globalListeners.forEach((value, key) => {
      removeGlobalListener(value.eventTarget, value.type, key, value.options);
    });
  };
  onCleanup(() => {
    removeAllGlobalListeners();
  });
  return { addGlobalListener, removeGlobalListener, removeAllGlobalListeners };
}
function contains(parent, child) {
  if (!parent) {
    return false;
  }
  return parent === child || parent.contains(child);
}
function getActiveElement(node, activeDescendant = false) {
  const { activeElement } = getDocument(node);
  if (!activeElement?.nodeName) {
    return null;
  }
  if (isFrame(activeElement) && activeElement.contentDocument) {
    return getActiveElement(
      activeElement.contentDocument.body,
      activeDescendant
    );
  }
  if (activeDescendant) {
    const id = activeElement.getAttribute("aria-activedescendant");
    if (id) {
      const element = getDocument(activeElement).getElementById(id);
      if (element) {
        return element;
      }
    }
  }
  return activeElement;
}
function getWindow(node) {
  return getDocument(node).defaultView || window;
}
function getDocument(node) {
  return node ? node.ownerDocument || node : document;
}
function isFrame(element) {
  return element.tagName === "IFRAME";
}
var EventKey = /* @__PURE__ */ ((EventKey2) => {
  EventKey2["Escape"] = "Escape";
  EventKey2["Enter"] = "Enter";
  EventKey2["Tab"] = "Tab";
  EventKey2["Space"] = " ";
  EventKey2["ArrowDown"] = "ArrowDown";
  EventKey2["ArrowLeft"] = "ArrowLeft";
  EventKey2["ArrowRight"] = "ArrowRight";
  EventKey2["ArrowUp"] = "ArrowUp";
  EventKey2["End"] = "End";
  EventKey2["Home"] = "Home";
  EventKey2["PageDown"] = "PageDown";
  EventKey2["PageUp"] = "PageUp";
  return EventKey2;
})(EventKey || {});
function testUserAgent(re) {
  if (typeof window === "undefined" || window.navigator == null) {
    return false;
  }
  return (
    // @ts-ignore
    window.navigator.userAgentData?.brands.some(
      (brand) => re.test(brand.brand)
    ) || re.test(window.navigator.userAgent)
  );
}
function testPlatform(re) {
  return typeof window !== "undefined" && window.navigator != null ? re.test(
    // @ts-ignore
    window.navigator.userAgentData?.platform || window.navigator.platform
  ) : false;
}
function isMac() {
  return testPlatform(/^Mac/i);
}
function isIPhone() {
  return testPlatform(/^iPhone/i);
}
function isIPad() {
  return testPlatform(/^iPad/i) || // iPadOS 13 lies and says it's a Mac, but we can distinguish by detecting touch support.
  isMac() && navigator.maxTouchPoints > 1;
}
function isIOS() {
  return isIPhone() || isIPad();
}
function isAppleDevice() {
  return isMac() || isIOS();
}
function isWebKit() {
  return testUserAgent(/AppleWebKit/i) && !isChrome();
}
function isChrome() {
  return testUserAgent(/Chrome/i);
}
function callHandler(event, handler) {
  if (handler) {
    if (isFunction(handler)) {
      handler(event);
    } else {
      handler[0](handler[1], event);
    }
  }
  return event?.defaultPrevented;
}
function composeEventHandlers(handlers) {
  return (event) => {
    for (const handler of handlers) {
      callHandler(event, handler);
    }
  };
}
function isCtrlKey(e) {
  if (isMac()) {
    return e.metaKey && !e.ctrlKey;
  }
  return e.ctrlKey && !e.metaKey;
}
function focusWithoutScrolling(element) {
  if (!element) {
    return;
  }
  if (supportsPreventScroll()) {
    element.focus({ preventScroll: true });
  } else {
    const scrollableElements = getScrollableElements(element);
    element.focus();
    restoreScrollPosition(scrollableElements);
  }
}
var supportsPreventScrollCached = null;
function supportsPreventScroll() {
  if (supportsPreventScrollCached == null) {
    supportsPreventScrollCached = false;
    try {
      const focusElem = document.createElement("div");
      focusElem.focus({
        get preventScroll() {
          supportsPreventScrollCached = true;
          return true;
        }
      });
    } catch (e) {
    }
  }
  return supportsPreventScrollCached;
}
function getScrollableElements(element) {
  let parent = element.parentNode;
  const scrollableElements = [];
  const rootScrollingElement = document.scrollingElement || document.documentElement;
  while (parent instanceof HTMLElement && parent !== rootScrollingElement) {
    if (parent.offsetHeight < parent.scrollHeight || parent.offsetWidth < parent.scrollWidth) {
      scrollableElements.push({
        element: parent,
        scrollTop: parent.scrollTop,
        scrollLeft: parent.scrollLeft
      });
    }
    parent = parent.parentNode;
  }
  if (rootScrollingElement instanceof HTMLElement) {
    scrollableElements.push({
      element: rootScrollingElement,
      scrollTop: rootScrollingElement.scrollTop,
      scrollLeft: rootScrollingElement.scrollLeft
    });
  }
  return scrollableElements;
}
function restoreScrollPosition(scrollableElements) {
  for (const { element, scrollTop, scrollLeft } of scrollableElements) {
    element.scrollTop = scrollTop;
    element.scrollLeft = scrollLeft;
  }
}
var focusableElements = [
  "input:not([type='hidden']):not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "button:not([disabled])",
  "a[href]",
  "area[href]",
  "[tabindex]",
  "iframe",
  "object",
  "embed",
  "audio[controls]",
  "video[controls]",
  "[contenteditable]:not([contenteditable='false'])"
];
var tabbableElements = [
  ...focusableElements,
  '[tabindex]:not([tabindex="-1"]):not([disabled])'
];
var FOCUSABLE_ELEMENT_SELECTOR = `${focusableElements.join(
  ":not([hidden]),"
)},[tabindex]:not([disabled]):not([hidden])`;
var TABBABLE_ELEMENT_SELECTOR = tabbableElements.join(
  ':not([hidden]):not([tabindex="-1"]),'
);
function getAllTabbableIn(container, includeContainer) {
  const elements = Array.from(
    container.querySelectorAll(FOCUSABLE_ELEMENT_SELECTOR)
  );
  const tabbableElements2 = elements.filter(isTabbable);
  if (includeContainer && isTabbable(container)) {
    tabbableElements2.unshift(container);
  }
  tabbableElements2.forEach((element, i) => {
    if (isFrame(element) && element.contentDocument) {
      const frameBody = element.contentDocument.body;
      const allFrameTabbable = getAllTabbableIn(frameBody, false);
      tabbableElements2.splice(i, 1, ...allFrameTabbable);
    }
  });
  return tabbableElements2;
}
function isTabbable(element) {
  return isFocusable(element) && !hasNegativeTabIndex(element);
}
function isFocusable(element) {
  return element.matches(FOCUSABLE_ELEMENT_SELECTOR) && isElementVisible(element);
}
function hasNegativeTabIndex(element) {
  const tabIndex = Number.parseInt(element.getAttribute("tabindex") || "0", 10);
  return tabIndex < 0;
}
function isElementVisible(element, childElement) {
  return element.nodeName !== "#comment" && isStyleVisible(element) && isAttributeVisible(element, childElement) && (!element.parentElement || isElementVisible(element.parentElement, element));
}
function isStyleVisible(element) {
  if (!(element instanceof HTMLElement) && !(element instanceof SVGElement)) {
    return false;
  }
  const { display, visibility } = element.style;
  let isVisible = display !== "none" && visibility !== "hidden" && visibility !== "collapse";
  if (isVisible) {
    if (!element.ownerDocument.defaultView) {
      return isVisible;
    }
    const { getComputedStyle: getComputedStyle3 } = element.ownerDocument.defaultView;
    const { display: computedDisplay, visibility: computedVisibility } = getComputedStyle3(element);
    isVisible = computedDisplay !== "none" && computedVisibility !== "hidden" && computedVisibility !== "collapse";
  }
  return isVisible;
}
function isAttributeVisible(element, childElement) {
  return !element.hasAttribute("hidden") && (element.nodeName === "DETAILS" && childElement && childElement.nodeName !== "SUMMARY" ? element.hasAttribute("open") : true);
}
function isElementInScope(element, scope) {
  return scope.some((node) => node.contains(element));
}
function getFocusableTreeWalker(root, opts, scope) {
  const selector = opts?.tabbable ? TABBABLE_ELEMENT_SELECTOR : FOCUSABLE_ELEMENT_SELECTOR;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
    acceptNode(node) {
      if (opts?.from?.contains(node)) {
        return NodeFilter.FILTER_REJECT;
      }
      if (node.matches(selector) && isElementVisible(node) && (!scope || isElementInScope(node, scope)) && (!opts?.accept || opts.accept(node))) {
        return NodeFilter.FILTER_ACCEPT;
      }
      return NodeFilter.FILTER_SKIP;
    }
  });
  if (opts?.from) {
    walker.currentNode = opts.from;
  }
  return walker;
}
function getScrollParent(node) {
  let parentNode = node;
  while (parentNode && !isScrollable(parentNode)) {
    parentNode = parentNode.parentElement;
  }
  return parentNode || document.scrollingElement || document.documentElement;
}
function isScrollable(node) {
  const style3 = window.getComputedStyle(node);
  return /(auto|scroll)/.test(
    style3.overflow + style3.overflowX + style3.overflowY
  );
}
function noop2() {
  return;
}
function clamp(value, min2 = Number.NEGATIVE_INFINITY, max2 = Number.POSITIVE_INFINITY) {
  return Math.min(Math.max(value, min2), max2);
}
function snapValueToStep(value, min2, max2, step) {
  const remainder = (value - (Number.isNaN(min2) ? 0 : min2)) % step;
  let snappedValue = Math.abs(remainder) * 2 >= step ? value + Math.sign(remainder) * (step - Math.abs(remainder)) : value - remainder;
  if (!Number.isNaN(min2)) {
    if (snappedValue < min2) {
      snappedValue = min2;
    } else if (!Number.isNaN(max2) && snappedValue > max2) {
      snappedValue = min2 + Math.floor((max2 - min2) / step) * step;
    }
  } else if (!Number.isNaN(max2) && snappedValue > max2) {
    snappedValue = Math.floor(max2 / step) * step;
  }
  const string = step.toString();
  const index = string.indexOf(".");
  const precision = index >= 0 ? string.length - index : 0;
  if (precision > 0) {
    const pow = 10 ** precision;
    snappedValue = Math.round(snappedValue * pow) / pow;
  }
  return snappedValue;
}
var getPrecision = (n) => {
  let e = 1;
  let precision = 0;
  while (Math.round(n * e) / e !== n) {
    e *= 10;
    precision++;
  }
  return precision;
};
function getEventPoint(event) {
  return [event.clientX, event.clientY];
}
function isPointInPolygon(point, polygon) {
  const [x, y] = point;
  let inside = false;
  const length = polygon.length;
  for (let l = length, i = 0, j = l - 1; i < l; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    const [, vy] = polygon[j === 0 ? l - 1 : j - 1] || [0, 0];
    const where = (yi - yj) * (x - xi) - (xi - xj) * (y - yi);
    if (yj < yi) {
      if (y >= yj && y < yi) {
        if (where === 0)
          return true;
        if (where > 0) {
          if (y === yj) {
            if (y > vy) {
              inside = !inside;
            }
          } else {
            inside = !inside;
          }
        }
      }
    } else if (yi < yj) {
      if (y > yi && y <= yj) {
        if (where === 0)
          return true;
        if (where < 0) {
          if (y === yj) {
            if (y < vy) {
              inside = !inside;
            }
          } else {
            inside = !inside;
          }
        }
      }
    } else if (y === yi && (x >= xj && x <= xi || x >= xi && x <= xj)) {
      return true;
    }
  }
  return inside;
}
function mergeDefaultProps(defaultProps, props) {
  return mergeProps$1(defaultProps, props);
}
var transitionsByElement = /* @__PURE__ */ new Map();
var transitionCallbacks = /* @__PURE__ */ new Set();
function setupGlobalEvents() {
  if (typeof window === "undefined" || document.body === null) {
    return;
  }
  const onTransitionStart = (e) => {
    if (!e.target) {
      return;
    }
    let transitions = transitionsByElement.get(e.target);
    if (!transitions) {
      transitions = /* @__PURE__ */ new Set();
      transitionsByElement.set(e.target, transitions);
      e.target.addEventListener(
        "transitioncancel",
        onTransitionEnd
      );
    }
    transitions.add(e.propertyName);
  };
  const onTransitionEnd = (e) => {
    if (!e.target) {
      return;
    }
    const properties = transitionsByElement.get(e.target);
    if (!properties) {
      return;
    }
    properties.delete(e.propertyName);
    if (properties.size === 0) {
      e.target.removeEventListener(
        "transitioncancel",
        onTransitionEnd
      );
      transitionsByElement.delete(e.target);
    }
    if (transitionsByElement.size === 0) {
      for (const cb of transitionCallbacks) {
        cb();
      }
      transitionCallbacks.clear();
    }
  };
  document.body.addEventListener("transitionrun", onTransitionStart);
  document.body.addEventListener("transitionend", onTransitionEnd);
}
if (typeof document !== "undefined") {
  if (document.readyState !== "loading") {
    setupGlobalEvents();
  } else {
    document.addEventListener("DOMContentLoaded", setupGlobalEvents);
  }
}
function scrollIntoView(scrollView, element) {
  const offsetX = relativeOffset(scrollView, element, "left");
  const offsetY = relativeOffset(scrollView, element, "top");
  const width = element.offsetWidth;
  const height = element.offsetHeight;
  let x = scrollView.scrollLeft;
  let y = scrollView.scrollTop;
  const maxX = x + scrollView.offsetWidth;
  const maxY = y + scrollView.offsetHeight;
  if (offsetX <= x) {
    x = offsetX;
  } else if (offsetX + width > maxX) {
    x += offsetX + width - maxX;
  }
  if (offsetY <= y) {
    y = offsetY;
  } else if (offsetY + height > maxY) {
    y += offsetY + height - maxY;
  }
  scrollView.scrollLeft = x;
  scrollView.scrollTop = y;
}
function relativeOffset(ancestor, child, axis) {
  const prop = axis === "left" ? "offsetLeft" : "offsetTop";
  let sum = 0;
  while (child.offsetParent) {
    sum += child[prop];
    if (child.offsetParent === ancestor) {
      break;
    }
    if (child.offsetParent.contains(ancestor)) {
      sum -= ancestor[prop];
      break;
    }
    child = child.offsetParent;
  }
  return sum;
}
function scrollIntoViewport(targetElement, opts) {
  if (document.contains(targetElement)) {
    const root = document.scrollingElement || document.documentElement;
    const isScrollPrevented = window.getComputedStyle(root).overflow === "hidden";
    if (!isScrollPrevented) {
      const { left: originalLeft, top: originalTop } = targetElement.getBoundingClientRect();
      targetElement?.scrollIntoView?.({ block: "nearest" });
      const { left: newLeft, top: newTop } = targetElement.getBoundingClientRect();
      if (Math.abs(originalLeft - newLeft) > 1 || Math.abs(originalTop - newTop) > 1) {
        targetElement.scrollIntoView?.({ block: "nearest" });
      }
    } else {
      let scrollParent = getScrollParent(targetElement);
      while (targetElement && scrollParent && targetElement !== root && scrollParent !== root) {
        scrollIntoView(
          scrollParent,
          targetElement
        );
        targetElement = scrollParent;
        scrollParent = getScrollParent(targetElement);
      }
    }
  }
}
var visuallyHiddenStyles = {
  border: "0",
  clip: "rect(0 0 0 0)",
  "clip-path": "inset(50%)",
  height: "1px",
  margin: "0 -1px -1px 0",
  overflow: "hidden",
  padding: "0",
  position: "absolute",
  width: "1px",
  "white-space": "nowrap"
};

// node_modules/@kobalte/core/dist/chunk/2YCOH52P.js
var DATA_TOP_LAYER_ATTR = "data-kb-top-layer";
var originalBodyPointerEvents;
var hasDisabledBodyPointerEvents = false;
var layers = [];
function indexOf(node) {
  return layers.findIndex((layer) => layer.node === node);
}
function find(node) {
  return layers[indexOf(node)];
}
function isTopMostLayer(node) {
  return layers.length > 0 && layers[layers.length - 1].node === node;
}
function getPointerBlockingLayers() {
  return layers.filter((layer) => layer.isPointerBlocking);
}
function getTopMostPointerBlockingLayer() {
  return [...getPointerBlockingLayers()].slice(-1)[0];
}
function hasPointerBlockingLayer() {
  return getPointerBlockingLayers().length > 0;
}
function isBelowPointerBlockingLayer(node) {
  const highestBlockingIndex = indexOf(getTopMostPointerBlockingLayer()?.node);
  return indexOf(node) < highestBlockingIndex;
}
function addLayer(layer) {
  layers.push(layer);
}
function removeLayer(node) {
  const index = indexOf(node);
  if (index < 0) {
    return;
  }
  layers.splice(index, 1);
}
function assignPointerEventToLayers() {
  for (const {
    node
  } of layers) {
    node.style.pointerEvents = isBelowPointerBlockingLayer(node) ? "none" : "auto";
  }
}
function disableBodyPointerEvents(node) {
  if (hasPointerBlockingLayer() && !hasDisabledBodyPointerEvents) {
    const ownerDocument = getDocument(node);
    originalBodyPointerEvents = document.body.style.pointerEvents;
    ownerDocument.body.style.pointerEvents = "none";
    hasDisabledBodyPointerEvents = true;
  }
}
function restoreBodyPointerEvents(node) {
  if (hasPointerBlockingLayer()) {
    return;
  }
  const ownerDocument = getDocument(node);
  ownerDocument.body.style.pointerEvents = originalBodyPointerEvents;
  if (ownerDocument.body.style.length === 0) {
    ownerDocument.body.removeAttribute("style");
  }
  hasDisabledBodyPointerEvents = false;
}
var layerStack = {
  layers,
  isTopMostLayer,
  hasPointerBlockingLayer,
  isBelowPointerBlockingLayer,
  addLayer,
  removeLayer,
  indexOf,
  find,
  assignPointerEventToLayers,
  disableBodyPointerEvents,
  restoreBodyPointerEvents
};
var AUTOFOCUS_ON_MOUNT_EVENT = "focusScope.autoFocusOnMount";
var AUTOFOCUS_ON_UNMOUNT_EVENT = "focusScope.autoFocusOnUnmount";
var EVENT_OPTIONS = {
  bubbles: false,
  cancelable: true
};
var focusScopeStack = {
  /** A stack of focus scopes, with the active one at the top */
  stack: [],
  active() {
    return this.stack[0];
  },
  add(scope) {
    if (scope !== this.active()) {
      this.active()?.pause();
    }
    this.stack = removeItemFromArray(this.stack, scope);
    this.stack.unshift(scope);
  },
  remove(scope) {
    this.stack = removeItemFromArray(this.stack, scope);
    this.active()?.resume();
  }
};
function createFocusScope(props, ref) {
  const [isPaused, setIsPaused] = createSignal(false);
  const focusScope = {
    pause() {
      setIsPaused(true);
    },
    resume() {
      setIsPaused(false);
    }
  };
  let lastFocusedElement = null;
  const onMountAutoFocus = (e) => props.onMountAutoFocus?.(e);
  const onUnmountAutoFocus = (e) => props.onUnmountAutoFocus?.(e);
  const ownerDocument = () => getDocument(ref());
  const createSentinel = () => {
    const element = ownerDocument().createElement("span");
    element.setAttribute("data-focus-trap", "");
    element.tabIndex = 0;
    Object.assign(element.style, visuallyHiddenStyles);
    return element;
  };
  const tabbables = () => {
    const container = ref();
    if (!container) {
      return [];
    }
    return getAllTabbableIn(container, true).filter((el) => !el.hasAttribute("data-focus-trap"));
  };
  const firstTabbable = () => {
    const items = tabbables();
    return items.length > 0 ? items[0] : null;
  };
  const lastTabbable = () => {
    const items = tabbables();
    return items.length > 0 ? items[items.length - 1] : null;
  };
  const shouldPreventUnmountAutoFocus = () => {
    const container = ref();
    if (!container) {
      return false;
    }
    const activeElement = getActiveElement(container);
    if (!activeElement) {
      return false;
    }
    if (contains(container, activeElement)) {
      return false;
    }
    return isFocusable(activeElement);
  };
  createEffect(() => {
    if (isServer) {
      return;
    }
    const container = ref();
    if (!container) {
      return;
    }
    focusScopeStack.add(focusScope);
    const previouslyFocusedElement = getActiveElement(container);
    const hasFocusedCandidate = contains(container, previouslyFocusedElement);
    if (!hasFocusedCandidate) {
      const mountEvent = new CustomEvent(AUTOFOCUS_ON_MOUNT_EVENT, EVENT_OPTIONS);
      container.addEventListener(AUTOFOCUS_ON_MOUNT_EVENT, onMountAutoFocus);
      container.dispatchEvent(mountEvent);
      if (!mountEvent.defaultPrevented) {
        setTimeout(() => {
          focusWithoutScrolling(firstTabbable());
          if (getActiveElement(container) === previouslyFocusedElement) {
            focusWithoutScrolling(container);
          }
        }, 0);
      }
    }
    onCleanup(() => {
      container.removeEventListener(AUTOFOCUS_ON_MOUNT_EVENT, onMountAutoFocus);
      setTimeout(() => {
        const unmountEvent = new CustomEvent(AUTOFOCUS_ON_UNMOUNT_EVENT, EVENT_OPTIONS);
        if (shouldPreventUnmountAutoFocus()) {
          unmountEvent.preventDefault();
        }
        container.addEventListener(AUTOFOCUS_ON_UNMOUNT_EVENT, onUnmountAutoFocus);
        container.dispatchEvent(unmountEvent);
        if (!unmountEvent.defaultPrevented) {
          focusWithoutScrolling(previouslyFocusedElement ?? ownerDocument().body);
        }
        container.removeEventListener(AUTOFOCUS_ON_UNMOUNT_EVENT, onUnmountAutoFocus);
        focusScopeStack.remove(focusScope);
      }, 0);
    });
  });
  createEffect(() => {
    if (isServer) {
      return;
    }
    const container = ref();
    if (!container || !access(props.trapFocus) || isPaused()) {
      return;
    }
    const onFocusIn = (event) => {
      const target = event.target;
      if (target?.closest(`[${DATA_TOP_LAYER_ATTR}]`)) {
        return;
      }
      if (contains(container, target)) {
        lastFocusedElement = target;
      } else {
        focusWithoutScrolling(lastFocusedElement);
      }
    };
    const onFocusOut = (event) => {
      const relatedTarget = event.relatedTarget;
      const target = relatedTarget ?? getActiveElement(container);
      if (target?.closest(`[${DATA_TOP_LAYER_ATTR}]`)) {
        return;
      }
      if (!contains(container, target)) {
        focusWithoutScrolling(lastFocusedElement);
      }
    };
    ownerDocument().addEventListener("focusin", onFocusIn);
    ownerDocument().addEventListener("focusout", onFocusOut);
    onCleanup(() => {
      ownerDocument().removeEventListener("focusin", onFocusIn);
      ownerDocument().removeEventListener("focusout", onFocusOut);
    });
  });
  createEffect(() => {
    if (isServer) {
      return;
    }
    const container = ref();
    if (!container || !access(props.trapFocus) || isPaused()) {
      return;
    }
    const startSentinel = createSentinel();
    container.insertAdjacentElement("afterbegin", startSentinel);
    const endSentinel = createSentinel();
    container.insertAdjacentElement("beforeend", endSentinel);
    function onFocus(event) {
      const first = firstTabbable();
      const last = lastTabbable();
      if (event.relatedTarget === first) {
        focusWithoutScrolling(last);
      } else {
        focusWithoutScrolling(first);
      }
    }
    startSentinel.addEventListener("focusin", onFocus);
    endSentinel.addEventListener("focusin", onFocus);
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.previousSibling === endSentinel) {
          endSentinel.remove();
          container.insertAdjacentElement("beforeend", endSentinel);
        }
        if (mutation.nextSibling === startSentinel) {
          startSentinel.remove();
          container.insertAdjacentElement("afterbegin", startSentinel);
        }
      }
    });
    observer.observe(container, {
      childList: true,
      subtree: false
    });
    onCleanup(() => {
      startSentinel.removeEventListener("focusin", onFocus);
      endSentinel.removeEventListener("focusin", onFocus);
      startSentinel.remove();
      endSentinel.remove();
      observer.disconnect();
    });
  });
}

// node_modules/@kobalte/core/dist/chunk/YA7DCYMB.js
var LIVEREGION_TIMEOUT_DELAY = 7e3;
var liveAnnouncer = null;
var DATA_LIVE_ANNOUNCER_ATTR = "data-live-announcer";
function announce(message, assertiveness = "assertive", timeout = LIVEREGION_TIMEOUT_DELAY) {
  if (!liveAnnouncer) {
    liveAnnouncer = new LiveAnnouncer();
  }
  liveAnnouncer.announce(message, assertiveness, timeout);
}
function clearAnnouncer(assertiveness) {
  if (liveAnnouncer) {
    liveAnnouncer.clear(assertiveness);
  }
}
var LiveAnnouncer = class {
  constructor() {
    this.node = document.createElement("div");
    this.node.dataset.liveAnnouncer = "true";
    Object.assign(this.node.style, visuallyHiddenStyles);
    this.assertiveLog = this.createLog("assertive");
    this.node.appendChild(this.assertiveLog);
    this.politeLog = this.createLog("polite");
    this.node.appendChild(this.politeLog);
    document.body.prepend(this.node);
  }
  createLog(ariaLive) {
    const node = document.createElement("div");
    node.setAttribute("role", "log");
    node.setAttribute("aria-live", ariaLive);
    node.setAttribute("aria-relevant", "additions");
    return node;
  }
  destroy() {
    if (!this.node) {
      return;
    }
    document.body.removeChild(this.node);
    this.node = null;
  }
  announce(message, assertiveness = "assertive", timeout = LIVEREGION_TIMEOUT_DELAY) {
    if (!this.node) {
      return;
    }
    const node = document.createElement("div");
    node.textContent = message;
    if (assertiveness === "assertive") {
      this.assertiveLog.appendChild(node);
    } else {
      this.politeLog.appendChild(node);
    }
    if (message !== "") {
      setTimeout(() => {
        node.remove();
      }, timeout);
    }
  }
  clear(assertiveness) {
    if (!this.node) {
      return;
    }
    if (!assertiveness || assertiveness === "assertive") {
      this.assertiveLog.innerHTML = "";
    }
    if (!assertiveness || assertiveness === "polite") {
      this.politeLog.innerHTML = "";
    }
  }
};
function createHideOutside(props) {
  createEffect(() => {
    if (access(props.isDisabled)) {
      return;
    }
    onCleanup(ariaHideOutside(access(props.targets), access(props.root)));
  });
}
var refCountMap = /* @__PURE__ */ new WeakMap();
var observerStack = [];
function ariaHideOutside(targets, root = document.body) {
  const visibleNodes = new Set(targets);
  const hiddenNodes = /* @__PURE__ */ new Set();
  const walk = (root2) => {
    for (const element of root2.querySelectorAll(
      `[${DATA_LIVE_ANNOUNCER_ATTR}], [${DATA_TOP_LAYER_ATTR}]`
    )) {
      visibleNodes.add(element);
    }
    const acceptNode = (node) => {
      if (visibleNodes.has(node) || node.parentElement && hiddenNodes.has(node.parentElement) && node.parentElement.getAttribute("role") !== "row") {
        return NodeFilter.FILTER_REJECT;
      }
      for (const target of visibleNodes) {
        if (node.contains(target)) {
          return NodeFilter.FILTER_SKIP;
        }
      }
      return NodeFilter.FILTER_ACCEPT;
    };
    const walker = document.createTreeWalker(root2, NodeFilter.SHOW_ELEMENT, {
      acceptNode
    });
    const acceptRoot = acceptNode(root2);
    if (acceptRoot === NodeFilter.FILTER_ACCEPT) {
      hide3(root2);
    }
    if (acceptRoot !== NodeFilter.FILTER_REJECT) {
      let node = walker.nextNode();
      while (node != null) {
        hide3(node);
        node = walker.nextNode();
      }
    }
  };
  const hide3 = (node) => {
    const refCount = refCountMap.get(node) ?? 0;
    if (node.getAttribute("aria-hidden") === "true" && refCount === 0) {
      return;
    }
    if (refCount === 0) {
      setTimeout(
        () => requestAnimationFrame(() => node.setAttribute("aria-hidden", "true"))
      );
    }
    hiddenNodes.add(node);
    refCountMap.set(node, refCount + 1);
  };
  if (observerStack.length) {
    observerStack[observerStack.length - 1].disconnect();
  }
  walk(root);
  const observer = new MutationObserver((changes) => {
    for (const change of changes) {
      if (change.type !== "childList" || change.addedNodes.length === 0) {
        continue;
      }
      if (![...visibleNodes, ...hiddenNodes].some(
        (node) => node.contains(change.target)
      )) {
        for (const node of change.removedNodes) {
          if (node instanceof Element) {
            visibleNodes.delete(node);
            hiddenNodes.delete(node);
          }
        }
        for (const node of change.addedNodes) {
          if ((node instanceof HTMLElement || node instanceof SVGElement) && (node.dataset.liveAnnouncer === "true" || node.dataset.reactAriaTopLayer === "true")) {
            visibleNodes.add(node);
          } else if (node instanceof Element) {
            walk(node);
          }
        }
      }
    }
  });
  observer.observe(root, { childList: true, subtree: true });
  const observerWrapper = {
    observe() {
      observer.observe(root, { childList: true, subtree: true });
    },
    disconnect() {
      observer.disconnect();
    }
  };
  observerStack.push(observerWrapper);
  return () => {
    observer.disconnect();
    for (const node of hiddenNodes) {
      const count = refCountMap.get(node);
      if (count == null) {
        return;
      }
      if (count === 1) {
        setTimeout(
          () => requestAnimationFrame(() => {
            const currentCount = refCountMap.get(node);
            if (currentCount === 1) {
              node.removeAttribute("aria-hidden");
              refCountMap.delete(node);
            } else if (currentCount != null && currentCount > 1) {
              refCountMap.set(node, currentCount - 1);
            }
          })
        );
      } else {
        refCountMap.set(node, count - 1);
      }
    }
    if (observerWrapper === observerStack[observerStack.length - 1]) {
      observerStack.pop();
      if (observerStack.length) {
        observerStack[observerStack.length - 1].observe();
      }
    } else {
      observerStack.splice(observerStack.indexOf(observerWrapper), 1);
    }
  };
}
function createEscapeKeyDown(props) {
  const handleKeyDown = (event) => {
    if (event.key === EventKey.Escape) {
      props.onEscapeKeyDown?.(event);
    }
  };
  createEffect(() => {
    if (isServer) {
      return;
    }
    if (access(props.isDisabled)) {
      return;
    }
    const document2 = props.ownerDocument?.() ?? getDocument();
    document2.addEventListener("keydown", handleKeyDown);
    onCleanup(() => {
      document2.removeEventListener("keydown", handleKeyDown);
    });
  });
}
function getEventTarget(event) {
  const path = typeof event.composedPath === "function" ? event.composedPath() : void 0;
  const target = path?.[0] ?? event.target;
  return target instanceof Element ? target : null;
}
function containsComposed(parent, child) {
  if (!parent) {
    return false;
  }
  let node = child;
  while (node) {
    if (contains(parent, node)) {
      return true;
    }
    const root = node.getRootNode();
    node = root instanceof ShadowRoot ? root.host : null;
  }
  return false;
}
function closestComposed(element, selector) {
  let node = element;
  while (node) {
    const match = node.closest(selector);
    if (match) {
      return match;
    }
    const root = node.getRootNode();
    node = root instanceof ShadowRoot ? root.host : null;
  }
  return null;
}
var POINTER_DOWN_OUTSIDE_EVENT = "interactOutside.pointerDownOutside";
var FOCUS_OUTSIDE_EVENT = "interactOutside.focusOutside";
function createInteractOutside(props, ref) {
  let pointerDownTimeoutId;
  let clickHandler = noop2;
  const ownerDocument = () => getDocument(ref());
  const onPointerDownOutside = (e) => props.onPointerDownOutside?.(e);
  const onFocusOutside = (e) => props.onFocusOutside?.(e);
  const onInteractOutside = (e) => props.onInteractOutside?.(e);
  const isEventOutside = (e) => {
    const target = getEventTarget(e);
    if (!target) {
      return false;
    }
    if (closestComposed(target, `[${DATA_TOP_LAYER_ATTR}]`)) {
      return false;
    }
    if (!containsComposed(ownerDocument(), target)) {
      return false;
    }
    if (containsComposed(ref(), target)) {
      return false;
    }
    return !props.shouldExcludeElement?.(target);
  };
  const onPointerDown = (e) => {
    function handler() {
      const container = ref();
      const target = getEventTarget(e);
      if (!container || !target || !isEventOutside(e)) {
        return;
      }
      const handler2 = composeEventHandlers([
        onPointerDownOutside,
        onInteractOutside
      ]);
      target.addEventListener(POINTER_DOWN_OUTSIDE_EVENT, handler2, {
        once: true
      });
      const pointerDownOutsideEvent = new CustomEvent(
        POINTER_DOWN_OUTSIDE_EVENT,
        {
          bubbles: false,
          cancelable: true,
          detail: {
            originalEvent: e,
            isContextMenu: e.button === 2 || isCtrlKey(e) && e.button === 0
          }
        }
      );
      target.dispatchEvent(pointerDownOutsideEvent);
    }
    if (e.pointerType === "touch") {
      ownerDocument().removeEventListener("click", handler);
      clickHandler = handler;
      ownerDocument().addEventListener("click", handler, { once: true });
    } else {
      handler();
    }
  };
  const onFocusIn = (e) => {
    const container = ref();
    const target = getEventTarget(e);
    if (!container || !target || !isEventOutside(e)) {
      return;
    }
    const handler = composeEventHandlers([
      onFocusOutside,
      onInteractOutside
    ]);
    target.addEventListener(FOCUS_OUTSIDE_EVENT, handler, { once: true });
    const focusOutsideEvent = new CustomEvent(FOCUS_OUTSIDE_EVENT, {
      bubbles: false,
      cancelable: true,
      detail: {
        originalEvent: e,
        isContextMenu: false
      }
    });
    target.dispatchEvent(focusOutsideEvent);
  };
  createEffect(() => {
    if (isServer) {
      return;
    }
    if (access(props.isDisabled)) {
      return;
    }
    pointerDownTimeoutId = window.setTimeout(() => {
      ownerDocument().addEventListener("pointerdown", onPointerDown, true);
    }, 0);
    ownerDocument().addEventListener("focusin", onFocusIn, true);
    onCleanup(() => {
      window.clearTimeout(pointerDownTimeoutId);
      ownerDocument().removeEventListener("click", clickHandler);
      ownerDocument().removeEventListener("pointerdown", onPointerDown, true);
      ownerDocument().removeEventListener("focusin", onFocusIn, true);
    });
  });
}
function Polymorphic(props) {
  const [local, others] = splitProps(props, ["as"]);
  if (!local.as) {
    throw new Error("[kobalte]: Polymorphic is missing the required `as` prop.");
  }
  return (
    // @ts-ignore: Props are valid but not worth calculating
    createComponent(Dynamic, mergeProps(others, {
      get component() {
        return local.as;
      }
    }))
  );
}
var DismissableLayerContext = createContext();
function useOptionalDismissableLayerContext() {
  return useContext(DismissableLayerContext);
}
function DismissableLayer(props) {
  let ref;
  const parentContext = useOptionalDismissableLayerContext();
  const [local, others] = splitProps(props, ["ref", "disableOutsidePointerEvents", "excludedElements", "onEscapeKeyDown", "onPointerDownOutside", "onFocusOutside", "onInteractOutside", "onDismiss", "bypassTopMostLayerCheck"]);
  const nestedLayers = /* @__PURE__ */ new Set([]);
  const registerNestedLayer = (element) => {
    nestedLayers.add(element);
    const parentUnregister = parentContext?.registerNestedLayer(element);
    return () => {
      nestedLayers.delete(element);
      parentUnregister?.();
    };
  };
  const shouldExcludeElement = (element) => {
    if (!ref) {
      return false;
    }
    return local.excludedElements?.some((node) => contains(node(), element)) || [...nestedLayers].some((layer) => contains(layer, element));
  };
  const onPointerDownOutside = (e) => {
    if (!ref || layerStack.isBelowPointerBlockingLayer(ref)) {
      return;
    }
    if (!local.bypassTopMostLayerCheck && !layerStack.isTopMostLayer(ref)) {
      return;
    }
    local.onPointerDownOutside?.(e);
    local.onInteractOutside?.(e);
    if (!e.defaultPrevented) {
      local.onDismiss?.();
    }
  };
  const onFocusOutside = (e) => {
    local.onFocusOutside?.(e);
    local.onInteractOutside?.(e);
    if (!e.defaultPrevented) {
      local.onDismiss?.();
    }
  };
  createInteractOutside({
    shouldExcludeElement,
    onPointerDownOutside,
    onFocusOutside
  }, () => ref);
  createEscapeKeyDown({
    ownerDocument: () => getDocument(ref),
    onEscapeKeyDown: (e) => {
      if (!ref || !layerStack.isTopMostLayer(ref)) {
        return;
      }
      local.onEscapeKeyDown?.(e);
      if (!e.defaultPrevented && local.onDismiss) {
        e.preventDefault();
        local.onDismiss();
      }
    }
  });
  onMount(() => {
    if (!ref) {
      return;
    }
    layerStack.addLayer({
      node: ref,
      isPointerBlocking: local.disableOutsidePointerEvents,
      dismiss: local.onDismiss
    });
    const unregisterFromParentLayer = parentContext?.registerNestedLayer(ref);
    layerStack.assignPointerEventToLayers();
    layerStack.disableBodyPointerEvents(ref);
    onCleanup(() => {
      if (!ref) {
        return;
      }
      layerStack.removeLayer(ref);
      unregisterFromParentLayer?.();
      layerStack.assignPointerEventToLayers();
      layerStack.restoreBodyPointerEvents(ref);
    });
  });
  createEffect(on([() => ref, () => local.disableOutsidePointerEvents], ([ref2, disableOutsidePointerEvents]) => {
    if (!ref2) {
      return;
    }
    const layer = layerStack.find(ref2);
    if (layer && layer.isPointerBlocking !== disableOutsidePointerEvents) {
      layer.isPointerBlocking = disableOutsidePointerEvents;
      layerStack.assignPointerEventToLayers();
    }
    if (disableOutsidePointerEvents) {
      layerStack.disableBodyPointerEvents(ref2);
    }
    onCleanup(() => {
      layerStack.restoreBodyPointerEvents(ref2);
    });
  }, {
    defer: true
  }));
  const context = {
    registerNestedLayer
  };
  return createComponent(DismissableLayerContext.Provider, {
    value: context,
    get children() {
      return createComponent(Polymorphic, mergeProps({
        as: "div",
        ref(r$) {
          const _ref$ = mergeRefs((el) => ref = el, local.ref);
          typeof _ref$ === "function" && _ref$(r$);
        }
      }, others));
    }
  });
}
function createControllableSignal(props) {
  const [_value, _setValue] = createSignal(props.defaultValue?.());
  const isControlled = createMemo(() => props.value?.() !== void 0);
  const value = createMemo(() => isControlled() ? props.value?.() : _value());
  const setValue = (next) => {
    untrack(() => {
      const nextValue = accessWith(next, value());
      if (!Object.is(nextValue, value())) {
        if (!isControlled()) {
          _setValue(nextValue);
        }
        props.onChange?.(nextValue);
      }
      return nextValue;
    });
  };
  return [value, setValue];
}
function createControllableBooleanSignal(props) {
  const [_value, setValue] = createControllableSignal(props);
  const value = () => _value() ?? false;
  return [value, setValue];
}
function createControllableArraySignal(props) {
  const [_value, setValue] = createControllableSignal(props);
  const value = () => _value() ?? [];
  return [value, setValue];
}

// node_modules/@kobalte/core/dist/chunk/7LCANGHD.js
function createDisclosureState(props = {}) {
  const [isOpen, setIsOpen] = createControllableBooleanSignal({
    value: () => access(props.open),
    defaultValue: () => !!access(props.defaultOpen),
    onChange: (value) => props.onOpenChange?.(value)
  });
  const open = () => {
    setIsOpen(true);
  };
  const close = () => {
    setIsOpen(false);
  };
  const toggle = () => {
    isOpen() ? close() : open();
  };
  return {
    isOpen,
    setIsOpen,
    open,
    close,
    toggle
  };
}
function createTagName(ref, fallback) {
  const [tagName, setTagName] = createSignal(stringOrUndefined(fallback?.()));
  createEffect(() => {
    setTagName(ref()?.tagName.toLowerCase() || stringOrUndefined(fallback?.()));
  });
  return tagName;
}
function stringOrUndefined(value) {
  return isString(value) ? value : void 0;
}

// node_modules/@kobalte/core/dist/chunk/5ZKAE4VZ.js
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var button_exports = {};
__export(button_exports, {
  Button: () => Button,
  Root: () => ButtonRoot
});
var BUTTON_INPUT_TYPES = [
  "button",
  "color",
  "file",
  "image",
  "reset",
  "submit"
];
function isButton(element) {
  const tagName = element.tagName.toLowerCase();
  if (tagName === "button") {
    return true;
  }
  if (tagName === "input" && element.type) {
    return BUTTON_INPUT_TYPES.indexOf(element.type) !== -1;
  }
  return false;
}
function ButtonRoot(props) {
  let ref;
  const mergedProps = mergeDefaultProps({
    type: "button"
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "type", "disabled"]);
  const tagName = createTagName(() => ref, () => "button");
  const isNativeButton = createMemo(() => {
    const elementTagName = tagName();
    if (elementTagName == null) {
      return false;
    }
    return isButton({
      tagName: elementTagName,
      type: local.type
    });
  });
  const isNativeInput = createMemo(() => {
    return tagName() === "input";
  });
  const isNativeLink = createMemo(() => {
    return tagName() === "a" && ref?.getAttribute("href") != null;
  });
  return createComponent(Polymorphic, mergeProps({
    as: "button",
    ref(r$) {
      const _ref$ = mergeRefs((el) => ref = el, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get type() {
      return isNativeButton() || isNativeInput() ? local.type : void 0;
    },
    get role() {
      return !isNativeButton() && !isNativeLink() ? "button" : void 0;
    },
    get tabIndex() {
      return !isNativeButton() && !isNativeLink() && !local.disabled ? 0 : void 0;
    },
    get disabled() {
      return isNativeButton() || isNativeInput() ? local.disabled : void 0;
    },
    get ["aria-disabled"]() {
      return !isNativeButton() && !isNativeInput() && local.disabled ? true : void 0;
    },
    get ["data-disabled"]() {
      return local.disabled ? "" : void 0;
    }
  }, others));
}
var Button = ButtonRoot;

// node_modules/@kobalte/core/dist/chunk/E4R2EMM4.js
function createRegisterId(setter) {
  return (id) => {
    setter(id);
    return () => setter(void 0);
  };
}

// node_modules/@corvu/utils/dist/chunk/ZV6G25TT.js
var access2 = (v) => typeof v === "function" ? v() : v;

// node_modules/@corvu/utils/dist/chunk/SEUPK2SH.js
var contains2 = (wrapper, target) => {
  if (wrapper.contains(target)) return true;
  let currentElement = target;
  while (currentElement) {
    if (currentElement === wrapper) return true;
    currentElement = currentElement._$host ?? currentElement.parentElement;
  }
  return false;
};
var activeStyles = /* @__PURE__ */ new Map();
var createStyle = (props) => {
  createEffect(() => {
    const style3 = access2(props.style) ?? {};
    const properties = access2(props.properties) ?? [];
    const originalStyles = {};
    for (const key in style3) {
      originalStyles[key] = props.element.style[key];
    }
    const activeStyle = activeStyles.get(props.key);
    if (activeStyle) {
      activeStyle.activeCount++;
    } else {
      activeStyles.set(props.key, {
        activeCount: 1,
        originalStyles,
        properties: properties.map((property) => property.key)
      });
    }
    Object.assign(props.element.style, props.style);
    for (const property of properties) {
      props.element.style.setProperty(property.key, property.value);
    }
    onCleanup(() => {
      const activeStyle2 = activeStyles.get(props.key);
      if (!activeStyle2) return;
      if (activeStyle2.activeCount !== 1) {
        activeStyle2.activeCount--;
        return;
      }
      activeStyles.delete(props.key);
      for (const [key, value] of Object.entries(activeStyle2.originalStyles)) {
        props.element.style[key] = value;
      }
      for (const property of activeStyle2.properties) {
        props.element.style.removeProperty(property);
      }
      if (props.element.style.length === 0) {
        props.element.removeAttribute("style");
      }
      props.cleanup?.();
    });
  });
};
var style_default = createStyle;

// node_modules/@corvu/utils/dist/scroll/index.js
var getScrollDimensions = (element, axis) => {
  switch (axis) {
    case "x":
      return [element.clientWidth, element.scrollLeft, element.scrollWidth];
    case "y":
      return [element.clientHeight, element.scrollTop, element.scrollHeight];
  }
};
var isScrollContainer = (element, axis) => {
  const styles = getComputedStyle(element);
  const overflow = axis === "x" ? styles.overflowX : styles.overflowY;
  return overflow === "auto" || overflow === "scroll" || // The HTML element is a scroll container if it has overflow visible
  element.tagName === "HTML" && overflow === "visible";
};
var getScrollAtLocation = (location, axis, stopAt) => {
  const directionFactor = axis === "x" && window.getComputedStyle(location).direction === "rtl" ? -1 : 1;
  let currentElement = location;
  let availableScroll = 0;
  let availableScrollTop = 0;
  let wrapperReached = false;
  do {
    const [clientSize, scrollOffset, scrollSize] = getScrollDimensions(
      currentElement,
      axis
    );
    const scrolled = scrollSize - clientSize - directionFactor * scrollOffset;
    if ((scrollOffset !== 0 || scrolled !== 0) && isScrollContainer(currentElement, axis)) {
      availableScroll += scrolled;
      availableScrollTop += scrollOffset;
    }
    if (currentElement === (stopAt ?? document.documentElement)) {
      wrapperReached = true;
    } else {
      currentElement = currentElement._$host ?? currentElement.parentElement;
    }
  } while (currentElement && !wrapperReached);
  return [availableScroll, availableScrollTop];
};

// node_modules/solid-prevent-scroll/dist/index.js
var [preventScrollStack, setPreventScrollStack] = createSignal([]);
var isActive = (id) => preventScrollStack().indexOf(id) === preventScrollStack().length - 1;
var createPreventScroll = (props) => {
  const defaultedProps = mergeProps$1(
    {
      element: null,
      enabled: true,
      hideScrollbar: true,
      preventScrollbarShift: true,
      preventScrollbarShiftMode: "padding",
      restoreScrollPosition: true,
      allowPinchZoom: false
    },
    props
  );
  const preventScrollId = createUniqueId();
  let currentTouchStart = [0, 0];
  let currentTouchStartAxis = null;
  let currentTouchStartDelta = null;
  createEffect(() => {
    if (!access2(defaultedProps.enabled)) return;
    setPreventScrollStack((stack) => [...stack, preventScrollId]);
    onCleanup(() => {
      setPreventScrollStack(
        (stack) => stack.filter((id) => id !== preventScrollId)
      );
    });
  });
  createEffect(() => {
    if (!access2(defaultedProps.enabled) || !access2(defaultedProps.hideScrollbar))
      return;
    const { documentElement } = document;
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth;
    if (access2(defaultedProps.preventScrollbarShift)) {
      const style3 = { overflow: "hidden" };
      const properties = [];
      if (scrollbarWidth > 0) {
        if (access2(defaultedProps.preventScrollbarShiftMode) === "padding") {
          style3.paddingRight = `calc(${window.getComputedStyle(documentElement).paddingRight} + ${scrollbarWidth}px)`;
        } else {
          style3.marginRight = `calc(${window.getComputedStyle(documentElement).marginRight} + ${scrollbarWidth}px)`;
        }
        properties.push({
          key: "--scrollbar-width",
          value: `${scrollbarWidth}px`
        });
      }
      const offsetTop = window.scrollY;
      const offsetLeft = window.scrollX;
      style_default({
        key: "prevent-scroll",
        element: documentElement,
        style: style3,
        properties,
        cleanup: () => {
          if (access2(defaultedProps.restoreScrollPosition) && scrollbarWidth > 0) {
            window.scrollTo(offsetLeft, offsetTop);
          }
        }
      });
    } else {
      style_default({
        key: "prevent-scroll",
        element: documentElement,
        style: {
          overflow: "hidden"
        }
      });
    }
  });
  createEffect(() => {
    if (!isActive(preventScrollId) || !access2(defaultedProps.enabled)) return;
    document.addEventListener("wheel", maybePreventWheel, {
      passive: false
    });
    document.addEventListener("touchstart", logTouchStart, {
      passive: false
    });
    document.addEventListener("touchmove", maybePreventTouch, {
      passive: false
    });
    onCleanup(() => {
      document.removeEventListener("wheel", maybePreventWheel);
      document.removeEventListener("touchstart", logTouchStart);
      document.removeEventListener("touchmove", maybePreventTouch);
    });
  });
  const logTouchStart = (event) => {
    currentTouchStart = getTouchXY(event);
    currentTouchStartAxis = null;
    currentTouchStartDelta = null;
  };
  const maybePreventWheel = (event) => {
    const target = event.target;
    const wrapper = access2(defaultedProps.element);
    const delta = getDeltaXY(event);
    const axis = Math.abs(delta[0]) > Math.abs(delta[1]) ? "x" : "y";
    const axisDelta = axis === "x" ? delta[0] : delta[1];
    const resultsInScroll = wouldScroll(target, axis, axisDelta, wrapper);
    let shouldCancel;
    if (wrapper && contains2(wrapper, target)) {
      shouldCancel = !resultsInScroll;
    } else {
      shouldCancel = true;
    }
    if (shouldCancel && event.cancelable) {
      event.preventDefault();
    }
  };
  const maybePreventTouch = (event) => {
    const wrapper = access2(defaultedProps.element);
    const target = event.target;
    let shouldCancel;
    if (event.touches.length === 2) {
      shouldCancel = !access2(defaultedProps.allowPinchZoom);
    } else {
      if (currentTouchStartAxis == null || currentTouchStartDelta === null) {
        const delta = getTouchXY(event).map(
          (touch, i) => currentTouchStart[i] - touch
        );
        const axis = Math.abs(delta[0]) > Math.abs(delta[1]) ? "x" : "y";
        currentTouchStartAxis = axis;
        currentTouchStartDelta = axis === "x" ? delta[0] : delta[1];
      }
      if (target.type === "range") {
        shouldCancel = false;
      } else {
        const wouldResultInScroll = wouldScroll(
          target,
          currentTouchStartAxis,
          currentTouchStartDelta,
          wrapper
        );
        if (wrapper && contains2(wrapper, target)) {
          shouldCancel = !wouldResultInScroll;
        } else {
          shouldCancel = true;
        }
      }
    }
    if (shouldCancel && event.cancelable) {
      event.preventDefault();
    }
  };
};
var getDeltaXY = (event) => [
  event.deltaX,
  event.deltaY
];
var getTouchXY = (event) => event.changedTouches[0] ? [event.changedTouches[0].clientX, event.changedTouches[0].clientY] : [0, 0];
var wouldScroll = (target, axis, delta, wrapper) => {
  const targetInWrapper = wrapper !== null && contains2(wrapper, target);
  const [availableScroll, availableScrollTop] = getScrollAtLocation(
    target,
    axis,
    targetInWrapper ? wrapper : void 0
  );
  if (delta > 0 && Math.abs(availableScroll) <= 1) {
    return false;
  }
  if (delta < 0 && Math.abs(availableScrollTop) < 1) {
    return false;
  }
  return true;
};
var preventScroll_default = createPreventScroll;
var index_default = preventScroll_default;
var createPresence = (props) => {
  const refStyles = createMemo(() => {
    const element = access2(props.element);
    if (!element) return;
    return getComputedStyle(element);
  });
  const getAnimationName = () => {
    return refStyles()?.animationName ?? "none";
  };
  const [presentState, setPresentStateInternal] = createSignal(access2(props.show) ? "present" : "hidden");
  const setPresentState = (state) => {
    setPresentStateInternal(state);
    props.onStateChange?.(state);
  };
  let animationName = "none";
  createEffect((prevShow) => {
    const show = access2(props.show);
    untrack(() => {
      if (prevShow === show) return show;
      const prevAnimationName = animationName;
      const currentAnimationName = getAnimationName();
      if (show) {
        setPresentState("present");
      } else if (currentAnimationName === "none" || refStyles()?.display === "none") {
        setPresentState("hidden");
      } else {
        const isAnimating = prevAnimationName !== currentAnimationName;
        if (prevShow === true && isAnimating) {
          setPresentState("hiding");
        } else {
          setPresentState("hidden");
        }
      }
    });
    return show;
  }, access2(props.show));
  createEffect(() => {
    const element = access2(props.element);
    if (!element) return;
    const handleAnimationStart = (event) => {
      if (event.target === element) {
        animationName = getAnimationName();
      }
    };
    const handleAnimationEnd = (event) => {
      const currentAnimationName = getAnimationName();
      const isCurrentAnimation = currentAnimationName.includes(
        event.animationName
      );
      if (event.target === element && isCurrentAnimation && presentState() === "hiding") {
        setPresentState("hidden");
      }
    };
    element.addEventListener("animationstart", handleAnimationStart);
    element.addEventListener("animationcancel", handleAnimationEnd);
    element.addEventListener("animationend", handleAnimationEnd);
    onCleanup(() => {
      element.removeEventListener("animationstart", handleAnimationStart);
      element.removeEventListener("animationcancel", handleAnimationEnd);
      element.removeEventListener("animationend", handleAnimationEnd);
    });
  });
  return {
    present: () => presentState() === "present" || presentState() === "hiding",
    state: presentState
  };
};
var presence_default = createPresence;
var index_default2 = presence_default;

// node_modules/@kobalte/core/dist/chunk/GMZC233U.js
var dialog_exports = {};
__export(dialog_exports, {
  CloseButton: () => DialogCloseButton,
  Content: () => DialogContent,
  Description: () => DialogDescription,
  Dialog: () => Dialog,
  Overlay: () => DialogOverlay,
  Portal: () => DialogPortal,
  Root: () => DialogRoot,
  Title: () => DialogTitle,
  Trigger: () => DialogTrigger,
  useDialogContext: () => useDialogContext
});
var DialogContext = createContext();
function useDialogContext() {
  const context = useContext(DialogContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useDialogContext` must be used within a `Dialog` component");
  }
  return context;
}
function DialogCloseButton(props) {
  const context = useDialogContext();
  const [local, others] = splitProps(props, ["aria-label", "onClick"]);
  const onClick = (e) => {
    callHandler(e, local.onClick);
    context.close();
  };
  return createComponent(ButtonRoot, mergeProps({
    get ["aria-label"]() {
      return local["aria-label"] || context.translations().dismiss;
    },
    onClick
  }, others));
}
function DialogContent(props) {
  let ref;
  const context = useDialogContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("content")
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "onOpenAutoFocus", "onCloseAutoFocus", "onPointerDownOutside", "onFocusOutside", "onInteractOutside"]);
  let hasInteractedOutside = false;
  let hasPointerDownOutside = false;
  const onPointerDownOutside = (e) => {
    local.onPointerDownOutside?.(e);
    if (context.modal() && e.detail.isContextMenu) {
      e.preventDefault();
    }
  };
  const onFocusOutside = (e) => {
    local.onFocusOutside?.(e);
    if (context.modal()) {
      e.preventDefault();
    }
  };
  const onInteractOutside = (e) => {
    local.onInteractOutside?.(e);
    if (context.modal()) {
      return;
    }
    if (!e.defaultPrevented) {
      hasInteractedOutside = true;
      if (e.detail.originalEvent.type === "pointerdown") {
        hasPointerDownOutside = true;
      }
    }
    if (contains(context.triggerRef(), e.target)) {
      e.preventDefault();
    }
    if (e.detail.originalEvent.type === "focusin" && hasPointerDownOutside) {
      e.preventDefault();
    }
  };
  const onCloseAutoFocus = (e) => {
    local.onCloseAutoFocus?.(e);
    if (context.modal()) {
      e.preventDefault();
      focusWithoutScrolling(context.triggerRef());
    } else {
      if (!e.defaultPrevented) {
        if (!hasInteractedOutside) {
          focusWithoutScrolling(context.triggerRef());
        }
        e.preventDefault();
      }
      hasInteractedOutside = false;
      hasPointerDownOutside = false;
    }
  };
  createHideOutside({
    isDisabled: () => !(context.isOpen() && context.modal()),
    targets: () => ref ? [ref] : []
  });
  index_default({
    element: () => ref ?? null,
    enabled: () => context.contentPresent() && context.preventScroll()
  });
  createFocusScope({
    trapFocus: () => context.isOpen() && context.modal(),
    onMountAutoFocus: local.onOpenAutoFocus,
    onUnmountAutoFocus: onCloseAutoFocus
  }, () => ref);
  createEffect(() => onCleanup(context.registerContentId(others.id)));
  return createComponent(Show, {
    get when() {
      return context.contentPresent();
    },
    get children() {
      return createComponent(DismissableLayer, mergeProps({
        ref(r$) {
          const _ref$ = mergeRefs((el) => {
            context.setContentRef(el);
            ref = el;
          }, local.ref);
          typeof _ref$ === "function" && _ref$(r$);
        },
        role: "dialog",
        tabIndex: -1,
        get disableOutsidePointerEvents() {
          return memo(() => !!context.modal())() && context.isOpen();
        },
        get excludedElements() {
          return [context.triggerRef];
        },
        get ["aria-labelledby"]() {
          return context.titleId();
        },
        get ["aria-describedby"]() {
          return context.descriptionId();
        },
        get ["data-expanded"]() {
          return context.isOpen() ? "" : void 0;
        },
        get ["data-closed"]() {
          return !context.isOpen() ? "" : void 0;
        },
        onPointerDownOutside,
        onFocusOutside,
        onInteractOutside,
        get onDismiss() {
          return context.close;
        }
      }, others));
    }
  });
}
function DialogDescription(props) {
  const context = useDialogContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("description")
  }, props);
  const [local, others] = splitProps(mergedProps, ["id"]);
  createEffect(() => onCleanup(context.registerDescriptionId(local.id)));
  return createComponent(Polymorphic, mergeProps({
    as: "p",
    get id() {
      return local.id;
    }
  }, others));
}
function DialogOverlay(props) {
  const context = useDialogContext();
  const [local, others] = splitProps(props, ["ref", "style", "onPointerDown"]);
  const onPointerDown = (e) => {
    callHandler(e, local.onPointerDown);
    if (e.target === e.currentTarget) {
      e.preventDefault();
    }
  };
  return createComponent(Show, {
    get when() {
      return context.overlayPresent();
    },
    get children() {
      return createComponent(Polymorphic, mergeProps({
        as: "div",
        ref(r$) {
          const _ref$ = mergeRefs(context.setOverlayRef, local.ref);
          typeof _ref$ === "function" && _ref$(r$);
        },
        get style() {
          return combineStyle({
            "pointer-events": "auto"
          }, local.style);
        },
        get ["data-expanded"]() {
          return context.isOpen() ? "" : void 0;
        },
        get ["data-closed"]() {
          return !context.isOpen() ? "" : void 0;
        },
        onPointerDown
      }, others));
    }
  });
}
function DialogPortal(props) {
  const context = useDialogContext();
  return createComponent(Show, {
    get when() {
      return context.contentPresent() || context.overlayPresent();
    },
    get children() {
      return createComponent(Portal, props);
    }
  });
}
var DIALOG_INTL_TRANSLATIONS = {
  // `aria-label` of Dialog.CloseButton.
  dismiss: "Dismiss"
};
function DialogRoot(props) {
  const defaultId = `dialog-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    modal: true,
    translations: DIALOG_INTL_TRANSLATIONS
  }, props);
  const [contentId, setContentId] = createSignal();
  const [titleId, setTitleId] = createSignal();
  const [descriptionId, setDescriptionId] = createSignal();
  const [overlayRef, setOverlayRef] = createSignal();
  const [contentRef, setContentRef] = createSignal();
  const [triggerRef, setTriggerRef] = createSignal();
  const disclosureState = createDisclosureState({
    open: () => mergedProps.open,
    defaultOpen: () => mergedProps.defaultOpen,
    onOpenChange: (isOpen) => mergedProps.onOpenChange?.(isOpen)
  });
  const shouldMount = () => mergedProps.forceMount || disclosureState.isOpen();
  const {
    present: overlayPresent
  } = index_default2({
    show: shouldMount,
    element: () => overlayRef() ?? null
  });
  const {
    present: contentPresent
  } = index_default2({
    show: shouldMount,
    element: () => contentRef() ?? null
  });
  const context = {
    translations: () => mergedProps.translations ?? DIALOG_INTL_TRANSLATIONS,
    isOpen: disclosureState.isOpen,
    modal: () => mergedProps.modal ?? true,
    preventScroll: () => mergedProps.preventScroll ?? context.modal(),
    contentId,
    titleId,
    descriptionId,
    triggerRef,
    overlayRef,
    setOverlayRef,
    contentRef,
    setContentRef,
    overlayPresent,
    contentPresent,
    close: disclosureState.close,
    toggle: disclosureState.toggle,
    setTriggerRef,
    generateId: createGenerateId(() => mergedProps.id),
    registerContentId: createRegisterId(setContentId),
    registerTitleId: createRegisterId(setTitleId),
    registerDescriptionId: createRegisterId(setDescriptionId)
  };
  return createComponent(DialogContext.Provider, {
    value: context,
    get children() {
      return mergedProps.children;
    }
  });
}
function DialogTitle(props) {
  const context = useDialogContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("title")
  }, props);
  const [local, others] = splitProps(mergedProps, ["id"]);
  createEffect(() => onCleanup(context.registerTitleId(local.id)));
  return createComponent(Polymorphic, mergeProps({
    as: "h2",
    get id() {
      return local.id;
    }
  }, others));
}
function DialogTrigger(props) {
  const context = useDialogContext();
  const [local, others] = splitProps(props, ["ref", "onClick"]);
  const onClick = (e) => {
    callHandler(e, local.onClick);
    context.toggle();
  };
  return createComponent(ButtonRoot, mergeProps({
    ref(r$) {
      const _ref$ = mergeRefs(context.setTriggerRef, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    "aria-haspopup": "dialog",
    get ["aria-expanded"]() {
      return context.isOpen();
    },
    get ["aria-controls"]() {
      return memo(() => !!context.isOpen())() ? context.contentId() : void 0;
    },
    get ["data-expanded"]() {
      return context.isOpen() ? "" : void 0;
    },
    get ["data-closed"]() {
      return !context.isOpen() ? "" : void 0;
    },
    onClick
  }, others));
}
var Dialog = Object.assign(DialogRoot, {
  CloseButton: DialogCloseButton,
  Content: DialogContent,
  Description: DialogDescription,
  Overlay: DialogOverlay,
  Portal: DialogPortal,
  Title: DialogTitle,
  Trigger: DialogTrigger
});
var alert_dialog_exports = {};
__export(alert_dialog_exports, {
  AlertDialog: () => AlertDialog,
  CloseButton: () => DialogCloseButton,
  Content: () => AlertDialogContent,
  Description: () => DialogDescription,
  Overlay: () => DialogOverlay,
  Portal: () => DialogPortal,
  Root: () => DialogRoot,
  Title: () => DialogTitle,
  Trigger: () => DialogTrigger
});
function AlertDialogContent(props) {
  return createComponent(DialogContent, mergeProps({
    role: "alertdialog"
  }, props));
}
var AlertDialog = Object.assign(DialogRoot, {
  CloseButton: DialogCloseButton,
  Content: AlertDialogContent,
  Description: DialogDescription,
  Overlay: DialogOverlay,
  Portal: DialogPortal,
  Title: DialogTitle,
  Trigger: DialogTrigger
});

// node_modules/@kobalte/core/dist/chunk/YGDQXQ2B.js
function createToggleState(props = {}) {
  const [isSelected, _setIsSelected] = createControllableBooleanSignal({
    value: () => access(props.isSelected),
    defaultValue: () => !!access(props.defaultIsSelected),
    onChange: (value) => props.onSelectedChange?.(value)
  });
  const setIsSelected = (value) => {
    if (!access(props.isReadOnly) && !access(props.isDisabled)) {
      _setIsSelected(value);
    }
  };
  const toggle = () => {
    if (!access(props.isReadOnly) && !access(props.isDisabled)) {
      _setIsSelected(!isSelected());
    }
  };
  return {
    isSelected,
    setIsSelected,
    toggle
  };
}
var toggle_button_exports = {};
__export(toggle_button_exports, {
  Root: () => ToggleButtonRoot,
  ToggleButton: () => ToggleButton
});
function ToggleButtonRoot(props) {
  const [local, others] = splitProps(props, ["children", "pressed", "defaultPressed", "onChange", "onClick"]);
  const state = createToggleState({
    isSelected: () => local.pressed,
    defaultIsSelected: () => local.defaultPressed,
    onSelectedChange: (selected) => local.onChange?.(selected),
    isDisabled: () => others.disabled
  });
  const onClick = (e) => {
    callHandler(e, local.onClick);
    state.toggle();
  };
  return createComponent(ButtonRoot, mergeProps({
    get ["aria-pressed"]() {
      return state.isSelected();
    },
    get ["data-pressed"]() {
      return state.isSelected() ? "" : void 0;
    },
    onClick
  }, others, {
    get children() {
      return createComponent(ToggleButtonRootChild, {
        get state() {
          return {
            pressed: state.isSelected
          };
        },
        get children() {
          return local.children;
        }
      });
    }
  }));
}
function ToggleButtonRootChild(props) {
  const resolvedChildren = children(() => {
    const body = props.children;
    return isFunction(body) ? body(props.state) : body;
  });
  return memo(resolvedChildren);
}
var ToggleButton = ToggleButtonRoot;

// src/types/component-size.ts
var inputSizeConfig = {
  xs: { h: "h-[var(--torch-h-xs)] min-h-[var(--torch-h-xs)]", py: "py-1", text: "text-xs", pl: "pl-2", pr: "pr-2", plAdorn: "pl-7", prAdorn: "pr-7", adornStart: "left-2", adornEnd: "right-2" },
  sm: { h: "h-[var(--torch-h-sm)] min-h-[var(--torch-h-sm)]", py: "py-1.5", text: "text-xs", pl: "pl-2.5", pr: "pr-2.5", plAdorn: "pl-8", prAdorn: "pr-8", adornStart: "left-2", adornEnd: "right-2" },
  md: { h: "h-[var(--torch-h-md)] min-h-[var(--torch-h-md)]", py: "py-2", text: "text-sm", pl: "pl-3", pr: "pr-3", plAdorn: "pl-9", prAdorn: "pr-9", adornStart: "left-2.5", adornEnd: "right-2.5" },
  lg: { h: "h-[var(--torch-h-lg)] min-h-[var(--torch-h-lg)]", py: "py-2", text: "text-sm", pl: "pl-3.5", pr: "pr-3.5", plAdorn: "pl-10", prAdorn: "pr-10", adornStart: "left-3", adornEnd: "right-3" },
  xl: { h: "h-[var(--torch-h-xl)] min-h-[var(--torch-h-xl)]", py: "py-2.5", text: "text-base", pl: "pl-4", pr: "pr-4", plAdorn: "pl-11", prAdorn: "pr-11", adornStart: "left-3.5", adornEnd: "right-3.5" }
};
var buttonSizeConfig = {
  xs: "h-[var(--torch-h-xs)] min-h-[var(--torch-h-xs)] px-2.5 text-xs",
  sm: "h-[var(--torch-h-sm)] min-h-[var(--torch-h-sm)] px-3 text-sm",
  md: "h-[var(--torch-h-md)] min-h-[var(--torch-h-md)] px-4 text-sm",
  lg: "h-[var(--torch-h-lg)] min-h-[var(--torch-h-lg)] px-5 text-sm",
  xl: "h-[var(--torch-h-xl)] min-h-[var(--torch-h-xl)] px-6 text-base"
};
var iconOnlySizeConfig = {
  xs: "h-[var(--torch-h-xs)] w-[var(--torch-h-xs)] p-0",
  sm: "h-[var(--torch-h-sm)] w-[var(--torch-h-sm)] p-0",
  md: "h-[var(--torch-h-md)] w-[var(--torch-h-md)] p-0",
  lg: "h-[var(--torch-h-lg)] w-[var(--torch-h-lg)] p-0",
  xl: "h-[var(--torch-h-xl)] w-[var(--torch-h-xl)] p-0"
};
var ComponentSizeContext = createContext(void 0);
function ComponentSizeProvider(props) {
  return createComponent$1(ComponentSizeContext.Provider, {
    value: props.size,
    get children() {
      return props.children;
    }
  });
}
function useComponentSize() {
  return useContext(ComponentSizeContext);
}

// src/components/actions/Button.tsx
var filledVariants = ["primary", "danger", "success", "warning", "info"];
var buttonVariants = {
  primary: "border-2 border-transparent bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 focus-visible:ring-primary-500/50",
  "primary-outline": "bg-transparent text-primary-500 border-2 border-primary-500 hover:bg-primary-500/10 active:bg-primary-500/20 focus-visible:ring-primary-500/50",
  secondary: "border-2 border-surface-border bg-surface-raised text-ink-700 hover:bg-surface-overlay active:bg-surface-dim focus-visible:ring-ink-500/30",
  outlined: "bg-transparent text-primary-600 border-2 border-primary-500 hover:bg-primary-500/10 active:bg-primary-500/20 focus-visible:ring-primary-500/50",
  link: "text-primary-500 hover:text-primary-600 hover:underline underline-offset-4 focus-visible:ring-primary-500/50",
  ghost: "bg-transparent text-primary-500 border-2 border-transparent hover:bg-primary-500/10 active:bg-primary-500/20 focus-visible:ring-primary-500/50",
  danger: "border-2 border-transparent bg-danger-500 text-white hover:bg-danger-600 active:bg-danger-700 focus-visible:ring-danger-500/50",
  "danger-outline": "bg-transparent text-danger-500 border-2 border-danger-500 hover:bg-danger-500/10 active:bg-danger-500/20 focus-visible:ring-danger-500/50",
  "danger-link": "text-danger-500 hover:text-danger-600 hover:underline underline-offset-4 focus-visible:ring-danger-500/50",
  success: "border-2 border-transparent bg-success-500 text-white hover:bg-success-600 active:bg-success-700 focus-visible:ring-success-500/50",
  "success-outline": "bg-transparent text-success-500 border-2 border-success-500 hover:bg-success-500/10 active:bg-success-500/20 focus-visible:ring-success-500/50",
  warning: "border-2 border-transparent bg-warning-500 text-white hover:bg-warning-600 active:bg-warning-700 focus-visible:ring-warning-500/50",
  "warning-outline": "bg-transparent text-warning-500 border-2 border-warning-500 hover:bg-warning-500/10 active:bg-warning-500/20 focus-visible:ring-warning-500/50",
  info: "border-2 border-transparent bg-info-500 text-white hover:bg-info-600 active:bg-info-700 focus-visible:ring-info-500/50",
  "info-outline": "bg-transparent text-info-500 border-2 border-info-500 hover:bg-info-500/10 active:bg-info-500/20 focus-visible:ring-info-500/50"
};
var radiusClasses = {
  circle: "rounded-full",
  rounded: "rounded-lg",
  square: "rounded-none"
};
var sharedButtonClass = "box-border inline-flex items-center justify-center gap-2 font-medium transition-all shrink-0 focus-visible:outline-none focus-visible:ring-2";
var toggleModeVariants = {
  outlined: "border-2 bg-surface-raised text-ink-700 border-surface-border hover:bg-surface-overlay data-[pressed]:bg-primary-500 data-[pressed]:text-white data-[pressed]:border-primary-500 data-[pressed]:hover:bg-primary-600 data-[pressed]:hover:border-primary-600",
  ghost: "border-2 border-transparent text-ink-700 hover:bg-surface-overlay data-[pressed]:bg-primary-100 data-[pressed]:text-primary-800 data-[pressed]:hover:bg-primary-200"
};
function Button2(props) {
  const [local, others] = splitProps(props, ["variant", "size", "fullWidth", "loading", "disabled", "disableElevation", "iconOnly", "radius", "icon", "startIcon", "endIcon", "class", "style", "children", "label", "onClick", "href", "pressed", "onValueChange", "ref", "type"]);
  const icons = useIcons();
  const contextSize = useComponentSize();
  const resolvedChildren = children(() => local.children);
  const variant = () => local.variant ?? "primary";
  const size3 = () => local.size ?? contextSize ?? "md";
  const isDisabled = () => local.disabled || local.loading;
  const mode = local.pressed !== void 0 && local.onValueChange != null ? "toggle" : local.href != null && local.href !== "" ? "link" : "button";
  const toggleVariant = () => local.variant === "ghost" ? "ghost" : "outlined";
  const resolvedRadius = () => local.radius ?? (local.iconOnly ? "circle" : "rounded");
  const hasElevation = () => !local.disableElevation && filledVariants.includes(variant());
  const baseClass = () => cn(sharedButtonClass, buttonVariants[variant()], local.iconOnly ? iconOnlySizeConfig[size3()] : buttonSizeConfig[size3()], radiusClasses[resolvedRadius()], local.fullWidth && "w-full", hasElevation() && "shadow-sm hover:shadow", isDisabled() && "opacity-50 pointer-events-none", local.class);
  const toggleClass = () => cn(sharedButtonClass, "focus-visible:ring-primary-500/50 disabled:opacity-50", toggleModeVariants[toggleVariant()], local.iconOnly ? iconOnlySizeConfig[size3()] : buttonSizeConfig[size3()], radiusClasses[resolvedRadius()], local.fullWidth && "w-full", isDisabled() && "opacity-50 pointer-events-none", local.class);
  const content = createMemo(() => {
    if (local.iconOnly) {
      return [memo(() => memo(() => !!local.loading)() && icons.spinner({
        class: "h-4 w-4 shrink-0 animate-spin",
        "aria-hidden": "true"
      })), memo(() => memo(() => !!!local.loading)() && (local.icon ?? local.startIcon))];
    }
    return [memo(() => memo(() => !!local.loading)() && icons.spinner({
      class: "h-4 w-4 shrink-0 animate-spin",
      "aria-hidden": "true"
    })), memo(() => memo(() => !!!local.loading)() && local.startIcon), memo(() => memo(() => local.label != null)() ? local.label : resolvedChildren()), memo(() => local.endIcon)];
  });
  if (mode === "toggle") {
    return createComponent(ToggleButton, mergeProps({
      ref(r$) {
        var _ref$ = local.ref;
        typeof _ref$ === "function" ? _ref$(r$) : local.ref = r$;
      },
      get pressed() {
        return local.pressed;
      },
      get onChange() {
        return local.onValueChange;
      },
      get disabled() {
        return isDisabled();
      },
      get ["class"]() {
        return toggleClass();
      },
      get style() {
        return local.style;
      }
    }, others, {
      get children() {
        return content();
      }
    }));
  }
  if (mode === "link") {
    return createComponent(Button, mergeProps({
      ref(r$) {
        var _ref$2 = local.ref;
        typeof _ref$2 === "function" ? _ref$2(r$) : local.ref = r$;
      },
      as: "a",
      get href() {
        return local.href;
      },
      get ["aria-disabled"]() {
        return isDisabled() ? "true" : void 0;
      }
    }, () => isDisabled() ? {
      tabIndex: -1
    } : {}, {
      get ["class"]() {
        return baseClass();
      },
      get style() {
        return local.style;
      },
      onClick: (e) => {
        if (isDisabled()) e.preventDefault();
        local.onClick?.(e);
      }
    }, others, {
      get children() {
        return content();
      }
    }));
  }
  return createComponent(Button, mergeProps({
    ref(r$) {
      var _ref$3 = local.ref;
      typeof _ref$3 === "function" ? _ref$3(r$) : local.ref = r$;
    },
    as: "button",
    get type() {
      return local.type ?? "button";
    },
    get disabled() {
      return isDisabled();
    },
    get ["class"]() {
      return baseClass();
    },
    get style() {
      return local.style;
    },
    onClick: (e) => local.onClick?.(e)
  }, others, {
    get children() {
      return content();
    }
  }));
}
var separator_exports = {};
__export(separator_exports, {
  Root: () => SeparatorRoot,
  Separator: () => Separator
});
function SeparatorRoot(props) {
  let ref;
  const mergedProps = mergeDefaultProps({
    orientation: "horizontal"
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "orientation"]);
  const tagName = createTagName(() => ref, () => "hr");
  return createComponent(Polymorphic, mergeProps({
    as: "hr",
    ref(r$) {
      const _ref$ = mergeRefs((el) => ref = el, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get role() {
      return tagName() !== "hr" ? "separator" : void 0;
    },
    get ["aria-orientation"]() {
      return local.orientation === "vertical" ? "vertical" : void 0;
    },
    get ["data-orientation"]() {
      return local.orientation;
    }
  }, others));
}
var Separator = SeparatorRoot;

// node_modules/@internationalized/number/dist/private/NumberFormatter.mjs
var $1dfb119a85e764e5$var$formatterCache = /* @__PURE__ */ new Map();
var $1dfb119a85e764e5$var$supportsSignDisplay = false;
try {
  $1dfb119a85e764e5$var$supportsSignDisplay = new Intl.NumberFormat("de-DE", {
    signDisplay: "exceptZero"
  }).resolvedOptions().signDisplay === "exceptZero";
} catch {
}
var $1dfb119a85e764e5$var$supportsUnit = false;
try {
  $1dfb119a85e764e5$var$supportsUnit = new Intl.NumberFormat("de-DE", {
    style: "unit",
    unit: "degree"
  }).resolvedOptions().style === "unit";
} catch {
}
var $1dfb119a85e764e5$var$UNITS = {
  degree: {
    narrow: {
      default: "\xB0",
      "ja-JP": " \u5EA6",
      "zh-TW": "\u5EA6",
      "sl-SI": " \xB0"
    }
  }
};
var $1dfb119a85e764e5$export$cc77c4ff7e8673c5 = class {
  constructor(locale, options = {}) {
    this.numberFormatter = $1dfb119a85e764e5$var$getCachedNumberFormatter(locale, options);
    this.options = options;
  }
  /**
  * Formats a number value as a string, according to the locale and options provided to the
  * constructor.
  */
  format(value) {
    let res = "";
    if (!$1dfb119a85e764e5$var$supportsSignDisplay && this.options.signDisplay != null) res = $1dfb119a85e764e5$export$711b50b3c525e0f2(this.numberFormatter, this.options.signDisplay, value);
    else res = this.numberFormatter.format(value);
    if (this.options.style === "unit" && !$1dfb119a85e764e5$var$supportsUnit) {
      let { unit, unitDisplay = "short", locale } = this.resolvedOptions();
      if (!unit) return res;
      let values = $1dfb119a85e764e5$var$UNITS[unit]?.[unitDisplay];
      res += values[locale] || values.default;
    }
    return res;
  }
  /** Formats a number to an array of parts such as separators, digits, punctuation, and more. */
  formatToParts(value) {
    return this.numberFormatter.formatToParts(value);
  }
  /** Formats a number range as a string. */
  formatRange(start, end) {
    if (typeof this.numberFormatter.formatRange === "function") return this.numberFormatter.formatRange(start, end);
    if (end < start) throw new RangeError("End date must be >= start date");
    return `${this.format(start)} \u2013 ${this.format(end)}`;
  }
  /** Formats a number range as an array of parts. */
  formatRangeToParts(start, end) {
    if (typeof this.numberFormatter.formatRangeToParts === "function") return this.numberFormatter.formatRangeToParts(start, end);
    if (end < start) throw new RangeError("End date must be >= start date");
    let startParts = this.numberFormatter.formatToParts(start);
    let endParts = this.numberFormatter.formatToParts(end);
    return [
      ...startParts.map((p) => ({
        ...p,
        source: "startRange"
      })),
      {
        type: "literal",
        value: " \u2013 ",
        source: "shared"
      },
      ...endParts.map((p) => ({
        ...p,
        source: "endRange"
      }))
    ];
  }
  /** Returns the resolved formatting options based on the values passed to the constructor. */
  resolvedOptions() {
    let options = this.numberFormatter.resolvedOptions();
    if (!$1dfb119a85e764e5$var$supportsSignDisplay && this.options.signDisplay != null) options = {
      ...options,
      signDisplay: this.options.signDisplay
    };
    if (!$1dfb119a85e764e5$var$supportsUnit && this.options.style === "unit") options = {
      ...options,
      style: "unit",
      unit: this.options.unit,
      unitDisplay: this.options.unitDisplay
    };
    return options;
  }
};
function $1dfb119a85e764e5$var$getCachedNumberFormatter(locale, options = {}) {
  let { numberingSystem } = options;
  if (numberingSystem && locale.includes("-nu-")) {
    if (!locale.includes("-u-")) locale += "-u-";
    locale += `-nu-${numberingSystem}`;
  }
  if (options.style === "unit" && !$1dfb119a85e764e5$var$supportsUnit) {
    let { unit, unitDisplay = "short" } = options;
    if (!unit) throw new Error('unit option must be provided with style: "unit"');
    if (!$1dfb119a85e764e5$var$UNITS[unit]?.[unitDisplay]) throw new Error(`Unsupported unit ${unit} with unitDisplay = ${unitDisplay}`);
    options = {
      ...options,
      style: "decimal"
    };
  }
  let cacheKey = locale + (options ? Object.entries(options).sort((a, b) => a[0] < b[0] ? -1 : 1).join() : "");
  if ($1dfb119a85e764e5$var$formatterCache.has(cacheKey)) return $1dfb119a85e764e5$var$formatterCache.get(cacheKey);
  let numberFormatter = new Intl.NumberFormat(locale, options);
  $1dfb119a85e764e5$var$formatterCache.set(cacheKey, numberFormatter);
  return numberFormatter;
}
function $1dfb119a85e764e5$export$711b50b3c525e0f2(numberFormat, signDisplay, num) {
  if (signDisplay === "auto") return numberFormat.format(num);
  else if (signDisplay === "never") return numberFormat.format(Math.abs(num));
  else {
    let needsPositiveSign = false;
    if (signDisplay === "always") needsPositiveSign = num > 0 || Object.is(num, 0);
    else if (signDisplay === "exceptZero") {
      if (Object.is(num, -0) || Object.is(num, 0)) num = Math.abs(num);
      else needsPositiveSign = num > 0;
    }
    if (needsPositiveSign) {
      let negative = numberFormat.format(-num);
      let noSign = numberFormat.format(num);
      let minus = negative.replace(noSign, "").replace(/\u200e|\u061C/, "");
      if ([
        ...minus
      ].length !== 1) ;
      let positive = negative.replace(noSign, "!!!").replace(minus, "+").replace("!!!", noSign);
      return positive;
    } else return numberFormat.format(num);
  }
}

// node_modules/@internationalized/number/dist/private/NumberParser.mjs
var $eb76cf4feb040f77$var$CURRENCY_SIGN_REGEX = new RegExp("^.*\\(.*\\).*$");
var $eb76cf4feb040f77$var$NUMBERING_SYSTEMS = [
  "latn",
  "arab",
  "hanidec",
  "deva",
  "beng",
  "fullwide"
];
var $eb76cf4feb040f77$export$cd11ab140839f11d = class {
  constructor(locale, options = {}) {
    this.locale = locale;
    this.options = options;
  }
  /**
  * Parses the given string to a number. Returns NaN if a valid number could not be parsed.
  */
  parse(value) {
    return $eb76cf4feb040f77$var$getNumberParserImpl(this.locale, this.options, value).parse(value);
  }
  /**
  * Returns whether the given string could potentially be a valid number. This should be used to
  * validate user input as the user types. If a `minValue` or `maxValue` is provided, the validity
  * of the minus/plus sign characters can be checked.
  */
  isValidPartialNumber(value, minValue, maxValue) {
    return $eb76cf4feb040f77$var$getNumberParserImpl(this.locale, this.options, value).isValidPartialNumber(value, minValue, maxValue);
  }
  /**
  * Returns a numbering system for which the given string is valid in the current locale.
  * If no numbering system could be detected, the default numbering system for the current
  * locale is returned.
  */
  getNumberingSystem(value) {
    return $eb76cf4feb040f77$var$getNumberParserImpl(this.locale, this.options, value).options.numberingSystem;
  }
};
var $eb76cf4feb040f77$var$numberParserCache = /* @__PURE__ */ new Map();
function $eb76cf4feb040f77$var$getNumberParserImpl(locale, options, value) {
  let defaultParser = $eb76cf4feb040f77$var$getCachedNumberParser(locale, options);
  if (!locale.includes("-nu-") && !defaultParser.isValidPartialNumber(value)) {
    for (let numberingSystem of $eb76cf4feb040f77$var$NUMBERING_SYSTEMS) if (numberingSystem !== defaultParser.options.numberingSystem) {
      let parser = $eb76cf4feb040f77$var$getCachedNumberParser(locale + (locale.includes("-u-") ? "-nu-" : "-u-nu-") + numberingSystem, options);
      if (parser.isValidPartialNumber(value)) return parser;
    }
  }
  return defaultParser;
}
function $eb76cf4feb040f77$var$getCachedNumberParser(locale, options) {
  let cacheKey = locale + (options ? Object.entries(options).sort((a, b) => a[0] < b[0] ? -1 : 1).join() : "");
  let parser = $eb76cf4feb040f77$var$numberParserCache.get(cacheKey);
  if (!parser) {
    parser = new $eb76cf4feb040f77$var$NumberParserImpl(locale, options);
    $eb76cf4feb040f77$var$numberParserCache.set(cacheKey, parser);
  }
  return parser;
}
var $eb76cf4feb040f77$var$NumberParserImpl = class {
  constructor(locale, options = {}) {
    this.locale = locale;
    if (options.roundingIncrement !== 1 && options.roundingIncrement != null) {
      if (options.maximumFractionDigits == null && options.minimumFractionDigits == null) {
        options.maximumFractionDigits = 0;
        options.minimumFractionDigits = 0;
      } else if (options.maximumFractionDigits == null) options.maximumFractionDigits = options.minimumFractionDigits;
      else if (options.minimumFractionDigits == null) options.minimumFractionDigits = options.maximumFractionDigits;
    }
    this.formatter = new Intl.NumberFormat(locale, options);
    this.options = this.formatter.resolvedOptions();
    this.symbols = $eb76cf4feb040f77$var$getSymbols(locale, this.formatter, this.options, options);
    if (this.options.style === "percent" && ((this.options.minimumFractionDigits ?? 0) > 18 || (this.options.maximumFractionDigits ?? 0) > 18)) ;
  }
  parse(value) {
    let isGroupSymbolAllowed = this.formatter.resolvedOptions().useGrouping;
    let fullySanitizedValue = this.sanitize(value);
    if (!isGroupSymbolAllowed && this.symbols.group && fullySanitizedValue.includes(this.symbols.group)) return NaN;
    else if (this.symbols.group) fullySanitizedValue = fullySanitizedValue.replaceAll(this.symbols.group, "");
    if (this.symbols.decimal) fullySanitizedValue = fullySanitizedValue.replace(this.symbols.decimal, ".");
    if (this.symbols.minusSign) fullySanitizedValue = fullySanitizedValue.replace(this.symbols.minusSign, "-");
    fullySanitizedValue = fullySanitizedValue.replace(this.symbols.numeral, this.symbols.index);
    if (this.options.style === "percent") {
      let isNegative = fullySanitizedValue.indexOf("-");
      fullySanitizedValue = fullySanitizedValue.replace("-", "");
      fullySanitizedValue = fullySanitizedValue.replace("+", "");
      let index = fullySanitizedValue.indexOf(".");
      if (index === -1) index = fullySanitizedValue.length;
      fullySanitizedValue = fullySanitizedValue.replace(".", "");
      if (index - 2 === 0) fullySanitizedValue = `0.${fullySanitizedValue}`;
      else if (index - 2 === -1) fullySanitizedValue = `0.0${fullySanitizedValue}`;
      else if (index - 2 === -2) fullySanitizedValue = "0.00";
      else fullySanitizedValue = `${fullySanitizedValue.slice(0, index - 2)}.${fullySanitizedValue.slice(index - 2)}`;
      if (isNegative > -1) fullySanitizedValue = `-${fullySanitizedValue}`;
    }
    let newValue = fullySanitizedValue ? +fullySanitizedValue : NaN;
    if (isNaN(newValue)) return NaN;
    if (this.options.style === "percent") {
      let options = {
        ...this.options,
        style: "decimal",
        minimumFractionDigits: Math.min((this.options.minimumFractionDigits ?? 0) + 2, 20),
        maximumFractionDigits: Math.min((this.options.maximumFractionDigits ?? 0) + 2, 20)
      };
      return new $eb76cf4feb040f77$export$cd11ab140839f11d(this.locale, options).parse(new ($1dfb119a85e764e5$export$cc77c4ff7e8673c5)(this.locale, options).format(newValue));
    }
    if (this.options.currencySign === "accounting" && $eb76cf4feb040f77$var$CURRENCY_SIGN_REGEX.test(value)) newValue = -1 * newValue;
    return newValue;
  }
  sanitize(value) {
    let isGroupSymbolAllowed = this.formatter.resolvedOptions().useGrouping;
    if (this.symbols.noNumeralUnits.length > 0 && this.symbols.noNumeralUnits.find((obj) => obj.unit === value)) return this.symbols.noNumeralUnits.find((obj) => obj.unit === value).value.toString();
    value = value.replace(this.symbols.literals, "");
    if (this.symbols.minusSign) value = value.replace("-", this.symbols.minusSign);
    if (this.options.numberingSystem === "arab") {
      if (this.symbols.decimal) {
        value = $eb76cf4feb040f77$var$replaceAll(value, ",", this.symbols.decimal);
        value = $eb76cf4feb040f77$var$replaceAll(value, String.fromCharCode(1548), this.symbols.decimal);
      }
      if (this.symbols.group && isGroupSymbolAllowed) value = $eb76cf4feb040f77$var$replaceAll(value, ".", this.symbols.group);
    }
    if (this.symbols.group === "\u2019" && value.includes("'") && isGroupSymbolAllowed) value = $eb76cf4feb040f77$var$replaceAll(value, "'", this.symbols.group);
    if (this.symbols.group === "'" && value.includes("\u2019") && isGroupSymbolAllowed) value = $eb76cf4feb040f77$var$replaceAll(value, "\u2019", this.symbols.group);
    if (this.options.locale === "fr-FR" && this.symbols.group && isGroupSymbolAllowed) {
      value = $eb76cf4feb040f77$var$replaceAll(value, " ", this.symbols.group);
      value = $eb76cf4feb040f77$var$replaceAll(value, /\u00A0/g, this.symbols.group);
    }
    return value;
  }
  isValidPartialNumber(value, minValue = -Infinity, maxValue = Infinity) {
    let isGroupSymbolAllowed = this.formatter.resolvedOptions().useGrouping;
    value = this.sanitize(value);
    if (this.symbols.minusSign && value.startsWith(this.symbols.minusSign) && minValue < 0) value = value.slice(this.symbols.minusSign.length);
    else if (this.symbols.plusSign && value.startsWith(this.symbols.plusSign) && maxValue > 0) value = value.slice(this.symbols.plusSign.length);
    if (this.symbols.decimal && value.indexOf(this.symbols.decimal) > -1 && this.options.maximumFractionDigits === 0) return false;
    if (this.symbols.group && isGroupSymbolAllowed) value = $eb76cf4feb040f77$var$replaceAll(value, this.symbols.group, "");
    value = value.replace(this.symbols.numeral, "");
    if (this.symbols.decimal) value = value.replace(this.symbols.decimal, "");
    return value.length === 0;
  }
};
var $eb76cf4feb040f77$var$nonLiteralParts = /* @__PURE__ */ new Set([
  "decimal",
  "fraction",
  "integer",
  "minusSign",
  "plusSign",
  "group"
]);
var $eb76cf4feb040f77$var$pluralNumbers = [
  0,
  4,
  2,
  1,
  11,
  20,
  3,
  7,
  100,
  21,
  0.1,
  1.1
];
function $eb76cf4feb040f77$var$getSymbols(locale, formatter, intlOptions, originalOptions) {
  let symbolFormatter = new Intl.NumberFormat(locale, {
    ...intlOptions,
    // Resets so we get the full range of symbols
    minimumSignificantDigits: 1,
    maximumSignificantDigits: 21,
    roundingIncrement: 1,
    roundingPriority: "auto",
    roundingMode: "halfExpand",
    useGrouping: true
  });
  let allParts = symbolFormatter.formatToParts(-10000.111);
  let posAllParts = symbolFormatter.formatToParts(10000.111);
  let pluralParts = $eb76cf4feb040f77$var$pluralNumbers.map((n) => symbolFormatter.formatToParts(n));
  let noNumeralUnits = pluralParts.map((p, i) => {
    let unit = p.find((p2) => p2.type === "unit");
    if (unit && !p.some((p2) => p2.type === "integer" || p2.type === "fraction")) return {
      unit: unit.value,
      value: $eb76cf4feb040f77$var$pluralNumbers[i]
    };
    return null;
  }).filter((p) => !!p);
  let minusSign = allParts.find((p) => p.type === "minusSign")?.value ?? "-";
  let plusSign = posAllParts.find((p) => p.type === "plusSign")?.value;
  if (!plusSign && (originalOptions?.signDisplay === "exceptZero" || originalOptions?.signDisplay === "always")) plusSign = "+";
  let decimalParts = new Intl.NumberFormat(locale, {
    ...intlOptions,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).formatToParts(1e-3);
  let decimal = decimalParts.find((p) => p.type === "decimal")?.value;
  let group = allParts.find((p) => p.type === "group")?.value;
  let allPartsLiterals = allParts.filter((p) => !$eb76cf4feb040f77$var$nonLiteralParts.has(p.type)).map((p) => $eb76cf4feb040f77$var$escapeRegex(p.value));
  let pluralPartsLiterals = pluralParts.flatMap((p) => p.filter((p2) => !$eb76cf4feb040f77$var$nonLiteralParts.has(p2.type)).map((p2) => $eb76cf4feb040f77$var$escapeRegex(p2.value)));
  let sortedLiterals = [
    .../* @__PURE__ */ new Set([
      ...allPartsLiterals,
      ...pluralPartsLiterals
    ])
  ].sort((a, b) => b.length - a.length);
  let literals = sortedLiterals.length === 0 ? new RegExp("\\p{White_Space}|\\p{Cf}", "gu") : new RegExp(`${sortedLiterals.join("|")}|\\p{White_Space}|\\p{Cf}`, "gu");
  let numerals = [
    ...new Intl.NumberFormat(intlOptions.locale, {
      useGrouping: false
    }).format(9876543210)
  ].reverse();
  let indexes = new Map(numerals.map((d, i) => [
    d,
    i
  ]));
  let numeral = new RegExp(`[${numerals.join("")}]`, "g");
  let index = (d) => String(indexes.get(d));
  return {
    minusSign,
    plusSign,
    decimal,
    group,
    literals,
    numeral,
    numerals,
    index,
    noNumeralUnits
  };
}
function $eb76cf4feb040f77$var$replaceAll(str, find2, replace) {
  if (str.replaceAll) return str.replaceAll(find2, replace);
  return str.split(find2).join(replace);
}
function $eb76cf4feb040f77$var$escapeRegex(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// node_modules/@kobalte/core/dist/chunk/7TPOQ36Z.js
var RTL_SCRIPTS = /* @__PURE__ */ new Set([
  "Avst",
  "Arab",
  "Armi",
  "Syrc",
  "Samr",
  "Mand",
  "Thaa",
  "Mend",
  "Nkoo",
  "Adlm",
  "Rohg",
  "Hebr"
]);
var RTL_LANGS = /* @__PURE__ */ new Set([
  "ae",
  "ar",
  "arc",
  "bcc",
  "bqi",
  "ckb",
  "dv",
  "fa",
  "glk",
  "he",
  "ku",
  "mzn",
  "nqo",
  "pnb",
  "ps",
  "sd",
  "ug",
  "ur",
  "yi"
]);
function isRTL(locale) {
  if (Intl.Locale) {
    const script = new Intl.Locale(locale).maximize().script ?? "";
    return RTL_SCRIPTS.has(script);
  }
  const lang = locale.split("-")[0];
  return RTL_LANGS.has(lang);
}
function getReadingDirection(locale) {
  return isRTL(locale) ? "rtl" : "ltr";
}
function getDefaultLocale() {
  let locale = typeof navigator !== "undefined" && // @ts-ignore
  (navigator.language || navigator.userLanguage) || "en-US";
  return {
    locale,
    direction: getReadingDirection(locale)
  };
}
var currentLocale = getDefaultLocale();
var listeners = /* @__PURE__ */ new Set();
function updateLocale() {
  currentLocale = getDefaultLocale();
  for (const listener of listeners) {
    listener(currentLocale);
  }
}
function createDefaultLocale() {
  const defaultSSRLocale = {
    locale: "en-US",
    direction: "ltr"
  };
  const [defaultClientLocale, setDefaultClientLocale] = createSignal(currentLocale);
  const defaultLocale = createMemo(
    () => isServer ? defaultSSRLocale : defaultClientLocale()
  );
  onMount(() => {
    if (listeners.size === 0) {
      window.addEventListener("languagechange", updateLocale);
    }
    listeners.add(setDefaultClientLocale);
    onCleanup(() => {
      listeners.delete(setDefaultClientLocale);
      if (listeners.size === 0) {
        window.removeEventListener("languagechange", updateLocale);
      }
    });
  });
  return {
    locale: () => defaultLocale().locale,
    direction: () => defaultLocale().direction
  };
}
var I18nContext = createContext();
function I18nProvider(props) {
  const defaultLocale = createDefaultLocale();
  const context = {
    locale: () => props.locale ?? defaultLocale.locale(),
    direction: () => props.locale ? getReadingDirection(props.locale) : defaultLocale.direction()
  };
  return createComponent(I18nContext.Provider, {
    value: context,
    get children() {
      return props.children;
    }
  });
}
function useLocale() {
  const defaultLocale = createDefaultLocale();
  const context = useContext(I18nContext);
  return context || defaultLocale;
}
var cache = /* @__PURE__ */ new Map();
function createCollator(options) {
  const { locale } = useLocale();
  const cacheKey = createMemo(() => {
    return locale() + (options ? Object.entries(options).sort((a, b) => a[0] < b[0] ? -1 : 1).join() : "");
  });
  return createMemo(() => {
    const key = cacheKey();
    let collator;
    if (cache.has(key)) {
      collator = cache.get(key);
    }
    if (!collator) {
      collator = new Intl.Collator(locale(), options);
      cache.set(key, collator);
    }
    return collator;
  });
}
function createFilter(options) {
  const collator = createCollator({
    usage: "search",
    ...options
  });
  const startsWith = (str, substr) => {
    if (substr.length === 0) {
      return true;
    }
    const normalizedStr = str.normalize("NFC");
    const normalizedSubstr = substr.normalize("NFC");
    return collator().compare(
      normalizedStr.slice(0, normalizedSubstr.length),
      normalizedSubstr
    ) === 0;
  };
  const endsWith = (str, substr) => {
    if (substr.length === 0) {
      return true;
    }
    const normalizedStr = str.normalize("NFC");
    const normalizedSubstr = substr.normalize("NFC");
    return collator().compare(
      normalizedStr.slice(-normalizedSubstr.length),
      normalizedSubstr
    ) === 0;
  };
  const contains3 = (str, substr) => {
    if (substr.length === 0) {
      return true;
    }
    const normalizedStr = str.normalize("NFC");
    const normalizedSubstr = substr.normalize("NFC");
    let scan = 0;
    const sliceLen = substr.length;
    for (; scan + sliceLen <= normalizedStr.length; scan++) {
      const slice = normalizedStr.slice(scan, scan + sliceLen);
      if (collator().compare(normalizedSubstr, slice) === 0) {
        return true;
      }
    }
    return false;
  };
  return {
    startsWith,
    endsWith,
    contains: contains3
  };
}
function createNumberFormatter(options) {
  const { locale } = useLocale();
  return createMemo(() => new $1dfb119a85e764e5$export$cc77c4ff7e8673c5(locale(), access(options)));
}

// node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var sides = ["top", "right", "bottom", "left"];
var min = Math.min;
var max = Math.max;
var round = Math.round;
var floor = Math.floor;
var createCoords = (v) => ({
  x: v,
  y: v
});
var oppositeSideMap = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function clamp2(start, value, end) {
  return max(start, min(value, end));
}
function evaluate(value, param) {
  return typeof value === "function" ? value(param) : value;
}
function getSide(placement) {
  return placement.split("-")[0];
}
function getAlignment(placement) {
  return placement.split("-")[1];
}
function getOppositeAxis(axis) {
  return axis === "x" ? "y" : "x";
}
function getAxisLength(axis) {
  return axis === "y" ? "height" : "width";
}
function getSideAxis(placement) {
  const firstChar = placement[0];
  return firstChar === "t" || firstChar === "b" ? "y" : "x";
}
function getAlignmentAxis(placement) {
  return getOppositeAxis(getSideAxis(placement));
}
function getAlignmentSides(placement, rects, rtl) {
  if (rtl === void 0) {
    rtl = false;
  }
  const alignment = getAlignment(placement);
  const alignmentAxis = getAlignmentAxis(placement);
  const length = getAxisLength(alignmentAxis);
  let mainAlignmentSide = alignmentAxis === "x" ? alignment === (rtl ? "end" : "start") ? "right" : "left" : alignment === "start" ? "bottom" : "top";
  if (rects.reference[length] > rects.floating[length]) {
    mainAlignmentSide = getOppositePlacement(mainAlignmentSide);
  }
  return [mainAlignmentSide, getOppositePlacement(mainAlignmentSide)];
}
function getExpandedPlacements(placement) {
  const oppositePlacement = getOppositePlacement(placement);
  return [getOppositeAlignmentPlacement(placement), oppositePlacement, getOppositeAlignmentPlacement(oppositePlacement)];
}
function getOppositeAlignmentPlacement(placement) {
  return placement.includes("start") ? placement.replace("start", "end") : placement.replace("end", "start");
}
var lrPlacement = ["left", "right"];
var rlPlacement = ["right", "left"];
var tbPlacement = ["top", "bottom"];
var btPlacement = ["bottom", "top"];
function getSideList(side, isStart, rtl) {
  switch (side) {
    case "top":
    case "bottom":
      if (rtl) return isStart ? rlPlacement : lrPlacement;
      return isStart ? lrPlacement : rlPlacement;
    case "left":
    case "right":
      return isStart ? tbPlacement : btPlacement;
    default:
      return [];
  }
}
function getOppositeAxisPlacements(placement, flipAlignment, direction, rtl) {
  const alignment = getAlignment(placement);
  let list = getSideList(getSide(placement), direction === "start", rtl);
  if (alignment) {
    list = list.map((side) => side + "-" + alignment);
    if (flipAlignment) {
      list = list.concat(list.map(getOppositeAlignmentPlacement));
    }
  }
  return list;
}
function getOppositePlacement(placement) {
  const side = getSide(placement);
  return oppositeSideMap[side] + placement.slice(side.length);
}
function expandPaddingObject(padding) {
  var _padding$top, _padding$right, _padding$bottom, _padding$left;
  return {
    top: (_padding$top = padding.top) != null ? _padding$top : 0,
    right: (_padding$right = padding.right) != null ? _padding$right : 0,
    bottom: (_padding$bottom = padding.bottom) != null ? _padding$bottom : 0,
    left: (_padding$left = padding.left) != null ? _padding$left : 0
  };
}
function getPaddingObject(padding) {
  return typeof padding !== "number" ? expandPaddingObject(padding) : {
    top: padding,
    right: padding,
    bottom: padding,
    left: padding
  };
}
function rectToClientRect(rect) {
  const {
    x,
    y,
    width,
    height
  } = rect;
  return {
    width,
    height,
    top: y,
    left: x,
    right: x + width,
    bottom: y + height,
    x,
    y
  };
}

// node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function computeCoordsFromPlacement(_ref, placement, rtl) {
  let {
    reference,
    floating
  } = _ref;
  const sideAxis = getSideAxis(placement);
  const alignmentAxis = getAlignmentAxis(placement);
  const alignLength = getAxisLength(alignmentAxis);
  const side = getSide(placement);
  const isVertical = sideAxis === "y";
  const commonX = reference.x + reference.width / 2 - floating.width / 2;
  const commonY = reference.y + reference.height / 2 - floating.height / 2;
  const commonAlign = reference[alignLength] / 2 - floating[alignLength] / 2;
  let coords;
  switch (side) {
    case "top":
      coords = {
        x: commonX,
        y: reference.y - floating.height
      };
      break;
    case "bottom":
      coords = {
        x: commonX,
        y: reference.y + reference.height
      };
      break;
    case "right":
      coords = {
        x: reference.x + reference.width,
        y: commonY
      };
      break;
    case "left":
      coords = {
        x: reference.x - floating.width,
        y: commonY
      };
      break;
    default:
      coords = {
        x: reference.x,
        y: reference.y
      };
  }
  const alignment = getAlignment(placement);
  if (alignment) {
    coords[alignmentAxis] += commonAlign * (alignment === "end" ? 1 : -1) * (rtl && isVertical ? -1 : 1);
  }
  return coords;
}
async function detectOverflow(state, options) {
  var _await$platform$isEle;
  if (options === void 0) {
    options = {};
  }
  const {
    x,
    y,
    platform: platform2,
    rects,
    elements,
    strategy
  } = state;
  const {
    boundary = "clippingAncestors",
    rootBoundary = "viewport",
    elementContext = "floating",
    altBoundary = false,
    padding = 0
  } = evaluate(options, state);
  const paddingObject = getPaddingObject(padding);
  const altContext = elementContext === "floating" ? "reference" : "floating";
  const element = elements[altBoundary ? altContext : elementContext];
  const clippingClientRect = rectToClientRect(await platform2.getClippingRect({
    element: ((_await$platform$isEle = await (platform2.isElement == null ? void 0 : platform2.isElement(element))) != null ? _await$platform$isEle : true) ? element : element.contextElement || await (platform2.getDocumentElement == null ? void 0 : platform2.getDocumentElement(elements.floating)),
    boundary,
    rootBoundary,
    strategy
  }));
  const rect = elementContext === "floating" ? {
    x,
    y,
    width: rects.floating.width,
    height: rects.floating.height
  } : rects.reference;
  const offsetParent = await (platform2.getOffsetParent == null ? void 0 : platform2.getOffsetParent(elements.floating));
  const offsetScale = await (platform2.isElement == null ? void 0 : platform2.isElement(offsetParent)) && await (platform2.getScale == null ? void 0 : platform2.getScale(offsetParent)) || {
    x: 1,
    y: 1
  };
  const elementClientRect = rectToClientRect(platform2.convertOffsetParentRelativeRectToViewportRelativeRect ? await platform2.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements,
    rect,
    offsetParent,
    strategy
  }) : rect);
  return {
    top: (clippingClientRect.top - elementClientRect.top + paddingObject.top) / offsetScale.y,
    bottom: (elementClientRect.bottom - clippingClientRect.bottom + paddingObject.bottom) / offsetScale.y,
    left: (clippingClientRect.left - elementClientRect.left + paddingObject.left) / offsetScale.x,
    right: (elementClientRect.right - clippingClientRect.right + paddingObject.right) / offsetScale.x
  };
}
var MAX_RESET_COUNT = 50;
var computePosition = async (reference, floating, config) => {
  const {
    placement = "bottom",
    strategy = "absolute",
    middleware = [],
    platform: platform2
  } = config;
  const platformWithDetectOverflow = platform2.detectOverflow ? platform2 : {
    ...platform2,
    detectOverflow
  };
  const rtl = await (platform2.isRTL == null ? void 0 : platform2.isRTL(floating));
  let rects = await platform2.getElementRects({
    reference,
    floating,
    strategy
  });
  let {
    x,
    y
  } = computeCoordsFromPlacement(rects, placement, rtl);
  let statefulPlacement = placement;
  let resetCount = 0;
  const middlewareData = {};
  for (let i = 0; i < middleware.length; i++) {
    const currentMiddleware = middleware[i];
    if (!currentMiddleware) {
      continue;
    }
    const {
      name,
      fn
    } = currentMiddleware;
    const {
      x: nextX,
      y: nextY,
      data,
      reset
    } = await fn({
      x,
      y,
      initialPlacement: placement,
      placement: statefulPlacement,
      strategy,
      middlewareData,
      rects,
      platform: platformWithDetectOverflow,
      elements: {
        reference,
        floating
      }
    });
    x = nextX != null ? nextX : x;
    y = nextY != null ? nextY : y;
    middlewareData[name] = {
      ...middlewareData[name],
      ...data
    };
    if (reset && resetCount < MAX_RESET_COUNT) {
      resetCount++;
      if (typeof reset === "object") {
        if (reset.placement) {
          statefulPlacement = reset.placement;
        }
        if (reset.rects) {
          rects = reset.rects === true ? await platform2.getElementRects({
            reference,
            floating,
            strategy
          }) : reset.rects;
        }
        ({
          x,
          y
        } = computeCoordsFromPlacement(rects, statefulPlacement, rtl));
      }
      i = -1;
    }
  }
  return {
    x,
    y,
    placement: statefulPlacement,
    strategy,
    middlewareData
  };
};
var arrow = (options) => ({
  name: "arrow",
  options,
  async fn(state) {
    const {
      x,
      y,
      placement,
      rects,
      platform: platform2,
      elements,
      middlewareData
    } = state;
    const {
      element,
      padding = 0
    } = evaluate(options, state) || {};
    if (element == null) {
      return {};
    }
    const paddingObject = getPaddingObject(padding);
    const coords = {
      x,
      y
    };
    const axis = getAlignmentAxis(placement);
    const length = getAxisLength(axis);
    const arrowDimensions = await platform2.getDimensions(element);
    const isYAxis = axis === "y";
    const minProp = isYAxis ? "top" : "left";
    const maxProp = isYAxis ? "bottom" : "right";
    const clientProp = isYAxis ? "clientHeight" : "clientWidth";
    const endDiff = rects.reference[length] + rects.reference[axis] - coords[axis] - rects.floating[length];
    const startDiff = coords[axis] - rects.reference[axis];
    const arrowOffsetParent = await (platform2.getOffsetParent == null ? void 0 : platform2.getOffsetParent(element));
    let clientSize = arrowOffsetParent ? arrowOffsetParent[clientProp] : 0;
    if (!clientSize || !await (platform2.isElement == null ? void 0 : platform2.isElement(arrowOffsetParent))) {
      clientSize = elements.floating[clientProp] || rects.floating[length];
    }
    const centerToReference = endDiff / 2 - startDiff / 2;
    const largestPossiblePadding = clientSize / 2 - arrowDimensions[length] / 2 - 1;
    const minPadding = min(paddingObject[minProp], largestPossiblePadding);
    const maxPadding = min(paddingObject[maxProp], largestPossiblePadding);
    const max2 = clientSize - arrowDimensions[length] - maxPadding;
    const center = clientSize / 2 - arrowDimensions[length] / 2 + centerToReference;
    const offset3 = clamp2(minPadding, center, max2);
    const shouldAddOffset = !middlewareData.arrow && getAlignment(placement) != null && center !== offset3 && rects.reference[length] / 2 - (center < minPadding ? minPadding : maxPadding) - arrowDimensions[length] / 2 < 0;
    const alignmentOffset = shouldAddOffset ? center < minPadding ? center - minPadding : center - max2 : 0;
    return {
      [axis]: coords[axis] + alignmentOffset,
      data: {
        [axis]: offset3,
        centerOffset: center - offset3 - alignmentOffset,
        ...shouldAddOffset && {
          alignmentOffset
        }
      },
      reset: shouldAddOffset
    };
  }
});
var flip = function(options) {
  if (options === void 0) {
    options = {};
  }
  return {
    name: "flip",
    options,
    async fn(state) {
      var _middlewareData$arrow, _middlewareData$flip;
      const {
        placement,
        middlewareData,
        rects,
        initialPlacement,
        platform: platform2,
        elements
      } = state;
      const {
        mainAxis: checkMainAxis = true,
        crossAxis: checkCrossAxis = true,
        fallbackPlacements: specifiedFallbackPlacements,
        fallbackStrategy = "bestFit",
        fallbackAxisSideDirection = "none",
        flipAlignment = true,
        ...detectOverflowOptions
      } = evaluate(options, state);
      if ((_middlewareData$arrow = middlewareData.arrow) != null && _middlewareData$arrow.alignmentOffset) {
        return {};
      }
      const side = getSide(placement);
      const initialSideAxis = getSideAxis(initialPlacement);
      const isBasePlacement = getSide(initialPlacement) === initialPlacement;
      const rtl = await (platform2.isRTL == null ? void 0 : platform2.isRTL(elements.floating));
      const fallbackPlacements = specifiedFallbackPlacements || (isBasePlacement || !flipAlignment ? [getOppositePlacement(initialPlacement)] : getExpandedPlacements(initialPlacement));
      const hasFallbackAxisSideDirection = fallbackAxisSideDirection !== "none";
      if (!specifiedFallbackPlacements && hasFallbackAxisSideDirection) {
        fallbackPlacements.push(...getOppositeAxisPlacements(initialPlacement, flipAlignment, fallbackAxisSideDirection, rtl));
      }
      const placements2 = [initialPlacement, ...fallbackPlacements];
      const overflow = await platform2.detectOverflow(state, detectOverflowOptions);
      const overflows = [];
      let overflowsData = ((_middlewareData$flip = middlewareData.flip) == null ? void 0 : _middlewareData$flip.overflows) || [];
      if (checkMainAxis) {
        overflows.push(overflow[side]);
      }
      if (checkCrossAxis) {
        const sides2 = getAlignmentSides(placement, rects, rtl);
        overflows.push(overflow[sides2[0]], overflow[sides2[1]]);
      }
      overflowsData = [...overflowsData, {
        placement,
        overflows
      }];
      if (!overflows.every((side2) => side2 <= 0)) {
        var _middlewareData$flip2, _overflowsData$filter;
        const nextIndex = (((_middlewareData$flip2 = middlewareData.flip) == null ? void 0 : _middlewareData$flip2.index) || 0) + 1;
        const nextPlacement = placements2[nextIndex];
        if (nextPlacement) {
          const ignoreCrossAxisOverflow = checkCrossAxis === "alignment" ? initialSideAxis !== getSideAxis(nextPlacement) : false;
          if (!ignoreCrossAxisOverflow || // We leave the current main axis only if every placement on that axis
          // overflows the main axis.
          overflowsData.every((d) => getSideAxis(d.placement) === initialSideAxis ? d.overflows[0] > 0 : true)) {
            return {
              data: {
                index: nextIndex,
                overflows: overflowsData
              },
              reset: {
                placement: nextPlacement
              }
            };
          }
        }
        let resetPlacement = (_overflowsData$filter = overflowsData.filter((d) => d.overflows[0] <= 0).sort((a, b) => a.overflows[1] - b.overflows[1])[0]) == null ? void 0 : _overflowsData$filter.placement;
        if (!resetPlacement) {
          switch (fallbackStrategy) {
            case "bestFit": {
              var _overflowsData$filter2;
              const placement2 = (_overflowsData$filter2 = overflowsData.filter((d) => {
                if (hasFallbackAxisSideDirection) {
                  const currentSideAxis = getSideAxis(d.placement);
                  return currentSideAxis === initialSideAxis || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  currentSideAxis === "y";
                }
                return true;
              }).map((d) => [d.placement, d.overflows.filter((overflow2) => overflow2 > 0).reduce((acc, overflow2) => acc + overflow2, 0)]).sort((a, b) => a[1] - b[1])[0]) == null ? void 0 : _overflowsData$filter2[0];
              if (placement2) {
                resetPlacement = placement2;
              }
              break;
            }
            case "initialPlacement":
              resetPlacement = initialPlacement;
              break;
          }
        }
        if (placement !== resetPlacement) {
          return {
            reset: {
              placement: resetPlacement
            }
          };
        }
      }
      return {};
    }
  };
};
function getSideOffsets(overflow, rect) {
  return {
    top: overflow.top - rect.height,
    right: overflow.right - rect.width,
    bottom: overflow.bottom - rect.height,
    left: overflow.left - rect.width
  };
}
function isAnySideFullyClipped(overflow) {
  return sides.some((side) => overflow[side] >= 0);
}
var hide = function(options) {
  if (options === void 0) {
    options = {};
  }
  return {
    name: "hide",
    options,
    async fn(state) {
      const {
        rects,
        platform: platform2
      } = state;
      const {
        strategy = "referenceHidden",
        ...detectOverflowOptions
      } = evaluate(options, state);
      switch (strategy) {
        case "referenceHidden": {
          const overflow = await platform2.detectOverflow(state, {
            ...detectOverflowOptions,
            elementContext: "reference"
          });
          const offsets = getSideOffsets(overflow, rects.reference);
          return {
            data: {
              referenceHiddenOffsets: offsets,
              referenceHidden: isAnySideFullyClipped(offsets)
            }
          };
        }
        case "escaped": {
          const overflow = await platform2.detectOverflow(state, {
            ...detectOverflowOptions,
            altBoundary: true
          });
          const offsets = getSideOffsets(overflow, rects.floating);
          return {
            data: {
              escapedOffsets: offsets,
              escaped: isAnySideFullyClipped(offsets)
            }
          };
        }
        default: {
          return {};
        }
      }
    }
  };
};
var originSides = /* @__PURE__ */ new Set(["left", "top"]);
async function convertValueToCoords(state, options) {
  const {
    placement,
    platform: platform2,
    elements
  } = state;
  const rtl = await (platform2.isRTL == null ? void 0 : platform2.isRTL(elements.floating));
  const side = getSide(placement);
  const alignment = getAlignment(placement);
  const isVertical = getSideAxis(placement) === "y";
  const mainAxisMulti = originSides.has(side) ? -1 : 1;
  const crossAxisMulti = rtl && isVertical ? -1 : 1;
  const rawValue = evaluate(options, state);
  let {
    mainAxis,
    crossAxis,
    alignmentAxis
  } = typeof rawValue === "number" ? {
    mainAxis: rawValue,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: rawValue.mainAxis || 0,
    crossAxis: rawValue.crossAxis || 0,
    alignmentAxis: rawValue.alignmentAxis
  };
  if (alignment && typeof alignmentAxis === "number") {
    crossAxis = alignment === "end" ? alignmentAxis * -1 : alignmentAxis;
  }
  return isVertical ? {
    x: crossAxis * crossAxisMulti,
    y: mainAxis * mainAxisMulti
  } : {
    x: mainAxis * mainAxisMulti,
    y: crossAxis * crossAxisMulti
  };
}
var offset = function(options) {
  if (options === void 0) {
    options = 0;
  }
  return {
    name: "offset",
    options,
    async fn(state) {
      var _middlewareData$offse, _middlewareData$arrow;
      const {
        x,
        y,
        placement,
        middlewareData
      } = state;
      const diffCoords = await convertValueToCoords(state, options);
      if (placement === ((_middlewareData$offse = middlewareData.offset) == null ? void 0 : _middlewareData$offse.placement) && (_middlewareData$arrow = middlewareData.arrow) != null && _middlewareData$arrow.alignmentOffset) {
        return {};
      }
      return {
        x: x + diffCoords.x,
        y: y + diffCoords.y,
        data: {
          ...diffCoords,
          placement
        }
      };
    }
  };
};
var shift = function(options) {
  if (options === void 0) {
    options = {};
  }
  return {
    name: "shift",
    options,
    async fn(state) {
      const {
        x,
        y,
        placement,
        platform: platform2
      } = state;
      const {
        mainAxis: checkMainAxis = true,
        crossAxis: checkCrossAxis = false,
        limiter = {
          fn: (_ref) => {
            let {
              x: x2,
              y: y2
            } = _ref;
            return {
              x: x2,
              y: y2
            };
          }
        },
        ...detectOverflowOptions
      } = evaluate(options, state);
      const coords = {
        x,
        y
      };
      const overflow = await platform2.detectOverflow(state, detectOverflowOptions);
      const crossAxis = getSideAxis(placement);
      const mainAxis = getOppositeAxis(crossAxis);
      let mainAxisCoord = coords[mainAxis];
      let crossAxisCoord = coords[crossAxis];
      const clampCoord = (axis, coord) => clamp2(coord + overflow[axis === "y" ? "top" : "left"], coord, coord - overflow[axis === "y" ? "bottom" : "right"]);
      if (checkMainAxis) {
        mainAxisCoord = clampCoord(mainAxis, mainAxisCoord);
      }
      if (checkCrossAxis) {
        crossAxisCoord = clampCoord(crossAxis, crossAxisCoord);
      }
      const limitedCoords = limiter.fn({
        ...state,
        [mainAxis]: mainAxisCoord,
        [crossAxis]: crossAxisCoord
      });
      return {
        ...limitedCoords,
        data: {
          x: limitedCoords.x - x,
          y: limitedCoords.y - y,
          enabled: {
            [mainAxis]: checkMainAxis,
            [crossAxis]: checkCrossAxis
          }
        }
      };
    }
  };
};
var size = function(options) {
  if (options === void 0) {
    options = {};
  }
  return {
    name: "size",
    options,
    async fn(state) {
      const {
        placement,
        rects,
        platform: platform2,
        elements
      } = state;
      const {
        apply = () => {
        },
        ...detectOverflowOptions
      } = evaluate(options, state);
      const overflow = await platform2.detectOverflow(state, detectOverflowOptions);
      const side = getSide(placement);
      const alignment = getAlignment(placement);
      const isYAxis = getSideAxis(placement) === "y";
      const {
        width,
        height
      } = rects.floating;
      let heightSide;
      let widthSide;
      if (side === "top" || side === "bottom") {
        heightSide = side;
        widthSide = alignment === (await (platform2.isRTL == null ? void 0 : platform2.isRTL(elements.floating)) ? "start" : "end") ? "left" : "right";
      } else {
        widthSide = side;
        heightSide = alignment === "end" ? "top" : "bottom";
      }
      const maximumClippingHeight = height - overflow.top - overflow.bottom;
      const maximumClippingWidth = width - overflow.left - overflow.right;
      const overflowAvailableHeight = min(height - overflow[heightSide], maximumClippingHeight);
      const overflowAvailableWidth = min(width - overflow[widthSide], maximumClippingWidth);
      const shiftData = state.middlewareData.shift;
      const noShift = !shiftData;
      let availableHeight = overflowAvailableHeight;
      let availableWidth = overflowAvailableWidth;
      if (shiftData != null && shiftData.enabled.x) {
        availableWidth = maximumClippingWidth;
      }
      if (shiftData != null && shiftData.enabled.y) {
        availableHeight = maximumClippingHeight;
      }
      if (noShift && !alignment) {
        if (isYAxis) {
          availableWidth = width - 2 * max(overflow.left, overflow.right);
        } else {
          availableHeight = height - 2 * max(overflow.top, overflow.bottom);
        }
      }
      await apply({
        ...state,
        availableWidth,
        availableHeight
      });
      const nextDimensions = await platform2.getDimensions(elements.floating);
      if (width !== nextDimensions.width || height !== nextDimensions.height) {
        return {
          reset: {
            rects: true
          }
        };
      }
      return {};
    }
  };
};

// node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function hasWindow() {
  return typeof window !== "undefined";
}
function getNodeName(node) {
  if (isNode(node)) {
    return (node.nodeName || "").toLowerCase();
  }
  return "#document";
}
function getWindow2(node) {
  var _node$ownerDocument;
  return (node == null || (_node$ownerDocument = node.ownerDocument) == null ? void 0 : _node$ownerDocument.defaultView) || window;
}
function getDocumentElement(node) {
  var _ref;
  return (_ref = (isNode(node) ? node.ownerDocument : node.document) || window.document) == null ? void 0 : _ref.documentElement;
}
function isNode(value) {
  if (!hasWindow()) {
    return false;
  }
  return value instanceof Node || value instanceof getWindow2(value).Node;
}
function isElement(value) {
  if (!hasWindow()) {
    return false;
  }
  return value instanceof Element || value instanceof getWindow2(value).Element;
}
function isHTMLElement(value) {
  if (!hasWindow()) {
    return false;
  }
  return value instanceof HTMLElement || value instanceof getWindow2(value).HTMLElement;
}
function isShadowRoot(value) {
  if (!hasWindow() || typeof ShadowRoot === "undefined") {
    return false;
  }
  return value instanceof ShadowRoot || value instanceof getWindow2(value).ShadowRoot;
}
function isOverflowElement(element) {
  const {
    overflow,
    overflowX,
    overflowY,
    display
  } = getComputedStyle2(element);
  return /auto|scroll|overlay|hidden|clip/.test(overflow + overflowY + overflowX) && display !== "inline" && display !== "contents";
}
function isTableElement(element) {
  return /^(table|td|th)$/.test(getNodeName(element));
}
function isTopLayer(element) {
  try {
    if (element.matches(":popover-open")) {
      return true;
    }
  } catch (_e) {
  }
  try {
    return element.matches(":modal");
  } catch (_e) {
    return false;
  }
}
var willChangeRe = /transform|translate|scale|rotate|perspective|filter/;
var containRe = /paint|layout|strict|content/;
var isNotNone = (value) => !!value && value !== "none";
var isWebKitValue;
function isContainingBlock(elementOrCss) {
  const css = isElement(elementOrCss) ? getComputedStyle2(elementOrCss) : elementOrCss;
  return isNotNone(css.transform) || isNotNone(css.translate) || isNotNone(css.scale) || isNotNone(css.rotate) || isNotNone(css.perspective) || !isWebKit2() && (isNotNone(css.backdropFilter) || isNotNone(css.filter)) || willChangeRe.test(css.willChange || "") || containRe.test(css.contain || "");
}
function getContainingBlock(element) {
  let currentNode = getParentNode(element);
  while (isHTMLElement(currentNode) && !isLastTraversableNode(currentNode)) {
    if (isContainingBlock(currentNode)) {
      return currentNode;
    } else if (isTopLayer(currentNode)) {
      return null;
    }
    currentNode = getParentNode(currentNode);
  }
  return null;
}
function isWebKit2() {
  if (isWebKitValue == null) {
    isWebKitValue = typeof CSS !== "undefined" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
  }
  return isWebKitValue;
}
function isLastTraversableNode(node) {
  return /^(html|body|#document)$/.test(getNodeName(node));
}
function getComputedStyle2(element) {
  return getWindow2(element).getComputedStyle(element);
}
function getNodeScroll(element) {
  if (isElement(element)) {
    return {
      scrollLeft: element.scrollLeft,
      scrollTop: element.scrollTop
    };
  }
  return {
    scrollLeft: element.scrollX,
    scrollTop: element.scrollY
  };
}
function getParentNode(node) {
  if (getNodeName(node) === "html") {
    return node;
  }
  const result = (
    // Step into the shadow DOM of the parent of a slotted node.
    node.assignedSlot || // DOM Element detected.
    node.parentNode || // ShadowRoot detected.
    isShadowRoot(node) && node.host || // Fallback.
    getDocumentElement(node)
  );
  return isShadowRoot(result) ? result.host : result;
}
function getNearestOverflowAncestor(node) {
  const parentNode = getParentNode(node);
  if (isLastTraversableNode(parentNode)) {
    return (node.ownerDocument || node).body;
  }
  if (isHTMLElement(parentNode) && isOverflowElement(parentNode)) {
    return parentNode;
  }
  return getNearestOverflowAncestor(parentNode);
}
function getOverflowAncestors(node, list, traverseIframes) {
  var _node$ownerDocument2;
  if (list === void 0) {
    list = [];
  }
  if (traverseIframes === void 0) {
    traverseIframes = true;
  }
  const scrollableAncestor = getNearestOverflowAncestor(node);
  const isBody = scrollableAncestor === ((_node$ownerDocument2 = node.ownerDocument) == null ? void 0 : _node$ownerDocument2.body);
  const win = getWindow2(scrollableAncestor);
  if (isBody) {
    const frameElement = getFrameElement(win);
    return list.concat(win, win.visualViewport || [], isOverflowElement(scrollableAncestor) ? scrollableAncestor : [], frameElement && traverseIframes ? getOverflowAncestors(frameElement) : []);
  } else {
    return list.concat(scrollableAncestor, getOverflowAncestors(scrollableAncestor, [], traverseIframes));
  }
}
function getFrameElement(win) {
  return win.parent && Object.getPrototypeOf(win.parent) ? win.frameElement : null;
}

// node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function getCssDimensions(element) {
  const css = getComputedStyle2(element);
  let width = parseFloat(css.width) || 0;
  let height = parseFloat(css.height) || 0;
  const hasOffset = isHTMLElement(element);
  const offsetWidth = hasOffset ? element.offsetWidth : width;
  const offsetHeight = hasOffset ? element.offsetHeight : height;
  const shouldFallback = round(width) !== offsetWidth || round(height) !== offsetHeight;
  if (shouldFallback) {
    width = offsetWidth;
    height = offsetHeight;
  }
  return {
    width,
    height,
    $: shouldFallback
  };
}
function unwrapElement(element) {
  return !isElement(element) ? element.contextElement : element;
}
function getScale(element) {
  const domElement = unwrapElement(element);
  if (!isHTMLElement(domElement)) {
    return createCoords(1);
  }
  const rect = domElement.getBoundingClientRect();
  const {
    width,
    height,
    $
  } = getCssDimensions(domElement);
  let x = ($ ? round(rect.width) : rect.width) / width;
  let y = ($ ? round(rect.height) : rect.height) / height;
  if (!x || !Number.isFinite(x)) {
    x = 1;
  }
  if (!y || !Number.isFinite(y)) {
    y = 1;
  }
  return {
    x,
    y
  };
}
var noOffsets = /* @__PURE__ */ createCoords(0);
function getVisualOffsets(element) {
  const win = getWindow2(element);
  if (!isWebKit2() || !win.visualViewport) {
    return noOffsets;
  }
  return {
    x: win.visualViewport.offsetLeft,
    y: win.visualViewport.offsetTop
  };
}
function shouldAddVisualOffsets(element, isFixed, floatingOffsetParent) {
  if (isFixed === void 0) {
    isFixed = false;
  }
  return !!floatingOffsetParent && isFixed && floatingOffsetParent === getWindow2(element);
}
function getBoundingClientRect(element, includeScale, isFixedStrategy, offsetParent) {
  if (includeScale === void 0) {
    includeScale = false;
  }
  if (isFixedStrategy === void 0) {
    isFixedStrategy = false;
  }
  const clientRect = element.getBoundingClientRect();
  const domElement = unwrapElement(element);
  let scale = createCoords(1);
  if (includeScale) {
    if (offsetParent) {
      if (isElement(offsetParent)) {
        scale = getScale(offsetParent);
      }
    } else {
      scale = getScale(element);
    }
  }
  const visualOffsets = shouldAddVisualOffsets(domElement, isFixedStrategy, offsetParent) ? getVisualOffsets(domElement) : createCoords(0);
  let x = (clientRect.left + visualOffsets.x) / scale.x;
  let y = (clientRect.top + visualOffsets.y) / scale.y;
  let width = clientRect.width / scale.x;
  let height = clientRect.height / scale.y;
  if (domElement && offsetParent) {
    const win = getWindow2(domElement);
    const offsetWin = isElement(offsetParent) ? getWindow2(offsetParent) : offsetParent;
    let currentWin = win;
    let currentIFrame = getFrameElement(currentWin);
    while (currentIFrame && offsetWin !== currentWin) {
      const iframeScale = getScale(currentIFrame);
      const iframeRect = currentIFrame.getBoundingClientRect();
      const css = getComputedStyle2(currentIFrame);
      const left = iframeRect.left + (currentIFrame.clientLeft + parseFloat(css.paddingLeft)) * iframeScale.x;
      const top = iframeRect.top + (currentIFrame.clientTop + parseFloat(css.paddingTop)) * iframeScale.y;
      x *= iframeScale.x;
      y *= iframeScale.y;
      width *= iframeScale.x;
      height *= iframeScale.y;
      x += left;
      y += top;
      currentWin = getWindow2(currentIFrame);
      currentIFrame = getFrameElement(currentWin);
    }
  }
  return rectToClientRect({
    width,
    height,
    x,
    y
  });
}
function getWindowScrollBarX(element, rect) {
  const leftScroll = getNodeScroll(element).scrollLeft;
  if (!rect) {
    return getBoundingClientRect(getDocumentElement(element)).left + leftScroll;
  }
  return rect.left + leftScroll;
}
function getHTMLOffset(documentElement, scroll) {
  const htmlRect = documentElement.getBoundingClientRect();
  const x = htmlRect.left + scroll.scrollLeft - getWindowScrollBarX(documentElement, htmlRect);
  const y = htmlRect.top + scroll.scrollTop;
  return {
    x,
    y
  };
}
function convertOffsetParentRelativeRectToViewportRelativeRect(_ref) {
  let {
    elements,
    rect,
    offsetParent,
    strategy
  } = _ref;
  const isFixed = strategy === "fixed";
  const documentElement = getDocumentElement(offsetParent);
  const topLayer = elements ? isTopLayer(elements.floating) : false;
  if (offsetParent === documentElement || topLayer && isFixed) {
    return rect;
  }
  let scroll = {
    scrollLeft: 0,
    scrollTop: 0
  };
  let scale = createCoords(1);
  const offsets = createCoords(0);
  const isOffsetParentAnElement = isHTMLElement(offsetParent);
  if (isOffsetParentAnElement || !isFixed) {
    if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) {
      scroll = getNodeScroll(offsetParent);
    }
    if (isOffsetParentAnElement) {
      const offsetRect = getBoundingClientRect(offsetParent);
      scale = getScale(offsetParent);
      offsets.x = offsetRect.x + offsetParent.clientLeft;
      offsets.y = offsetRect.y + offsetParent.clientTop;
    }
  }
  const htmlOffset = documentElement && !isOffsetParentAnElement && !isFixed ? getHTMLOffset(documentElement, scroll) : createCoords(0);
  return {
    width: rect.width * scale.x,
    height: rect.height * scale.y,
    x: rect.x * scale.x - scroll.scrollLeft * scale.x + offsets.x + htmlOffset.x,
    y: rect.y * scale.y - scroll.scrollTop * scale.y + offsets.y + htmlOffset.y
  };
}
function getClientRects(element) {
  return element.getClientRects ? Array.from(element.getClientRects()) : [];
}
function getDocumentRect(html) {
  const scroll = getNodeScroll(html);
  const body = html.ownerDocument.body;
  const width = max(html.scrollWidth, html.clientWidth, body.scrollWidth, body.clientWidth);
  const height = max(html.scrollHeight, html.clientHeight, body.scrollHeight, body.clientHeight);
  let x = -scroll.scrollLeft + getWindowScrollBarX(html);
  const y = -scroll.scrollTop;
  if (getComputedStyle2(body).direction === "rtl") {
    x += max(html.clientWidth, body.clientWidth) - width;
  }
  return {
    width,
    height,
    x,
    y
  };
}
var SCROLLBAR_MAX = 25;
function getViewportRect(element, strategy, rootBoundary) {
  if (rootBoundary === void 0) {
    rootBoundary = "viewport";
  }
  const isLayoutViewport = rootBoundary === "layoutViewport";
  const win = getWindow2(element);
  const html = getDocumentElement(element);
  const visualViewport = win.visualViewport;
  let width = html.clientWidth;
  let height = html.clientHeight;
  let x = 0;
  let y = 0;
  if (visualViewport) {
    const layoutRelativeClientCoords = !isWebKit2() || strategy === "fixed";
    if (isLayoutViewport) {
      if (!layoutRelativeClientCoords) {
        x = -visualViewport.offsetLeft;
        y = -visualViewport.offsetTop;
      }
    } else {
      width = visualViewport.width;
      height = visualViewport.height;
      if (layoutRelativeClientCoords) {
        x = visualViewport.offsetLeft;
        y = visualViewport.offsetTop;
      }
    }
  }
  const windowScrollbarX = getWindowScrollBarX(html);
  if (windowScrollbarX <= 0) {
    const doc = html.ownerDocument;
    const body = doc.body;
    const bodyStyles = getComputedStyle(body);
    const bodyMarginInline = doc.compatMode === "CSS1Compat" ? parseFloat(bodyStyles.marginLeft) + parseFloat(bodyStyles.marginRight) || 0 : 0;
    const reservedWidth = Math.abs(html.clientWidth - body.clientWidth - bodyMarginInline);
    const gutter = getComputedStyle(html).scrollbarGutter === "stable both-edges" ? reservedWidth / 2 : reservedWidth;
    if (gutter <= SCROLLBAR_MAX) {
      width -= gutter;
    }
  }
  return {
    width,
    height,
    x,
    y
  };
}
function getInnerBoundingClientRect(element, strategy) {
  const clientRect = getBoundingClientRect(element, true, strategy === "fixed");
  const top = clientRect.top + element.clientTop;
  const left = clientRect.left + element.clientLeft;
  const scale = getScale(element);
  const width = element.clientWidth * scale.x;
  const height = element.clientHeight * scale.y;
  const x = left * scale.x;
  const y = top * scale.y;
  return {
    width,
    height,
    x,
    y
  };
}
function getClientRectFromClippingAncestor(element, clippingAncestor, strategy) {
  let rect;
  if (clippingAncestor === "viewport" || clippingAncestor === "layoutViewport") {
    rect = getViewportRect(element, strategy, clippingAncestor);
  } else if (clippingAncestor === "document") {
    rect = getDocumentRect(getDocumentElement(element));
  } else if (isElement(clippingAncestor)) {
    rect = getInnerBoundingClientRect(clippingAncestor, strategy);
  } else {
    const visualOffsets = getVisualOffsets(element);
    rect = {
      x: clippingAncestor.x - visualOffsets.x,
      y: clippingAncestor.y - visualOffsets.y,
      width: clippingAncestor.width,
      height: clippingAncestor.height
    };
  }
  return rectToClientRect(rect);
}
function getClippingElementAncestors(element, cache3) {
  const cachedResult = cache3.get(element);
  if (cachedResult) {
    return cachedResult;
  }
  let result = getOverflowAncestors(element, [], false).filter((el) => isElement(el) && getNodeName(el) !== "body");
  let lastKeptComputedStyle = null;
  const elementIsFixed = getComputedStyle2(element).position === "fixed";
  let currentNode = elementIsFixed ? getParentNode(element) : element;
  while (isElement(currentNode) && !isLastTraversableNode(currentNode)) {
    const computedStyle = getComputedStyle2(currentNode);
    const currentNodeIsContaining = isContainingBlock(currentNode);
    const lastPosition = lastKeptComputedStyle ? lastKeptComputedStyle.position : elementIsFixed ? "fixed" : "";
    const shouldDropCurrentNode = !currentNodeIsContaining && (lastPosition === "fixed" || lastPosition === "absolute" && computedStyle.position === "static");
    if (shouldDropCurrentNode) {
      result = result.filter((ancestor) => ancestor !== currentNode);
    } else {
      lastKeptComputedStyle = computedStyle;
    }
    currentNode = getParentNode(currentNode);
  }
  cache3.set(element, result);
  return result;
}
function getClippingRect(_ref) {
  let {
    element,
    boundary,
    rootBoundary,
    strategy
  } = _ref;
  const elementClippingAncestors = boundary === "clippingAncestors" ? isTopLayer(element) ? [] : getClippingElementAncestors(element, this._c) : [].concat(boundary);
  const clippingAncestors = [...elementClippingAncestors, rootBoundary];
  const firstRect = getClientRectFromClippingAncestor(element, clippingAncestors[0], strategy);
  let top = firstRect.top;
  let right = firstRect.right;
  let bottom = firstRect.bottom;
  let left = firstRect.left;
  for (let i = 1; i < clippingAncestors.length; i++) {
    const rect = getClientRectFromClippingAncestor(element, clippingAncestors[i], strategy);
    top = max(rect.top, top);
    right = min(rect.right, right);
    bottom = min(rect.bottom, bottom);
    left = max(rect.left, left);
  }
  return {
    width: right - left,
    height: bottom - top,
    x: left,
    y: top
  };
}
function getDimensions(element) {
  const {
    width,
    height
  } = getCssDimensions(element);
  return {
    width,
    height
  };
}
function getRectRelativeToOffsetParent(element, offsetParent, strategy) {
  const isOffsetParentAnElement = isHTMLElement(offsetParent);
  const documentElement = getDocumentElement(offsetParent);
  const isFixed = strategy === "fixed";
  const rect = getBoundingClientRect(element, true, isFixed, offsetParent);
  let scroll = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const offsets = createCoords(0);
  if (isOffsetParentAnElement || !isFixed) {
    if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) {
      scroll = getNodeScroll(offsetParent);
    }
    if (isOffsetParentAnElement) {
      const offsetRect = getBoundingClientRect(offsetParent, true, isFixed, offsetParent);
      offsets.x = offsetRect.x + offsetParent.clientLeft;
      offsets.y = offsetRect.y + offsetParent.clientTop;
    }
  }
  if (!isOffsetParentAnElement && documentElement) {
    offsets.x = getWindowScrollBarX(documentElement);
  }
  const htmlOffset = documentElement && !isOffsetParentAnElement && !isFixed ? getHTMLOffset(documentElement, scroll) : createCoords(0);
  const x = rect.left + scroll.scrollLeft - offsets.x - htmlOffset.x;
  const y = rect.top + scroll.scrollTop - offsets.y - htmlOffset.y;
  return {
    x,
    y,
    width: rect.width,
    height: rect.height
  };
}
function isStaticPositioned(element) {
  return getComputedStyle2(element).position === "static";
}
function getTrueOffsetParent(element, polyfill) {
  if (!isHTMLElement(element) || getComputedStyle2(element).position === "fixed") {
    return null;
  }
  if (polyfill) {
    return polyfill(element);
  }
  let rawOffsetParent = element.offsetParent;
  if (getDocumentElement(element) === rawOffsetParent) {
    rawOffsetParent = rawOffsetParent.ownerDocument.body;
  }
  return rawOffsetParent;
}
function getOffsetParent(element, polyfill) {
  const win = getWindow2(element);
  if (isTopLayer(element)) {
    return win;
  }
  if (!isHTMLElement(element)) {
    let svgOffsetParent = getParentNode(element);
    while (svgOffsetParent && !isLastTraversableNode(svgOffsetParent)) {
      if (isElement(svgOffsetParent) && !isStaticPositioned(svgOffsetParent)) {
        return svgOffsetParent;
      }
      svgOffsetParent = getParentNode(svgOffsetParent);
    }
    return win;
  }
  let offsetParent = getTrueOffsetParent(element, polyfill);
  while (offsetParent && isTableElement(offsetParent) && isStaticPositioned(offsetParent)) {
    offsetParent = getTrueOffsetParent(offsetParent, polyfill);
  }
  if (offsetParent && isLastTraversableNode(offsetParent) && isStaticPositioned(offsetParent) && !isContainingBlock(offsetParent)) {
    return win;
  }
  return offsetParent || getContainingBlock(element) || win;
}
var getElementRects = async function(data) {
  const getOffsetParentFn = this.getOffsetParent || getOffsetParent;
  const getDimensionsFn = this.getDimensions;
  const floatingDimensions = await getDimensionsFn(data.floating);
  return {
    reference: getRectRelativeToOffsetParent(data.reference, await getOffsetParentFn(data.floating), data.strategy),
    floating: {
      x: 0,
      y: 0,
      width: floatingDimensions.width,
      height: floatingDimensions.height
    }
  };
};
function isRTL2(element) {
  return getComputedStyle2(element).direction === "rtl";
}
var platform = {
  convertOffsetParentRelativeRectToViewportRelativeRect,
  getDocumentElement,
  getClippingRect,
  getOffsetParent,
  getElementRects,
  getClientRects,
  getDimensions,
  getScale,
  isElement,
  isRTL: isRTL2
};
function rectsAreEqual(a, b) {
  return a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
}
function observeMove(element, onMove, ancestorResize) {
  let io = null;
  let timeoutId;
  const root = getDocumentElement(element);
  function cleanup() {
    var _io;
    clearTimeout(timeoutId);
    (_io = io) == null || _io.disconnect();
    io = null;
  }
  function refresh(skip, threshold) {
    if (skip === void 0) {
      skip = false;
    }
    if (threshold === void 0) {
      threshold = 1;
    }
    cleanup();
    const elementRectForRootMargin = element.getBoundingClientRect();
    const {
      left,
      top,
      width,
      height
    } = elementRectForRootMargin;
    if (!skip) {
      onMove();
    }
    if (!width || !height) {
      return;
    }
    const insetTop = floor(top);
    const insetRight = floor(root.clientWidth - (left + width));
    const insetBottom = floor(root.clientHeight - (top + height));
    const insetLeft = floor(left);
    const rootMargin = -insetTop + "px " + -insetRight + "px " + -insetBottom + "px " + -insetLeft + "px";
    const options = {
      rootMargin,
      threshold: max(0, min(1, threshold)) || 1
    };
    let isFirstUpdate = true;
    function handleObserve(entries) {
      const ratio = entries[0].intersectionRatio;
      if (!rectsAreEqual(elementRectForRootMargin, element.getBoundingClientRect())) {
        return refresh();
      }
      if (ratio !== threshold) {
        if (!isFirstUpdate) {
          return refresh();
        }
        if (!ratio) {
          timeoutId = setTimeout(() => {
            refresh(false, 1e-7);
          }, 1e3);
        } else {
          refresh(false, ratio);
        }
      }
      isFirstUpdate = false;
    }
    try {
      io = new IntersectionObserver(handleObserve, {
        ...options,
        // Handle <iframe>s
        root: root.ownerDocument
      });
    } catch (_e) {
      io = new IntersectionObserver(handleObserve, options);
    }
    io.observe(element);
  }
  const win = getWindow2(element);
  const handleResize = () => refresh(ancestorResize);
  win.addEventListener("resize", handleResize);
  refresh(true);
  return () => {
    win.removeEventListener("resize", handleResize);
    cleanup();
  };
}
function autoUpdate(reference, floating, update, options) {
  if (options === void 0) {
    options = {};
  }
  const {
    ancestorScroll = true,
    ancestorResize = true,
    elementResize = typeof ResizeObserver === "function",
    layoutShift = typeof IntersectionObserver === "function",
    animationFrame = false
  } = options;
  const referenceEl = unwrapElement(reference);
  const ancestors = ancestorScroll || ancestorResize ? [...referenceEl ? getOverflowAncestors(referenceEl) : [], ...floating ? getOverflowAncestors(floating) : []] : [];
  ancestors.forEach((ancestor) => {
    ancestorScroll && ancestor.addEventListener("scroll", update);
    ancestorResize && ancestor.addEventListener("resize", update);
  });
  const cleanupIo = referenceEl && layoutShift ? observeMove(referenceEl, update, ancestorResize) : null;
  let reobserveFrame = -1;
  let resizeObserver = null;
  if (elementResize) {
    resizeObserver = new ResizeObserver((_ref) => {
      let [firstEntry] = _ref;
      if (firstEntry && firstEntry.target === referenceEl && resizeObserver && floating) {
        resizeObserver.unobserve(floating);
        cancelAnimationFrame(reobserveFrame);
        reobserveFrame = requestAnimationFrame(() => {
          var _resizeObserver;
          (_resizeObserver = resizeObserver) == null || _resizeObserver.observe(floating);
        });
      }
      update();
    });
    if (referenceEl && !animationFrame) {
      resizeObserver.observe(referenceEl);
    }
    if (floating) {
      resizeObserver.observe(floating);
    }
  }
  let frameId;
  let prevRefRect = animationFrame ? getBoundingClientRect(reference) : null;
  if (animationFrame) {
    frameLoop();
  }
  function frameLoop() {
    const nextRefRect = getBoundingClientRect(reference);
    if (prevRefRect && !rectsAreEqual(prevRefRect, nextRefRect)) {
      update();
    }
    prevRefRect = nextRefRect;
    frameId = requestAnimationFrame(frameLoop);
  }
  update();
  return () => {
    var _resizeObserver2;
    ancestors.forEach((ancestor) => {
      ancestorScroll && ancestor.removeEventListener("scroll", update);
      ancestorResize && ancestor.removeEventListener("resize", update);
    });
    cleanupIo == null || cleanupIo();
    (_resizeObserver2 = resizeObserver) == null || _resizeObserver2.disconnect();
    resizeObserver = null;
    if (animationFrame) {
      cancelAnimationFrame(frameId);
    }
  };
}
var offset2 = offset;
var shift2 = shift;
var flip2 = flip;
var size2 = size;
var hide2 = hide;
var arrow2 = arrow;
var computePosition2 = (reference, floating, options) => {
  const cache3 = /* @__PURE__ */ new Map();
  const mergedOptions = options != null ? options : {};
  const platformWithCache = {
    ...platform,
    ...mergedOptions.platform,
    _c: cache3
  };
  return computePosition(reference, floating, {
    ...mergedOptions,
    platform: platformWithCache
  });
};

// node_modules/@kobalte/core/dist/chunk/BK63AFY4.js
var PopperContext = createContext();
function usePopperContext() {
  const context = useContext(PopperContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `usePopperContext` must be used within a `Popper` component");
  }
  return context;
}
var _tmpl$90 = /* @__PURE__ */ template(`<svg display="block" viewBox="0 0 30 30" style="transform:scale(1.02)"><g><path fill="none" d="M23,27.8c1.1,1.2,3.4,2.2,5,2.2h2H0h2c1.7,0,3.9-1,5-2.2l6.6-7.2c0.7-0.8,2-0.8,2.7,0L23,27.8L23,27.8z"></path><path stroke="none" d="M23,27.8c1.1,1.2,3.4,2.2,5,2.2h2H0h2c1.7,0,3.9-1,5-2.2l6.6-7.2c0.7-0.8,2-0.8,2.7,0L23,27.8L23,27.8z">`);
var DEFAULT_SIZE = 30;
var HALF_DEFAULT_SIZE = DEFAULT_SIZE / 2;
var ROTATION_DEG = {
  top: 180,
  right: -90,
  bottom: 0,
  left: 90
};
function PopperArrow(props) {
  const context = usePopperContext();
  const mergedProps = mergeDefaultProps({
    size: DEFAULT_SIZE
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "style", "size"]);
  const dir = () => context.currentPlacement().split("-")[0];
  const contentStyle = createComputedStyle(context.contentRef);
  const fill = () => contentStyle()?.getPropertyValue("background-color") || "none";
  const stroke = () => contentStyle()?.getPropertyValue(`border-${dir()}-color`) || "none";
  const borderWidth = () => contentStyle()?.getPropertyValue(`border-${dir()}-width`) || "0px";
  const strokeWidth = () => {
    return Number.parseInt(borderWidth()) * 2 * (DEFAULT_SIZE / local.size);
  };
  const rotate = () => {
    return `rotate(${ROTATION_DEG[dir()]} ${HALF_DEFAULT_SIZE} ${HALF_DEFAULT_SIZE}) translate(0 2)`;
  };
  return createComponent(Polymorphic, mergeProps({
    as: "div",
    ref(r$) {
      const _ref$ = mergeRefs(context.setArrowRef, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    "aria-hidden": "true",
    get style() {
      return combineStyle({
        // server side rendering
        position: "absolute",
        "font-size": `${local.size}px`,
        width: "1em",
        height: "1em",
        "pointer-events": "none",
        fill: fill(),
        stroke: stroke(),
        "stroke-width": strokeWidth()
      }, local.style);
    }
  }, others, {
    get children() {
      const _el$ = _tmpl$90(), _el$2 = _el$.firstChild;
      effect(() => setAttribute(_el$2, "transform", rotate()));
      return _el$;
    }
  }));
}
function createComputedStyle(element) {
  const [style3, setStyle] = createSignal();
  createEffect(() => {
    const el = element();
    el && setStyle(getWindow(el).getComputedStyle(el));
  });
  return style3;
}
function PopperPositioner(props) {
  const context = usePopperContext();
  const [local, others] = splitProps(props, ["ref", "style"]);
  return createComponent(Polymorphic, mergeProps({
    as: "div",
    ref(r$) {
      const _ref$ = mergeRefs(context.setPositionerRef, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    "data-popper-positioner": "",
    get style() {
      return combineStyle({
        position: "absolute",
        top: 0,
        left: 0,
        "min-width": "max-content"
      }, local.style);
    }
  }, others));
}
function createDOMRect(anchorRect) {
  const { x = 0, y = 0, width = 0, height = 0 } = anchorRect ?? {};
  if (typeof DOMRect === "function") {
    return new DOMRect(x, y, width, height);
  }
  const rect = {
    x,
    y,
    width,
    height,
    top: y,
    right: x + width,
    bottom: y + height,
    left: x
  };
  return { ...rect, toJSON: () => rect };
}
function getAnchorElement(anchor, getAnchorRect) {
  const contextElement = anchor;
  return {
    contextElement,
    getBoundingClientRect: () => {
      const anchorRect = getAnchorRect(anchor);
      if (anchorRect) {
        return createDOMRect(anchorRect);
      }
      if (anchor) {
        return anchor.getBoundingClientRect();
      }
      return createDOMRect();
    }
  };
}
function isValidPlacement(flip22) {
  return /^(?:top|bottom|left|right)(?:-(?:start|end))?$/.test(flip22);
}
var REVERSE_BASE_PLACEMENT = {
  top: "bottom",
  right: "left",
  bottom: "top",
  left: "right"
};
function getTransformOrigin(placement, readingDirection) {
  const [basePlacement, alignment] = placement.split("-");
  const reversePlacement = REVERSE_BASE_PLACEMENT[basePlacement];
  if (!alignment) {
    return `${reversePlacement} center`;
  }
  if (basePlacement === "left" || basePlacement === "right") {
    return `${reversePlacement} ${alignment === "start" ? "top" : "bottom"}`;
  }
  if (alignment === "start") {
    return `${reversePlacement} ${readingDirection === "rtl" ? "right" : "left"}`;
  }
  return `${reversePlacement} ${readingDirection === "rtl" ? "left" : "right"}`;
}
function PopperRoot(props) {
  const mergedProps = mergeDefaultProps({
    getAnchorRect: (anchor) => anchor?.getBoundingClientRect(),
    placement: "bottom",
    gutter: 0,
    shift: 0,
    flip: true,
    slide: true,
    overlap: false,
    sameWidth: false,
    fitViewport: false,
    hideWhenDetached: false,
    detachedPadding: 0,
    arrowPadding: 4,
    overflowPadding: 8
  }, props);
  const [positionerRef, setPositionerRef] = createSignal();
  const [arrowRef, setArrowRef] = createSignal();
  const [currentPlacement, setCurrentPlacement] = createSignal(mergedProps.placement);
  const anchorRef = () => getAnchorElement(mergedProps.anchorRef?.(), mergedProps.getAnchorRect);
  const {
    direction
  } = useLocale();
  async function updatePosition() {
    const referenceEl = anchorRef();
    const floatingEl = positionerRef();
    const arrowEl = arrowRef();
    if (!referenceEl || !floatingEl) {
      return;
    }
    const arrowOffset = (arrowEl?.clientHeight || 0) / 2;
    const finalGutter = typeof mergedProps.gutter === "number" ? mergedProps.gutter + arrowOffset : mergedProps.gutter ?? arrowOffset;
    floatingEl.style.setProperty("--kb-popper-content-overflow-padding", `${mergedProps.overflowPadding}px`);
    referenceEl.getBoundingClientRect();
    const middleware = [
      // https://floating-ui.com/docs/offset
      offset2(({
        placement
      }) => {
        const hasAlignment = !!placement.split("-")[1];
        return {
          mainAxis: finalGutter,
          crossAxis: !hasAlignment ? mergedProps.shift : void 0,
          alignmentAxis: mergedProps.shift
        };
      })
    ];
    if (mergedProps.flip !== false) {
      const fallbackPlacements = typeof mergedProps.flip === "string" ? mergedProps.flip.split(" ") : void 0;
      if (fallbackPlacements !== void 0 && !fallbackPlacements.every(isValidPlacement)) {
        throw new Error("`flip` expects a spaced-delimited list of placements");
      }
      middleware.push(flip2({
        padding: mergedProps.overflowPadding,
        fallbackPlacements
      }));
    }
    if (mergedProps.slide || mergedProps.overlap) {
      middleware.push(shift2({
        mainAxis: mergedProps.slide,
        crossAxis: mergedProps.overlap,
        padding: mergedProps.overflowPadding
      }));
    }
    middleware.push(size2({
      padding: mergedProps.overflowPadding,
      apply({
        availableWidth,
        availableHeight,
        rects
      }) {
        const referenceWidth = Math.round(rects.reference.width);
        availableWidth = Math.floor(availableWidth);
        availableHeight = Math.floor(availableHeight);
        floatingEl.style.setProperty("--kb-popper-anchor-width", `${referenceWidth}px`);
        floatingEl.style.setProperty("--kb-popper-content-available-width", `${availableWidth}px`);
        floatingEl.style.setProperty("--kb-popper-content-available-height", `${availableHeight}px`);
        if (mergedProps.sameWidth) {
          floatingEl.style.width = `${referenceWidth}px`;
        }
        if (mergedProps.fitViewport) {
          floatingEl.style.maxWidth = `${availableWidth}px`;
          floatingEl.style.maxHeight = `${availableHeight}px`;
        }
      }
    }));
    if (mergedProps.hideWhenDetached) {
      middleware.push(hide2({
        padding: mergedProps.detachedPadding
      }));
    }
    if (arrowEl) {
      middleware.push(arrow2({
        element: arrowEl,
        padding: mergedProps.arrowPadding
      }));
    }
    const pos = await computePosition2(referenceEl, floatingEl, {
      placement: mergedProps.placement,
      strategy: "absolute",
      middleware,
      platform: {
        ...platform,
        isRTL: () => direction() === "rtl"
      }
    });
    setCurrentPlacement(pos.placement);
    mergedProps.onCurrentPlacementChange?.(pos.placement);
    if (!floatingEl) {
      return;
    }
    floatingEl.style.setProperty("--kb-popper-content-transform-origin", getTransformOrigin(pos.placement, direction()));
    const x = Math.round(pos.x);
    const y = Math.round(pos.y);
    let visibility;
    if (mergedProps.hideWhenDetached) {
      visibility = pos.middlewareData.hide?.referenceHidden ? "hidden" : "visible";
    }
    Object.assign(floatingEl.style, {
      top: "0",
      left: "0",
      transform: `translate3d(${x}px, ${y}px, 0)`,
      visibility
    });
    if (arrowEl && pos.middlewareData.arrow) {
      const {
        x: arrowX,
        y: arrowY
      } = pos.middlewareData.arrow;
      const dir = pos.placement.split("-")[0];
      Object.assign(arrowEl.style, {
        left: arrowX != null ? `${arrowX}px` : "",
        top: arrowY != null ? `${arrowY}px` : "",
        [dir]: "100%"
      });
    }
  }
  createEffect(() => {
    const referenceEl = anchorRef();
    const floatingEl = positionerRef();
    if (!referenceEl || !floatingEl) {
      return;
    }
    const cleanupAutoUpdate = autoUpdate(referenceEl, floatingEl, updatePosition, {
      // JSDOM doesn't support ResizeObserver
      elementResize: typeof ResizeObserver === "function"
    });
    onCleanup(cleanupAutoUpdate);
  });
  createEffect(() => {
    const positioner = positionerRef();
    const content = mergedProps.contentRef?.();
    if (!positioner || !content) {
      return;
    }
    queueMicrotask(() => {
      positioner.style.zIndex = getComputedStyle(content).zIndex;
    });
  });
  const context = {
    currentPlacement,
    contentRef: () => mergedProps.contentRef?.(),
    setPositionerRef,
    setArrowRef
  };
  return createComponent(PopperContext.Provider, {
    value: context,
    get children() {
      return mergedProps.children;
    }
  });
}
var Popper = Object.assign(PopperRoot, {
  Arrow: PopperArrow,
  Context: PopperContext,
  usePopperContext,
  Positioner: PopperPositioner
});
function buildNodes(params) {
  let index = params.startIndex ?? 0;
  const level = params.startLevel ?? 0;
  const nodes = [];
  const getKey = (data) => {
    if (data == null) {
      return "";
    }
    const _getKey = params.getKey ?? "key";
    const dataKey = isString(_getKey) ? data[_getKey] : _getKey(data);
    return dataKey != null ? String(dataKey) : "";
  };
  const getTextValue = (data) => {
    if (data == null) {
      return "";
    }
    const _getTextValue = params.getTextValue ?? "textValue";
    const dataTextValue = isString(_getTextValue) ? data[_getTextValue] : _getTextValue(data);
    return dataTextValue != null ? String(dataTextValue) : "";
  };
  const getDisabled = (data) => {
    if (data == null) {
      return false;
    }
    const _getDisabled = params.getDisabled ?? "disabled";
    return (isString(_getDisabled) ? data[_getDisabled] : _getDisabled(data)) ?? false;
  };
  const getSectionChildren = (data) => {
    if (data == null) {
      return void 0;
    }
    if (isString(params.getSectionChildren)) {
      return data[params.getSectionChildren];
    }
    return params.getSectionChildren?.(data);
  };
  for (const data of params.dataSource) {
    if (isString(data) || isNumber(data)) {
      nodes.push({
        type: "item",
        rawValue: data,
        key: String(data),
        textValue: String(data),
        disabled: getDisabled(data),
        level,
        index
      });
      index++;
      continue;
    }
    if (getSectionChildren(data) != null) {
      nodes.push({
        type: "section",
        rawValue: data,
        key: "",
        // not applicable here
        textValue: "",
        // not applicable here
        disabled: false,
        // not applicable here
        level,
        index
      });
      index++;
      const sectionChildren = getSectionChildren(data) ?? [];
      if (sectionChildren.length > 0) {
        const childNodes = buildNodes({
          dataSource: sectionChildren,
          getKey: params.getKey,
          getTextValue: params.getTextValue,
          getDisabled: params.getDisabled,
          getSectionChildren: params.getSectionChildren,
          startIndex: index,
          startLevel: level + 1
        });
        nodes.push(...childNodes);
        index += childNodes.length;
      }
    } else {
      nodes.push({
        type: "item",
        rawValue: data,
        key: getKey(data),
        textValue: getTextValue(data),
        disabled: getDisabled(data),
        level,
        index
      });
      index++;
    }
  }
  return nodes;
}
function createCollection(props, deps = []) {
  return createMemo(() => {
    const nodes = buildNodes({
      dataSource: access(props.dataSource),
      getKey: access(props.getKey),
      getTextValue: access(props.getTextValue),
      getDisabled: access(props.getDisabled),
      getSectionChildren: access(props.getSectionChildren)
    });
    for (let i = 0; i < deps.length; i++)
      deps[i]();
    return props.factory(nodes);
  });
}
var Selection = class _Selection extends Set {
  anchorKey;
  currentKey;
  constructor(keys, anchorKey, currentKey) {
    super(keys);
    if (keys instanceof _Selection) {
      this.anchorKey = anchorKey || keys.anchorKey;
      this.currentKey = currentKey || keys.currentKey;
    } else {
      this.anchorKey = anchorKey;
      this.currentKey = currentKey;
    }
  }
};
function createControllableSelectionSignal(props) {
  const [_value, setValue] = createControllableSignal(props);
  const value = () => _value() ?? new Selection();
  return [value, setValue];
}
function isNonContiguousSelectionModifier(e) {
  return isAppleDevice() ? e.altKey : e.ctrlKey;
}
function isCtrlKeyPressed(e) {
  if (isMac()) {
    return e.metaKey;
  }
  return e.ctrlKey;
}
function convertSelection(selection) {
  return new Selection(selection);
}
function isSameSelection(setA, setB) {
  if (setA.size !== setB.size) {
    return false;
  }
  for (const item of setA) {
    if (!setB.has(item)) {
      return false;
    }
  }
  return true;
}
function createMultipleSelectionState(props) {
  const mergedProps = mergeDefaultProps(
    {
      selectionMode: "none",
      selectionBehavior: "toggle"
    },
    props
  );
  const [isFocused, setFocused] = createSignal(false);
  const [focusedKey, setFocusedKey] = createSignal();
  const selectedKeysProp = createMemo(() => {
    const selection = access(mergedProps.selectedKeys);
    if (selection != null) {
      return convertSelection(selection);
    }
    return selection;
  });
  const defaultSelectedKeys = createMemo(() => {
    const defaultSelection = access(mergedProps.defaultSelectedKeys);
    if (defaultSelection != null) {
      return convertSelection(defaultSelection);
    }
    return new Selection();
  });
  const [selectedKeys, _setSelectedKeys] = createControllableSelectionSignal({
    value: selectedKeysProp,
    defaultValue: defaultSelectedKeys,
    onChange: (value) => mergedProps.onSelectionChange?.(value)
  });
  const [selectionBehavior, setSelectionBehavior] = createSignal(access(mergedProps.selectionBehavior));
  const selectionMode = () => access(mergedProps.selectionMode);
  const disallowEmptySelection = () => access(mergedProps.disallowEmptySelection) ?? false;
  const setSelectedKeys = (keys) => {
    if (access(mergedProps.allowDuplicateSelectionEvents) || !isSameSelection(keys, selectedKeys())) {
      _setSelectedKeys(keys);
    }
  };
  createEffect(() => {
    const selection = selectedKeys();
    if (access(mergedProps.selectionBehavior) === "replace" && selectionBehavior() === "toggle" && typeof selection === "object" && selection.size === 0) {
      setSelectionBehavior("replace");
    }
  });
  createEffect(() => {
    setSelectionBehavior(access(mergedProps.selectionBehavior) ?? "toggle");
  });
  return {
    selectionMode,
    disallowEmptySelection,
    selectionBehavior,
    setSelectionBehavior,
    isFocused,
    setFocused,
    focusedKey,
    setFocusedKey,
    selectedKeys,
    setSelectedKeys
  };
}
function createTypeSelect(props) {
  const [search, setSearch] = createSignal("");
  const [timeoutId, setTimeoutId] = createSignal(-1);
  const onKeyDown = (e) => {
    if (access(props.isDisabled)) {
      return;
    }
    const delegate = access(props.keyboardDelegate);
    const manager = access(props.selectionManager);
    if (!delegate.getKeyForSearch) {
      return;
    }
    const character = getStringForKey(e.key);
    if (!character || e.ctrlKey || e.metaKey) {
      return;
    }
    if (character === " " && search().trim().length > 0) {
      e.preventDefault();
      e.stopPropagation();
    }
    let newSearch = setSearch((prev) => prev + character);
    let key = delegate.getKeyForSearch(newSearch, manager.focusedKey()) ?? delegate.getKeyForSearch(newSearch);
    if (key == null && isAllSameLetter(newSearch)) {
      newSearch = newSearch[0];
      key = delegate.getKeyForSearch(newSearch, manager.focusedKey()) ?? delegate.getKeyForSearch(newSearch);
    }
    if (key != null) {
      manager.setFocusedKey(key);
      props.onTypeSelect?.(key);
    }
    clearTimeout(timeoutId());
    setTimeoutId(window.setTimeout(() => setSearch(""), 500));
  };
  return {
    typeSelectHandlers: {
      onKeyDown
    }
  };
}
function getStringForKey(key) {
  if (key.length === 1 || !/^[A-Z]/i.test(key)) {
    return key;
  }
  return "";
}
function isAllSameLetter(search) {
  return search.split("").every((letter) => letter === search[0]);
}
function createSelectableCollection(props, ref, scrollRef) {
  const defaultProps = {
    selectOnFocus: () => access(props.selectionManager).selectionBehavior() === "replace"
  };
  const mergedProps = mergeProps$1(defaultProps, props);
  const finalScrollRef = () => scrollRef?.() ?? ref();
  const { direction } = useLocale();
  let scrollPos = { top: 0, left: 0 };
  createEventListener(
    () => !access(mergedProps.isVirtualized) ? finalScrollRef() : void 0,
    "scroll",
    () => {
      const scrollEl = finalScrollRef();
      if (!scrollEl) {
        return;
      }
      scrollPos = {
        top: scrollEl.scrollTop,
        left: scrollEl.scrollLeft
      };
    }
  );
  const { typeSelectHandlers } = createTypeSelect({
    isDisabled: () => access(mergedProps.disallowTypeAhead),
    keyboardDelegate: () => access(mergedProps.keyboardDelegate),
    selectionManager: () => access(mergedProps.selectionManager)
  });
  const orientation = () => access(mergedProps.orientation) ?? "vertical";
  const onKeyDown = (e) => {
    callHandler(e, typeSelectHandlers.onKeyDown);
    if (e.altKey && e.key === "Tab") {
      e.preventDefault();
    }
    const refEl = ref();
    if (!refEl?.contains(e.target)) {
      return;
    }
    const manager = access(mergedProps.selectionManager);
    const selectOnFocus = access(mergedProps.selectOnFocus);
    const navigateToKey = (key) => {
      if (key != null) {
        manager.setFocusedKey(key);
        if (e.shiftKey && manager.selectionMode() === "multiple") {
          manager.extendSelection(key);
        } else if (selectOnFocus && !isNonContiguousSelectionModifier(e)) {
          manager.replaceSelection(key);
        }
      }
    };
    const delegate = access(mergedProps.keyboardDelegate);
    const shouldFocusWrap = access(mergedProps.shouldFocusWrap);
    const focusedKey = manager.focusedKey();
    switch (e.key) {
      case (orientation() === "vertical" ? "ArrowDown" : "ArrowRight"): {
        if (delegate.getKeyBelow) {
          e.preventDefault();
          let nextKey;
          if (focusedKey != null) {
            nextKey = delegate.getKeyBelow(focusedKey);
          } else {
            nextKey = delegate.getFirstKey?.();
          }
          if (nextKey == null && shouldFocusWrap) {
            nextKey = delegate.getFirstKey?.(focusedKey);
          }
          navigateToKey(nextKey);
        }
        break;
      }
      case (orientation() === "vertical" ? "ArrowUp" : "ArrowLeft"): {
        if (delegate.getKeyAbove) {
          e.preventDefault();
          let nextKey;
          if (focusedKey != null) {
            nextKey = delegate.getKeyAbove(focusedKey);
          } else {
            nextKey = delegate.getLastKey?.();
          }
          if (nextKey == null && shouldFocusWrap) {
            nextKey = delegate.getLastKey?.(focusedKey);
          }
          navigateToKey(nextKey);
        }
        break;
      }
      case (orientation() === "vertical" ? "ArrowLeft" : "ArrowUp"): {
        if (delegate.getKeyLeftOf) {
          e.preventDefault();
          const isRTL3 = direction() === "rtl";
          let nextKey;
          if (focusedKey != null) {
            nextKey = delegate.getKeyLeftOf(focusedKey);
          } else {
            nextKey = isRTL3 ? delegate.getFirstKey?.() : delegate.getLastKey?.();
          }
          navigateToKey(nextKey);
        }
        break;
      }
      case (orientation() === "vertical" ? "ArrowRight" : "ArrowDown"): {
        if (delegate.getKeyRightOf) {
          e.preventDefault();
          const isRTL3 = direction() === "rtl";
          let nextKey;
          if (focusedKey != null) {
            nextKey = delegate.getKeyRightOf(focusedKey);
          } else {
            nextKey = isRTL3 ? delegate.getLastKey?.() : delegate.getFirstKey?.();
          }
          navigateToKey(nextKey);
        }
        break;
      }
      case "Home":
        if (delegate.getFirstKey) {
          e.preventDefault();
          const firstKey = delegate.getFirstKey(
            focusedKey,
            isCtrlKeyPressed(e)
          );
          if (firstKey != null) {
            manager.setFocusedKey(firstKey);
            if (isCtrlKeyPressed(e) && e.shiftKey && manager.selectionMode() === "multiple") {
              manager.extendSelection(firstKey);
            } else if (selectOnFocus) {
              manager.replaceSelection(firstKey);
            }
          }
        }
        break;
      case "End":
        if (delegate.getLastKey) {
          e.preventDefault();
          const lastKey = delegate.getLastKey(focusedKey, isCtrlKeyPressed(e));
          if (lastKey != null) {
            manager.setFocusedKey(lastKey);
            if (isCtrlKeyPressed(e) && e.shiftKey && manager.selectionMode() === "multiple") {
              manager.extendSelection(lastKey);
            } else if (selectOnFocus) {
              manager.replaceSelection(lastKey);
            }
          }
        }
        break;
      case "PageDown":
        if (delegate.getKeyPageBelow && focusedKey != null) {
          e.preventDefault();
          const nextKey = delegate.getKeyPageBelow(focusedKey);
          navigateToKey(nextKey);
        }
        break;
      case "PageUp":
        if (delegate.getKeyPageAbove && focusedKey != null) {
          e.preventDefault();
          const nextKey = delegate.getKeyPageAbove(focusedKey);
          navigateToKey(nextKey);
        }
        break;
      case "a":
        if (isCtrlKeyPressed(e) && manager.selectionMode() === "multiple" && access(mergedProps.disallowSelectAll) !== true) {
          e.preventDefault();
          manager.selectAll();
        }
        break;
      case "Escape":
        if (!e.defaultPrevented && !access(mergedProps.disallowEmptySelection)) {
          e.preventDefault();
          manager.clearSelection();
        }
        break;
      case "Tab": {
        if (!access(mergedProps.allowsTabNavigation)) {
          if (e.shiftKey) {
            refEl.focus();
          } else {
            const walker = getFocusableTreeWalker(refEl, { tabbable: true });
            let next;
            let last;
            do {
              last = walker.lastChild();
              if (last) {
                next = last;
              }
            } while (last);
            if (next && !next.contains(document.activeElement)) {
              focusWithoutScrolling(next);
            }
          }
          break;
        }
      }
    }
  };
  const onFocusIn = (e) => {
    const manager = access(mergedProps.selectionManager);
    const delegate = access(mergedProps.keyboardDelegate);
    const selectOnFocus = access(mergedProps.selectOnFocus);
    if (manager.isFocused()) {
      if (!e.currentTarget.contains(e.target)) {
        manager.setFocused(false);
      }
      return;
    }
    if (!e.currentTarget.contains(e.target)) {
      return;
    }
    manager.setFocused(true);
    if (manager.focusedKey() == null) {
      const navigateToFirstKey = (key) => {
        if (key == null) {
          return;
        }
        manager.setFocusedKey(key);
        if (selectOnFocus) {
          manager.replaceSelection(key);
        }
      };
      const relatedTarget = e.relatedTarget;
      if (relatedTarget && e.currentTarget.compareDocumentPosition(relatedTarget) & Node.DOCUMENT_POSITION_FOLLOWING) {
        navigateToFirstKey(
          manager.lastSelectedKey() ?? delegate.getLastKey?.()
        );
      } else {
        navigateToFirstKey(
          manager.firstSelectedKey() ?? delegate.getFirstKey?.()
        );
      }
    } else if (!access(mergedProps.isVirtualized)) {
      const scrollEl = finalScrollRef();
      if (scrollEl) {
        scrollEl.scrollTop = scrollPos.top;
        scrollEl.scrollLeft = scrollPos.left;
        const element = scrollEl.querySelector(
          `[data-key="${manager.focusedKey()}"]`
        );
        if (element) {
          focusWithoutScrolling(element);
          scrollIntoView(scrollEl, element);
        }
      }
    }
  };
  const onFocusOut = (e) => {
    const manager = access(mergedProps.selectionManager);
    if (!e.currentTarget.contains(e.relatedTarget)) {
      manager.setFocused(false);
    }
  };
  const onMouseDown = (e) => {
    if (finalScrollRef() === e.target) {
      e.preventDefault();
    }
  };
  const tryAutoFocus = () => {
    const autoFocus = access(mergedProps.autoFocus);
    if (!autoFocus) {
      return;
    }
    const manager = access(mergedProps.selectionManager);
    const delegate = access(mergedProps.keyboardDelegate);
    let focusedKey;
    if (autoFocus === "first") {
      focusedKey = delegate.getFirstKey?.();
    }
    if (autoFocus === "last") {
      focusedKey = delegate.getLastKey?.();
    }
    const selectedKeys = manager.selectedKeys();
    if (selectedKeys.size) {
      focusedKey = selectedKeys.values().next().value;
    }
    manager.setFocused(true);
    manager.setFocusedKey(focusedKey);
    const refEl = ref();
    if (refEl && focusedKey == null && !access(mergedProps.shouldUseVirtualFocus)) {
      focusWithoutScrolling(refEl);
    }
  };
  onMount(() => {
    if (mergedProps.deferAutoFocus) {
      setTimeout(tryAutoFocus, 0);
    } else {
      tryAutoFocus();
    }
  });
  createEffect(
    on(
      [
        finalScrollRef,
        () => access(mergedProps.isVirtualized),
        () => access(mergedProps.selectionManager).focusedKey()
      ],
      (newValue) => {
        const [scrollEl, isVirtualized, focusedKey] = newValue;
        if (isVirtualized) {
          focusedKey && mergedProps.scrollToKey?.(focusedKey);
        } else {
          if (focusedKey && scrollEl) {
            const element = scrollEl.querySelector(
              `[data-key="${focusedKey}"]`
            );
            if (element) {
              scrollIntoView(scrollEl, element);
            }
          }
        }
      }
    )
  );
  const tabIndex = createMemo(() => {
    if (access(mergedProps.shouldUseVirtualFocus)) {
      return void 0;
    }
    return access(mergedProps.selectionManager).focusedKey() == null ? 0 : -1;
  });
  return {
    tabIndex,
    onKeyDown,
    onMouseDown,
    onFocusIn,
    onFocusOut
  };
}
function createSelectableItem(props, ref) {
  const manager = () => access(props.selectionManager);
  const key = () => access(props.key);
  const shouldUseVirtualFocus = () => access(props.shouldUseVirtualFocus);
  const onSelect = (e) => {
    if (manager().selectionMode() === "none") {
      return;
    }
    if (manager().selectionMode() === "single") {
      if (manager().isSelected(key()) && !manager().disallowEmptySelection()) {
        manager().toggleSelection(key());
      } else {
        manager().replaceSelection(key());
      }
    } else if (e?.shiftKey) {
      manager().extendSelection(key());
    } else if (manager().selectionBehavior() === "toggle" || isCtrlKeyPressed(e) || "pointerType" in e && e.pointerType === "touch") {
      manager().toggleSelection(key());
    } else {
      manager().replaceSelection(key());
    }
  };
  const isSelected = () => manager().isSelected(key());
  const isDisabled = () => access(props.disabled) || manager().isDisabled(key());
  const allowsSelection = () => !isDisabled() && manager().canSelectItem(key());
  let pointerDownType = null;
  const onPointerDown = (e) => {
    if (!allowsSelection()) {
      return;
    }
    pointerDownType = e.pointerType;
    if (e.pointerType === "mouse" && e.button === 0 && !access(props.shouldSelectOnPressUp)) {
      onSelect(e);
    }
  };
  const onPointerUp = (e) => {
    if (!allowsSelection()) {
      return;
    }
    if (e.pointerType === "mouse" && e.button === 0 && access(props.shouldSelectOnPressUp) && access(props.allowsDifferentPressOrigin)) {
      onSelect(e);
    }
  };
  const onClick = (e) => {
    if (!allowsSelection()) {
      return;
    }
    if (access(props.shouldSelectOnPressUp) && !access(props.allowsDifferentPressOrigin) || pointerDownType !== "mouse") {
      onSelect(e);
    }
  };
  const onKeyDown = (e) => {
    if (!allowsSelection() || !["Enter", " "].includes(e.key)) {
      return;
    }
    if (isNonContiguousSelectionModifier(e)) {
      manager().toggleSelection(key());
    } else {
      onSelect(e);
    }
  };
  const onMouseDown = (e) => {
    if (isDisabled()) {
      e.preventDefault();
    }
  };
  const onFocus = (e) => {
    const refEl = ref();
    if (shouldUseVirtualFocus() || isDisabled() || !refEl) {
      return;
    }
    if (e.target === refEl) {
      manager().setFocusedKey(key());
    }
  };
  const tabIndex = createMemo(() => {
    if (shouldUseVirtualFocus() || isDisabled()) {
      return void 0;
    }
    return key() === manager().focusedKey() ? 0 : -1;
  });
  const dataKey = createMemo(() => {
    return access(props.virtualized) ? void 0 : key();
  });
  createEffect(
    on(
      [
        ref,
        key,
        shouldUseVirtualFocus,
        () => manager().focusedKey(),
        () => manager().isFocused()
      ],
      ([refEl, key2, shouldUseVirtualFocus2, focusedKey, isFocused]) => {
        if (refEl && key2 === focusedKey && isFocused && !shouldUseVirtualFocus2 && document.activeElement !== refEl) {
          if (props.focus) {
            props.focus();
          } else {
            focusWithoutScrolling(refEl);
          }
        }
      }
    )
  );
  return {
    isSelected,
    isDisabled,
    allowsSelection,
    tabIndex,
    dataKey,
    onPointerDown,
    onPointerUp,
    onClick,
    onKeyDown,
    onMouseDown,
    onFocus
  };
}
var SelectionManager = class {
  collection;
  state;
  constructor(collection, state) {
    this.collection = collection;
    this.state = state;
  }
  /** The type of selection that is allowed in the collection. */
  selectionMode() {
    return this.state.selectionMode();
  }
  /** Whether the collection allows empty selection. */
  disallowEmptySelection() {
    return this.state.disallowEmptySelection();
  }
  /** The selection behavior for the collection. */
  selectionBehavior() {
    return this.state.selectionBehavior();
  }
  /** Sets the selection behavior for the collection. */
  setSelectionBehavior(selectionBehavior) {
    this.state.setSelectionBehavior(selectionBehavior);
  }
  /** Whether the collection is currently focused. */
  isFocused() {
    return this.state.isFocused();
  }
  /** Sets whether the collection is focused. */
  setFocused(isFocused) {
    this.state.setFocused(isFocused);
  }
  /** The current focused key in the collection. */
  focusedKey() {
    return this.state.focusedKey();
  }
  /** Sets the focused key. */
  setFocusedKey(key) {
    if (key == null || this.collection().getItem(key)) {
      this.state.setFocusedKey(key);
    }
  }
  /** The currently selected keys in the collection. */
  selectedKeys() {
    return this.state.selectedKeys();
  }
  /** Returns whether a key is selected. */
  isSelected(key) {
    if (this.state.selectionMode() === "none") {
      return false;
    }
    const retrievedKey = this.getKey(key);
    if (retrievedKey == null) {
      return false;
    }
    return this.state.selectedKeys().has(retrievedKey);
  }
  /** Whether the selection is empty. */
  isEmpty() {
    return this.state.selectedKeys().size === 0;
  }
  /** Whether all items in the collection are selected. */
  isSelectAll() {
    if (this.isEmpty()) {
      return false;
    }
    const selectedKeys = this.state.selectedKeys();
    return this.getAllSelectableKeys().every((k) => selectedKeys.has(k));
  }
  firstSelectedKey() {
    let first;
    for (const key of this.state.selectedKeys()) {
      const item = this.collection().getItem(key);
      const isItemBeforeFirst = item?.index != null && first?.index != null && item.index < first.index;
      if (!first || isItemBeforeFirst) {
        first = item;
      }
    }
    return first?.key;
  }
  lastSelectedKey() {
    let last;
    for (const key of this.state.selectedKeys()) {
      const item = this.collection().getItem(key);
      const isItemAfterLast = item?.index != null && last?.index != null && item.index > last.index;
      if (!last || isItemAfterLast) {
        last = item;
      }
    }
    return last?.key;
  }
  /** Extends the selection to the given key. */
  extendSelection(toKey) {
    if (this.selectionMode() === "none") {
      return;
    }
    if (this.selectionMode() === "single") {
      this.replaceSelection(toKey);
      return;
    }
    const retrievedToKey = this.getKey(toKey);
    if (retrievedToKey == null) {
      return;
    }
    const selectedKeys = this.state.selectedKeys();
    const anchorKey = selectedKeys.anchorKey || retrievedToKey;
    const selection = new Selection(selectedKeys, anchorKey, retrievedToKey);
    for (const key of this.getKeyRange(
      anchorKey,
      selectedKeys.currentKey || retrievedToKey
    )) {
      selection.delete(key);
    }
    for (const key of this.getKeyRange(retrievedToKey, anchorKey)) {
      if (this.canSelectItem(key)) {
        selection.add(key);
      }
    }
    this.state.setSelectedKeys(selection);
  }
  getKeyRange(from, to) {
    const fromItem = this.collection().getItem(from);
    const toItem = this.collection().getItem(to);
    if (fromItem && toItem) {
      if (fromItem.index != null && toItem.index != null && fromItem.index <= toItem.index) {
        return this.getKeyRangeInternal(from, to);
      }
      return this.getKeyRangeInternal(to, from);
    }
    return [];
  }
  getKeyRangeInternal(from, to) {
    const keys = [];
    let key = from;
    while (key != null) {
      const item = this.collection().getItem(key);
      if (item && item.type === "item") {
        keys.push(key);
      }
      if (key === to) {
        return keys;
      }
      key = this.collection().getKeyAfter(key);
    }
    return [];
  }
  getKey(key) {
    const item = this.collection().getItem(key);
    if (!item) {
      return key;
    }
    if (!item || item.type !== "item") {
      return null;
    }
    return item.key;
  }
  /** Toggles whether the given key is selected. */
  toggleSelection(key) {
    if (this.selectionMode() === "none") {
      return;
    }
    if (this.selectionMode() === "single" && !this.isSelected(key)) {
      this.replaceSelection(key);
      return;
    }
    const retrievedKey = this.getKey(key);
    if (retrievedKey == null) {
      return;
    }
    const keys = new Selection(this.state.selectedKeys());
    if (keys.has(retrievedKey)) {
      keys.delete(retrievedKey);
    } else if (this.canSelectItem(retrievedKey)) {
      keys.add(retrievedKey);
      keys.anchorKey = retrievedKey;
      keys.currentKey = retrievedKey;
    }
    if (this.disallowEmptySelection() && keys.size === 0) {
      return;
    }
    this.state.setSelectedKeys(keys);
  }
  /** Replaces the selection with only the given key. */
  replaceSelection(key) {
    if (this.selectionMode() === "none") {
      return;
    }
    const retrievedKey = this.getKey(key);
    if (retrievedKey == null) {
      return;
    }
    const selection = this.canSelectItem(retrievedKey) ? new Selection([retrievedKey], retrievedKey, retrievedKey) : new Selection();
    this.state.setSelectedKeys(selection);
  }
  /** Replaces the selection with the given keys. */
  setSelectedKeys(keys) {
    if (this.selectionMode() === "none") {
      return;
    }
    const selection = new Selection();
    for (const key of keys) {
      const retrievedKey = this.getKey(key);
      if (retrievedKey != null) {
        selection.add(retrievedKey);
        if (this.selectionMode() === "single") {
          break;
        }
      }
    }
    this.state.setSelectedKeys(selection);
  }
  /** Selects all items in the collection. */
  selectAll() {
    if (this.selectionMode() === "multiple") {
      this.state.setSelectedKeys(new Set(this.getAllSelectableKeys()));
    }
  }
  /**
   * Removes all keys from the selection.
   */
  clearSelection() {
    const selectedKeys = this.state.selectedKeys();
    if (!this.disallowEmptySelection() && selectedKeys.size > 0) {
      this.state.setSelectedKeys(new Selection());
    }
  }
  /**
   * Toggles between select all and an empty selection.
   */
  toggleSelectAll() {
    if (this.isSelectAll()) {
      this.clearSelection();
    } else {
      this.selectAll();
    }
  }
  select(key, e) {
    if (this.selectionMode() === "none") {
      return;
    }
    if (this.selectionMode() === "single") {
      if (this.isSelected(key) && !this.disallowEmptySelection()) {
        this.toggleSelection(key);
      } else {
        this.replaceSelection(key);
      }
    } else if (this.selectionBehavior() === "toggle" || e && e.pointerType === "touch") {
      this.toggleSelection(key);
    } else {
      this.replaceSelection(key);
    }
  }
  /** Returns whether the current selection is equal to the given selection. */
  isSelectionEqual(selection) {
    if (selection === this.state.selectedKeys()) {
      return true;
    }
    const selectedKeys = this.selectedKeys();
    if (selection.size !== selectedKeys.size) {
      return false;
    }
    for (const key of selection) {
      if (!selectedKeys.has(key)) {
        return false;
      }
    }
    for (const key of selectedKeys) {
      if (!selection.has(key)) {
        return false;
      }
    }
    return true;
  }
  canSelectItem(key) {
    if (this.state.selectionMode() === "none") {
      return false;
    }
    const item = this.collection().getItem(key);
    return item != null && !item.disabled;
  }
  isDisabled(key) {
    const item = this.collection().getItem(key);
    return !item || item.disabled;
  }
  getAllSelectableKeys() {
    const keys = [];
    const addKeys = (key) => {
      while (key != null) {
        if (this.canSelectItem(key)) {
          const item = this.collection().getItem(key);
          if (!item) {
            continue;
          }
          if (item.type === "item") {
            keys.push(key);
          }
        }
        key = this.collection().getKeyAfter(key);
      }
    };
    addKeys(this.collection().getFirstKey());
    return keys;
  }
};
var ListCollection = class {
  keyMap = /* @__PURE__ */ new Map();
  iterable;
  firstKey;
  lastKey;
  constructor(nodes) {
    this.iterable = nodes;
    for (const node of nodes) {
      this.keyMap.set(node.key, node);
    }
    if (this.keyMap.size === 0) {
      return;
    }
    let last;
    let index = 0;
    for (const [key, node] of this.keyMap) {
      if (last) {
        last.nextKey = key;
        node.prevKey = last.key;
      } else {
        this.firstKey = key;
        node.prevKey = void 0;
      }
      if (node.type === "item") {
        node.index = index++;
      }
      last = node;
      last.nextKey = void 0;
    }
    this.lastKey = last.key;
  }
  *[Symbol.iterator]() {
    yield* this.iterable;
  }
  getSize() {
    return this.keyMap.size;
  }
  getKeys() {
    return this.keyMap.keys();
  }
  getKeyBefore(key) {
    return this.keyMap.get(key)?.prevKey;
  }
  getKeyAfter(key) {
    return this.keyMap.get(key)?.nextKey;
  }
  getFirstKey() {
    return this.firstKey;
  }
  getLastKey() {
    return this.lastKey;
  }
  getItem(key) {
    return this.keyMap.get(key);
  }
  at(idx) {
    const keys = [...this.getKeys()];
    return this.getItem(keys[idx]);
  }
};
function createListState(props) {
  const selectionState = createMultipleSelectionState(props);
  const factory = (nodes) => {
    return props.filter ? new ListCollection(props.filter(nodes)) : new ListCollection(nodes);
  };
  const collection = createCollection(
    {
      dataSource: () => access(props.dataSource),
      getKey: () => access(props.getKey),
      getTextValue: () => access(props.getTextValue),
      getDisabled: () => access(props.getDisabled),
      getSectionChildren: () => access(props.getSectionChildren),
      factory
    },
    [() => props.filter]
  );
  const selectionManager = new SelectionManager(collection, selectionState);
  createComputed(() => {
    const focusedKey = selectionState.focusedKey();
    if (focusedKey != null && !collection().getItem(focusedKey)) {
      selectionState.setFocusedKey(void 0);
    }
  });
  return {
    collection,
    selectionManager: () => selectionManager
  };
}
var ListKeyboardDelegate = class {
  collection;
  ref;
  collator;
  constructor(collection, ref, collator) {
    this.collection = collection;
    this.ref = ref;
    this.collator = collator;
  }
  getKeyBelow(key) {
    let keyAfter = this.collection().getKeyAfter(key);
    while (keyAfter != null) {
      const item = this.collection().getItem(keyAfter);
      if (item && item.type === "item" && !item.disabled) {
        return keyAfter;
      }
      keyAfter = this.collection().getKeyAfter(keyAfter);
    }
  }
  getKeyAbove(key) {
    let keyBefore = this.collection().getKeyBefore(key);
    while (keyBefore != null) {
      const item = this.collection().getItem(keyBefore);
      if (item && item.type === "item" && !item.disabled) {
        return keyBefore;
      }
      keyBefore = this.collection().getKeyBefore(keyBefore);
    }
  }
  getFirstKey() {
    let key = this.collection().getFirstKey();
    while (key != null) {
      const item = this.collection().getItem(key);
      if (item && item.type === "item" && !item.disabled) {
        return key;
      }
      key = this.collection().getKeyAfter(key);
    }
  }
  getLastKey() {
    let key = this.collection().getLastKey();
    while (key != null) {
      const item = this.collection().getItem(key);
      if (item && item.type === "item" && !item.disabled) {
        return key;
      }
      key = this.collection().getKeyBefore(key);
    }
  }
  getItem(key) {
    return this.ref?.()?.querySelector(`[data-key="${key}"]`) ?? null;
  }
  // TODO: not working correctly
  getKeyPageAbove(key) {
    const menu = this.ref?.();
    let item = this.getItem(key);
    if (!menu || !item) {
      return;
    }
    const pageY = Math.max(
      0,
      item.offsetTop + item.offsetHeight - menu.offsetHeight
    );
    let keyAbove = key;
    while (keyAbove && item && item.offsetTop > pageY) {
      keyAbove = this.getKeyAbove(keyAbove);
      item = keyAbove != null ? this.getItem(keyAbove) : null;
    }
    return keyAbove;
  }
  // TODO: not working correctly
  getKeyPageBelow(key) {
    const menu = this.ref?.();
    let item = this.getItem(key);
    if (!menu || !item) {
      return;
    }
    const pageY = Math.min(
      menu.scrollHeight,
      item.offsetTop - item.offsetHeight + menu.offsetHeight
    );
    let keyBelow = key;
    while (keyBelow && item && item.offsetTop < pageY) {
      keyBelow = this.getKeyBelow(keyBelow);
      item = keyBelow != null ? this.getItem(keyBelow) : null;
    }
    return keyBelow;
  }
  getKeyForSearch(search, fromKey) {
    const collator = this.collator?.();
    if (!collator) {
      return;
    }
    let key = fromKey != null ? this.getKeyBelow(fromKey) : this.getFirstKey();
    while (key != null) {
      const item = this.collection().getItem(key);
      if (item) {
        const substring = item.textValue.slice(0, search.length);
        if (item.textValue && collator.compare(substring, search) === 0) {
          return key;
        }
      }
      key = this.getKeyBelow(key);
    }
  }
};
function createSelectableList(props, ref, scrollRef) {
  const collator = createCollator({ usage: "search", sensitivity: "base" });
  const delegate = createMemo(() => {
    const keyboardDelegate = access(props.keyboardDelegate);
    if (keyboardDelegate) {
      return keyboardDelegate;
    }
    return new ListKeyboardDelegate(props.collection, ref, collator);
  });
  return createSelectableCollection(
    {
      selectionManager: () => access(props.selectionManager),
      keyboardDelegate: delegate,
      autoFocus: () => access(props.autoFocus),
      deferAutoFocus: () => access(props.deferAutoFocus),
      shouldFocusWrap: () => access(props.shouldFocusWrap),
      disallowEmptySelection: () => access(props.disallowEmptySelection),
      selectOnFocus: () => access(props.selectOnFocus),
      disallowTypeAhead: () => access(props.disallowTypeAhead),
      shouldUseVirtualFocus: () => access(props.shouldUseVirtualFocus),
      allowsTabNavigation: () => access(props.allowsTabNavigation),
      isVirtualized: () => access(props.isVirtualized),
      scrollToKey: (key) => access(props.scrollToKey)?.(key),
      orientation: () => access(props.orientation)
    },
    ref,
    scrollRef
  );
}
var DomCollectionContext = createContext();
function useOptionalDomCollectionContext() {
  return useContext(DomCollectionContext);
}
function useDomCollectionContext() {
  const context = useOptionalDomCollectionContext();
  if (context === void 0) {
    throw new Error(
      "[kobalte]: `useDomCollectionContext` must be used within a `DomCollectionProvider` component"
    );
  }
  return context;
}
function isElementPreceding(a, b) {
  return Boolean(
    b.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_PRECEDING
  );
}
function findDOMIndex(items, item) {
  const itemEl = item.ref();
  if (!itemEl) {
    return -1;
  }
  let length = items.length;
  if (!length) {
    return -1;
  }
  while (length--) {
    const currentItemEl = items[length]?.ref();
    if (!currentItemEl) {
      continue;
    }
    if (isElementPreceding(currentItemEl, itemEl)) {
      return length + 1;
    }
  }
  return 0;
}
function sortBasedOnDOMPosition(items) {
  const pairs = items.map((item, index) => [index, item]);
  let isOrderDifferent = false;
  pairs.sort(([indexA, a], [indexB, b]) => {
    const elementA = a.ref();
    const elementB = b.ref();
    if (elementA === elementB) {
      return 0;
    }
    if (!elementA || !elementB) {
      return 0;
    }
    if (isElementPreceding(elementA, elementB)) {
      if (indexA > indexB) {
        isOrderDifferent = true;
      }
      return -1;
    }
    if (indexA < indexB) {
      isOrderDifferent = true;
    }
    return 1;
  });
  if (isOrderDifferent) {
    return pairs.map(([_, item]) => item);
  }
  return items;
}
function setItemsBasedOnDOMPosition(items, setItems) {
  const sortedItems = sortBasedOnDOMPosition(items);
  if (items !== sortedItems) {
    setItems(sortedItems);
  }
}
function getCommonParent(items) {
  const firstItem = items[0];
  const lastItemEl = items[items.length - 1]?.ref();
  let parentEl = firstItem?.ref()?.parentElement;
  while (parentEl) {
    if (lastItemEl && parentEl.contains(lastItemEl)) {
      return parentEl;
    }
    parentEl = parentEl.parentElement;
  }
  return getDocument(parentEl).body;
}
function createTimeoutObserver(items, setItems) {
  createEffect(() => {
    const timeout = setTimeout(() => {
      setItemsBasedOnDOMPosition(items(), setItems);
    });
    onCleanup(() => clearTimeout(timeout));
  });
}
function createSortBasedOnDOMPosition(items, setItems) {
  if (typeof IntersectionObserver !== "function") {
    createTimeoutObserver(items, setItems);
    return;
  }
  let previousItems = [];
  createEffect(() => {
    const callback = () => {
      const hasPreviousItems = !!previousItems.length;
      previousItems = items();
      if (!hasPreviousItems) {
        return;
      }
      setItemsBasedOnDOMPosition(items(), setItems);
    };
    const root = getCommonParent(items());
    const observer = new IntersectionObserver(callback, { root });
    for (const item of items()) {
      const itemEl = item.ref();
      if (itemEl) {
        observer.observe(itemEl);
      }
    }
    onCleanup(() => observer.disconnect());
  });
}
function createDomCollection(props = {}) {
  const [items, setItems] = createControllableArraySignal({
    value: () => access(props.items),
    onChange: (value) => props.onItemsChange?.(value)
  });
  createSortBasedOnDOMPosition(items, setItems);
  const registerItem = (item) => {
    setItems((prevItems) => {
      const index = findDOMIndex(prevItems, item);
      return addItemToArray(prevItems, item, index);
    });
    return () => {
      setItems((prevItems) => {
        const nextItems = prevItems.filter(
          (prevItem) => prevItem.ref() !== item.ref()
        );
        if (prevItems.length === nextItems.length) {
          return prevItems;
        }
        return nextItems;
      });
    };
  };
  const DomCollectionProvider = (props2) => {
    return createComponent$1(DomCollectionContext.Provider, {
      value: { registerItem },
      get children() {
        return props2.children;
      }
    });
  };
  return { DomCollectionProvider };
}
function createDomCollectionItem(props) {
  const context = useDomCollectionContext();
  const mergedProps = mergeDefaultProps({ shouldRegisterItem: true }, props);
  createEffect(() => {
    if (!mergedProps.shouldRegisterItem) {
      return;
    }
    const unregister = context.registerItem(mergedProps.getItem());
    onCleanup(unregister);
  });
}
var MenubarContext = createContext();
function useOptionalMenubarContext() {
  return useContext(MenubarContext);
}
function useMenubarContext() {
  const context = useOptionalMenubarContext();
  if (context === void 0) {
    throw new Error("[kobalte]: `useMenubarContext` must be used within a `Menubar` component");
  }
  return context;
}
var NavigationMenuContext = createContext();
function useOptionalNavigationMenuContext() {
  return useContext(NavigationMenuContext);
}
function useNavigationMenuContext() {
  const context = useOptionalNavigationMenuContext();
  if (context === void 0) {
    throw new Error("[kobalte]: `useNavigationMenuContext` must be used within a `NavigationMenu` component");
  }
  return context;
}
var MenuContext = createContext();
function useOptionalMenuContext() {
  return useContext(MenuContext);
}
function useMenuContext() {
  const context = useOptionalMenuContext();
  if (context === void 0) {
    throw new Error("[kobalte]: `useMenuContext` must be used within a `Menu` component");
  }
  return context;
}
var MenuRootContext = createContext();
function useMenuRootContext() {
  const context = useContext(MenuRootContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useMenuRootContext` must be used within a `MenuRoot` component");
  }
  return context;
}
function getPointerGraceArea(placement, event, contentEl) {
  const basePlacement = placement.split("-")[0];
  const contentRect = contentEl.getBoundingClientRect();
  const polygon = [];
  const pointerX = event.clientX;
  const pointerY = event.clientY;
  switch (basePlacement) {
    case "top":
      polygon.push([pointerX, pointerY + 5]);
      polygon.push([contentRect.left, contentRect.bottom]);
      polygon.push([contentRect.left, contentRect.top]);
      polygon.push([contentRect.right, contentRect.top]);
      polygon.push([contentRect.right, contentRect.bottom]);
      break;
    case "right":
      polygon.push([pointerX - 5, pointerY]);
      polygon.push([contentRect.left, contentRect.top]);
      polygon.push([contentRect.right, contentRect.top]);
      polygon.push([contentRect.right, contentRect.bottom]);
      polygon.push([contentRect.left, contentRect.bottom]);
      break;
    case "bottom":
      polygon.push([pointerX, pointerY - 5]);
      polygon.push([contentRect.right, contentRect.top]);
      polygon.push([contentRect.right, contentRect.bottom]);
      polygon.push([contentRect.left, contentRect.bottom]);
      polygon.push([contentRect.left, contentRect.top]);
      break;
    case "left":
      polygon.push([pointerX + 5, pointerY]);
      polygon.push([contentRect.right, contentRect.bottom]);
      polygon.push([contentRect.left, contentRect.bottom]);
      polygon.push([contentRect.left, contentRect.top]);
      polygon.push([contentRect.right, contentRect.top]);
      break;
  }
  return polygon;
}
function isPointerInGraceArea(event, area) {
  if (!area) {
    return false;
  }
  return isPointInPolygon([event.clientX, event.clientY], area);
}
function Menu(props) {
  const rootContext = useMenuRootContext();
  const parentDomCollectionContext = useOptionalDomCollectionContext();
  const parentMenuContext = useOptionalMenuContext();
  const optionalMenubarContext = useOptionalMenubarContext();
  const optionalNavigationMenuContext = useOptionalNavigationMenuContext();
  const mergedProps = mergeDefaultProps({
    placement: rootContext.orientation() === "horizontal" ? "bottom-start" : "right-start"
  }, props);
  const [local, others] = splitProps(mergedProps, ["open", "defaultOpen", "onOpenChange"]);
  let pointerGraceTimeoutId = 0;
  let pointerGraceIntent = null;
  let pointerDir = "right";
  const [triggerId, setTriggerId] = createSignal();
  const [contentId, setContentId] = createSignal();
  const [triggerRef, setTriggerRef] = createSignal();
  const [contentRef, setContentRef] = createSignal();
  const [focusStrategy, setFocusStrategy] = createSignal(true);
  const [currentPlacement, setCurrentPlacement] = createSignal(others.placement);
  const [nestedMenus, setNestedMenus] = createSignal([]);
  const [items, setItems] = createSignal([]);
  const {
    DomCollectionProvider
  } = createDomCollection({
    items,
    onItemsChange: setItems
  });
  const disclosureState = createDisclosureState({
    open: () => local.open,
    defaultOpen: () => local.defaultOpen,
    onOpenChange: (isOpen) => local.onOpenChange?.(isOpen)
  });
  const {
    present: contentPresent
  } = index_default2({
    show: () => rootContext.forceMount() || disclosureState.isOpen(),
    element: () => contentRef() ?? null
  });
  const listState = createListState({
    selectionMode: "none",
    dataSource: items
  });
  const open = (focusStrategy2) => {
    setFocusStrategy(focusStrategy2);
    disclosureState.open();
  };
  const close = (recursively = false) => {
    disclosureState.close();
    if (recursively && parentMenuContext) {
      parentMenuContext.close(true);
    }
  };
  const toggle = (focusStrategy2) => {
    setFocusStrategy(focusStrategy2);
    disclosureState.toggle();
  };
  const _focusContent = () => {
    const content = contentRef();
    if (content) {
      focusWithoutScrolling(content);
      listState.selectionManager().setFocused(true);
      listState.selectionManager().setFocusedKey(void 0);
    }
  };
  const focusContent = () => {
    if (optionalNavigationMenuContext != null)
      setTimeout(() => _focusContent());
    else
      _focusContent();
  };
  const registerNestedMenu = (element) => {
    setNestedMenus((prev) => [...prev, element]);
    const parentUnregister = parentMenuContext?.registerNestedMenu(element);
    return () => {
      setNestedMenus((prev) => removeItemFromArray(prev, element));
      parentUnregister?.();
    };
  };
  const isPointerMovingToSubmenu = (e) => {
    const isMovingTowards = pointerDir === pointerGraceIntent?.side;
    return isMovingTowards && isPointerInGraceArea(e, pointerGraceIntent?.area);
  };
  const onItemEnter = (e) => {
    if (isPointerMovingToSubmenu(e)) {
      e.preventDefault();
    }
  };
  const onItemLeave = (e) => {
    if (isPointerMovingToSubmenu(e)) {
      return;
    }
    focusContent();
  };
  const onTriggerLeave = (e) => {
    if (isPointerMovingToSubmenu(e)) {
      e.preventDefault();
    }
  };
  createHideOutside({
    isDisabled: () => {
      return !(parentMenuContext == null && disclosureState.isOpen() && rootContext.isModal());
    },
    targets: () => [contentRef(), ...nestedMenus()].filter(Boolean)
  });
  createEffect(() => {
    const contentEl = contentRef();
    if (!contentEl || !parentMenuContext) {
      return;
    }
    const parentUnregister = parentMenuContext.registerNestedMenu(contentEl);
    onCleanup(() => {
      parentUnregister();
    });
  });
  createEffect(() => {
    if (parentMenuContext !== void 0)
      return;
    optionalMenubarContext?.registerMenu(rootContext.value(), [contentRef(), ...nestedMenus()]);
  });
  createEffect(() => {
    if (parentMenuContext !== void 0 || optionalMenubarContext === void 0)
      return;
    if (optionalMenubarContext.value() === rootContext.value()) {
      triggerRef()?.focus();
      if (optionalMenubarContext.autoFocusMenu())
        open(true);
    } else
      close();
  });
  createEffect(() => {
    if (parentMenuContext !== void 0 || optionalMenubarContext === void 0)
      return;
    if (disclosureState.isOpen())
      optionalMenubarContext.setValue(rootContext.value());
  });
  onCleanup(() => {
    if (parentMenuContext !== void 0)
      return;
    optionalMenubarContext?.unregisterMenu(rootContext.value());
  });
  const dataset = createMemo(() => ({
    "data-expanded": disclosureState.isOpen() ? "" : void 0,
    "data-closed": !disclosureState.isOpen() ? "" : void 0
  }));
  const context = {
    dataset,
    isOpen: disclosureState.isOpen,
    contentPresent,
    nestedMenus,
    currentPlacement,
    pointerGraceTimeoutId: () => pointerGraceTimeoutId,
    autoFocus: focusStrategy,
    listState: () => listState,
    parentMenuContext: () => parentMenuContext,
    triggerRef,
    contentRef,
    triggerId,
    contentId,
    setTriggerRef,
    setContentRef,
    open,
    close,
    toggle,
    focusContent,
    onItemEnter,
    onItemLeave,
    onTriggerLeave,
    setPointerDir: (dir) => pointerDir = dir,
    setPointerGraceTimeoutId: (id) => pointerGraceTimeoutId = id,
    setPointerGraceIntent: (intent) => pointerGraceIntent = intent,
    registerNestedMenu,
    registerItemToParentDomCollection: parentDomCollectionContext?.registerItem,
    registerTriggerId: createRegisterId(setTriggerId),
    registerContentId: createRegisterId(setContentId)
  };
  return createComponent(DomCollectionProvider, {
    get children() {
      return createComponent(MenuContext.Provider, {
        value: context,
        get children() {
          return createComponent(Show, {
            when: optionalNavigationMenuContext === void 0,
            get fallback() {
              return others.children;
            },
            get children() {
              return createComponent(Popper, mergeProps({
                anchorRef: triggerRef,
                contentRef,
                onCurrentPlacementChange: setCurrentPlacement
              }, others));
            }
          });
        }
      });
    }
  });
}
var MenuItemContext = createContext();
function useMenuItemContext() {
  const context = useContext(MenuItemContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useMenuItemContext` must be used within a `Menu.Item` component");
  }
  return context;
}
function MenuItemBase(props) {
  let ref;
  const rootContext = useMenuRootContext();
  const menuContext = useMenuContext();
  const mergedProps = mergeDefaultProps({
    id: rootContext.generateId(`item-${createUniqueId()}`)
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "textValue", "disabled", "closeOnSelect", "checked", "indeterminate", "onSelect", "onPointerMove", "onPointerLeave", "onPointerDown", "onPointerUp", "onClick", "onKeyDown", "onMouseDown", "onFocus"]);
  const [labelId, setLabelId] = createSignal();
  const [descriptionId, setDescriptionId] = createSignal();
  const [labelRef, setLabelRef] = createSignal();
  const selectionManager = () => menuContext.listState().selectionManager();
  const key = () => others.id;
  const isHighlighted = () => selectionManager().focusedKey() === key();
  const onSelect = () => {
    local.onSelect?.();
    if (local.closeOnSelect) {
      setTimeout(
        () => {
          menuContext.close(true);
        },
        // Fix #446
        // Requires a delay for NavigationMenu to work on mobile.
        1
      );
    }
  };
  createDomCollectionItem({
    getItem: () => ({
      ref: () => ref,
      type: "item",
      key: key(),
      textValue: local.textValue ?? labelRef()?.textContent ?? ref?.textContent ?? "",
      disabled: local.disabled ?? false
    })
  });
  const selectableItem = createSelectableItem({
    key,
    selectionManager,
    shouldSelectOnPressUp: true,
    allowsDifferentPressOrigin: true,
    disabled: () => local.disabled
  }, () => ref);
  const onPointerMove = (e) => {
    callHandler(e, local.onPointerMove);
    if (e.pointerType !== "mouse") {
      return;
    }
    if (local.disabled) {
      menuContext.onItemLeave(e);
    } else {
      menuContext.onItemEnter(e);
      if (!e.defaultPrevented) {
        focusWithoutScrolling(e.currentTarget);
        menuContext.listState().selectionManager().setFocused(true);
        menuContext.listState().selectionManager().setFocusedKey(key());
      }
    }
  };
  const onPointerLeave = (e) => {
    callHandler(e, local.onPointerLeave);
    if (e.pointerType !== "mouse") {
      return;
    }
    menuContext.onItemLeave(e);
  };
  const onPointerUp = (e) => {
    callHandler(e, local.onPointerUp);
    if (!local.disabled && e.button === 0) {
      onSelect();
    }
  };
  const onKeyDown = (e) => {
    callHandler(e, local.onKeyDown);
    if (e.repeat) {
      return;
    }
    if (local.disabled) {
      return;
    }
    switch (e.key) {
      case "Enter":
      case " ":
        onSelect();
        break;
    }
  };
  const ariaChecked = createMemo(() => {
    if (local.indeterminate) {
      return "mixed";
    }
    if (local.checked == null) {
      return void 0;
    }
    return local.checked;
  });
  const dataset = createMemo(() => ({
    "data-indeterminate": local.indeterminate ? "" : void 0,
    "data-checked": local.checked && !local.indeterminate ? "" : void 0,
    "data-disabled": local.disabled ? "" : void 0,
    "data-highlighted": isHighlighted() ? "" : void 0
  }));
  const context = {
    isChecked: () => local.checked,
    dataset,
    setLabelRef,
    generateId: createGenerateId(() => others.id),
    registerLabel: createRegisterId(setLabelId),
    registerDescription: createRegisterId(setDescriptionId)
  };
  return createComponent(MenuItemContext.Provider, {
    value: context,
    get children() {
      return createComponent(Polymorphic, mergeProps({
        as: "div",
        ref(r$) {
          const _ref$ = mergeRefs((el) => ref = el, local.ref);
          typeof _ref$ === "function" && _ref$(r$);
        },
        get tabIndex() {
          return selectableItem.tabIndex();
        },
        get ["aria-checked"]() {
          return ariaChecked();
        },
        get ["aria-disabled"]() {
          return local.disabled;
        },
        get ["aria-labelledby"]() {
          return labelId();
        },
        get ["aria-describedby"]() {
          return descriptionId();
        },
        get ["data-key"]() {
          return selectableItem.dataKey();
        },
        get onPointerDown() {
          return composeEventHandlers([local.onPointerDown, selectableItem.onPointerDown]);
        },
        get onPointerUp() {
          return composeEventHandlers([onPointerUp, selectableItem.onPointerUp]);
        },
        get onClick() {
          return composeEventHandlers([local.onClick, selectableItem.onClick]);
        },
        get onKeyDown() {
          return composeEventHandlers([onKeyDown, selectableItem.onKeyDown]);
        },
        get onMouseDown() {
          return composeEventHandlers([local.onMouseDown, selectableItem.onMouseDown]);
        },
        get onFocus() {
          return composeEventHandlers([local.onFocus, selectableItem.onFocus]);
        },
        onPointerMove,
        onPointerLeave
      }, dataset, others));
    }
  });
}
function MenuCheckboxItem(props) {
  const mergedProps = mergeDefaultProps({
    closeOnSelect: false
  }, props);
  const [local, others] = splitProps(mergedProps, ["checked", "defaultChecked", "onChange", "onSelect"]);
  const state = createToggleState({
    isSelected: () => local.checked,
    defaultIsSelected: () => local.defaultChecked,
    onSelectedChange: (checked) => local.onChange?.(checked),
    isDisabled: () => others.disabled
  });
  const onSelect = () => {
    local.onSelect?.();
    state.toggle();
  };
  return createComponent(MenuItemBase, mergeProps({
    role: "menuitemcheckbox",
    get checked() {
      return state.isSelected();
    },
    onSelect
  }, others));
}
var MENUBAR_KEYS = {
  next: (dir, orientation) => dir === "ltr" ? orientation === "horizontal" ? "ArrowRight" : "ArrowDown" : orientation === "horizontal" ? "ArrowLeft" : "ArrowUp",
  previous: (dir, orientation) => MENUBAR_KEYS.next(dir === "ltr" ? "rtl" : "ltr", orientation)
};
var MENU_KEYS = {
  first: (orientation) => orientation === "horizontal" ? "ArrowDown" : "ArrowRight",
  last: (orientation) => orientation === "horizontal" ? "ArrowUp" : "ArrowLeft"
};
function MenuTrigger(props) {
  const rootContext = useMenuRootContext();
  const context = useMenuContext();
  const optionalMenubarContext = useOptionalMenubarContext();
  const {
    direction
  } = useLocale();
  const mergedProps = mergeDefaultProps({
    id: rootContext.generateId("trigger")
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "id", "disabled", "onPointerDown", "onClick", "onKeyDown", "onMouseOver", "onFocus"]);
  let key = () => rootContext.value();
  if (optionalMenubarContext !== void 0) {
    key = () => rootContext.value() ?? local.id;
    if (optionalMenubarContext.lastValue() === void 0)
      optionalMenubarContext.setLastValue(key);
  }
  const tagName = createTagName(() => context.triggerRef(), () => "button");
  const isNativeLink = createMemo(() => {
    return tagName() === "a" && context.triggerRef()?.getAttribute("href") != null;
  });
  createEffect(on(() => optionalMenubarContext?.value(), (value) => {
    if (!isNativeLink())
      return;
    if (value === key())
      context.triggerRef()?.focus();
  }));
  const handleClick = () => {
    if (optionalMenubarContext !== void 0) {
      if (!context.isOpen()) {
        if (!optionalMenubarContext.autoFocusMenu()) {
          optionalMenubarContext.setAutoFocusMenu(true);
        }
        context.open(false);
      } else {
        if (optionalMenubarContext.value() === key())
          optionalMenubarContext.closeMenu();
      }
    } else
      context.toggle(true);
  };
  const onPointerDown = (e) => {
    callHandler(e, local.onPointerDown);
    e.currentTarget.dataset.pointerType = e.pointerType;
    if (!local.disabled && e.pointerType !== "touch" && e.button === 0) {
      handleClick();
    }
  };
  const onClick = (e) => {
    callHandler(e, local.onClick);
    if (!local.disabled) {
      if (e.currentTarget.dataset.pointerType === "touch")
        handleClick();
    }
  };
  const onKeyDown = (e) => {
    callHandler(e, local.onKeyDown);
    if (local.disabled) {
      return;
    }
    if (isNativeLink()) {
      switch (e.key) {
        case "Enter":
        case " ":
          return;
      }
    }
    switch (e.key) {
      case "Enter":
      case " ":
      case MENU_KEYS.first(rootContext.orientation()):
        e.stopPropagation();
        e.preventDefault();
        scrollIntoViewport(e.currentTarget);
        context.open("first");
        optionalMenubarContext?.setAutoFocusMenu(true);
        optionalMenubarContext?.setValue(key);
        break;
      case MENU_KEYS.last(rootContext.orientation()):
        e.stopPropagation();
        e.preventDefault();
        context.open("last");
        break;
      case MENUBAR_KEYS.next(direction(), rootContext.orientation()):
        if (optionalMenubarContext === void 0)
          break;
        e.stopPropagation();
        e.preventDefault();
        optionalMenubarContext.nextMenu();
        break;
      case MENUBAR_KEYS.previous(direction(), rootContext.orientation()):
        if (optionalMenubarContext === void 0)
          break;
        e.stopPropagation();
        e.preventDefault();
        optionalMenubarContext.previousMenu();
        break;
    }
  };
  const onMouseOver = (e) => {
    callHandler(e, local.onMouseOver);
    if (context.triggerRef()?.dataset.pointerType === "touch")
      return;
    if (!local.disabled && optionalMenubarContext !== void 0 && optionalMenubarContext.value() !== void 0) {
      optionalMenubarContext.setValue(key);
    }
  };
  const onFocus = (e) => {
    callHandler(e, local.onFocus);
    if (optionalMenubarContext !== void 0 && e.currentTarget.dataset.pointerType !== "touch")
      optionalMenubarContext.setValue(key);
  };
  createEffect(() => onCleanup(context.registerTriggerId(local.id)));
  return createComponent(ButtonRoot, mergeProps({
    ref(r$) {
      const _ref$ = mergeRefs(context.setTriggerRef, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get ["data-kb-menu-value-trigger"]() {
      return rootContext.value();
    },
    get id() {
      return local.id;
    },
    get disabled() {
      return local.disabled;
    },
    "aria-haspopup": "true",
    get ["aria-expanded"]() {
      return context.isOpen();
    },
    get ["aria-controls"]() {
      return memo(() => !!context.isOpen())() ? context.contentId() : void 0;
    },
    get ["data-highlighted"]() {
      return key() !== void 0 && optionalMenubarContext?.value() === key() ? true : void 0;
    },
    get tabIndex() {
      return optionalMenubarContext !== void 0 ? optionalMenubarContext.value() === key() || optionalMenubarContext.lastValue() === key() ? 0 : -1 : void 0;
    },
    onPointerDown,
    onMouseOver,
    onClick,
    onKeyDown,
    onFocus,
    role: optionalMenubarContext !== void 0 ? "menuitem" : void 0
  }, () => context.dataset(), others));
}
function MenuContentBase(props) {
  let ref;
  const rootContext = useMenuRootContext();
  const context = useMenuContext();
  const optionalMenubarContext = useOptionalMenubarContext();
  const optionalNavigationMenuContext = useOptionalNavigationMenuContext();
  const {
    direction
  } = useLocale();
  const mergedProps = mergeDefaultProps({
    id: rootContext.generateId(`content-${createUniqueId()}`)
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "id", "style", "onOpenAutoFocus", "onCloseAutoFocus", "onEscapeKeyDown", "onFocusOutside", "onPointerEnter", "onPointerMove", "onKeyDown", "onMouseDown", "onFocusIn", "onFocusOut"]);
  let lastPointerX = 0;
  const isRootModalContent = () => {
    return context.parentMenuContext() == null && optionalMenubarContext === void 0 && rootContext.isModal();
  };
  const selectableList = createSelectableList({
    selectionManager: context.listState().selectionManager,
    collection: context.listState().collection,
    autoFocus: context.autoFocus,
    deferAutoFocus: true,
    // ensure all menu items are mounted and collection is not empty before trying to autofocus.
    shouldFocusWrap: true,
    disallowTypeAhead: () => !context.listState().selectionManager().isFocused(),
    orientation: () => rootContext.orientation() === "horizontal" ? "vertical" : "horizontal"
  }, () => ref);
  createFocusScope({
    trapFocus: () => isRootModalContent() && context.isOpen(),
    onMountAutoFocus: (event) => {
      if (optionalMenubarContext === void 0)
        local.onOpenAutoFocus?.(event);
    },
    onUnmountAutoFocus: local.onCloseAutoFocus
  }, () => ref);
  const onKeyDown = (e) => {
    if (!contains(e.currentTarget, e.target)) {
      return;
    }
    if (e.key === "Tab" && context.isOpen()) {
      e.preventDefault();
    }
    if (optionalMenubarContext !== void 0) {
      if (e.currentTarget.getAttribute("aria-haspopup") !== "true")
        switch (e.key) {
          case MENUBAR_KEYS.next(direction(), rootContext.orientation()):
            e.stopPropagation();
            e.preventDefault();
            context.close(true);
            optionalMenubarContext.setAutoFocusMenu(true);
            optionalMenubarContext.nextMenu();
            break;
          case MENUBAR_KEYS.previous(direction(), rootContext.orientation()):
            if (e.currentTarget.hasAttribute("data-closed"))
              break;
            e.stopPropagation();
            e.preventDefault();
            context.close(true);
            optionalMenubarContext.setAutoFocusMenu(true);
            optionalMenubarContext.previousMenu();
            break;
        }
    }
  };
  const onEscapeKeyDown = (e) => {
    local.onEscapeKeyDown?.(e);
    optionalMenubarContext?.setAutoFocusMenu(false);
    context.close(true);
  };
  const onFocusOutside = (e) => {
    local.onFocusOutside?.(e);
    if (rootContext.isModal()) {
      e.preventDefault();
    }
  };
  const onPointerEnter = (e) => {
    callHandler(e, local.onPointerEnter);
    if (!context.isOpen()) {
      return;
    }
    context.parentMenuContext()?.listState().selectionManager().setFocused(false);
    context.parentMenuContext()?.listState().selectionManager().setFocusedKey(void 0);
  };
  const onPointerMove = (e) => {
    callHandler(e, local.onPointerMove);
    if (e.pointerType !== "mouse") {
      return;
    }
    const target = e.target;
    const pointerXHasChanged = lastPointerX !== e.clientX;
    if (contains(e.currentTarget, target) && pointerXHasChanged) {
      context.setPointerDir(e.clientX > lastPointerX ? "right" : "left");
      lastPointerX = e.clientX;
    }
  };
  createEffect(() => onCleanup(context.registerContentId(local.id)));
  onCleanup(() => context.setContentRef(void 0));
  const commonAttributes = {
    ref: mergeRefs((el) => {
      context.setContentRef(el);
      ref = el;
    }, local.ref),
    role: "menu",
    get id() {
      return local.id;
    },
    get tabIndex() {
      return selectableList.tabIndex();
    },
    get "aria-labelledby"() {
      return context.triggerId();
    },
    onKeyDown: composeEventHandlers([local.onKeyDown, selectableList.onKeyDown, onKeyDown]),
    onMouseDown: composeEventHandlers([local.onMouseDown, selectableList.onMouseDown]),
    onFocusIn: composeEventHandlers([local.onFocusIn, selectableList.onFocusIn]),
    onFocusOut: composeEventHandlers([local.onFocusOut, selectableList.onFocusOut]),
    onPointerEnter,
    onPointerMove,
    get "data-orientation"() {
      return rootContext.orientation();
    }
  };
  return createComponent(Show, {
    get when() {
      return context.contentPresent();
    },
    get children() {
      return createComponent(Show, {
        get when() {
          return optionalNavigationMenuContext === void 0 || context.parentMenuContext() != null;
        },
        get fallback() {
          return createComponent(Polymorphic, mergeProps({
            as: "div"
          }, () => context.dataset(), commonAttributes, others));
        },
        get children() {
          return createComponent(Popper.Positioner, {
            get children() {
              return createComponent(DismissableLayer, mergeProps({
                get disableOutsidePointerEvents() {
                  return memo(() => !!isRootModalContent())() && context.isOpen();
                },
                get excludedElements() {
                  return [context.triggerRef];
                },
                bypassTopMostLayerCheck: true,
                get style() {
                  return combineStyle({
                    "--kb-menu-content-transform-origin": "var(--kb-popper-content-transform-origin)",
                    position: "relative"
                  }, local.style);
                },
                onEscapeKeyDown,
                onFocusOutside,
                get onDismiss() {
                  return context.close;
                }
              }, () => context.dataset(), commonAttributes, others));
            }
          });
        }
      });
    }
  });
}
function MenuContent(props) {
  let ref;
  const rootContext = useMenuRootContext();
  const context = useMenuContext();
  const [local, others] = splitProps(props, ["ref"]);
  index_default({
    element: () => ref ?? null,
    enabled: () => context.contentPresent() && rootContext.preventScroll()
  });
  return createComponent(MenuContentBase, mergeProps({
    ref(r$) {
      const _ref$ = mergeRefs((el) => {
        ref = el;
      }, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    }
  }, others));
}
var MenuGroupContext = createContext();
function useMenuGroupContext() {
  const context = useContext(MenuGroupContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useMenuGroupContext` must be used within a `Menu.Group` component");
  }
  return context;
}
function MenuGroup(props) {
  const rootContext = useMenuRootContext();
  const mergedProps = mergeDefaultProps({
    id: rootContext.generateId(`group-${createUniqueId()}`)
  }, props);
  const [labelId, setLabelId] = createSignal();
  const context = {
    generateId: createGenerateId(() => mergedProps.id),
    registerLabelId: createRegisterId(setLabelId)
  };
  return createComponent(MenuGroupContext.Provider, {
    value: context,
    get children() {
      return createComponent(Polymorphic, mergeProps({
        as: "div",
        role: "group",
        get ["aria-labelledby"]() {
          return labelId();
        }
      }, mergedProps));
    }
  });
}
function MenuGroupLabel(props) {
  const context = useMenuGroupContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("label")
  }, props);
  const [local, others] = splitProps(mergedProps, ["id"]);
  createEffect(() => onCleanup(context.registerLabelId(local.id)));
  return createComponent(Polymorphic, mergeProps({
    as: "span",
    get id() {
      return local.id;
    },
    "aria-hidden": "true"
  }, others));
}
function MenuIcon(props) {
  const context = useMenuContext();
  const mergedProps = mergeDefaultProps({
    children: "\u25BC"
  }, props);
  return createComponent(Polymorphic, mergeProps({
    as: "span",
    "aria-hidden": "true"
  }, () => context.dataset(), mergedProps));
}
function MenuItem(props) {
  return createComponent(MenuItemBase, mergeProps({
    role: "menuitem",
    closeOnSelect: true
  }, props));
}
function MenuItemDescription(props) {
  const context = useMenuItemContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("description")
  }, props);
  const [local, others] = splitProps(mergedProps, ["id"]);
  createEffect(() => onCleanup(context.registerDescription(local.id)));
  return createComponent(Polymorphic, mergeProps({
    as: "div",
    get id() {
      return local.id;
    }
  }, () => context.dataset(), others));
}
function MenuItemIndicator(props) {
  const context = useMenuItemContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("indicator")
  }, props);
  const [local, others] = splitProps(mergedProps, ["forceMount"]);
  return createComponent(Show, {
    get when() {
      return local.forceMount || context.isChecked();
    },
    get children() {
      return createComponent(Polymorphic, mergeProps({
        as: "div"
      }, () => context.dataset(), others));
    }
  });
}
function MenuItemLabel(props) {
  const context = useMenuItemContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("label")
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "id"]);
  createEffect(() => onCleanup(context.registerLabel(local.id)));
  return createComponent(Polymorphic, mergeProps({
    as: "div",
    ref(r$) {
      const _ref$ = mergeRefs(context.setLabelRef, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get id() {
      return local.id;
    }
  }, () => context.dataset(), others));
}
function MenuPortal(props) {
  const context = useMenuContext();
  return createComponent(Show, {
    get when() {
      return context.contentPresent();
    },
    get children() {
      return createComponent(Portal, props);
    }
  });
}
var MenuRadioGroupContext = createContext();
function useMenuRadioGroupContext() {
  const context = useContext(MenuRadioGroupContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useMenuRadioGroupContext` must be used within a `Menu.RadioGroup` component");
  }
  return context;
}
function MenuRadioGroup(props) {
  const rootContext = useMenuRootContext();
  const defaultId = rootContext.generateId(`radiogroup-${createUniqueId()}`);
  const mergedProps = mergeDefaultProps({
    id: defaultId
  }, props);
  const [local, others] = splitProps(mergedProps, ["value", "defaultValue", "onChange", "disabled"]);
  const [selected, setSelected] = createControllableSignal({
    value: () => local.value,
    defaultValue: () => local.defaultValue,
    onChange: (value) => local.onChange?.(value)
  });
  const context = {
    isDisabled: () => local.disabled,
    isSelectedValue: (value) => value === selected(),
    setSelectedValue: (value) => setSelected(value)
  };
  return createComponent(MenuRadioGroupContext.Provider, {
    value: context,
    get children() {
      return createComponent(MenuGroup, others);
    }
  });
}
function MenuRadioItem(props) {
  const context = useMenuRadioGroupContext();
  const mergedProps = mergeDefaultProps({
    closeOnSelect: false
  }, props);
  const [local, others] = splitProps(mergedProps, ["value", "onSelect"]);
  const onSelect = () => {
    local.onSelect?.();
    context.setSelectedValue(local.value);
  };
  return createComponent(MenuItemBase, mergeProps({
    role: "menuitemradio",
    get checked() {
      return context.isSelectedValue(local.value);
    },
    onSelect
  }, others));
}
function MenuRoot(props) {
  const optionalMenubarContext = useOptionalMenubarContext();
  const defaultId = `menu-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    modal: true
  }, props);
  const [local, others] = splitProps(mergedProps, ["id", "modal", "preventScroll", "forceMount", "open", "defaultOpen", "onOpenChange", "value", "orientation"]);
  const disclosureState = createDisclosureState({
    open: () => local.open,
    defaultOpen: () => local.defaultOpen,
    onOpenChange: (isOpen) => local.onOpenChange?.(isOpen)
  });
  const context = {
    isModal: () => local.modal ?? true,
    preventScroll: () => local.preventScroll ?? context.isModal(),
    forceMount: () => local.forceMount ?? false,
    generateId: createGenerateId(() => local.id),
    value: () => local.value,
    orientation: () => local.orientation ?? optionalMenubarContext?.orientation() ?? "horizontal"
  };
  return createComponent(MenuRootContext.Provider, {
    value: context,
    get children() {
      return createComponent(Menu, mergeProps({
        get open() {
          return disclosureState.isOpen();
        },
        get onOpenChange() {
          return disclosureState.setIsOpen;
        }
      }, others));
    }
  });
}
function MenuSub(props) {
  const {
    direction
  } = useLocale();
  return createComponent(Menu, mergeProps({
    get placement() {
      return direction() === "rtl" ? "left-start" : "right-start";
    },
    flip: true
  }, props));
}
var SUB_CLOSE_KEYS = {
  close: (dir, orientation) => {
    if (dir === "ltr") {
      return [orientation === "horizontal" ? "ArrowLeft" : "ArrowUp"];
    }
    return [orientation === "horizontal" ? "ArrowRight" : "ArrowDown"];
  }
};
function MenuSubContent(props) {
  const context = useMenuContext();
  const rootContext = useMenuRootContext();
  const [local, others] = splitProps(props, ["onFocusOutside", "onKeyDown"]);
  const {
    direction
  } = useLocale();
  const onOpenAutoFocus = (e) => {
    e.preventDefault();
  };
  const onCloseAutoFocus = (e) => {
    e.preventDefault();
  };
  const onFocusOutside = (e) => {
    local.onFocusOutside?.(e);
    const target = e.target;
    if (!contains(context.triggerRef(), target)) {
      context.close();
    }
  };
  const onKeyDown = (e) => {
    callHandler(e, local.onKeyDown);
    const isKeyDownInside = contains(e.currentTarget, e.target);
    const isCloseKey = SUB_CLOSE_KEYS.close(direction(), rootContext.orientation()).includes(e.key);
    const isSubMenu = context.parentMenuContext() != null;
    if (isKeyDownInside && isCloseKey && isSubMenu) {
      context.close();
      focusWithoutScrolling(context.triggerRef());
    }
  };
  return createComponent(MenuContentBase, mergeProps({
    onOpenAutoFocus,
    onCloseAutoFocus,
    onFocusOutside,
    onKeyDown
  }, others));
}
var SELECTION_KEYS = ["Enter", " "];
var SUB_OPEN_KEYS = {
  open: (dir, orientation) => {
    if (dir === "ltr") {
      return [...SELECTION_KEYS, orientation === "horizontal" ? "ArrowRight" : "ArrowDown"];
    }
    return [...SELECTION_KEYS, orientation === "horizontal" ? "ArrowLeft" : "ArrowUp"];
  }
};
function MenuSubTrigger(props) {
  let ref;
  const rootContext = useMenuRootContext();
  const context = useMenuContext();
  const mergedProps = mergeDefaultProps({
    id: rootContext.generateId(`sub-trigger-${createUniqueId()}`)
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "id", "textValue", "disabled", "onPointerMove", "onPointerLeave", "onPointerDown", "onPointerUp", "onClick", "onKeyDown", "onMouseDown", "onFocus"]);
  let openTimeoutId = null;
  const clearOpenTimeout = () => {
    if (isServer) {
      return;
    }
    if (openTimeoutId) {
      window.clearTimeout(openTimeoutId);
    }
    openTimeoutId = null;
  };
  const {
    direction
  } = useLocale();
  const key = () => local.id;
  const parentSelectionManager = () => {
    const parentMenuContext = context.parentMenuContext();
    if (parentMenuContext == null) {
      throw new Error("[kobalte]: `Menu.SubTrigger` must be used within a `Menu.Sub` component");
    }
    return parentMenuContext.listState().selectionManager();
  };
  const collection = () => context.listState().collection();
  const isHighlighted = () => parentSelectionManager().focusedKey() === key();
  const selectableItem = createSelectableItem({
    key,
    selectionManager: parentSelectionManager,
    shouldSelectOnPressUp: true,
    allowsDifferentPressOrigin: true,
    disabled: () => local.disabled
  }, () => ref);
  const onClick = (e) => {
    callHandler(e, local.onClick);
    if (!context.isOpen() && !local.disabled) {
      context.open(true);
    }
  };
  const onPointerMove = (e) => {
    callHandler(e, local.onPointerMove);
    if (e.pointerType !== "mouse") {
      return;
    }
    const parentMenuContext = context.parentMenuContext();
    parentMenuContext?.onItemEnter(e);
    if (e.defaultPrevented) {
      return;
    }
    if (local.disabled) {
      parentMenuContext?.onItemLeave(e);
      return;
    }
    if (!context.isOpen() && !openTimeoutId) {
      context.parentMenuContext()?.setPointerGraceIntent(null);
      openTimeoutId = window.setTimeout(() => {
        context.open(false);
        clearOpenTimeout();
      }, 100);
    }
    parentMenuContext?.onItemEnter(e);
    if (!e.defaultPrevented) {
      if (context.listState().selectionManager().isFocused()) {
        context.listState().selectionManager().setFocused(false);
        context.listState().selectionManager().setFocusedKey(void 0);
      }
      focusWithoutScrolling(e.currentTarget);
      parentMenuContext?.listState().selectionManager().setFocused(true);
      parentMenuContext?.listState().selectionManager().setFocusedKey(key());
    }
  };
  const onPointerLeave = (e) => {
    callHandler(e, local.onPointerLeave);
    if (e.pointerType !== "mouse") {
      return;
    }
    clearOpenTimeout();
    const parentMenuContext = context.parentMenuContext();
    const contentEl = context.contentRef();
    if (contentEl) {
      parentMenuContext?.setPointerGraceIntent({
        area: getPointerGraceArea(context.currentPlacement(), e, contentEl),
        // Safe because sub menu always open "left" or "right".
        side: context.currentPlacement().split("-")[0]
      });
      window.clearTimeout(parentMenuContext?.pointerGraceTimeoutId());
      const pointerGraceTimeoutId = window.setTimeout(() => {
        parentMenuContext?.setPointerGraceIntent(null);
      }, 300);
      parentMenuContext?.setPointerGraceTimeoutId(pointerGraceTimeoutId);
    } else {
      parentMenuContext?.onTriggerLeave(e);
      if (e.defaultPrevented) {
        return;
      }
      parentMenuContext?.setPointerGraceIntent(null);
    }
    parentMenuContext?.onItemLeave(e);
  };
  const onKeyDown = (e) => {
    callHandler(e, local.onKeyDown);
    if (e.repeat) {
      return;
    }
    if (local.disabled) {
      return;
    }
    if (SUB_OPEN_KEYS.open(direction(), rootContext.orientation()).includes(e.key)) {
      e.stopPropagation();
      e.preventDefault();
      parentSelectionManager().setFocused(false);
      parentSelectionManager().setFocusedKey(void 0);
      if (!context.isOpen()) {
        context.open("first");
      }
      context.focusContent();
      context.listState().selectionManager().setFocused(true);
      context.listState().selectionManager().setFocusedKey(collection().getFirstKey());
    }
  };
  createEffect(() => {
    if (context.registerItemToParentDomCollection == null) {
      throw new Error("[kobalte]: `Menu.SubTrigger` must be used within a `Menu.Sub` component");
    }
    const unregister = context.registerItemToParentDomCollection({
      ref: () => ref,
      type: "item",
      key: key(),
      textValue: local.textValue ?? ref?.textContent ?? "",
      disabled: local.disabled ?? false
    });
    onCleanup(unregister);
  });
  createEffect(on(() => context.parentMenuContext()?.pointerGraceTimeoutId(), (pointerGraceTimer) => {
    onCleanup(() => {
      window.clearTimeout(pointerGraceTimer);
      context.parentMenuContext()?.setPointerGraceIntent(null);
    });
  }));
  createEffect(() => onCleanup(context.registerTriggerId(local.id)));
  onCleanup(() => {
    clearOpenTimeout();
  });
  return createComponent(Polymorphic, mergeProps({
    as: "div",
    ref(r$) {
      const _ref$ = mergeRefs((el) => {
        context.setTriggerRef(el);
        ref = el;
      }, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get id() {
      return local.id;
    },
    role: "menuitem",
    get tabIndex() {
      return selectableItem.tabIndex();
    },
    "aria-haspopup": "true",
    get ["aria-expanded"]() {
      return context.isOpen();
    },
    get ["aria-controls"]() {
      return memo(() => !!context.isOpen())() ? context.contentId() : void 0;
    },
    get ["aria-disabled"]() {
      return local.disabled;
    },
    get ["data-key"]() {
      return selectableItem.dataKey();
    },
    get ["data-highlighted"]() {
      return isHighlighted() ? "" : void 0;
    },
    get ["data-disabled"]() {
      return local.disabled ? "" : void 0;
    },
    get onPointerDown() {
      return composeEventHandlers([local.onPointerDown, selectableItem.onPointerDown]);
    },
    get onPointerUp() {
      return composeEventHandlers([local.onPointerUp, selectableItem.onPointerUp]);
    },
    get onClick() {
      return composeEventHandlers([onClick, selectableItem.onClick]);
    },
    get onKeyDown() {
      return composeEventHandlers([onKeyDown, selectableItem.onKeyDown]);
    },
    get onMouseDown() {
      return composeEventHandlers([local.onMouseDown, selectableItem.onMouseDown]);
    },
    get onFocus() {
      return composeEventHandlers([local.onFocus, selectableItem.onFocus]);
    },
    onPointerMove,
    onPointerLeave
  }, () => context.dataset(), others));
}
var dropdown_menu_exports = {};
__export(dropdown_menu_exports, {
  Arrow: () => PopperArrow,
  CheckboxItem: () => MenuCheckboxItem,
  Content: () => DropdownMenuContent,
  DropdownMenu: () => DropdownMenu,
  Group: () => MenuGroup,
  GroupLabel: () => MenuGroupLabel,
  Icon: () => MenuIcon,
  Item: () => MenuItem,
  ItemDescription: () => MenuItemDescription,
  ItemIndicator: () => MenuItemIndicator,
  ItemLabel: () => MenuItemLabel,
  Portal: () => MenuPortal,
  RadioGroup: () => MenuRadioGroup,
  RadioItem: () => MenuRadioItem,
  Root: () => DropdownMenuRoot,
  Separator: () => SeparatorRoot,
  Sub: () => MenuSub,
  SubContent: () => MenuSubContent,
  SubTrigger: () => MenuSubTrigger,
  Trigger: () => MenuTrigger
});
function DropdownMenuContent(props) {
  const rootContext = useMenuRootContext();
  const context = useMenuContext();
  const [local, others] = splitProps(props, ["onCloseAutoFocus", "onInteractOutside"]);
  let hasInteractedOutside = false;
  const onCloseAutoFocus = (e) => {
    local.onCloseAutoFocus?.(e);
    if (!hasInteractedOutside) {
      focusWithoutScrolling(context.triggerRef());
    }
    hasInteractedOutside = false;
    e.preventDefault();
  };
  const onInteractOutside = (e) => {
    local.onInteractOutside?.(e);
    if (!rootContext.isModal() || e.detail.isContextMenu) {
      hasInteractedOutside = true;
    }
  };
  return createComponent(MenuContent, mergeProps({
    onCloseAutoFocus,
    onInteractOutside
  }, others));
}
function DropdownMenuRoot(props) {
  const defaultId = `dropdownmenu-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId
  }, props);
  return createComponent(MenuRoot, mergedProps);
}
var DropdownMenu = Object.assign(DropdownMenuRoot, {
  Arrow: PopperArrow,
  CheckboxItem: MenuCheckboxItem,
  Content: DropdownMenuContent,
  Group: MenuGroup,
  GroupLabel: MenuGroupLabel,
  Icon: MenuIcon,
  Item: MenuItem,
  ItemDescription: MenuItemDescription,
  ItemIndicator: MenuItemIndicator,
  ItemLabel: MenuItemLabel,
  Portal: MenuPortal,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  Separator: SeparatorRoot,
  Sub: MenuSub,
  SubContent: MenuSubContent,
  SubTrigger: MenuSubTrigger,
  Trigger: MenuTrigger
});

// node_modules/@kobalte/core/dist/chunk/43XIKO67.js
var TabsKeyboardDelegate = class {
  collection;
  direction;
  orientation;
  constructor(collection, direction, orientation) {
    this.collection = collection;
    this.direction = direction;
    this.orientation = orientation;
  }
  flipDirection() {
    return this.direction() === "rtl" && this.orientation() === "horizontal";
  }
  getKeyLeftOf(key) {
    if (this.flipDirection()) {
      return this.getNextKey(key);
    }
    if (this.orientation() === "horizontal") {
      return this.getPreviousKey(key);
    }
    return void 0;
  }
  getKeyRightOf(key) {
    if (this.flipDirection()) {
      return this.getPreviousKey(key);
    }
    if (this.orientation() === "horizontal") {
      return this.getNextKey(key);
    }
    return void 0;
  }
  getKeyAbove(key) {
    if (this.orientation() === "vertical") {
      return this.getPreviousKey(key);
    }
    return void 0;
  }
  getKeyBelow(key) {
    if (this.orientation() === "vertical") {
      return this.getNextKey(key);
    }
    return void 0;
  }
  getFirstKey() {
    let key = this.collection().getFirstKey();
    if (key == null) {
      return;
    }
    const item = this.collection().getItem(key);
    if (item?.disabled) {
      key = this.getNextKey(key);
    }
    return key;
  }
  getLastKey() {
    let key = this.collection().getLastKey();
    if (key == null) {
      return;
    }
    const item = this.collection().getItem(key);
    if (item?.disabled) {
      key = this.getPreviousKey(key);
    }
    return key;
  }
  getNextKey(key) {
    let nextKey = key;
    let nextItem;
    do {
      nextKey = this.collection().getKeyAfter(nextKey) ?? this.collection().getFirstKey();
      if (nextKey == null) {
        return;
      }
      nextItem = this.collection().getItem(nextKey);
      if (nextItem == null) {
        return;
      }
    } while (nextItem.disabled);
    return nextKey;
  }
  getPreviousKey(key) {
    let previousKey = key;
    let previousItem;
    do {
      previousKey = this.collection().getKeyBefore(previousKey) ?? this.collection().getLastKey();
      if (previousKey == null) {
        return;
      }
      previousItem = this.collection().getItem(previousKey);
      if (previousItem == null) {
        return;
      }
    } while (previousItem.disabled);
    return previousKey;
  }
};
var toggle_group_exports = {};
__export(toggle_group_exports, {
  Item: () => ToggleGroupItem,
  Root: () => ToggleGroup,
  ToggleGroup: () => ToggleGroup2,
  useToggleGroupContext: () => useToggleGroupContext
});
var ToggleGroupContext = createContext();
function useToggleGroupContext() {
  const context = useContext(ToggleGroupContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useToggleGroupContext` must be used within a `ToggleGroup` component");
  }
  return context;
}
function ToggleGroupItem(props) {
  let ref;
  const rootContext = useToggleGroupContext();
  const defaultID = rootContext.generateId(`item-${createUniqueId()}`);
  const mergedProps = mergeDefaultProps({
    id: defaultID
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "value", "disabled", "onPointerDown", "onPointerUp", "onClick", "onKeyDown", "onMouseDown", "onFocus"]);
  const selectionManager = () => rootContext.listState().selectionManager();
  const isDisabled = () => rootContext.isDisabled() || local.disabled;
  createDomCollectionItem({
    getItem: () => ({
      ref: () => ref,
      type: "item",
      key: local.value,
      textValue: "",
      disabled: local.disabled || rootContext.isDisabled()
    })
  });
  const selectableItem = createSelectableItem({
    key: () => local.value,
    selectionManager,
    disabled: isDisabled
  }, () => ref);
  const onKeyDown = (e) => {
    if (["Enter", " "].includes(e.key)) {
      e.preventDefault();
    }
    callHandler(e, local.onKeyDown);
    callHandler(e, selectableItem.onKeyDown);
  };
  return createComponent(ToggleButtonRoot, mergeProps({
    ref(r$) {
      const _ref$ = mergeRefs((el) => ref = el, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get pressed() {
      return selectionManager().isSelected(local.value);
    },
    get tabIndex() {
      return selectableItem.tabIndex();
    },
    get ["data-orientation"]() {
      return rootContext.orientation();
    },
    get disabled() {
      return isDisabled();
    },
    get onPointerDown() {
      return composeEventHandlers([local.onPointerDown, selectableItem.onPointerDown]);
    },
    get onPointerUp() {
      return composeEventHandlers([local.onPointerUp, selectableItem.onPointerUp]);
    },
    get onClick() {
      return composeEventHandlers([local.onClick, selectableItem.onClick]);
    },
    onKeyDown,
    get onMouseDown() {
      return composeEventHandlers([local.onMouseDown, selectableItem.onMouseDown]);
    },
    get onFocus() {
      return composeEventHandlers([local.onFocus, selectableItem.onFocus]);
    }
  }, others));
}
function ToggleGroupBase(props) {
  let ref;
  const defaultId = `group-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    selectionMode: "single",
    orientation: "horizontal"
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "value", "defaultValue", "disabled", "orientation", "selectionMode", "onChange", "onKeyDown", "onMouseDown", "onFocusIn", "onFocusOut"]);
  const [items, setItems] = createSignal([]);
  const {
    DomCollectionProvider
  } = createDomCollection({
    items,
    onItemsChange: setItems
  });
  const listState = createListState({
    selectedKeys: () => local.value,
    defaultSelectedKeys: () => local.defaultValue,
    onSelectionChange: (key) => local.onChange?.(Array.from(key)),
    disallowEmptySelection: false,
    selectionMode: () => local.selectionMode,
    dataSource: items
  });
  const {
    direction
  } = useLocale();
  const delegate = new TabsKeyboardDelegate(() => context.listState().collection(), direction, () => local.orientation);
  const selectableList = createSelectableCollection({
    selectionManager: () => listState.selectionManager(),
    keyboardDelegate: () => delegate,
    disallowEmptySelection: () => listState.selectionManager().disallowEmptySelection(),
    disallowTypeAhead: true
  }, () => ref);
  const context = {
    listState: () => listState,
    isDisabled: () => local.disabled ?? false,
    isMultiple: () => local.selectionMode === "multiple",
    generateId: createGenerateId(() => others.id),
    orientation: () => local.orientation
  };
  return createComponent(DomCollectionProvider, {
    get children() {
      return createComponent(ToggleGroupContext.Provider, {
        value: context,
        get children() {
          return createComponent(Polymorphic, mergeProps({
            as: "div",
            role: "group",
            ref(r$) {
              const _ref$ = mergeRefs((el) => ref = el, local.ref);
              typeof _ref$ === "function" && _ref$(r$);
            },
            get tabIndex() {
              return memo(() => !!!local.disabled)() ? selectableList.tabIndex() : void 0;
            },
            get ["data-orientation"]() {
              return local.orientation;
            },
            get onKeyDown() {
              return composeEventHandlers([local.onKeyDown, selectableList.onKeyDown]);
            },
            get onMouseDown() {
              return composeEventHandlers([local.onMouseDown, selectableList.onMouseDown]);
            },
            get onFocusIn() {
              return composeEventHandlers([local.onFocusIn, selectableList.onFocusIn]);
            },
            get onFocusOut() {
              return composeEventHandlers([local.onFocusOut, selectableList.onFocusOut]);
            }
          }, others));
        }
      });
    }
  });
}
function ToggleGroup(props) {
  const [local, others] = splitProps(props, ["value", "defaultValue", "onChange", "multiple"]);
  const value = createMemo(() => {
    if (local.value != null) {
      return local.multiple ? local.value : [local.value];
    }
    return local.value;
  });
  const defaultValue = createMemo(() => {
    if (local.defaultValue != null) {
      return local.multiple ? local.defaultValue : [local.defaultValue];
    }
    return local.defaultValue;
  });
  const onChange = (value2) => {
    if (local.multiple) {
      local.onChange?.(value2);
    } else {
      local.onChange?.(value2[0] ?? null);
    }
  };
  return createComponent(ToggleGroupBase, mergeProps({
    get value() {
      return value();
    },
    get defaultValue() {
      return defaultValue();
    },
    onChange,
    get selectionMode() {
      return local.multiple ? "multiple" : "single";
    }
  }, others));
}
var ToggleGroup2 = Object.assign(ToggleGroup, {
  Item: ToggleGroupItem
});

// src/components/actions/ButtonGroup.tsx
var _tmpl$91 = /* @__PURE__ */ template(`<div data-torchui=button-group role=group>`);
var ButtonGroupSplitContext = createContext({
  size: "md",
  variant: "primary",
  disabled: false
});
var splitTriggerSizes = {
  xs: "h-7 w-7 p-0",
  sm: "h-8 w-8 p-0",
  md: "h-9 w-9 p-0",
  lg: "h-10 w-10 p-0",
  xl: "h-11 w-11 p-0"
};
var splitTriggerVariants = {
  primary: "bg-primary-500 text-white border-transparent border-l-white/20 hover:bg-primary-600 active:bg-primary-700",
  "primary-outline": "bg-transparent text-primary-500 border-primary-500 border-l-primary-500 hover:bg-primary-500/10 active:bg-primary-500/20",
  secondary: "bg-surface-raised text-ink-700 border-surface-border border-l-surface-border hover:bg-surface-overlay active:bg-surface-dim",
  outlined: "bg-transparent text-primary-600 border-primary-500 border-l-primary-500 hover:bg-primary-500/10 active:bg-primary-500/20",
  ghost: "bg-transparent text-primary-500 border-surface-border hover:bg-primary-500/10 active:bg-primary-500/20",
  link: "bg-transparent text-primary-500 border-surface-border hover:bg-primary-500/10",
  danger: "bg-danger-500 text-white border-transparent border-l-white/20 hover:bg-danger-600 active:bg-danger-700",
  "danger-outline": "bg-transparent text-danger-500 border-danger-500 border-l-danger-500 hover:bg-danger-500/10 active:bg-danger-500/20",
  "danger-link": "bg-transparent text-danger-500 border-surface-border hover:bg-danger-500/10",
  success: "bg-success-500 text-white border-transparent border-l-white/20 hover:bg-success-600 active:bg-success-700",
  "success-outline": "bg-transparent text-success-500 border-success-500 border-l-success-500 hover:bg-success-500/10 active:bg-success-500/20",
  warning: "bg-warning-500 text-white border-transparent border-l-white/20 hover:bg-warning-600 active:bg-warning-700",
  "warning-outline": "bg-transparent text-warning-500 border-warning-500 border-l-warning-500 hover:bg-warning-500/10 active:bg-warning-500/20",
  info: "bg-info-500 text-white border-transparent border-l-white/20 hover:bg-info-600 active:bg-info-700",
  "info-outline": "bg-transparent text-info-500 border-info-500 border-l-info-500 hover:bg-info-500/10 active:bg-info-500/20"
};
var BUTTON_GROUP_MENU_SYMBOL = /* @__PURE__ */ Symbol.for("ButtonGroup.Menu");
function isMenuSlot(v) {
  return typeof v === "object" && v !== null && BUTTON_GROUP_MENU_SYMBOL in v;
}
function resolveSlot(value) {
  if (isMenuSlot(value)) return value.render();
  if (typeof value === "function") return value();
  return value;
}
function ButtonGroupMenuRenderer(props) {
  return memo(() => resolveSlot(props.content));
}
var groupBaseClasses = "inline-flex rounded-lg border border-surface-border [&>*]:!shadow-none";
var splitBaseClasses = "inline-flex rounded-lg [&>*]:!shadow-none";
var groupChildClasses = "[&>*]:!rounded-none [&>*]:!border-0 [&>*]:!border-r [&>*]:!border-surface-border [&>*:last-child]:!border-r-0 [&>*:first-child]:!rounded-l-lg [&>*:last-child]:!rounded-r-lg";
var groupChildClassesFilled = "[&>*]:!rounded-none [&>*]:!border-0 [&>*]:!border-r [&>*]:!border-white/20 [&>*:last-child]:!border-r-0 [&>*:first-child]:!rounded-l-lg [&>*:last-child]:!rounded-r-lg";
var groupChildClassesVertical = "flex-col [&>*]:!rounded-none [&>*]:!border-0 [&>*]:!border-b [&>*]:!border-surface-border [&>*:last-child]:!border-b-0 [&>*:first-child]:!rounded-t-lg [&>*:last-child]:!rounded-b-lg";
var toggleItemBaseClass = cn("inline-flex items-center justify-center font-medium transition-colors outline-none", "bg-transparent text-ink-700 hover:bg-surface-overlay", "data-[pressed]:bg-primary-500 data-[pressed]:text-white", "data-[pressed]:hover:bg-primary-600 data-[pressed]:hover:text-white", "data-[pressed]:!border-white/20", "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500/50", "disabled:opacity-50 disabled:cursor-not-allowed", "data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed");
var toggleItemSizeClass = {
  xs: "h-[var(--torch-h-xs)] px-2.5 text-xs",
  sm: "h-[var(--torch-h-sm)] px-3 text-xs",
  md: "h-[var(--torch-h-md)] px-4 text-sm",
  lg: "h-[var(--torch-h-lg)] px-5 text-sm",
  xl: "h-[var(--torch-h-xl)] px-6 text-base"
};
function ButtonGroupRoot(props) {
  const [local, others] = splitProps(props, ["class", "children", "split", "size", "variant", "filled", "options", "value", "onValueChange", "multiple", "orientation", "disabled", "splitButtonAriaLabel", "open", "onOpenChange"]);
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const mode = local.options != null ? "toggle" : local.split === true ? "split" : "default";
  const [internalOpen, setInternalOpen] = createSignal(false);
  const isControlled = () => local.open !== void 0;
  const open = () => isControlled() ? local.open : internalOpen();
  const setOpen = (next) => {
    if (local.disabled && next) return;
    if (!isControlled()) setInternalOpen(next);
    local.onOpenChange?.(next);
  };
  const resolved = children(() => local.children);
  const list = () => {
    const c = resolved();
    return Array.isArray(c) ? c : c ? [c] : [];
  };
  const main = () => list()[0];
  const menuContent = () => list()[1];
  const size3 = () => local.size ?? "md";
  const variant = () => local.variant ?? "primary";
  const toggleOrientation = () => local.orientation ?? "horizontal";
  const toggleRootClass = () => cn(groupBaseClasses, toggleOrientation() === "vertical" ? groupChildClassesVertical : groupChildClasses, local.class);
  if (mode === "toggle") {
    if (local.multiple) {
      return createComponent(ToggleGroup2, {
        get value() {
          return local.value ?? [];
        },
        get onChange() {
          return local.onValueChange;
        },
        multiple: true,
        get orientation() {
          return toggleOrientation();
        },
        get disabled() {
          return local.disabled;
        },
        get ["class"]() {
          return toggleRootClass();
        },
        get children() {
          return createComponent(For, {
            get each() {
              return local.options ?? [];
            },
            children: (opt) => createComponent(ToggleGroup2.Item, {
              get value() {
                return opt.value;
              },
              get ["aria-label"]() {
                return opt.label;
              },
              get ["class"]() {
                return cn(toggleItemBaseClass, toggleItemSizeClass[size3()]);
              },
              get children() {
                return opt.label;
              }
            })
          });
        }
      });
    }
    return createComponent(ToggleGroup2, {
      get value() {
        return local.value ?? null;
      },
      get onChange() {
        return local.onValueChange;
      },
      get orientation() {
        return toggleOrientation();
      },
      get disabled() {
        return local.disabled;
      },
      get ["class"]() {
        return toggleRootClass();
      },
      get children() {
        return createComponent(For, {
          get each() {
            return local.options ?? [];
          },
          children: (opt) => createComponent(ToggleGroup2.Item, {
            get value() {
              return opt.value;
            },
            get ["aria-label"]() {
              return opt.label;
            },
            get ["class"]() {
              return cn(toggleItemBaseClass, toggleItemSizeClass[size3()]);
            },
            get children() {
              return opt.label;
            }
          })
        });
      }
    });
  }
  if (mode === "split") {
    return createComponent(ButtonGroupSplitContext.Provider, {
      value: {
        get size() {
          return size3();
        },
        get variant() {
          return variant();
        },
        get disabled() {
          return !!local.disabled;
        }
      },
      get children() {
        return createComponent(DropdownMenu, {
          get open() {
            return open();
          },
          onOpenChange: setOpen,
          get children() {
            return [(() => {
              var _el$ = _tmpl$91();
              spread(_el$, mergeProps({
                get ["aria-label"]() {
                  return local.splitButtonAriaLabel ?? (zh() ? "\u5206\u5272\u6309\u94AE" : "Split button");
                },
                get ["class"]() {
                  return cn(splitBaseClasses, local.class);
                }
              }, others), false, true);
              insert(_el$, main, null);
              insert(_el$, createComponent(DropdownMenu.Trigger, {
                as: "button",
                type: "button",
                get disabled() {
                  return local.disabled;
                },
                get ["class"]() {
                  return cn("inline-flex shrink-0 items-center justify-center border-2 border-l-2 rounded-none rounded-r-lg", "outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500/50", splitTriggerVariants[variant()], splitTriggerSizes[size3()], local.disabled && "opacity-50");
                },
                get ["aria-label"]() {
                  return zh() ? "\u6253\u5F00\u83DC\u5355" : "Open menu";
                },
                get children() {
                  return icons.chevronDown({
                    class: "h-4 w-4",
                    "aria-hidden": "true"
                  });
                }
              }), null);
              return _el$;
            })(), createComponent(DropdownMenu.Portal, {
              get children() {
                return createComponent(DropdownMenu.Content, {
                  get ["class"]() {
                    return cn("z-[80] min-w-[160px] rounded-lg border border-surface-border bg-surface-raised p-1 shadow-lg");
                  },
                  get children() {
                    return createComponent(ButtonGroupMenuRenderer, {
                      get content() {
                        return menuContent();
                      }
                    });
                  }
                });
              }
            })];
          }
        });
      }
    });
  }
  const childClasses = () => local.filled ? groupChildClassesFilled : groupChildClasses;
  return (() => {
    var _el$2 = _tmpl$91();
    spread(_el$2, mergeProps({
      get ["class"]() {
        return cn(groupBaseClasses, childClasses(), local.class);
      }
    }, others), false, true);
    insert(_el$2, () => local.children);
    return _el$2;
  })();
}
function ButtonGroupMain(props) {
  const ctx = useContext(ButtonGroupSplitContext);
  const [local, others] = splitProps(props, ["variant", "size", "class", "children", "onChange"]);
  return createComponent(Button2, mergeProps({
    get variant() {
      return local.variant ?? ctx.variant;
    },
    get size() {
      return local.size ?? ctx.size;
    },
    get disabled() {
      return others.disabled ?? ctx.disabled;
    },
    disableElevation: true,
    get ["class"]() {
      return cn("!rounded-r-none !border-r-0", local.class);
    }
  }, others, {
    get children() {
      return local.children;
    }
  }));
}
function ButtonGroupMenu(props) {
  const child = props.children;
  const render = typeof child === "function" ? child : () => child ?? null;
  return {
    [BUTTON_GROUP_MENU_SYMBOL]: true,
    render
  };
}
var ButtonGroup = Object.assign(ButtonGroupRoot, {
  Main: ButtonGroupMain,
  Menu: ButtonGroupMenu
});
var COPIED_RESET_MS = 2e3;
var hasAsyncClipboard = typeof navigator !== "undefined" && !!navigator.clipboard && typeof navigator.clipboard.writeText === "function";
function useCopyToClipboard() {
  const [status, setStatus] = createSignal("idle");
  const copied = () => status() === "copied";
  let timeoutId;
  function setCopiedWithReset() {
    if (timeoutId) clearTimeout(timeoutId);
    setStatus("copied");
    timeoutId = setTimeout(() => {
      setStatus("idle");
      timeoutId = void 0;
    }, COPIED_RESET_MS);
  }
  function setError() {
    if (timeoutId) clearTimeout(timeoutId);
    setStatus("error");
    timeoutId = setTimeout(() => {
      setStatus("idle");
      timeoutId = void 0;
    }, COPIED_RESET_MS);
  }
  onCleanup(() => {
    if (timeoutId) clearTimeout(timeoutId);
  });
  function fallbackCopy(text) {
    if (typeof document === "undefined" || !document.body) return false;
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    try {
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      ta.parentNode?.removeChild(ta);
    }
  }
  async function copy(text) {
    if (hasAsyncClipboard) {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedWithReset();
        return true;
      } catch {
      }
    }
    const ok = fallbackCopy(text);
    if (ok) {
      setCopiedWithReset();
    } else {
      setError();
    }
    return ok;
  }
  return [copy, copied, status];
}

// src/components/actions/Copy.tsx
var filledVariants2 = ["primary", "danger", "success", "warning", "info"];
var borderlessVariants = ["ghost", "link", "danger-link"];
function Copy(props) {
  const [copy, copied] = useCopyToClipboard();
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const [local, rest] = splitProps(props, ["text", "display", "label", "copiedLabel", "variant", "size", "class", "onCopied"]);
  async function handleClick() {
    const ok = await copy(local.text);
    if (ok) local.onCopied?.();
  }
  const display = () => local.display ?? "icon-and-text";
  const label = () => local.label ?? (zh() ? "\u590D\u5236" : "Copy");
  const copiedLabel = () => local.copiedLabel ?? (zh() ? "\u5DF2\u590D\u5236" : "Copied");
  const isIconOnly = () => display() === "icon-only";
  const showIcon = () => display() === "icon-and-text" || display() === "icon-only";
  const checkIcon = createMemo(() => icons.check({
    class: "h-4 w-4 shrink-0",
    "aria-hidden": "true"
  }));
  const copyIcon = createMemo(() => icons.copy({
    class: "h-4 w-4 shrink-0",
    "aria-hidden": "true"
  }));
  const currentVariant = () => local.variant ?? "outlined";
  const resolvedVariant = () => copied() ? filledVariants2.includes(currentVariant()) ? "success" : "success-outline" : currentVariant();
  const copiedClass = () => copied() && borderlessVariants.includes(currentVariant()) ? "!border-0" : "";
  return createComponent(Button2, mergeProps({
    type: "button",
    get variant() {
      return resolvedVariant();
    },
    get size() {
      return local.size ?? "sm";
    },
    get iconOnly() {
      return isIconOnly();
    },
    get icon() {
      return memo(() => !!isIconOnly())() ? memo(() => !!copied())() ? checkIcon() : copyIcon() : void 0;
    },
    get startIcon() {
      return memo(() => !!(!isIconOnly() && showIcon()))() ? memo(() => !!copied())() ? checkIcon() : copyIcon() : void 0;
    },
    get label() {
      return memo(() => !!copied())() ? copiedLabel() : label();
    },
    get ["class"]() {
      return cn("shrink-0", copiedClass(), local.class);
    },
    get title() {
      return memo(() => !!isIconOnly())() ? memo(() => !!copied())() ? copiedLabel() : label() : void 0;
    },
    get ["aria-label"]() {
      return memo(() => !!isIconOnly())() ? memo(() => !!copied())() ? copiedLabel() : label() : void 0;
    },
    onClick: handleClick
  }, rest));
}
var _tmpl$92 = /* @__PURE__ */ template(`<a>`);
var linkVariants = {
  primary: "text-primary-500 font-medium hover:text-primary-600 hover:underline hover:underline-offset-4 focus-visible:ring-primary-500/50",
  muted: "text-ink-500 hover:text-ink-700 hover:underline hover:underline-offset-4 focus-visible:ring-ink-500/50"
};
function Link(props) {
  const [local, others] = splitProps(props, ["variant", "class", "children", "iconStart", "iconEnd"]);
  const hasIcon = () => !!local.iconStart || !!local.iconEnd;
  return (() => {
    var _el$ = _tmpl$92();
    spread(_el$, mergeProps({
      get ["class"]() {
        return cn("outline-none focus-visible:ring-2 rounded", "inline-flex items-center", hasIcon() && "gap-1", linkVariants[local.variant ?? "primary"], local.class);
      }
    }, others), false, true);
    insert(_el$, createComponent(Show, {
      get when() {
        return local.iconStart;
      },
      get children() {
        return local.iconStart;
      }
    }), null);
    insert(_el$, () => local.children, null);
    insert(_el$, createComponent(Show, {
      get when() {
        return local.iconEnd;
      },
      get children() {
        return local.iconEnd;
      }
    }), null);
    return _el$;
  })();
}
var FORM_CONTROL_PROP_NAMES = ["id", "name", "validationState", "required", "disabled", "readOnly"];
function createFormControl(props) {
  const defaultId = `form-control-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId
  }, props);
  const [labelId, setLabelId] = createSignal();
  const [fieldId, setFieldId] = createSignal();
  const [descriptionId, setDescriptionId] = createSignal();
  const [errorMessageId, setErrorMessageId] = createSignal();
  const getAriaLabelledBy = (fieldId2, fieldAriaLabel, fieldAriaLabelledBy) => {
    const hasAriaLabelledBy = fieldAriaLabelledBy != null || labelId() != null;
    return [
      fieldAriaLabelledBy,
      labelId(),
      // If there is both an aria-label and aria-labelledby, add the field itself has an aria-labelledby
      hasAriaLabelledBy && fieldAriaLabel != null ? fieldId2 : void 0
    ].filter(Boolean).join(" ") || void 0;
  };
  const getAriaDescribedBy = (fieldAriaDescribedBy) => {
    return [
      descriptionId(),
      // Use aria-describedby for error message because aria-errormessage is unsupported using VoiceOver or NVDA.
      // See https://github.com/adobe/react-spectrum/issues/1346#issuecomment-740136268
      errorMessageId(),
      fieldAriaDescribedBy
    ].filter(Boolean).join(" ") || void 0;
  };
  const dataset = createMemo(() => ({
    "data-valid": access(mergedProps.validationState) === "valid" ? "" : void 0,
    "data-invalid": access(mergedProps.validationState) === "invalid" ? "" : void 0,
    "data-required": access(mergedProps.required) ? "" : void 0,
    "data-disabled": access(mergedProps.disabled) ? "" : void 0,
    "data-readonly": access(mergedProps.readOnly) ? "" : void 0
  }));
  const formControlContext = {
    name: () => access(mergedProps.name) ?? access(mergedProps.id),
    dataset,
    validationState: () => access(mergedProps.validationState),
    isRequired: () => access(mergedProps.required),
    isDisabled: () => access(mergedProps.disabled),
    isReadOnly: () => access(mergedProps.readOnly),
    labelId,
    fieldId,
    descriptionId,
    errorMessageId,
    getAriaLabelledBy,
    getAriaDescribedBy,
    generateId: createGenerateId(() => access(mergedProps.id)),
    registerLabel: createRegisterId(setLabelId),
    registerField: createRegisterId(setFieldId),
    registerDescription: createRegisterId(setDescriptionId),
    registerErrorMessage: createRegisterId(setErrorMessageId)
  };
  return {
    formControlContext
  };
}
var FormControlContext = createContext();
function useFormControlContext() {
  const context = useContext(FormControlContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useFormControlContext` must be used within a `FormControlContext.Provider` component");
  }
  return context;
}
function FormControlDescription(props) {
  const context = useFormControlContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("description")
  }, props);
  createEffect(() => onCleanup(context.registerDescription(mergedProps.id)));
  return createComponent(Polymorphic, mergeProps({
    as: "div"
  }, () => context.dataset(), mergedProps));
}
var FORM_CONTROL_FIELD_PROP_NAMES = ["id", "aria-label", "aria-labelledby", "aria-describedby"];
function createFormControlField(props) {
  const context = useFormControlContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("field")
  }, props);
  createRenderEffect(() => onCleanup(context.registerField(access(mergedProps.id))));
  return {
    fieldProps: {
      id: () => access(mergedProps.id),
      ariaLabel: () => access(mergedProps["aria-label"]),
      ariaLabelledBy: () => context.getAriaLabelledBy(access(mergedProps.id), access(mergedProps["aria-label"]), access(mergedProps["aria-labelledby"])),
      ariaDescribedBy: () => context.getAriaDescribedBy(access(mergedProps["aria-describedby"]))
    }
  };
}
function FormControlLabel(props) {
  let ref;
  const context = useFormControlContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("label")
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref"]);
  const tagName = createTagName(() => ref, () => "label");
  createEffect(() => onCleanup(context.registerLabel(others.id)));
  return createComponent(Polymorphic, mergeProps({
    as: "label",
    ref(r$) {
      const _ref$ = mergeRefs((el) => ref = el, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get ["for"]() {
      return memo(() => tagName() === "label")() ? context.fieldId() : void 0;
    }
  }, () => context.dataset(), others));
}
function createFormResetListener(element, handler) {
  createEffect(
    on(element, (element2) => {
      if (element2 == null) {
        return;
      }
      const form = getClosestForm(element2);
      if (form == null) {
        return;
      }
      form.addEventListener("reset", handler, { passive: true });
      onCleanup(() => {
        form.removeEventListener("reset", handler);
      });
    })
  );
}
function getClosestForm(element) {
  return isFormElement(element) ? element.form : element.closest("form");
}
function isFormElement(element) {
  return element.matches("textarea, input, select, button");
}
function FormControlErrorMessage(props) {
  const context = useFormControlContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("error-message")
  }, props);
  const [local, others] = splitProps(mergedProps, ["forceMount"]);
  const isInvalid = () => context.validationState() === "invalid";
  createEffect(() => {
    if (!isInvalid()) {
      return;
    }
    onCleanup(context.registerErrorMessage(others.id));
  });
  return createComponent(Show, {
    get when() {
      return local.forceMount || isInvalid();
    },
    get children() {
      return createComponent(Polymorphic, mergeProps({
        as: "div"
      }, () => context.dataset(), others));
    }
  });
}
var text_field_exports = {};
__export(text_field_exports, {
  Description: () => FormControlDescription,
  ErrorMessage: () => FormControlErrorMessage,
  Input: () => TextFieldInput,
  Label: () => FormControlLabel,
  Root: () => TextFieldRoot,
  TextArea: () => TextFieldTextArea,
  TextField: () => TextField,
  useTextFieldContext: () => useTextFieldContext
});
var TextFieldContext = createContext();
function useTextFieldContext() {
  const context = useContext(TextFieldContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useTextFieldContext` must be used within a `TextField` component");
  }
  return context;
}
function TextFieldInput(props) {
  return createComponent(TextFieldInputBase, mergeProps({
    type: "text"
  }, props));
}
function TextFieldInputBase(props) {
  const formControlContext = useFormControlContext();
  const context = useTextFieldContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("input")
  }, props);
  const [local, formControlFieldProps, others] = splitProps(mergedProps, ["onInput"], FORM_CONTROL_FIELD_PROP_NAMES);
  const {
    fieldProps
  } = createFormControlField(formControlFieldProps);
  return createComponent(Polymorphic, mergeProps({
    as: "input",
    get id() {
      return fieldProps.id();
    },
    get name() {
      return formControlContext.name();
    },
    get value() {
      return context.value();
    },
    get required() {
      return formControlContext.isRequired();
    },
    get disabled() {
      return formControlContext.isDisabled();
    },
    get readonly() {
      return formControlContext.isReadOnly();
    },
    get ["aria-label"]() {
      return fieldProps.ariaLabel();
    },
    get ["aria-labelledby"]() {
      return fieldProps.ariaLabelledBy();
    },
    get ["aria-describedby"]() {
      return fieldProps.ariaDescribedBy();
    },
    get ["aria-invalid"]() {
      return formControlContext.validationState() === "invalid" || void 0;
    },
    get ["aria-required"]() {
      return formControlContext.isRequired() || void 0;
    },
    get ["aria-disabled"]() {
      return formControlContext.isDisabled() || void 0;
    },
    get ["aria-readonly"]() {
      return formControlContext.isReadOnly() || void 0;
    },
    get onInput() {
      return composeEventHandlers([local.onInput, context.onInput]);
    }
  }, () => formControlContext.dataset(), others));
}
function TextFieldRoot(props) {
  let ref;
  const defaultId = `textfield-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId
  }, props);
  const [local, formControlProps, others] = splitProps(mergedProps, ["ref", "value", "defaultValue", "onChange"], FORM_CONTROL_PROP_NAMES);
  const initialValue = local.value;
  const [value, setValue] = createControllableSignal({
    value: () => initialValue === void 0 ? void 0 : local.value ?? "",
    defaultValue: () => local.defaultValue,
    onChange: (value2) => local.onChange?.(value2)
  });
  const {
    formControlContext
  } = createFormControl(formControlProps);
  createFormResetListener(() => ref, () => setValue(local.defaultValue ?? ""));
  const onInput = (e) => {
    if (formControlContext.isReadOnly() || formControlContext.isDisabled()) {
      return;
    }
    const target = e.target;
    setValue(target.value);
    target.value = value() ?? "";
  };
  const context = {
    value,
    generateId: createGenerateId(() => access(formControlProps.id)),
    onInput
  };
  return createComponent(FormControlContext.Provider, {
    value: formControlContext,
    get children() {
      return createComponent(TextFieldContext.Provider, {
        value: context,
        get children() {
          return createComponent(Polymorphic, mergeProps({
            as: "div",
            ref(r$) {
              const _ref$ = mergeRefs((el) => ref = el, local.ref);
              typeof _ref$ === "function" && _ref$(r$);
            },
            role: "group",
            get id() {
              return access(formControlProps.id);
            }
          }, () => formControlContext.dataset(), others));
        }
      });
    }
  });
}
function TextFieldTextArea(props) {
  let ref;
  const context = useTextFieldContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("textarea")
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "autoResize", "submitOnEnter", "onKeyPress"]);
  createEffect(on([() => ref, () => local.autoResize, () => context.value()], ([ref2, autoResize]) => {
    if (!ref2 || !autoResize) {
      return;
    }
    adjustHeight(ref2);
  }));
  const onKeyPress = (event) => {
    if (ref && local.submitOnEnter && event.key === "Enter" && !event.shiftKey) {
      if (ref.form) {
        ref.form.requestSubmit();
        event.preventDefault();
      }
    }
  };
  return createComponent(TextFieldInputBase, mergeProps({
    as: "textarea",
    get ["aria-multiline"]() {
      return local.submitOnEnter ? "false" : void 0;
    },
    get onKeyPress() {
      return composeEventHandlers([local.onKeyPress, onKeyPress]);
    },
    ref(r$) {
      const _ref$ = mergeRefs((el) => ref = el, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    }
  }, others));
}
function adjustHeight(el) {
  const prevAlignment = el.style.alignSelf;
  const prevOverflow = el.style.overflow;
  const isFirefox = "MozAppearance" in el.style;
  if (!isFirefox) {
    el.style.overflow = "hidden";
  }
  el.style.alignSelf = "start";
  el.style.height = "auto";
  el.style.height = `${el.scrollHeight + (el.offsetHeight - el.clientHeight)}px`;
  el.style.overflow = prevOverflow;
  el.style.alignSelf = prevAlignment;
}
var TextField = Object.assign(TextFieldRoot, {
  Description: FormControlDescription,
  ErrorMessage: FormControlErrorMessage,
  Input: TextFieldInput,
  Label: FormControlLabel,
  TextArea: TextFieldTextArea
});

// src/components/forms/Input.tsx
var _tmpl$93 = /* @__PURE__ */ template(`<span class="text-danger-500 dark:text-danger-400 ml-0.5"aria-hidden=true>*`);
var _tmpl$211 = /* @__PURE__ */ template(`<span>`);
var _tmpl$311 = /* @__PURE__ */ template(`<span class="text-xs text-ink-500">`);
var _tmpl$411 = /* @__PURE__ */ template(`<div class="flex items-center justify-between gap-2 mb-1.5"><div class="flex items-center gap-2 flex-shrink-0">`);
var _tmpl$511 = /* @__PURE__ */ template(`<div aria-hidden=true>`);
var _tmpl$611 = /* @__PURE__ */ template(`<button type=button>`);
var _tmpl$710 = /* @__PURE__ */ template(`<div><div>`);
function Input(props) {
  const [local, others] = splitProps(props, ["label", "labelTrailing", "error", "helperText", "bare", "required", "optional", "size", "revealable", "type", "startAdornment", "endAdornment", "prefix", "suffix", "leftIcon", "rightIcon", "onValueChange", "onErrorClear", "class", "inputClass", "id", "value", "onInput", "ref", "disabled"]);
  const icons = useIcons();
  const contextSize = useComponentSize();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const hasError = () => !!local.error;
  const sc = () => inputSizeConfig[local.size ?? contextSize ?? "md"];
  const handleChange = (val) => {
    if (local.error && local.onErrorClear) {
      local.onErrorClear();
    }
    local.onValueChange?.(val);
  };
  const handleInput = (e) => {
    if (local.onInput) {
      local.onInput(e);
    }
  };
  const startContent = () => local.startAdornment ?? local.leftIcon;
  const isPasswordRevealable = () => local.type === "password" && local.revealable === true;
  const [showPassword, setShowPassword] = createSignal(false);
  const effectiveType = () => isPasswordRevealable() && showPassword() ? "text" : local.type ?? "text";
  const endContent = () => {
    if (isPasswordRevealable()) return null;
    return local.endAdornment ?? local.rightIcon;
  };
  const hasStart = () => !!startContent();
  const hasEnd = () => !!endContent() || isPasswordRevealable();
  const hasAffix = () => !!local.prefix || !!local.suffix;
  const adornmentClass = "absolute top-1/2 -translate-y-1/2 flex items-center justify-center text-ink-500 pointer-events-none z-10";
  return createComponent(TextField, {
    get value() {
      return memo(() => local.value != null)() ? String(local.value) : void 0;
    },
    onChange: handleChange,
    get validationState() {
      return hasError() ? "invalid" : void 0;
    },
    get required() {
      return local.required;
    },
    get disabled() {
      return local.disabled;
    },
    get ["class"]() {
      return cn("w-full", local.class);
    },
    get children() {
      return [createComponent(Show, {
        get when() {
          return memo(() => !!!local.bare)() && (local.label || local.labelTrailing);
        },
        get children() {
          var _el$ = _tmpl$411(), _el$4 = _el$.firstChild;
          insert(_el$, createComponent(Show, {
            get when() {
              return local.label;
            },
            get children() {
              return createComponent(TextField.Label, {
                get ["class"]() {
                  return cn("block text-sm font-medium", hasError() ? "text-danger-600" : "text-ink-700");
                },
                get children() {
                  return [memo(() => local.label), createComponent(Show, {
                    get when() {
                      return local.required;
                    },
                    get children() {
                      return _tmpl$93();
                    }
                  })];
                }
              });
            }
          }), _el$4);
          insert(_el$, createComponent(Show, {
            get when() {
              return !local.label;
            },
            get children() {
              return _tmpl$211();
            }
          }), _el$4);
          insert(_el$4, createComponent(Show, {
            get when() {
              return local.labelTrailing;
            },
            get children() {
              return local.labelTrailing;
            }
          }), null);
          insert(_el$4, createComponent(Show, {
            get when() {
              return memo(() => !!(local.label && !local.required))() && local.optional;
            },
            get children() {
              var _el$5 = _tmpl$311();
              insert(_el$5, () => zh() ? "\u9009\u586B" : "optional");
              return _el$5;
            }
          }), null);
          return _el$;
        }
      }), (() => {
        var _el$6 = _tmpl$710(), _el$8 = _el$6.firstChild;
        insert(_el$6, createComponent(Show, {
          get when() {
            return local.prefix;
          },
          get children() {
            var _el$7 = _tmpl$511();
            insert(_el$7, () => local.prefix);
            effect(() => className(_el$7, cn("flex items-center self-stretch shrink-0 border-r border-surface-border bg-surface-overlay text-ink-500", sc().text, sc().pl, sc().pr)));
            return _el$7;
          }
        }), _el$8);
        insert(_el$8, createComponent(Show, {
          get when() {
            return startContent();
          },
          get children() {
            var _el$9 = _tmpl$511();
            insert(_el$9, startContent);
            effect(() => className(_el$9, cn(adornmentClass, sc().text, sc().adornStart)));
            return _el$9;
          }
        }), null);
        insert(_el$8, createComponent(TextField.Input, mergeProps({
          ref(r$) {
            var _ref$ = local.ref;
            typeof _ref$ === "function" ? _ref$(r$) : local.ref = r$;
          },
          get id() {
            return local.id;
          },
          get type() {
            return effectiveType();
          },
          onInput: handleInput,
          get ["class"]() {
            return cn("w-full transition-all outline-none text-ink-900 placeholder:text-ink-400", sc().h, sc().py, sc().text, hasStart() ? sc().plAdorn : sc().pl, hasEnd() ? sc().prAdorn : sc().pr, hasAffix() ? "bg-surface-raised border-none ring-0 disabled:bg-surface-dim disabled:text-ink-500 disabled:cursor-not-allowed" : cn("rounded-lg border bg-surface-raised", hasError() ? "border-danger-500 focus:ring-2 focus:ring-inset focus:ring-danger-500 focus:border-transparent" : "border-surface-border focus:ring-2 focus:ring-inset focus:ring-primary-500 focus:border-transparent", "disabled:bg-surface-dim disabled:text-ink-500 disabled:cursor-not-allowed"), local.inputClass);
          }
        }, others)), null);
        insert(_el$8, createComponent(Show, {
          get when() {
            return endContent();
          },
          get children() {
            var _el$0 = _tmpl$511();
            insert(_el$0, endContent);
            effect(() => className(_el$0, cn(adornmentClass, sc().text, sc().adornEnd)));
            return _el$0;
          }
        }), null);
        insert(_el$8, createComponent(Show, {
          get when() {
            return isPasswordRevealable();
          },
          get children() {
            var _el$1 = _tmpl$611();
            _el$1.$$click = () => setShowPassword((v) => !v);
            insert(_el$1, (() => {
              var _c$ = memo(() => !!showPassword());
              return () => _c$() ? icons.eyeOff({
                class: "h-4 w-4",
                "aria-hidden": "true"
              }) : icons.eye({
                class: "h-4 w-4",
                "aria-hidden": "true"
              });
            })());
            effect((_p$) => {
              var _v$ = cn("absolute top-1/2 -translate-y-1/2 flex items-center justify-center rounded p-1 z-10 text-ink-500 hover:text-ink-700 hover:bg-surface-overlay", sc().adornEnd, sc().text), _v$2 = showPassword() ? zh() ? "\u9690\u85CF\u5BC6\u7801" : "Hide password" : zh() ? "\u663E\u793A\u5BC6\u7801" : "Show password";
              _v$ !== _p$.e && className(_el$1, _p$.e = _v$);
              _v$2 !== _p$.t && setAttribute(_el$1, "aria-label", _p$.t = _v$2);
              return _p$;
            }, {
              e: void 0,
              t: void 0
            });
            return _el$1;
          }
        }), null);
        insert(_el$6, createComponent(Show, {
          get when() {
            return local.suffix;
          },
          get children() {
            var _el$10 = _tmpl$511();
            insert(_el$10, () => local.suffix);
            effect(() => className(_el$10, cn("flex items-center self-stretch shrink-0 border-l border-surface-border bg-surface-overlay text-ink-500", sc().text, sc().pl, sc().pr)));
            return _el$10;
          }
        }), null);
        effect((_p$) => {
          var _v$3 = cn("flex items-center", hasAffix() && ["rounded-lg border overflow-hidden bg-surface-raised", hasError() ? "border-danger-500 focus-within:ring-2 focus-within:ring-inset focus-within:ring-danger-500" : "border-surface-border focus-within:ring-2 focus-within:ring-inset focus-within:ring-primary-500", local.disabled && "bg-surface-dim"], !hasAffix() && "relative"), _v$4 = cn("relative", hasAffix() ? "flex-1 min-w-0" : "w-full");
          _v$3 !== _p$.e && className(_el$6, _p$.e = _v$3);
          _v$4 !== _p$.t && className(_el$8, _p$.t = _v$4);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        return _el$6;
      })(), createComponent(Show, {
        get when() {
          return memo(() => !!(!local.bare && local.helperText))() && !hasError();
        },
        get children() {
          return createComponent(TextField.Description, {
            "class": "mt-2 text-sm text-ink-500",
            get children() {
              return local.helperText;
            }
          });
        }
      }), createComponent(Show, {
        get when() {
          return !local.bare;
        },
        get children() {
          return createComponent(TextField.ErrorMessage, {
            "class": "mt-2 text-sm text-danger-600",
            get children() {
              return local.error;
            }
          });
        }
      })];
    }
  });
}
delegateEvents(["click"]);

// src/utilities/mergeRefs.ts
function mergeRefs3(...refs) {
  return (el) => {
    for (const ref of refs) {
      if (ref == null) continue;
      if (typeof ref === "function") ref(el);
      else if (typeof ref === "object" && "current" in ref) {
        ref.current = el;
      }
    }
  };
}

// src/components/forms/TextArea.tsx
var _tmpl$94 = /* @__PURE__ */ template(`<span class="text-danger-500 ml-0.5"aria-hidden=true>*`);
var _tmpl$212 = /* @__PURE__ */ template(`<span class="text-xs text-ink-500">optional`);
var _tmpl$312 = /* @__PURE__ */ template(`<div class="flex items-center justify-between gap-2 mb-1.5">`);
var _tmpl$412 = /* @__PURE__ */ template(`<div class="mt-1.5 flex items-center justify-between gap-2"><span></span><span>/`);
var resizeClasses = {
  none: "resize-none",
  vertical: "resize-y",
  horizontal: "resize-x",
  both: "resize"
};
function TextArea(props) {
  const [local, others] = splitProps(props, ["label", "error", "helperText", "bare", "required", "optional", "resize", "maxLength", "autoresize", "onValueChange", "onErrorClear", "class", "inputClass", "id", "value", "onInput", "rows", "ref", "disabled"]);
  const hasError = () => !!local.error;
  const valueString = () => typeof local.value === "string" ? local.value : local.value == null ? "" : String(local.value);
  const currentLength = () => valueString().length;
  const maxLen = () => local.maxLength ?? 0;
  const atOrOverLimit = () => maxLen() > 0 && currentLength() >= maxLen();
  const nearLimit = () => maxLen() > 0 && currentLength() >= maxLen() * 0.9 && currentLength() < maxLen();
  const hasMaxLengthError = () => atOrOverLimit();
  const countColorClass = () => atOrOverLimit() ? "text-danger-600 dark:text-danger-400" : nearLimit() ? "text-warning-600 dark:text-warning-400" : "text-ink-500";
  let textareaRef;
  const resizeIfAutoresize = () => {
    const el = textareaRef;
    if (!el || !local.autoresize) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };
  createEffect(() => {
    if (!local.autoresize) return;
    valueString();
    queueMicrotask(resizeIfAutoresize);
  });
  onMount(() => {
    if (local.autoresize) queueMicrotask(resizeIfAutoresize);
  });
  onCleanup(() => {
    if (textareaRef && local.autoresize) textareaRef.style.height = "";
  });
  const handleChange = (val) => {
    if (local.error && local.onErrorClear) local.onErrorClear();
    local.onValueChange?.(val);
  };
  const handleInput = (e) => {
    if (local.onInput) local.onInput(e);
  };
  const resizeClass = () => local.autoresize ? "resize-none" : resizeClasses[local.resize ?? "vertical"];
  const uid2 = createUniqueId();
  const helperId = () => !local.bare && local.helperText && !hasError() ? `ta-${uid2}-help` : void 0;
  const errorId = () => !local.bare && local.error ? `ta-${uid2}-error` : void 0;
  const describedBy = () => {
    const user = others["aria-describedby"];
    const own = [helperId(), errorId()].filter(Boolean).join(" ");
    return user && own ? `${user} ${own}` : user ?? (own || void 0);
  };
  return createComponent(TextField, {
    get value() {
      return memo(() => local.value != null)() ? valueString() : void 0;
    },
    onChange: handleChange,
    get validationState() {
      return hasError() ? "invalid" : void 0;
    },
    get required() {
      return local.required;
    },
    get disabled() {
      return local.disabled;
    },
    get ["class"]() {
      return cn("w-full", local.class);
    },
    get children() {
      return [createComponent(Show, {
        get when() {
          return memo(() => !!!local.bare)() && local.label;
        },
        get children() {
          var _el$ = _tmpl$312();
          insert(_el$, createComponent(TextField.Label, {
            get ["class"]() {
              return cn("block text-sm font-medium", hasError() ? "text-danger-600" : "text-ink-700");
            },
            get children() {
              return [memo(() => local.label), createComponent(Show, {
                get when() {
                  return local.required;
                },
                get children() {
                  return _tmpl$94();
                }
              })];
            }
          }), null);
          insert(_el$, createComponent(Show, {
            get when() {
              return memo(() => !!(local.label && !local.required))() && local.optional;
            },
            get children() {
              return _tmpl$212();
            }
          }), null);
          return _el$;
        }
      }), createComponent(TextField.TextArea, mergeProps({
        ref(r$) {
          var _ref$ = mergeRefs3((el) => textareaRef = el, local.ref);
          typeof _ref$ === "function" && _ref$(r$);
        },
        get id() {
          return local.id;
        },
        onInput: handleInput,
        get rows() {
          return local.rows ?? 3;
        },
        get maxLength() {
          return local.maxLength;
        },
        get ["aria-invalid"]() {
          return hasError() || hasMaxLengthError() ? "true" : void 0;
        },
        get ["aria-describedby"]() {
          return describedBy();
        },
        get ["aria-errormessage"]() {
          return memo(() => !!hasError())() ? errorId() : void 0;
        },
        get ["class"]() {
          return cn("w-full py-3 px-4 rounded-lg transition-all outline-none border text-base text-ink-900 placeholder:text-ink-400 min-h-[80px] bg-surface-raised", resizeClass(), hasError() || hasMaxLengthError() ? "border-danger-500 focus:ring-2 focus:ring-inset focus:ring-danger-500 focus:border-transparent" : "border-surface-border focus:ring-2 focus:ring-inset focus:ring-primary-500 focus:border-transparent", "disabled:bg-surface-dim disabled:text-ink-500 disabled:cursor-not-allowed", local.inputClass);
        }
      }, others)), createComponent(Show, {
        get when() {
          return memo(() => !!(!local.bare && local.maxLength != null))() && local.maxLength > 0;
        },
        get children() {
          var _el$4 = _tmpl$412(), _el$5 = _el$4.firstChild, _el$6 = _el$5.nextSibling, _el$7 = _el$6.firstChild;
          insert(_el$6, currentLength, _el$7);
          insert(_el$6, () => local.maxLength, null);
          effect(() => className(_el$6, cn("text-xs tabular-nums", countColorClass())));
          return _el$4;
        }
      }), createComponent(Show, {
        get when() {
          return memo(() => !!(!local.bare && local.helperText))() && !hasError();
        },
        get children() {
          return createComponent(TextField.Description, {
            get id() {
              return helperId();
            },
            "class": "mt-2 text-sm text-ink-500",
            get children() {
              return local.helperText;
            }
          });
        }
      }), createComponent(Show, {
        get when() {
          return memo(() => !!!local.bare)() && local.error;
        },
        get children() {
          return createComponent(TextField.ErrorMessage, {
            get id() {
              return errorId();
            },
            "class": "mt-2 text-sm text-danger-600",
            get children() {
              return local.error;
            }
          });
        }
      })];
    }
  });
}
var _tmpl$95 = /* @__PURE__ */ template(`<option>`);
var _tmpl$213 = /* @__PURE__ */ template(`<div aria-hidden="true"><input type="text"><select tabindex="-1"><option>`);
function HiddenSelectBase(props) {
  let ref;
  const [local, others] = splitProps(props, ["ref", "onChange", "collection", "selectionManager", "isOpen", "isMultiple", "isVirtualized", "focusTrigger"]);
  const formControlContext = useFormControlContext();
  const [isInternalChangeEvent, setIsInternalChangeEvent] = createSignal(false);
  const renderOption = (key) => {
    const item = local.collection.getItem(key);
    return createComponent(Show, {
      get when() {
        return item?.type === "item";
      },
      get children() {
        const _el$ = _tmpl$95();
        _el$.value = key;
        insert(_el$, () => item?.textValue);
        effect(() => _el$.selected = local.selectionManager.isSelected(key));
        return _el$;
      }
    });
  };
  createEffect(on(() => local.selectionManager.selectedKeys(), (keys, prevKeys) => {
    if (prevKeys && isSameSelection(keys, prevKeys)) {
      return;
    }
    setIsInternalChangeEvent(true);
    ref?.dispatchEvent(new Event("input", {
      bubbles: true,
      cancelable: true
    }));
    ref?.dispatchEvent(new Event("change", {
      bubbles: true,
      cancelable: true
    }));
  }, {
    defer: true
  }));
  return (() => {
    const _el$2 = _tmpl$213(), _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling;
    _el$3.addEventListener("focus", () => local.focusTrigger());
    _el$3.style.setProperty("font-size", "16px");
    _el$4.addEventListener("change", (e) => {
      callHandler(e, local.onChange);
      if (!isInternalChangeEvent()) {
        local.selectionManager.setSelectedKeys(/* @__PURE__ */ new Set([e.target.value]));
      }
      setIsInternalChangeEvent(false);
    });
    const _ref$ = mergeRefs((el) => ref = el, local.ref);
    typeof _ref$ === "function" && use(_ref$, _el$4);
    spread(_el$4, mergeProps({
      get multiple() {
        return local.isMultiple;
      },
      get name() {
        return formControlContext.name();
      },
      get required() {
        return formControlContext.isRequired();
      },
      get disabled() {
        return formControlContext.isDisabled();
      },
      get size() {
        return local.collection.getSize();
      },
      get value() {
        return local.selectionManager.firstSelectedKey() ?? "";
      }
    }, others), false, true);
    insert(_el$4, createComponent(Show, {
      get when() {
        return local.isVirtualized;
      },
      get fallback() {
        return createComponent(For, {
          get each() {
            return [...local.collection.getKeys()];
          },
          children: renderOption
        });
      },
      get children() {
        return createComponent(For, {
          get each() {
            return [...local.selectionManager.selectedKeys()];
          },
          children: renderOption
        });
      }
    }), null);
    effect((_p$) => {
      const _v$ = visuallyHiddenStyles, _v$2 = local.selectionManager.isFocused() || local.isOpen ? -1 : 0, _v$3 = formControlContext.isRequired(), _v$4 = formControlContext.isDisabled(), _v$5 = formControlContext.isReadOnly();
      _p$._v$ = style(_el$2, _v$, _p$._v$);
      _v$2 !== _p$._v$2 && setAttribute(_el$3, "tabindex", _p$._v$2 = _v$2);
      _v$3 !== _p$._v$3 && (_el$3.required = _p$._v$3 = _v$3);
      _v$4 !== _p$._v$4 && (_el$3.disabled = _p$._v$4 = _v$4);
      _v$5 !== _p$._v$5 && (_el$3.readOnly = _p$._v$5 = _v$5);
      return _p$;
    }, {
      _v$: void 0,
      _v$2: void 0,
      _v$3: void 0,
      _v$4: void 0,
      _v$5: void 0
    });
    return _el$2;
  })();
}

// node_modules/@kobalte/core/dist/chunk/2X5XWQIS.js
var cache2 = /* @__PURE__ */ new WeakMap();
function getItemCount(collection) {
  let count = cache2.get(collection);
  if (count != null) {
    return count;
  }
  count = 0;
  for (const item of collection) {
    if (item.type === "item") {
      count++;
    }
  }
  cache2.set(collection, count);
  return count;
}
var listbox_exports = {};
__export(listbox_exports, {
  Item: () => ListboxItem,
  ItemDescription: () => ListboxItemDescription,
  ItemIndicator: () => ListboxItemIndicator,
  ItemLabel: () => ListboxItemLabel,
  Listbox: () => Listbox,
  Root: () => ListboxRoot,
  Section: () => ListboxSection,
  useListboxContext: () => useListboxContext
});
var ListboxContext = createContext();
function useListboxContext() {
  const context = useContext(ListboxContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useListboxContext` must be used within a `Listbox` component");
  }
  return context;
}
var ListboxItemContext = createContext();
function useListboxItemContext() {
  const context = useContext(ListboxItemContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useListboxItemContext` must be used within a `Listbox.Item` component");
  }
  return context;
}
function ListboxItem(props) {
  let ref;
  const listBoxContext = useListboxContext();
  const defaultId = `${listBoxContext.generateId("item")}-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "item", "aria-label", "aria-labelledby", "aria-describedby", "onPointerMove", "onPointerDown", "onPointerUp", "onClick", "onKeyDown", "onMouseDown", "onFocus"]);
  const [labelId, setLabelId] = createSignal();
  const [descriptionId, setDescriptionId] = createSignal();
  const selectionManager = () => listBoxContext.listState().selectionManager();
  const isHighlighted = () => selectionManager().focusedKey() === local.item.key;
  const selectableItem = createSelectableItem({
    key: () => local.item.key,
    selectionManager,
    shouldSelectOnPressUp: listBoxContext.shouldSelectOnPressUp,
    allowsDifferentPressOrigin: () => {
      return listBoxContext.shouldSelectOnPressUp() && listBoxContext.shouldFocusOnHover();
    },
    shouldUseVirtualFocus: listBoxContext.shouldUseVirtualFocus,
    disabled: () => local.item.disabled
  }, () => ref);
  const ariaSelected = () => {
    if (selectionManager().selectionMode() === "none") {
      return void 0;
    }
    return selectableItem.isSelected();
  };
  const isNotSafariMacOS = createMemo(() => !(isMac() && isWebKit()));
  const ariaLabel = () => isNotSafariMacOS() ? local["aria-label"] : void 0;
  const ariaLabelledBy = () => isNotSafariMacOS() ? labelId() : void 0;
  const ariaDescribedBy = () => isNotSafariMacOS() ? descriptionId() : void 0;
  const ariaPosInSet = () => {
    if (!listBoxContext.isVirtualized()) {
      return void 0;
    }
    const index = listBoxContext.listState().collection().getItem(local.item.key)?.index;
    return index != null ? index + 1 : void 0;
  };
  const ariaSetSize = () => {
    if (!listBoxContext.isVirtualized()) {
      return void 0;
    }
    return getItemCount(listBoxContext.listState().collection());
  };
  const onPointerMove = (e) => {
    callHandler(e, local.onPointerMove);
    if (e.pointerType !== "mouse") {
      return;
    }
    if (!selectableItem.isDisabled() && listBoxContext.shouldFocusOnHover()) {
      focusWithoutScrolling(e.currentTarget);
      selectionManager().setFocused(true);
      selectionManager().setFocusedKey(local.item.key);
    }
  };
  const dataset = createMemo(() => ({
    "data-disabled": selectableItem.isDisabled() ? "" : void 0,
    "data-selected": selectableItem.isSelected() ? "" : void 0,
    "data-highlighted": isHighlighted() ? "" : void 0
  }));
  const context = {
    isSelected: selectableItem.isSelected,
    dataset,
    generateId: createGenerateId(() => others.id),
    registerLabelId: createRegisterId(setLabelId),
    registerDescriptionId: createRegisterId(setDescriptionId)
  };
  return createComponent(ListboxItemContext.Provider, {
    value: context,
    get children() {
      return createComponent(Polymorphic, mergeProps({
        as: "li",
        ref(r$) {
          const _ref$ = mergeRefs((el) => ref = el, local.ref);
          typeof _ref$ === "function" && _ref$(r$);
        },
        role: "option",
        get tabIndex() {
          return selectableItem.tabIndex();
        },
        get ["aria-disabled"]() {
          return selectableItem.isDisabled();
        },
        get ["aria-selected"]() {
          return ariaSelected();
        },
        get ["aria-label"]() {
          return ariaLabel();
        },
        get ["aria-labelledby"]() {
          return ariaLabelledBy();
        },
        get ["aria-describedby"]() {
          return ariaDescribedBy();
        },
        get ["aria-posinset"]() {
          return ariaPosInSet();
        },
        get ["aria-setsize"]() {
          return ariaSetSize();
        },
        get ["data-key"]() {
          return selectableItem.dataKey();
        },
        get onPointerDown() {
          return composeEventHandlers([local.onPointerDown, selectableItem.onPointerDown]);
        },
        get onPointerUp() {
          return composeEventHandlers([local.onPointerUp, selectableItem.onPointerUp]);
        },
        get onClick() {
          return composeEventHandlers([local.onClick, selectableItem.onClick]);
        },
        get onKeyDown() {
          return composeEventHandlers([local.onKeyDown, selectableItem.onKeyDown]);
        },
        get onMouseDown() {
          return composeEventHandlers([local.onMouseDown, selectableItem.onMouseDown]);
        },
        get onFocus() {
          return composeEventHandlers([local.onFocus, selectableItem.onFocus]);
        },
        onPointerMove
      }, dataset, others));
    }
  });
}
function ListboxItemDescription(props) {
  const context = useListboxItemContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("description")
  }, props);
  createEffect(() => onCleanup(context.registerDescriptionId(mergedProps.id)));
  return createComponent(Polymorphic, mergeProps({
    as: "div"
  }, () => context.dataset(), mergedProps));
}
function ListboxItemIndicator(props) {
  const context = useListboxItemContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("indicator")
  }, props);
  const [local, others] = splitProps(mergedProps, ["forceMount"]);
  return createComponent(Show, {
    get when() {
      return local.forceMount || context.isSelected();
    },
    get children() {
      return createComponent(Polymorphic, mergeProps({
        as: "div",
        "aria-hidden": "true"
      }, () => context.dataset(), others));
    }
  });
}
function ListboxItemLabel(props) {
  const context = useListboxItemContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("label")
  }, props);
  createEffect(() => onCleanup(context.registerLabelId(mergedProps.id)));
  return createComponent(Polymorphic, mergeProps({
    as: "div"
  }, () => context.dataset(), mergedProps));
}
function ListboxRoot(props) {
  let ref;
  const defaultId = `listbox-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    selectionMode: "single",
    virtualized: false
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "children", "renderItem", "renderSection", "value", "defaultValue", "onChange", "options", "optionValue", "optionTextValue", "optionDisabled", "optionGroupChildren", "state", "keyboardDelegate", "autoFocus", "selectionMode", "shouldFocusWrap", "shouldUseVirtualFocus", "shouldSelectOnPressUp", "shouldFocusOnHover", "allowDuplicateSelectionEvents", "disallowEmptySelection", "selectionBehavior", "selectOnFocus", "disallowTypeAhead", "allowsTabNavigation", "virtualized", "scrollToItem", "scrollRef", "onKeyDown", "onMouseDown", "onFocusIn", "onFocusOut"]);
  const listState = createMemo(() => {
    if (local.state) {
      return local.state;
    }
    return createListState({
      selectedKeys: () => local.value,
      defaultSelectedKeys: () => local.defaultValue,
      onSelectionChange: local.onChange,
      allowDuplicateSelectionEvents: () => access(local.allowDuplicateSelectionEvents),
      disallowEmptySelection: () => access(local.disallowEmptySelection),
      selectionBehavior: () => access(local.selectionBehavior),
      selectionMode: () => access(local.selectionMode),
      dataSource: () => local.options ?? [],
      getKey: () => local.optionValue,
      getTextValue: () => local.optionTextValue,
      getDisabled: () => local.optionDisabled,
      getSectionChildren: () => local.optionGroupChildren
    });
  });
  const selectableList = createSelectableList({
    selectionManager: () => listState().selectionManager(),
    collection: () => listState().collection(),
    autoFocus: () => access(local.autoFocus),
    shouldFocusWrap: () => access(local.shouldFocusWrap),
    keyboardDelegate: () => local.keyboardDelegate,
    disallowEmptySelection: () => access(local.disallowEmptySelection),
    selectOnFocus: () => access(local.selectOnFocus),
    disallowTypeAhead: () => access(local.disallowTypeAhead),
    shouldUseVirtualFocus: () => access(local.shouldUseVirtualFocus),
    allowsTabNavigation: () => access(local.allowsTabNavigation),
    isVirtualized: () => local.virtualized,
    scrollToKey: () => local.scrollToItem
  }, () => ref, () => local.scrollRef?.());
  const context = {
    listState,
    generateId: createGenerateId(() => others.id),
    shouldUseVirtualFocus: () => mergedProps.shouldUseVirtualFocus,
    shouldSelectOnPressUp: () => mergedProps.shouldSelectOnPressUp,
    shouldFocusOnHover: () => mergedProps.shouldFocusOnHover,
    isVirtualized: () => local.virtualized
  };
  return createComponent(ListboxContext.Provider, {
    value: context,
    get children() {
      return createComponent(Polymorphic, mergeProps({
        as: "ul",
        ref(r$) {
          const _ref$ = mergeRefs((el) => ref = el, local.ref);
          typeof _ref$ === "function" && _ref$(r$);
        },
        role: "listbox",
        get tabIndex() {
          return selectableList.tabIndex();
        },
        get ["aria-multiselectable"]() {
          return listState().selectionManager().selectionMode() === "multiple" ? true : void 0;
        },
        get onKeyDown() {
          return composeEventHandlers([local.onKeyDown, selectableList.onKeyDown]);
        },
        get onMouseDown() {
          return composeEventHandlers([local.onMouseDown, selectableList.onMouseDown]);
        },
        get onFocusIn() {
          return composeEventHandlers([local.onFocusIn, selectableList.onFocusIn]);
        },
        get onFocusOut() {
          return composeEventHandlers([local.onFocusOut, selectableList.onFocusOut]);
        }
      }, others, {
        get children() {
          return createComponent(Show, {
            get when() {
              return !local.virtualized;
            },
            get fallback() {
              return local.children?.(listState().collection);
            },
            get children() {
              return createComponent(Key, {
                get each() {
                  return [...listState().collection()];
                },
                by: "key",
                children: (item) => createComponent(Switch, {
                  get children() {
                    return [createComponent(Match, {
                      get when() {
                        return item().type === "section";
                      },
                      get children() {
                        return local.renderSection?.(item());
                      }
                    }), createComponent(Match, {
                      get when() {
                        return item().type === "item";
                      },
                      get children() {
                        return local.renderItem?.(item());
                      }
                    })];
                  }
                })
              });
            }
          });
        }
      }));
    }
  });
}
function ListboxSection(props) {
  return createComponent(Polymorphic, mergeProps({
    as: "li",
    role: "presentation"
  }, props));
}
var Listbox = Object.assign(ListboxRoot, {
  Item: ListboxItem,
  ItemDescription: ListboxItemDescription,
  ItemIndicator: ListboxItemIndicator,
  ItemLabel: ListboxItemLabel,
  Section: ListboxSection
});
var select_exports = {};
__export(select_exports, {
  Arrow: () => PopperArrow,
  Content: () => SelectContent,
  Description: () => FormControlDescription,
  ErrorMessage: () => FormControlErrorMessage,
  HiddenSelect: () => SelectHiddenSelect,
  Icon: () => SelectIcon,
  Item: () => ListboxItem,
  ItemDescription: () => ListboxItemDescription,
  ItemIndicator: () => ListboxItemIndicator,
  ItemLabel: () => ListboxItemLabel,
  Label: () => SelectLabel,
  Listbox: () => SelectListbox,
  Portal: () => SelectPortal,
  Root: () => SelectRoot,
  Section: () => ListboxSection,
  Select: () => Select,
  Trigger: () => SelectTrigger,
  Value: () => SelectValue,
  useSelectContext: () => useSelectContext
});
var SelectContext = createContext();
function useSelectContext() {
  const context = useContext(SelectContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useSelectContext` must be used within a `Select` component");
  }
  return context;
}
function SelectContent(props) {
  let ref;
  const context = useSelectContext();
  const [local, others] = splitProps(props, ["ref", "style", "onCloseAutoFocus", "onFocusOutside"]);
  const onEscapeKeyDown = (e) => {
    context.close();
  };
  const onFocusOutside = (e) => {
    local.onFocusOutside?.(e);
    if (context.isOpen() && context.isModal()) {
      e.preventDefault();
    }
  };
  createHideOutside({
    isDisabled: () => !(context.isOpen() && context.isModal()),
    targets: () => ref ? [ref] : []
  });
  index_default({
    element: () => ref ?? null,
    enabled: () => context.contentPresent() && context.preventScroll()
  });
  createFocusScope({
    trapFocus: () => context.isOpen() && context.isModal(),
    onMountAutoFocus: (e) => {
      e.preventDefault();
    },
    onUnmountAutoFocus: (e) => {
      local.onCloseAutoFocus?.(e);
      if (!e.defaultPrevented) {
        focusWithoutScrolling(context.triggerRef());
        e.preventDefault();
      }
    }
  }, () => ref);
  return createComponent(Show, {
    get when() {
      return context.contentPresent();
    },
    get children() {
      return createComponent(Popper.Positioner, {
        get children() {
          return createComponent(DismissableLayer, mergeProps({
            ref(r$) {
              const _ref$ = mergeRefs((el) => {
                context.setContentRef(el);
                ref = el;
              }, local.ref);
              typeof _ref$ === "function" && _ref$(r$);
            },
            get disableOutsidePointerEvents() {
              return memo(() => !!context.isModal())() && context.isOpen();
            },
            get excludedElements() {
              return [context.triggerRef];
            },
            get style() {
              return combineStyle({
                "--kb-select-content-transform-origin": "var(--kb-popper-content-transform-origin)",
                position: "relative"
              }, local.style);
            },
            onEscapeKeyDown,
            onFocusOutside,
            get onDismiss() {
              return context.close;
            }
          }, () => context.dataset(), others));
        }
      });
    }
  });
}
function SelectHiddenSelect(props) {
  const context = useSelectContext();
  return createComponent(HiddenSelectBase, mergeProps({
    get collection() {
      return context.listState().collection();
    },
    get selectionManager() {
      return context.listState().selectionManager();
    },
    get isOpen() {
      return context.isOpen();
    },
    get isMultiple() {
      return context.isMultiple();
    },
    get isVirtualized() {
      return context.isVirtualized();
    },
    focusTrigger: () => context.triggerRef()?.focus()
  }, props));
}
function SelectIcon(props) {
  const context = useSelectContext();
  const mergedProps = mergeDefaultProps({
    children: "\u25BC"
  }, props);
  return createComponent(Polymorphic, mergeProps({
    as: "span",
    "aria-hidden": "true"
  }, () => context.dataset(), mergedProps));
}
function SelectLabel(props) {
  const context = useSelectContext();
  const [local, others] = splitProps(props, ["onClick"]);
  const onClick = (e) => {
    callHandler(e, local.onClick);
    if (!context.isDisabled()) {
      context.triggerRef()?.focus();
    }
  };
  return createComponent(FormControlLabel, mergeProps({
    as: "span",
    onClick
  }, others));
}
function SelectListbox(props) {
  const context = useSelectContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("listbox")
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "id", "onKeyDown"]);
  createEffect(() => onCleanup(context.registerListboxId(local.id)));
  const onKeyDown = (e) => {
    callHandler(e, local.onKeyDown);
    if (e.key === "Escape") {
      e.preventDefault();
    }
  };
  return createComponent(ListboxRoot, mergeProps({
    ref(r$) {
      const _ref$ = mergeRefs(context.setListboxRef, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get id() {
      return local.id;
    },
    get state() {
      return context.listState();
    },
    get virtualized() {
      return context.isVirtualized();
    },
    get autoFocus() {
      return context.autoFocus();
    },
    shouldSelectOnPressUp: true,
    shouldFocusOnHover: true,
    get shouldFocusWrap() {
      return context.shouldFocusWrap();
    },
    get disallowTypeAhead() {
      return context.disallowTypeAhead();
    },
    get ["aria-labelledby"]() {
      return context.listboxAriaLabelledBy();
    },
    get renderItem() {
      return context.renderItem;
    },
    get renderSection() {
      return context.renderSection;
    },
    onKeyDown
  }, others));
}
function SelectPortal(props) {
  const context = useSelectContext();
  return createComponent(Show, {
    get when() {
      return context.contentPresent();
    },
    get children() {
      return createComponent(Portal, props);
    }
  });
}
function SelectBase(props) {
  const defaultId = `select-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    selectionMode: "single",
    disallowEmptySelection: false,
    closeOnSelection: props.selectionMode === "single",
    allowDuplicateSelectionEvents: true,
    gutter: 8,
    sameWidth: true,
    modal: false
  }, props);
  const [local, popperProps, formControlProps, others] = splitProps(mergedProps, ["itemComponent", "sectionComponent", "open", "defaultOpen", "onOpenChange", "value", "defaultValue", "onChange", "placeholder", "options", "optionValue", "optionTextValue", "optionDisabled", "optionGroupChildren", "keyboardDelegate", "allowDuplicateSelectionEvents", "disallowEmptySelection", "closeOnSelection", "disallowTypeAhead", "shouldFocusWrap", "selectionBehavior", "selectionMode", "virtualized", "modal", "preventScroll", "forceMount"], ["getAnchorRect", "placement", "gutter", "shift", "flip", "slide", "overlap", "sameWidth", "fitViewport", "hideWhenDetached", "detachedPadding", "arrowPadding", "overflowPadding"], FORM_CONTROL_PROP_NAMES);
  const [triggerId, setTriggerId] = createSignal();
  const [valueId, setValueId] = createSignal();
  const [listboxId, setListboxId] = createSignal();
  const [triggerRef, setTriggerRef] = createSignal();
  const [contentRef, setContentRef] = createSignal();
  const [listboxRef, setListboxRef] = createSignal();
  const [listboxAriaLabelledBy, setListboxAriaLabelledBy] = createSignal();
  const [focusStrategy, setFocusStrategy] = createSignal(true);
  const getOptionValue = (option) => {
    const optionValue = local.optionValue;
    if (optionValue == null) {
      return String(option);
    }
    return String(isFunction(optionValue) ? optionValue(option) : option[optionValue]);
  };
  const flattenOptions = createMemo(() => {
    const optionGroupChildren = local.optionGroupChildren;
    if (optionGroupChildren == null) {
      return local.options;
    }
    return local.options.flatMap((item) => item[optionGroupChildren] ?? item);
  });
  const flattenOptionKeys = createMemo(() => {
    return flattenOptions().map((option) => getOptionValue(option));
  });
  const getOptionsFromValues = (values) => {
    return [...values].map((value) => flattenOptions().find((option) => getOptionValue(option) === value)).filter((option) => option != null);
  };
  const disclosureState = createDisclosureState({
    open: () => local.open,
    defaultOpen: () => local.defaultOpen,
    onOpenChange: (isOpen) => local.onOpenChange?.(isOpen)
  });
  const listState = createListState({
    selectedKeys: () => {
      if (local.value != null) {
        return local.value.map(getOptionValue);
      }
      return local.value;
    },
    defaultSelectedKeys: () => {
      if (local.defaultValue != null) {
        return local.defaultValue.map(getOptionValue);
      }
      return local.defaultValue;
    },
    onSelectionChange: (selectedKeys) => {
      local.onChange?.(getOptionsFromValues(selectedKeys));
      if (local.closeOnSelection) {
        close();
      }
    },
    allowDuplicateSelectionEvents: () => access(local.allowDuplicateSelectionEvents),
    disallowEmptySelection: () => access(local.disallowEmptySelection),
    selectionBehavior: () => access(local.selectionBehavior),
    selectionMode: () => local.selectionMode,
    dataSource: () => local.options ?? [],
    getKey: () => local.optionValue,
    getTextValue: () => local.optionTextValue,
    getDisabled: () => local.optionDisabled,
    getSectionChildren: () => local.optionGroupChildren
  });
  const selectedOptions = createMemo(() => {
    return getOptionsFromValues(listState.selectionManager().selectedKeys());
  });
  const removeOptionFromSelection = (option) => {
    listState.selectionManager().toggleSelection(getOptionValue(option));
  };
  const {
    present: contentPresent
  } = index_default2({
    show: () => local.forceMount || disclosureState.isOpen(),
    element: () => contentRef() ?? null
  });
  const focusListbox = () => {
    const listboxEl = listboxRef();
    if (listboxEl) {
      focusWithoutScrolling(listboxEl);
    }
  };
  const open = (focusStrategy2) => {
    if (local.options.length <= 0) {
      return;
    }
    setFocusStrategy(focusStrategy2);
    disclosureState.open();
    let focusedKey = listState.selectionManager().firstSelectedKey();
    if (focusedKey == null) {
      if (focusStrategy2 === "first") {
        focusedKey = listState.collection().getFirstKey();
      } else if (focusStrategy2 === "last") {
        focusedKey = listState.collection().getLastKey();
      }
    }
    focusListbox();
    listState.selectionManager().setFocused(true);
    listState.selectionManager().setFocusedKey(focusedKey);
  };
  const close = () => {
    disclosureState.close();
    listState.selectionManager().setFocused(false);
    listState.selectionManager().setFocusedKey(void 0);
  };
  const toggle = (focusStrategy2) => {
    if (disclosureState.isOpen()) {
      close();
    } else {
      open(focusStrategy2);
    }
  };
  const {
    formControlContext
  } = createFormControl(formControlProps);
  createFormResetListener(triggerRef, () => {
    const defaultSelectedKeys = local.defaultValue ? [...local.defaultValue].map(getOptionValue) : new Selection();
    listState.selectionManager().setSelectedKeys(defaultSelectedKeys);
  });
  const collator = createCollator({
    usage: "search",
    sensitivity: "base"
  });
  const delegate = createMemo(() => {
    const keyboardDelegate = access(local.keyboardDelegate);
    if (keyboardDelegate) {
      return keyboardDelegate;
    }
    return new ListKeyboardDelegate(listState.collection, void 0, collator);
  });
  const renderItem = (item) => {
    return local.itemComponent?.({
      item
    });
  };
  const renderSection = (section) => {
    return local.sectionComponent?.({
      section
    });
  };
  createEffect(on([flattenOptionKeys], ([flattenOptionKeys2]) => {
    const currentSelectedKeys = [...listState.selectionManager().selectedKeys()];
    const keysToKeep = currentSelectedKeys.filter((key) => flattenOptionKeys2.includes(key));
    listState.selectionManager().setSelectedKeys(keysToKeep);
  }, {
    defer: true
  }));
  const dataset = createMemo(() => ({
    "data-expanded": disclosureState.isOpen() ? "" : void 0,
    "data-closed": !disclosureState.isOpen() ? "" : void 0
  }));
  const context = {
    dataset,
    isOpen: disclosureState.isOpen,
    isDisabled: () => formControlContext.isDisabled() ?? false,
    isMultiple: () => access(local.selectionMode) === "multiple",
    isVirtualized: () => local.virtualized ?? false,
    isModal: () => local.modal ?? false,
    preventScroll: () => local.preventScroll ?? context.isModal(),
    disallowTypeAhead: () => local.disallowTypeAhead ?? false,
    shouldFocusWrap: () => local.shouldFocusWrap ?? false,
    selectedOptions,
    contentPresent,
    autoFocus: focusStrategy,
    triggerRef,
    listState: () => listState,
    keyboardDelegate: delegate,
    triggerId,
    valueId,
    listboxId,
    listboxAriaLabelledBy,
    setListboxAriaLabelledBy,
    setTriggerRef,
    setContentRef,
    setListboxRef,
    open,
    close,
    toggle,
    placeholder: () => local.placeholder,
    renderItem,
    renderSection,
    removeOptionFromSelection,
    generateId: createGenerateId(() => access(formControlProps.id)),
    registerTriggerId: createRegisterId(setTriggerId),
    registerValueId: createRegisterId(setValueId),
    registerListboxId: createRegisterId(setListboxId)
  };
  return createComponent(FormControlContext.Provider, {
    value: formControlContext,
    get children() {
      return createComponent(SelectContext.Provider, {
        value: context,
        get children() {
          return createComponent(Popper, mergeProps({
            anchorRef: triggerRef,
            contentRef
          }, popperProps, {
            get children() {
              return createComponent(Polymorphic, mergeProps({
                as: "div",
                role: "group",
                get id() {
                  return access(formControlProps.id);
                }
              }, () => formControlContext.dataset(), dataset, others));
            }
          }));
        }
      });
    }
  });
}
function SelectRoot(props) {
  const [local, others] = splitProps(props, ["value", "defaultValue", "onChange", "multiple"]);
  const value = createMemo(() => {
    if (local.value != null) {
      return local.multiple ? local.value : [local.value];
    }
    return local.value;
  });
  const defaultValue = createMemo(() => {
    if (local.defaultValue != null) {
      return local.multiple ? local.defaultValue : [local.defaultValue];
    }
    return local.defaultValue;
  });
  const onChange = (val) => {
    if (val === value())
      return;
    if (local.multiple) {
      local.onChange?.(val ?? []);
    } else {
      local.onChange?.(val[0] ?? null);
    }
  };
  return createComponent(SelectBase, mergeProps({
    get value() {
      return value();
    },
    get defaultValue() {
      return defaultValue();
    },
    onChange,
    get selectionMode() {
      return local.multiple ? "multiple" : "single";
    }
  }, others));
}
function SelectTrigger(props) {
  const formControlContext = useFormControlContext();
  const context = useSelectContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("trigger")
  }, props);
  const [local, formControlFieldProps, others] = splitProps(mergedProps, ["ref", "disabled", "onPointerDown", "onClick", "onKeyDown", "onFocus", "onBlur"], FORM_CONTROL_FIELD_PROP_NAMES);
  const selectionManager = () => context.listState().selectionManager();
  const keyboardDelegate = () => context.keyboardDelegate();
  const isDisabled = () => local.disabled || context.isDisabled();
  const {
    fieldProps
  } = createFormControlField(formControlFieldProps);
  const {
    typeSelectHandlers
  } = createTypeSelect({
    keyboardDelegate,
    selectionManager,
    onTypeSelect: (key) => selectionManager().select(key)
  });
  const ariaLabelledBy = () => {
    return [context.listboxAriaLabelledBy(), context.valueId()].filter(Boolean).join(" ") || void 0;
  };
  const onPointerDown = (e) => {
    callHandler(e, local.onPointerDown);
    e.currentTarget.dataset.pointerType = e.pointerType;
    if (!isDisabled() && e.pointerType !== "touch" && e.button === 0) {
      e.preventDefault();
      context.toggle(true);
    }
  };
  const onClick = (e) => {
    callHandler(e, local.onClick);
    if (!isDisabled() && e.currentTarget.dataset.pointerType === "touch") {
      context.toggle(true);
    }
  };
  const onKeyDown = (e) => {
    callHandler(e, local.onKeyDown);
    if (isDisabled()) {
      return;
    }
    callHandler(e, typeSelectHandlers.onKeyDown);
    switch (e.key) {
      case "Enter":
      case " ":
      case "ArrowDown":
        e.stopPropagation();
        e.preventDefault();
        context.toggle("first");
        break;
      case "ArrowUp":
        e.stopPropagation();
        e.preventDefault();
        context.toggle("last");
        break;
      case "ArrowLeft": {
        e.preventDefault();
        if (context.isMultiple()) {
          return;
        }
        const firstSelectedKey = selectionManager().firstSelectedKey();
        const key = firstSelectedKey != null ? keyboardDelegate().getKeyAbove?.(firstSelectedKey) : keyboardDelegate().getFirstKey?.();
        if (key != null) {
          selectionManager().select(key);
        }
        break;
      }
      case "ArrowRight": {
        e.preventDefault();
        if (context.isMultiple()) {
          return;
        }
        const firstSelectedKey = selectionManager().firstSelectedKey();
        const key = firstSelectedKey != null ? keyboardDelegate().getKeyBelow?.(firstSelectedKey) : keyboardDelegate().getFirstKey?.();
        if (key != null) {
          selectionManager().select(key);
        }
        break;
      }
    }
  };
  const onFocus = (e) => {
    callHandler(e, local.onFocus);
    if (selectionManager().isFocused()) {
      return;
    }
    selectionManager().setFocused(true);
  };
  const onBlur = (e) => {
    callHandler(e, local.onBlur);
    if (context.isOpen()) {
      return;
    }
    selectionManager().setFocused(false);
  };
  createEffect(() => onCleanup(context.registerTriggerId(fieldProps.id())));
  createEffect(() => {
    context.setListboxAriaLabelledBy([fieldProps.ariaLabelledBy(), fieldProps.ariaLabel() && !fieldProps.ariaLabelledBy() ? fieldProps.id() : null].filter(Boolean).join(" ") || void 0);
  });
  return createComponent(ButtonRoot, mergeProps({
    ref(r$) {
      const _ref$ = mergeRefs(context.setTriggerRef, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get id() {
      return fieldProps.id();
    },
    get disabled() {
      return isDisabled();
    },
    "aria-haspopup": "listbox",
    get ["aria-expanded"]() {
      return context.isOpen();
    },
    get ["aria-controls"]() {
      return memo(() => !!context.isOpen())() ? context.listboxId() : void 0;
    },
    get ["aria-label"]() {
      return fieldProps.ariaLabel();
    },
    get ["aria-labelledby"]() {
      return ariaLabelledBy();
    },
    get ["aria-describedby"]() {
      return fieldProps.ariaDescribedBy();
    },
    onPointerDown,
    onClick,
    onKeyDown,
    onFocus,
    onBlur
  }, () => context.dataset(), () => formControlContext.dataset(), others));
}
function SelectValue(props) {
  const formControlContext = useFormControlContext();
  const context = useSelectContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("value")
  }, props);
  const [local, others] = splitProps(mergedProps, ["id", "children"]);
  const selectionManager = () => context.listState().selectionManager();
  const isSelectionEmpty = () => {
    const selectedKeys = selectionManager().selectedKeys();
    if (selectedKeys.size === 1 && selectedKeys.has("")) {
      return true;
    }
    return selectionManager().isEmpty();
  };
  createEffect(() => onCleanup(context.registerValueId(local.id)));
  return createComponent(Polymorphic, mergeProps({
    as: "span",
    get id() {
      return local.id;
    },
    get ["data-placeholder-shown"]() {
      return isSelectionEmpty() ? "" : void 0;
    }
  }, () => formControlContext.dataset(), others, {
    get children() {
      return createComponent(Show, {
        get when() {
          return !isSelectionEmpty();
        },
        get fallback() {
          return context.placeholder();
        },
        get children() {
          return createComponent(SelectValueChild, {
            state: {
              selectedOption: () => context.selectedOptions()[0],
              selectedOptions: () => context.selectedOptions(),
              remove: (option) => context.removeOptionFromSelection(option),
              clear: () => selectionManager().clearSelection()
            },
            get children() {
              return local.children;
            }
          });
        }
      });
    }
  }));
}
function SelectValueChild(props) {
  const resolvedChildren = children(() => {
    const body = props.children;
    return isFunction(body) ? body(props.state) : body;
  });
  return memo(resolvedChildren);
}
var Select = Object.assign(SelectRoot, {
  Arrow: PopperArrow,
  Content: SelectContent,
  Description: FormControlDescription,
  ErrorMessage: FormControlErrorMessage,
  HiddenSelect: SelectHiddenSelect,
  Icon: SelectIcon,
  Item: ListboxItem,
  ItemDescription: ListboxItemDescription,
  ItemIndicator: ListboxItemIndicator,
  ItemLabel: ListboxItemLabel,
  Label: SelectLabel,
  Listbox: SelectListbox,
  Portal: SelectPortal,
  Section: ListboxSection,
  Trigger: SelectTrigger,
  Value: SelectValue
});

// src/components/forms/Select.tsx
var _tmpl$96 = /* @__PURE__ */ template(`<span class="size-2.5 shrink-0 rounded-full border border-ink-200/80"aria-hidden=true>`);
var _tmpl$214 = /* @__PURE__ */ template(`<span class="flex-shrink-0 text-ink-500">`);
var _tmpl$313 = /* @__PURE__ */ template(`<span class="flex min-w-0 items-center gap-2"><span class="min-w-0 truncate">`);
var _tmpl$413 = /* @__PURE__ */ template(`<div class="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-400 select-none">`);
var _tmpl$512 = /* @__PURE__ */ template(`<span class="ml-0.5 text-danger-500"aria-hidden=true>*`);
var _tmpl$612 = /* @__PURE__ */ template(`<span class="text-xs text-ink-500">optional`);
var _tmpl$711 = /* @__PURE__ */ template(`<div class="flex items-center justify-between mb-1.5">`);
var _tmpl$810 = /* @__PURE__ */ template(`<button type=button class="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-ink-400 hover:text-ink-700 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$97 = /* @__PURE__ */ template(`<div>`);
var _tmpl$02 = /* @__PURE__ */ template(`<div class="shrink-0 border-b border-surface-border p-2"><input type=text>`);
var _tmpl$110 = /* @__PURE__ */ template(`<span class=truncate>`);
var _tmpl$102 = /* @__PURE__ */ template(`<span class="shrink-0 text-ink-500">`);
var _tmpl$112 = /* @__PURE__ */ template(`<span class="min-w-0 flex-1 truncate text-left flex items-center gap-2"><span class="min-w-0 truncate">`);
function statusColorStyle(color) {
  if (color == null || color === "") return void 0;
  const t = color.trim();
  if (t.startsWith("#") || t.startsWith("rgb") || /^[a-z]+$/i.test(t)) return t;
  return void 0;
}
function resolveOptionIcon(icon2) {
  return typeof icon2 === "function" ? icon2() : icon2;
}
function StatusDot(props) {
  const style3 = () => {
    const c = statusColorStyle(props.color);
    return c ? {
      "background-color": c
    } : void 0;
  };
  return (() => {
    var _el$ = _tmpl$96();
    effect((_p$) => {
      var _v$ = !statusColorStyle(props.color), _v$2 = style3();
      _v$ !== _p$.e && _el$.classList.toggle("bg-ink-400", _p$.e = _v$);
      _p$.t = style(_el$, _v$2, _p$.t);
      return _p$;
    }, {
      e: void 0,
      t: void 0
    });
    return _el$;
  })();
}
var Select2 = (props) => {
  const [local, others] = splitProps(props, [
    "label",
    "error",
    "helperText",
    "bare",
    "required",
    "optional",
    "options",
    "groups",
    "placeholder",
    "value",
    "onValueChange",
    "onErrorClear",
    "disabled",
    "class",
    "triggerClass",
    "size",
    "searchable",
    "clearable",
    "modal",
    "ref",
    "id",
    // aria-* on the wrapper would miss the actual trigger; forward these to KobalteSelect instead.
    "aria-label",
    "aria-labelledby"
  ]);
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const contextSize = useComponentSize();
  const [searchQuery, setSearchQuery] = createSignal("");
  const sc = () => inputSizeConfig[local.size ?? contextSize ?? "md"];
  const hasError = () => !!local.error;
  const uid2 = createUniqueId();
  const helperId = () => !local.bare && local.helperText ? `select-${uid2}-help` : void 0;
  const errorId = () => !local.bare && local.error ? `select-${uid2}-error` : void 0;
  const describedBy = () => [helperId(), errorId()].filter(Boolean).join(" ") || void 0;
  const allFlatOptions = () => {
    if (local.options) return local.options;
    if (local.groups) return local.groups.flatMap((g) => g.options);
    return [];
  };
  const selectedOption = () => local.value != null ? allFlatOptions().find((opt) => opt.value === local.value) : void 0;
  const showClear = () => !!local.clearable && !local.disabled && !!local.value && !!selectedOption();
  const controlledValue = () => local.value != null ? selectedOption() ?? null : void 0;
  const filteredOptions = () => {
    const opts = local.options ?? [];
    if (!local.searchable) return opts;
    const q = searchQuery().trim().toLowerCase();
    if (!q) return opts;
    const selected = selectedOption();
    const filtered = opts.filter((o) => o.label.toLowerCase().includes(q));
    if (selected && !filtered.some((o) => o.value === selected.value)) return [selected, ...filtered];
    return filtered;
  };
  const filteredGroups = () => {
    const grps = local.groups ?? [];
    if (!local.searchable) return grps;
    const q = searchQuery().trim().toLowerCase();
    if (!q) return grps;
    const selectedVal = local.value;
    return grps.map((g) => ({
      ...g,
      options: g.options.filter((o) => o.label.toLowerCase().includes(q) || o.value === selectedVal)
    })).filter((g) => g.options.length > 0);
  };
  const handleChange = (option) => {
    if (local.error && local.onErrorClear) {
      local.onErrorClear();
    }
    local.onValueChange?.(option ? option.value : "");
  };
  let searchInputRef;
  const handleOpenChange = (open) => {
    if (!open) setSearchQuery("");
    else if (local.searchable) {
      requestAnimationFrame(() => searchInputRef?.focus());
    }
  };
  const observeHighlightedScrollIntoView = (el) => {
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.attributeName === "data-highlighted" && m.target instanceof HTMLElement && m.target.hasAttribute("data-highlighted") && typeof m.target.scrollIntoView === "function") {
          m.target.scrollIntoView({
            block: "nearest"
          });
        }
      }
    });
    observer.observe(el, {
      attributes: true,
      attributeFilter: ["data-highlighted"],
      subtree: true
    });
    onCleanup(() => observer.disconnect());
  };
  const renderItem = (itemProps) => createComponent(Select.Item, {
    get item() {
      return itemProps.item;
    },
    "class": "relative flex items-center justify-between px-4 py-2.5 text-sm cursor-pointer outline-none text-ink-900 data-[highlighted]:bg-primary-50 data-[highlighted]:text-primary-900 data-[disabled]:bg-surface-dim data-[disabled]:text-ink-500 data-[disabled]:cursor-not-allowed",
    get children() {
      return [createComponent(Select.ItemLabel, {
        "class": "flex-1",
        get children() {
          var _el$2 = _tmpl$313(), _el$4 = _el$2.firstChild;
          insert(_el$2, createComponent(Show, {
            get when() {
              return statusColorStyle(itemProps.item.rawValue.color);
            },
            get children() {
              return createComponent(StatusDot, {
                get color() {
                  return itemProps.item.rawValue.color;
                }
              });
            }
          }), _el$4);
          insert(_el$2, createComponent(Show, {
            get when() {
              return itemProps.item.rawValue.icon;
            },
            get children() {
              var _el$3 = _tmpl$214();
              insert(_el$3, () => resolveOptionIcon(itemProps.item.rawValue.icon));
              return _el$3;
            }
          }), _el$4);
          insert(_el$4, () => itemProps.item.rawValue.label);
          return _el$2;
        }
      }), createComponent(Select.ItemIndicator, {
        "class": "inline-flex items-center",
        get children() {
          return icons.check({
            class: "w-4 h-4 text-primary-500",
            "aria-hidden": "true"
          });
        }
      })];
    }
  });
  const renderSection = (sectionProps) => createComponent(Select.Section, {
    "class": "[&+&]:border-t [&+&]:border-surface-border [&+&]:mt-1 [&+&]:pt-1",
    get children() {
      var _el$5 = _tmpl$413();
      insert(_el$5, () => sectionProps.section.rawValue.group);
      return _el$5;
    }
  });
  const renderInner = () => [createComponent(Show, {
    get when() {
      return memo(() => !!!local.bare)() && local.label;
    },
    get children() {
      var _el$6 = _tmpl$711();
      insert(_el$6, createComponent(Select.Label, {
        get ["class"]() {
          return cn("block text-sm font-medium", hasError() ? "text-danger-600" : "text-ink-700");
        },
        get children() {
          return [memo(() => local.label), createComponent(Show, {
            get when() {
              return local.required;
            },
            get children() {
              return _tmpl$512();
            }
          })];
        }
      }), null);
      insert(_el$6, createComponent(Show, {
        get when() {
          return memo(() => !!(local.label && !local.required))() && local.optional;
        },
        get children() {
          return _tmpl$612();
        }
      }), null);
      return _el$6;
    }
  }), (() => {
    var _el$9 = _tmpl$97();
    insert(_el$9, createComponent(Select.Trigger, {
      get ["aria-invalid"]() {
        return hasError() ? "true" : void 0;
      },
      get ["aria-describedby"]() {
        return describedBy();
      },
      get ["aria-errormessage"]() {
        return memo(() => !!hasError())() ? errorId() : void 0;
      },
      get ["class"]() {
        return cn("w-full h-full min-w-0 flex items-center gap-1 rounded-lg transition-all outline-none bg-transparent text-ink-900 text-left border-0 focus:ring-0", sc().py, sc().text, sc().pl, sc().pr, hasError() ? "focus:border-transparent" : "", "disabled:bg-surface-dim disabled:text-ink-500 disabled:cursor-not-allowed", "data-[placeholder-shown]:text-ink-400", showClear() && "pr-8", local.triggerClass);
      },
      get children() {
        return [createComponent(Select.Value, {
          "class": "min-w-0 flex-1 truncate text-left basis-0",
          children: (state) => {
            const sel = state.selectedOption();
            const opt = sel && sel.value != null ? allFlatOptions().find((o) => o.value === sel.value) ?? sel : sel;
            if (!opt) return (() => {
              var _el$12 = _tmpl$110();
              insert(_el$12, () => local.placeholder || (zh() ? "\u8BF7\u9009\u62E9" : "Select an option"));
              return _el$12;
            })();
            return (() => {
              var _el$13 = _tmpl$112(), _el$15 = _el$13.firstChild;
              insert(_el$13, createComponent(Show, {
                get when() {
                  return statusColorStyle(opt.color);
                },
                get children() {
                  return createComponent(StatusDot, {
                    get color() {
                      return opt.color;
                    }
                  });
                }
              }), _el$15);
              insert(_el$13, createComponent(Show, {
                get when() {
                  return opt.icon;
                },
                get children() {
                  var _el$14 = _tmpl$102();
                  insert(_el$14, () => resolveOptionIcon(opt.icon));
                  return _el$14;
                }
              }), _el$15);
              insert(_el$15, () => opt.label);
              return _el$13;
            })();
          }
        }), createComponent(Show, {
          get when() {
            return !showClear();
          },
          get children() {
            return createComponent(Select.Icon, {
              "class": "inline-flex shrink-0 w-4 items-center justify-center text-ink-400",
              get children() {
                return icons.chevronDown({
                  class: "h-3.5 w-3.5",
                  "aria-hidden": "true"
                });
              }
            });
          }
        })];
      }
    }), null);
    insert(_el$9, createComponent(Show, {
      get when() {
        return showClear();
      },
      get children() {
        var _el$0 = _tmpl$810();
        _el$0.$$click = (e) => {
          e.stopPropagation();
          handleChange(null);
        };
        insert(_el$0, () => icons.close({
          class: "h-3.5 w-3.5",
          "aria-hidden": "true"
        }));
        effect(() => setAttribute(_el$0, "aria-label", zh() ? "\u6E05\u9664\u9009\u62E9" : "Clear selection"));
        return _el$0;
      }
    }), null);
    effect(() => className(_el$9, cn("w-full flex flex-col min-h-0 relative rounded-lg border transition-all overflow-hidden", sc().h, hasError() ? "border-danger-500 focus-within:ring-2 focus-within:ring-inset focus-within:ring-danger-500 focus-within:border-transparent" : "border-surface-border focus-within:ring-2 focus-within:ring-inset focus-within:ring-primary-500 focus-within:border-transparent", "bg-surface-raised")));
    return _el$9;
  })(), createComponent(Show, {
    get when() {
      return memo(() => !!(!local.bare && !hasError()))() && local.helperText;
    },
    get children() {
      return createComponent(Select.Description, {
        get id() {
          return helperId();
        },
        "class": "mt-2 text-sm text-ink-500",
        get children() {
          return local.helperText;
        }
      });
    }
  }), createComponent(Show, {
    get when() {
      return memo(() => !!!local.bare)() && hasError();
    },
    get children() {
      return createComponent(Select.ErrorMessage, {
        get id() {
          return errorId();
        },
        "class": "mt-2 text-sm text-danger-600",
        get children() {
          return local.error;
        }
      });
    }
  }), createComponent(Select.Portal, {
    get children() {
      return createComponent(Select.Content, {
        "data-kb-top-layer": true,
        get ["class"]() {
          return cn("bg-surface-raised rounded-lg border border-surface-border shadow-lg mt-2 z-[100] flex flex-col max-h-60", local.searchable ? "py-0 overflow-hidden" : "py-1 overflow-auto");
        },
        get children() {
          return [createComponent(Show, {
            get when() {
              return local.searchable;
            },
            get children() {
              var _el$1 = _tmpl$02(), _el$10 = _el$1.firstChild;
              _el$1.$$mousedown = (e) => e.stopPropagation();
              _el$1.$$pointerdown = (e) => e.stopPropagation();
              _el$1.$$keydown = (e) => e.stopPropagation();
              _el$10.$$input = (e) => setSearchQuery(e.currentTarget.value);
              use((el) => searchInputRef = el, _el$10);
              effect((_p$) => {
                var _v$3 = zh() ? "\u641C\u7D22..." : "Search...", _v$4 = cn("h-9 w-full rounded-md border border-surface-border bg-surface-raised px-3 py-1.5 text-sm text-ink-900 placeholder:text-ink-400 outline-none focus:ring-2 focus:ring-inset focus:border-transparent", hasError() ? "focus:ring-danger-500" : "focus:ring-primary-500");
                _v$3 !== _p$.e && setAttribute(_el$10, "placeholder", _p$.e = _v$3);
                _v$4 !== _p$.t && className(_el$10, _p$.t = _v$4);
                return _p$;
              }, {
                e: void 0,
                t: void 0
              });
              effect(() => _el$10.value = searchQuery());
              return _el$1;
            }
          }), (() => {
            var _el$11 = _tmpl$97();
            use(observeHighlightedScrollIntoView, _el$11);
            insert(_el$11, createComponent(Select.Listbox, {
              "class": "outline-none"
            }));
            effect(() => className(_el$11, cn("outline-none min-h-0", local.searchable && "flex-1 overflow-auto py-1")));
            return _el$11;
          })()];
        }
      });
    }
  })];
  return (() => {
    var _el$16 = _tmpl$97();
    var _ref$ = local.ref;
    typeof _ref$ === "function" ? use(_ref$, _el$16) : local.ref = _el$16;
    spread(_el$16, mergeProps({
      get id() {
        return local.id;
      },
      get ["class"]() {
        return cn("w-full", local.class);
      }
    }, others), false, true);
    insert(_el$16, createComponent(Show, {
      get when() {
        return memo(() => !!local.groups)() && local.groups.length > 0;
      },
      get fallback() {
        return createComponent(Select, {
          get value() {
            return controlledValue();
          },
          onChange: handleChange,
          get options() {
            return filteredOptions();
          },
          onOpenChange: handleOpenChange,
          optionValue: "value",
          optionTextValue: "label",
          get placeholder() {
            return local.placeholder || (zh() ? "\u8BF7\u9009\u62E9" : "Select an option");
          },
          get disabled() {
            return local.disabled;
          },
          get validationState() {
            return hasError() ? "invalid" : void 0;
          },
          closeOnSelection: true,
          allowDuplicateSelectionEvents: false,
          itemComponent: renderItem,
          get modal() {
            return local.modal;
          },
          get ["aria-label"]() {
            return local["aria-label"];
          },
          get ["aria-labelledby"]() {
            return local["aria-labelledby"];
          },
          get children() {
            return renderInner();
          }
        });
      },
      get children() {
        return createComponent(Select, {
          get value() {
            return controlledValue();
          },
          onChange: handleChange,
          get options() {
            return filteredGroups();
          },
          onOpenChange: handleOpenChange,
          optionValue: "value",
          optionTextValue: "label",
          optionGroupChildren: "options",
          get placeholder() {
            return local.placeholder || (zh() ? "\u8BF7\u9009\u62E9" : "Select an option");
          },
          get disabled() {
            return local.disabled;
          },
          get validationState() {
            return hasError() ? "invalid" : void 0;
          },
          closeOnSelection: true,
          allowDuplicateSelectionEvents: false,
          itemComponent: renderItem,
          sectionComponent: renderSection,
          get modal() {
            return local.modal;
          },
          get ["aria-label"]() {
            return local["aria-label"];
          },
          get ["aria-labelledby"]() {
            return local["aria-labelledby"];
          },
          get children() {
            return renderInner();
          }
        });
      }
    }));
    return _el$16;
  })();
};
delegateEvents(["click", "keydown", "pointerdown", "mousedown", "input"]);
var ComboboxContext = createContext();
function useComboboxContext() {
  const context = useContext(ComboboxContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useComboboxContext` must be used within a `Combobox` component");
  }
  return context;
}
function ComboboxContent(props) {
  let ref;
  const context = useComboboxContext();
  const [local, others] = splitProps(props, ["ref", "style", "onCloseAutoFocus", "onFocusOutside"]);
  const dismiss = () => {
    context.resetInputValue(context.listState().selectionManager().selectedKeys());
    context.close();
    setTimeout(() => {
      context.close();
    });
  };
  const onFocusOutside = (e) => {
    local.onFocusOutside?.(e);
    if (context.isOpen() && context.isModal()) {
      e.preventDefault();
    }
  };
  createHideOutside({
    isDisabled: () => !(context.isOpen() && context.isModal()),
    targets: () => {
      const excludedElements = [];
      if (ref) {
        excludedElements.push(ref);
      }
      const controlEl = context.controlRef();
      if (controlEl) {
        excludedElements.push(controlEl);
      }
      return excludedElements;
    }
  });
  index_default({
    element: () => ref ?? null,
    enabled: () => context.contentPresent() && context.preventScroll()
  });
  createFocusScope({
    trapFocus: () => context.isOpen() && context.isModal(),
    onMountAutoFocus: (e) => {
      e.preventDefault();
    },
    onUnmountAutoFocus: (e) => {
      local.onCloseAutoFocus?.(e);
      if (!e.defaultPrevented) {
        focusWithoutScrolling(context.inputRef());
        e.preventDefault();
      }
    }
  }, () => ref);
  return createComponent(Show, {
    get when() {
      return context.contentPresent();
    },
    get children() {
      return createComponent(Popper.Positioner, {
        get children() {
          return createComponent(DismissableLayer, mergeProps({
            ref(r$) {
              const _ref$ = mergeRefs((el) => {
                context.setContentRef(el);
                ref = el;
              }, local.ref);
              typeof _ref$ === "function" && _ref$(r$);
            },
            get disableOutsidePointerEvents() {
              return memo(() => !!context.isModal())() && context.isOpen();
            },
            get excludedElements() {
              return [context.controlRef];
            },
            get style() {
              return combineStyle({
                "--kb-combobox-content-transform-origin": "var(--kb-popper-content-transform-origin)",
                position: "relative"
              }, local.style);
            },
            onFocusOutside,
            onDismiss: dismiss
          }, () => context.dataset(), others));
        }
      });
    }
  });
}
function ComboboxInput(props) {
  let ref;
  const formControlContext = useFormControlContext();
  const context = useComboboxContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("input")
  }, props);
  const [local, formControlFieldProps, others] = splitProps(mergedProps, ["ref", "disabled", "onClick", "onInput", "onKeyDown", "onFocus", "onBlur", "onTouchEnd"], FORM_CONTROL_FIELD_PROP_NAMES);
  const collection = () => context.listState().collection();
  const selectionManager = () => context.listState().selectionManager();
  const isDisabled = () => {
    return local.disabled || context.isDisabled() || formControlContext.isDisabled();
  };
  const {
    fieldProps
  } = createFormControlField(formControlFieldProps);
  const onClick = (e) => {
    callHandler(e, local.onClick);
    if (context.triggerMode() === "focus" && !context.isOpen()) {
      context.open(false, "focus");
    }
  };
  const onInput = (e) => {
    callHandler(e, local.onInput);
    if (formControlContext.isReadOnly() || isDisabled()) {
      return;
    }
    const target = e.target;
    context.setInputValue(target.value);
    target.value = context.inputValue() ?? "";
    if (context.isOpen()) {
      if (collection().getSize() <= 0 && !context.allowsEmptyCollection()) {
        context.close();
      }
    } else {
      if (collection().getSize() > 0 || context.allowsEmptyCollection()) {
        context.open(false, "input");
      }
    }
  };
  const onKeyDown = (e) => {
    callHandler(e, local.onKeyDown);
    if (formControlContext.isReadOnly() || isDisabled()) {
      return;
    }
    if (context.isOpen()) {
      callHandler(e, context.onInputKeyDown);
    }
    switch (e.key) {
      case "Enter":
        if (context.isOpen()) {
          e.preventDefault();
          const focusedKey = selectionManager().focusedKey();
          if (focusedKey != null) {
            selectionManager().select(focusedKey);
          }
        }
        break;
      case "Tab":
        if (context.isOpen()) {
          context.close();
          context.resetInputValue(context.listState().selectionManager().selectedKeys());
        }
        break;
      case "Escape":
        if (context.isOpen()) {
          context.close();
          context.resetInputValue(context.listState().selectionManager().selectedKeys());
        } else {
          context.setInputValue("");
        }
        break;
      case "ArrowDown":
        if (!context.isOpen()) {
          context.open(e.altKey ? false : "first", "manual");
        }
        break;
      case "ArrowUp":
        if (!context.isOpen()) {
          context.open("last", "manual");
        } else {
          if (e.altKey) {
            context.close();
            context.resetInputValue(context.listState().selectionManager().selectedKeys());
          }
        }
        break;
      case "ArrowLeft":
      case "ArrowRight":
        selectionManager().setFocusedKey(void 0);
        break;
      case "Backspace":
        if (context.removeOnBackspace() && selectionManager().selectionMode() === "multiple" && context.inputValue() === "") {
          const lastSelectedKey = [...selectionManager().selectedKeys()].pop() ?? "";
          selectionManager().toggleSelection(lastSelectedKey);
        }
        break;
    }
  };
  const onFocus = (e) => {
    callHandler(e, local.onFocus);
    if (context.isInputFocused()) {
      return;
    }
    context.setIsInputFocused(true);
  };
  const onBlur = (e) => {
    callHandler(e, local.onBlur);
    if (contains(context.controlRef(), e.relatedTarget) || contains(context.contentRef(), e.relatedTarget) || context.isOpen()) {
      return;
    }
    context.setIsInputFocused(false);
    context.resetInputValue(context.listState().selectionManager().selectedKeys());
  };
  let lastEventTime = 0;
  const onTouchEnd = (e) => {
    callHandler(e, local.onTouchEnd);
    if (!ref || formControlContext.isReadOnly() || isDisabled()) {
      return;
    }
    if (e.timeStamp - lastEventTime < 500) {
      e.preventDefault();
      ref.focus();
      return;
    }
    const rect = e.target.getBoundingClientRect();
    const touch = e.changedTouches[0];
    const centerX = Math.ceil(rect.left + 0.5 * rect.width);
    const centerY = Math.ceil(rect.top + 0.5 * rect.height);
    if (touch.clientX === centerX && touch.clientY === centerY) {
      e.preventDefault();
      ref.focus();
      context.toggle(false, "manual");
      lastEventTime = e.timeStamp;
    }
  };
  return createComponent(Polymorphic, mergeProps({
    as: "input",
    ref(r$) {
      const _ref$ = mergeRefs((el) => {
        context.setInputRef(el);
        ref = el;
      }, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get id() {
      return fieldProps.id();
    },
    get value() {
      return context.inputValue();
    },
    get required() {
      return formControlContext.isRequired();
    },
    get disabled() {
      return formControlContext.isDisabled();
    },
    get readonly() {
      return formControlContext.isReadOnly();
    },
    get placeholder() {
      return context.placeholder();
    },
    type: "text",
    role: "combobox",
    autoComplete: "off",
    autoCorrect: "off",
    spellCheck: "false",
    "aria-haspopup": "listbox",
    "aria-autocomplete": "list",
    get ["aria-expanded"]() {
      return context.isOpen();
    },
    get ["aria-controls"]() {
      return memo(() => !!context.isOpen())() ? context.listboxId() : void 0;
    },
    get ["aria-activedescendant"]() {
      return context.activeDescendant();
    },
    get ["aria-label"]() {
      return fieldProps.ariaLabel();
    },
    get ["aria-labelledby"]() {
      return fieldProps.ariaLabelledBy();
    },
    get ["aria-describedby"]() {
      return fieldProps.ariaDescribedBy();
    },
    get ["aria-invalid"]() {
      return formControlContext.validationState() === "invalid" || void 0;
    },
    get ["aria-required"]() {
      return formControlContext.isRequired() || void 0;
    },
    get ["aria-disabled"]() {
      return formControlContext.isDisabled() || void 0;
    },
    get ["aria-readonly"]() {
      return formControlContext.isReadOnly() || void 0;
    },
    onClick,
    onInput,
    onKeyDown,
    onFocus,
    onBlur,
    onTouchEnd
  }, () => context.dataset(), () => formControlContext.dataset(), others));
}
function ComboboxListbox(props) {
  const formControlContext = useFormControlContext();
  const context = useComboboxContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("listbox")
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref"]);
  const ariaLabelledBy = () => {
    return formControlContext.getAriaLabelledBy(others.id, context.listboxAriaLabel(), void 0);
  };
  createEffect(() => onCleanup(context.registerListboxId(others.id)));
  return createComponent(ListboxRoot, mergeProps({
    ref(r$) {
      const _ref$ = mergeRefs(context.setListboxRef, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get state() {
      return context.listState();
    },
    get autoFocus() {
      return context.autoFocus();
    },
    shouldUseVirtualFocus: true,
    shouldSelectOnPressUp: true,
    shouldFocusOnHover: true,
    get ["aria-label"]() {
      return context.listboxAriaLabel();
    },
    get ["aria-labelledby"]() {
      return ariaLabelledBy();
    },
    get renderItem() {
      return context.renderItem;
    },
    get renderSection() {
      return context.renderSection;
    },
    get virtualized() {
      return context.isVirtualized();
    }
  }, others));
}
function ComboboxPortal(props) {
  const context = useComboboxContext();
  return createComponent(Show, {
    get when() {
      return context.contentPresent();
    },
    get children() {
      return createComponent(Portal, props);
    }
  });
}
function ComboboxControl(props) {
  const formControlContext = useFormControlContext();
  const context = useComboboxContext();
  const [local, others] = splitProps(props, ["ref", "children"]);
  const selectionManager = () => context.listState().selectionManager();
  return createComponent(Polymorphic, mergeProps({
    as: "div",
    ref(r$) {
      const _ref$ = mergeRefs(context.setControlRef, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    }
  }, () => context.dataset(), () => formControlContext.dataset(), others, {
    get children() {
      return createComponent(ComboboxControlChild, {
        state: {
          selectedOptions: () => context.selectedOptions(),
          remove: (option) => context.removeOptionFromSelection(option),
          clear: () => selectionManager().clearSelection()
        },
        get children() {
          return local.children;
        }
      });
    }
  }));
}
function ComboboxControlChild(props) {
  const resolvedChildren = children(() => {
    const body = props.children;
    return isFunction(body) ? body(props.state) : body;
  });
  return memo(resolvedChildren);
}
function ComboboxHiddenSelect(props) {
  const context = useComboboxContext();
  return createComponent(HiddenSelectBase, mergeProps({
    get collection() {
      return context.listState().collection();
    },
    get selectionManager() {
      return context.listState().selectionManager();
    },
    get isOpen() {
      return context.isOpen();
    },
    get isMultiple() {
      return context.isMultiple();
    },
    get isVirtualized() {
      return context.isVirtualized();
    },
    focusTrigger: () => context.inputRef()?.focus({
      preventScroll: true
    })
  }, props));
}
function ComboboxIcon(props) {
  const context = useComboboxContext();
  const mergedProps = mergeDefaultProps({
    children: "\u25BC"
  }, props);
  return createComponent(Polymorphic, mergeProps({
    as: "span",
    "aria-hidden": "true"
  }, () => context.dataset(), mergedProps));
}
var COMBOBOX_INTL_TRANSLATIONS = {
  // Annouce option to screen readers on focus.
  focusAnnouncement: (optionText, isSelected) => `${optionText}${isSelected ? ", selected" : ""}`,
  // Annouce the number of options available to screen readers on open.
  countAnnouncement: (optionCount) => {
    switch (optionCount) {
      case 1:
        return "one option available";
    }
  },
  // Annouce the selection of an option to screen readers.
  selectedAnnouncement: (optionText) => `${optionText}, selected`,
  // `aria-label` of Combobox.Trigger.
  triggerLabel: "Show suggestions",
  // `aria-label` of Combobox.Listbox.
  listboxLabel: "Suggestions"
};
function ComboboxBase(props) {
  const defaultId = `combobox-${createUniqueId()}`;
  const filter = createFilter({
    sensitivity: "base"
  });
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    selectionMode: "single",
    allowsEmptyCollection: false,
    disallowEmptySelection: false,
    allowDuplicateSelectionEvents: true,
    closeOnSelection: props.selectionMode === "single",
    removeOnBackspace: true,
    gutter: 8,
    sameWidth: true,
    modal: false,
    defaultFilter: "contains",
    triggerMode: "input",
    translations: COMBOBOX_INTL_TRANSLATIONS
  }, props);
  const [local, popperProps, formControlProps, others] = splitProps(mergedProps, ["noResetInputOnBlur", "translations", "itemComponent", "sectionComponent", "open", "defaultOpen", "onOpenChange", "onInputChange", "value", "defaultValue", "onChange", "triggerMode", "placeholder", "options", "optionValue", "optionTextValue", "optionLabel", "optionDisabled", "optionGroupChildren", "keyboardDelegate", "allowDuplicateSelectionEvents", "disallowEmptySelection", "defaultFilter", "shouldFocusWrap", "allowsEmptyCollection", "closeOnSelection", "removeOnBackspace", "selectionBehavior", "selectionMode", "virtualized", "modal", "preventScroll", "forceMount"], ["getAnchorRect", "placement", "gutter", "shift", "flip", "slide", "overlap", "sameWidth", "fitViewport", "hideWhenDetached", "detachedPadding", "arrowPadding", "overflowPadding"], FORM_CONTROL_PROP_NAMES);
  const [listboxId, setListboxId] = createSignal();
  const [controlRef, setControlRef] = createSignal();
  const [inputRef, setInputRef] = createSignal();
  const [triggerRef, setTriggerRef] = createSignal();
  const [contentRef, setContentRef] = createSignal();
  const [listboxRef, setListboxRef] = createSignal();
  const [focusStrategy, setFocusStrategy] = createSignal(false);
  const [isInputFocused, setIsInputFocusedState] = createSignal(false);
  const [showAllOptions, setShowAllOptions] = createSignal(false);
  const [lastDisplayedOptions, setLastDisplayedOptions] = createSignal(local.options);
  const disclosureState = createDisclosureState({
    open: () => local.open,
    defaultOpen: () => local.defaultOpen,
    onOpenChange: (isOpen) => local.onOpenChange?.(isOpen, openTriggerMode)
  });
  const [inputValue, setInputValue] = createControllableSignal({
    defaultValue: () => "",
    onChange: (value) => {
      local.onInputChange?.(value);
      if (value === "" && local.selectionMode === "single" && !listState.selectionManager().isEmpty() && local.value === void 0) {
        listState.selectionManager().setSelectedKeys([]);
      }
      listState.selectionManager().setFocusedKey(void 0);
    }
  });
  const getOptionValue = (option) => {
    const optionValue = local.optionValue;
    if (optionValue == null) {
      return String(option);
    }
    return String(isFunction(optionValue) ? optionValue(option) : option[optionValue]);
  };
  const getOptionLabel = (option) => {
    const optionLabel = local.optionLabel;
    if (optionLabel == null) {
      return String(option);
    }
    return String(isFunction(optionLabel) ? optionLabel(option) : option[optionLabel]);
  };
  const getOptionTextValue = (option) => {
    const optionTextValue = local.optionTextValue;
    if (optionTextValue == null) {
      return String(option);
    }
    return String(isFunction(optionTextValue) ? optionTextValue(option) : option[optionTextValue]);
  };
  const allOptions = createMemo(() => {
    const optionGroupChildren = local.optionGroupChildren;
    if (optionGroupChildren == null) {
      return local.options;
    }
    return local.options.flatMap((item) => item[optionGroupChildren] ?? item);
  });
  const filterFn = (option) => {
    const inputVal = inputValue() ?? "";
    if (isFunction(local.defaultFilter)) {
      return local.defaultFilter?.(option, inputVal);
    }
    const textVal = getOptionTextValue(option);
    switch (local.defaultFilter) {
      case "startsWith":
        return filter.startsWith(textVal, inputVal);
      case "endsWith":
        return filter.endsWith(textVal, inputVal);
      case "contains":
        return filter.contains(textVal, inputVal);
    }
  };
  const filteredOptions = createMemo(() => {
    const optionGroupChildren = local.optionGroupChildren;
    if (optionGroupChildren == null) {
      return local.options.filter(filterFn);
    }
    const filteredGroups = [];
    for (const optGroup of local.options) {
      const filteredChildrenOptions = optGroup[optionGroupChildren].filter(filterFn);
      if (filteredChildrenOptions.length === 0)
        continue;
      filteredGroups.push({
        ...optGroup,
        [optionGroupChildren]: filteredChildrenOptions
      });
    }
    return filteredGroups;
  });
  const displayedOptions = createMemo(() => {
    if (disclosureState.isOpen()) {
      if (showAllOptions()) {
        return local.options;
      }
      return filteredOptions();
    }
    return lastDisplayedOptions();
  });
  let openTriggerMode = "focus";
  const getOptionsFromValues = (values) => {
    return [...values].map((value) => allOptions().find((option) => getOptionValue(option) === value)).filter((option) => option != null);
  };
  const listState = createListState({
    selectedKeys: () => {
      if (local.value != null) {
        return local.value.map(getOptionValue);
      }
      return local.value;
    },
    defaultSelectedKeys: () => {
      if (local.defaultValue != null) {
        return local.defaultValue.map(getOptionValue);
      }
      return local.defaultValue;
    },
    onSelectionChange: (selectedKeys) => {
      local.onChange?.(getOptionsFromValues(selectedKeys));
      if (local.closeOnSelection) {
        if (disclosureState.isOpen() && selectedKeys.size > 0) {
          close();
          setTimeout(close);
        }
      }
      const inputEl = inputRef();
      if (inputEl) {
        inputEl.setSelectionRange(inputEl.value.length, inputEl.value.length);
        focusWithoutScrolling(inputEl);
      }
    },
    allowDuplicateSelectionEvents: () => access(local.allowDuplicateSelectionEvents),
    disallowEmptySelection: () => local.disallowEmptySelection,
    selectionBehavior: () => access(local.selectionBehavior),
    selectionMode: () => local.selectionMode,
    dataSource: displayedOptions,
    getKey: () => local.optionValue,
    getTextValue: () => local.optionTextValue,
    getDisabled: () => local.optionDisabled,
    getSectionChildren: () => local.optionGroupChildren
  });
  const selectedOptions = createMemo(() => {
    return getOptionsFromValues(listState.selectionManager().selectedKeys());
  });
  const removeOptionFromSelection = (option) => {
    listState.selectionManager().toggleSelection(getOptionValue(option));
  };
  const {
    present: contentPresent
  } = index_default2({
    show: () => local.forceMount || disclosureState.isOpen(),
    element: () => contentRef() ?? null
  });
  const open = (focusStrategy2, triggerMode) => {
    if (local.triggerMode === "manual" && triggerMode !== "manual") {
      return;
    }
    const showAllOptions2 = setShowAllOptions(triggerMode === "manual");
    const hasOptions = showAllOptions2 ? local.options.length > 0 : filteredOptions().length > 0;
    if (!hasOptions && !local.allowsEmptyCollection) {
      return;
    }
    openTriggerMode = triggerMode;
    setFocusStrategy(focusStrategy2);
    disclosureState.open();
    let focusedKey = listState.selectionManager().firstSelectedKey();
    if (focusedKey == null) {
      if (focusStrategy2 === "first") {
        focusedKey = listState.collection().getFirstKey();
      } else if (focusStrategy2 === "last") {
        focusedKey = listState.collection().getLastKey();
      }
    }
    listState.selectionManager().setFocused(true);
    listState.selectionManager().setFocusedKey(focusedKey);
  };
  const close = () => {
    disclosureState.close();
    listState.selectionManager().setFocused(false);
    listState.selectionManager().setFocusedKey(void 0);
  };
  const toggle = (focusStrategy2, triggerMode) => {
    if (disclosureState.isOpen()) {
      close();
    } else {
      open(focusStrategy2, triggerMode);
    }
  };
  const {
    formControlContext
  } = createFormControl(formControlProps);
  createFormResetListener(inputRef, () => {
    const defaultSelectedKeys = local.defaultValue ? [...local.defaultValue].map(getOptionValue) : new Selection();
    listState.selectionManager().setSelectedKeys(defaultSelectedKeys);
  });
  const delegate = createMemo(() => {
    const keyboardDelegate = access(local.keyboardDelegate);
    if (keyboardDelegate) {
      return keyboardDelegate;
    }
    return new ListKeyboardDelegate(listState.collection, listboxRef, void 0);
  });
  const selectableCollection = createSelectableCollection({
    selectionManager: () => listState.selectionManager(),
    keyboardDelegate: delegate,
    disallowTypeAhead: true,
    disallowEmptySelection: true,
    shouldFocusWrap: () => local.shouldFocusWrap,
    // Prevent item scroll behavior from being applied here, handled in the Listbox component.
    isVirtualized: true
  }, inputRef);
  const setIsInputFocused = (isFocused) => {
    if (isFocused && local.triggerMode === "focus") {
      open(false, "focus");
    }
    setIsInputFocusedState(isFocused);
    listState.selectionManager().setFocused(isFocused);
  };
  const activeDescendant = createMemo(() => {
    const focusedKey = listState.selectionManager().focusedKey();
    if (focusedKey) {
      return listboxRef()?.querySelector(`[data-key="${focusedKey}"]`)?.id;
    }
    return void 0;
  });
  const resetInputValue = (selectedKeys) => {
    if (local.selectionMode === "single") {
      const selectedKey = [...selectedKeys][0];
      const selectedOption = allOptions().find((option) => getOptionValue(option) === selectedKey);
      if (local.noResetInputOnBlur && !selectedOption)
        return;
      setInputValue(selectedOption ? getOptionLabel(selectedOption) : "");
    } else {
      if (local.noResetInputOnBlur)
        return;
      setInputValue("");
    }
  };
  const renderItem = (item) => {
    return local.itemComponent?.({
      item
    });
  };
  const renderSection = (section) => {
    return local.sectionComponent?.({
      section
    });
  };
  createEffect(on([filteredOptions, showAllOptions], (input, prevInput) => {
    if (disclosureState.isOpen() && prevInput != null) {
      const prevFilteredOptions = prevInput[0];
      const prevShowAllOptions = prevInput[1];
      setLastDisplayedOptions(prevShowAllOptions ? local.options : prevFilteredOptions);
    } else {
      const filteredOptions2 = input[0];
      const showAllOptions2 = input[1];
      setLastDisplayedOptions(showAllOptions2 ? local.options : filteredOptions2);
    }
  }));
  createEffect(on(inputValue, () => {
    if (showAllOptions()) {
      setShowAllOptions(false);
    }
  }));
  createEffect(on(() => listState.selectionManager().selectedKeys(), resetInputValue));
  let lastAnnouncedFocusedKey = "";
  createEffect(() => {
    const focusedKey = listState.selectionManager().focusedKey() ?? "";
    const focusedItem = listState.collection().getItem(focusedKey);
    if (isAppleDevice() && focusedItem != null && focusedKey !== lastAnnouncedFocusedKey) {
      const isSelected = listState.selectionManager().isSelected(focusedKey);
      const announcement = local.translations?.focusAnnouncement(focusedItem?.textValue || "", isSelected) ?? "";
      announce(announcement);
    }
    if (focusedKey) {
      lastAnnouncedFocusedKey = focusedKey;
    }
  });
  let lastOptionCount = getItemCount(listState.collection());
  let lastOpen = disclosureState.isOpen();
  createEffect(() => {
    const optionCount = getItemCount(listState.collection());
    const isOpen = disclosureState.isOpen();
    const didOpenWithoutFocusedItem = isOpen !== lastOpen && (listState.selectionManager().focusedKey() == null || isAppleDevice());
    if (isOpen && (didOpenWithoutFocusedItem || optionCount !== lastOptionCount)) {
      const announcement = local.translations?.countAnnouncement(optionCount) ?? "";
      announce(announcement);
    }
    lastOptionCount = optionCount;
    lastOpen = isOpen;
  });
  let lastAnnouncedSelectedKey = "";
  createEffect(() => {
    const lastSelectedKey = [...listState.selectionManager().selectedKeys()].pop() ?? "";
    const lastSelectedItem = listState.collection().getItem(lastSelectedKey);
    if (isAppleDevice() && isInputFocused() && lastSelectedItem && lastSelectedKey !== lastAnnouncedSelectedKey) {
      const announcement = local.translations?.selectedAnnouncement(lastSelectedItem?.textValue || "") ?? "";
      announce(announcement);
    }
    if (lastSelectedKey) {
      lastAnnouncedSelectedKey = lastSelectedKey;
    }
  });
  const dataset = createMemo(() => ({
    "data-expanded": disclosureState.isOpen() ? "" : void 0,
    "data-closed": !disclosureState.isOpen() ? "" : void 0
  }));
  const context = {
    dataset,
    isOpen: disclosureState.isOpen,
    isDisabled: () => formControlContext.isDisabled() ?? false,
    isMultiple: () => access(local.selectionMode) === "multiple",
    isVirtualized: () => local.virtualized ?? false,
    isModal: () => local.modal ?? false,
    preventScroll: () => local.preventScroll ?? context.isModal(),
    allowsEmptyCollection: () => local.allowsEmptyCollection ?? false,
    shouldFocusWrap: () => local.shouldFocusWrap ?? false,
    removeOnBackspace: () => local.removeOnBackspace ?? true,
    selectedOptions,
    isInputFocused,
    contentPresent,
    autoFocus: focusStrategy,
    inputValue,
    triggerMode: () => local.triggerMode,
    activeDescendant,
    controlRef,
    inputRef,
    triggerRef,
    contentRef,
    listState: () => listState,
    keyboardDelegate: delegate,
    listboxId,
    triggerAriaLabel: () => local.translations?.triggerLabel,
    listboxAriaLabel: () => local.translations?.listboxLabel,
    setIsInputFocused,
    resetInputValue,
    setInputValue,
    setControlRef,
    setInputRef,
    setTriggerRef,
    setContentRef,
    setListboxRef,
    open,
    close,
    toggle,
    placeholder: () => local.placeholder,
    renderItem,
    renderSection,
    removeOptionFromSelection,
    onInputKeyDown: (e) => selectableCollection.onKeyDown(e),
    generateId: createGenerateId(() => access(formControlProps.id)),
    registerListboxId: createRegisterId(setListboxId)
  };
  return createComponent(FormControlContext.Provider, {
    value: formControlContext,
    get children() {
      return createComponent(ComboboxContext.Provider, {
        value: context,
        get children() {
          return createComponent(Popper, mergeProps({
            anchorRef: controlRef,
            contentRef
          }, popperProps, {
            get children() {
              return createComponent(Polymorphic, mergeProps({
                as: "div",
                role: "group",
                get id() {
                  return access(formControlProps.id);
                }
              }, () => formControlContext.dataset(), dataset, others));
            }
          }));
        }
      });
    }
  });
}
var combobox_exports = {};
__export(combobox_exports, {
  Arrow: () => PopperArrow,
  Combobox: () => Combobox,
  Content: () => ComboboxContent,
  Control: () => ComboboxControl,
  Description: () => FormControlDescription,
  ErrorMessage: () => FormControlErrorMessage,
  HiddenSelect: () => ComboboxHiddenSelect,
  Icon: () => ComboboxIcon,
  Input: () => ComboboxInput,
  Item: () => ListboxItem,
  ItemDescription: () => ListboxItemDescription,
  ItemIndicator: () => ListboxItemIndicator,
  ItemLabel: () => ListboxItemLabel,
  Label: () => FormControlLabel,
  Listbox: () => ComboboxListbox,
  Portal: () => ComboboxPortal,
  Root: () => ComboboxRoot,
  Section: () => ListboxSection,
  Trigger: () => ComboboxTrigger,
  useComboboxContext: () => useComboboxContext
});
function ComboboxRoot(props) {
  const [local, others] = splitProps(props, ["value", "defaultValue", "onChange", "multiple"]);
  const value = createMemo(() => {
    if (local.value != null) {
      return local.multiple ? local.value : [local.value];
    }
    return local.value;
  });
  const defaultValue = createMemo(() => {
    if (local.defaultValue != null) {
      return local.multiple ? local.defaultValue : [local.defaultValue];
    }
    return local.defaultValue;
  });
  const onChange = (value2) => {
    if (local.multiple) {
      local.onChange?.(value2 ?? []);
    } else {
      local.onChange?.(value2[0] ?? null);
    }
  };
  return createComponent(ComboboxBase, mergeProps({
    get value() {
      return value();
    },
    get defaultValue() {
      return defaultValue();
    },
    onChange,
    get selectionMode() {
      return local.multiple ? "multiple" : "single";
    }
  }, others));
}
function ComboboxTrigger(props) {
  const formControlContext = useFormControlContext();
  const context = useComboboxContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("trigger")
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "disabled", "onPointerDown", "onClick", "aria-labelledby"]);
  const isDisabled = () => {
    return local.disabled || context.isDisabled() || formControlContext.isDisabled() || formControlContext.isReadOnly();
  };
  const onPointerDown = (e) => {
    callHandler(e, local.onPointerDown);
    e.currentTarget.dataset.pointerType = e.pointerType;
    if (!isDisabled() && e.pointerType !== "touch" && e.button === 0) {
      e.preventDefault();
      context.toggle(false, "manual");
    }
  };
  const onClick = (e) => {
    callHandler(e, local.onClick);
    if (!isDisabled()) {
      if (e.currentTarget.dataset.pointerType === "touch") {
        context.toggle(false, "manual");
      }
      context.inputRef()?.focus({
        preventScroll: true
      });
    }
  };
  const ariaLabelledBy = () => {
    return formControlContext.getAriaLabelledBy(others.id, context.triggerAriaLabel(), local["aria-labelledby"]);
  };
  return createComponent(ButtonRoot, mergeProps({
    ref(r$) {
      const _ref$ = mergeRefs(context.setTriggerRef, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get disabled() {
      return isDisabled();
    },
    tabIndex: -1,
    "aria-haspopup": "listbox",
    get ["aria-expanded"]() {
      return context.isOpen();
    },
    get ["aria-controls"]() {
      return memo(() => !!context.isOpen())() ? context.listboxId() : void 0;
    },
    get ["aria-label"]() {
      return context.triggerAriaLabel();
    },
    get ["aria-labelledby"]() {
      return ariaLabelledBy();
    },
    onPointerDown,
    onClick
  }, () => context.dataset(), others));
}
var Combobox = Object.assign(ComboboxRoot, {
  Arrow: PopperArrow,
  Content: ComboboxContent,
  Control: ComboboxControl,
  Description: FormControlDescription,
  ErrorMessage: FormControlErrorMessage,
  HiddenSelect: ComboboxHiddenSelect,
  Icon: ComboboxIcon,
  Input: ComboboxInput,
  Item: ListboxItem,
  ItemDescription: ListboxItemDescription,
  ItemIndicator: ListboxItemIndicator,
  ItemLabel: ListboxItemLabel,
  Label: FormControlLabel,
  Listbox: ComboboxListbox,
  Portal: ComboboxPortal,
  Section: ListboxSection,
  Trigger: ComboboxTrigger
});

// src/components/forms/Autocomplete.tsx
var _tmpl$98 = /* @__PURE__ */ template(`<span class="text-danger-500 ml-0.5"aria-hidden=true>*`);
var _tmpl$215 = /* @__PURE__ */ template(`<span class="text-xs text-ink-500">optional`);
var _tmpl$314 = /* @__PURE__ */ template(`<div class="flex items-center justify-between mb-1.5">`);
var _tmpl$414 = /* @__PURE__ */ template(`<button type=button>`);
var _tmpl$513 = /* @__PURE__ */ template(`<div class="flex items-center gap-0.5">`);
var _tmpl$613 = /* @__PURE__ */ template(`<p class="mt-2 text-sm text-ink-500">`);
var _tmpl$712 = /* @__PURE__ */ template(`<p class="mt-2 text-sm text-danger-600">`);
var _tmpl$811 = /* @__PURE__ */ template(`<div>`);
var _tmpl$99 = /* @__PURE__ */ template(`<span>`);
var autocompleteStyles = `

.torchui-combobox-content {

	transform-origin: var(--kb-combobox-content-transform-origin);

	opacity: 0;

	animation: torchui-combobox-hide 150ms ease-in forwards;

}

.torchui-combobox-content[data-expanded] {

	opacity: 1;

	animation: torchui-combobox-show 150ms ease-out;

}

@keyframes torchui-combobox-show {

	from { opacity: 0; transform: translateY(-8px); }

	to { opacity: 1; transform: translateY(0); }

}

@keyframes torchui-combobox-hide {

	from { opacity: 1; transform: translateY(0); }

	to { opacity: 0; transform: translateY(-8px); }

}

`;
var COMBOBOX_STYLE_ID = "torchui-combobox-styles";
function ensureComboboxStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById(COMBOBOX_STYLE_ID)) return;
  const style3 = document.createElement("style");
  style3.id = COMBOBOX_STYLE_ID;
  style3.textContent = autocompleteStyles;
  document.head.appendChild(style3);
}
function Autocomplete(props) {
  const [local, others] = splitProps(props, [
    "label",
    "error",
    "helperText",
    "bare",
    "required",
    "optional",
    "options",
    "placeholder",
    "value",
    "onValueChange",
    "onErrorClear",
    "class",
    "disabled",
    "disableClearable",
    "size",
    "getOptionDisabled",
    "filterOptions",
    "inputValue",
    "onInputChange",
    "renderOption",
    "triggerMode",
    "ref",
    // forwarded to the underlying combobox input
    "id",
    "aria-label",
    "aria-labelledby"
  ]);
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const contextSize = useComponentSize();
  const hasError = () => !!local.error;
  const [inputValueState, setInputValueState] = createSignal("");
  const [dirty, setDirty] = createSignal(false);
  const inputValue = () => local.inputValue ?? inputValueState();
  createEffect(() => {
    if (local.inputValue !== void 0) return;
    if (dirty()) return;
    const opt = local.options.find((o) => o.value === local.value) ?? null;
    setInputValueState(opt?.label ?? "");
  });
  const optionsWithDisabled = (opts) => local.getOptionDisabled ? opts.map((o) => ({
    ...o,
    disabled: local.getOptionDisabled(o)
  })) : opts;
  const optionsForRoot = createMemo(() => {
    let base = local.filterOptions && dirty() ? local.filterOptions(local.options, inputValue()) : local.options;
    const selected = local.options.find((o) => o.value === local.value);
    if (selected && !base.some((o) => o.value === selected.value)) {
      base = [selected, ...base];
    }
    return optionsWithDisabled(base);
  });
  const selectedOption = createMemo(() => {
    if (!local.value) return null;
    return optionsForRoot().find((o) => o.value === local.value) ?? null;
  });
  const handleChange = (option) => {
    if (local.error && local.onErrorClear) local.onErrorClear();
    setDirty(false);
    if (!option) {
      if (local.inputValue === void 0) setInputValueState("");
      if (local.value) local.onValueChange?.("");
      return;
    }
    local.onValueChange?.(option.value);
    if (local.inputValue === void 0) setInputValueState(option.label);
  };
  const handleInputChange = (value) => {
    if (local.error && local.onErrorClear) local.onErrorClear();
    setDirty(true);
    if (local.inputValue === void 0) setInputValueState(value);
    local.onInputChange?.(value);
    if (value === "") {
      local.onValueChange?.("");
    }
  };
  const handleClear = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDirty(false);
    if (local.inputValue === void 0) setInputValueState("");
    local.onInputChange?.("");
    local.onValueChange?.("");
    const wrapper = e.currentTarget.closest("div.w-full");
    const input = wrapper?.querySelector("input");
    if (input && input.value !== "") {
      input.value = "";
      input.dispatchEvent(new Event("input", {
        bubbles: true
      }));
      setDirty(false);
    }
  };
  onMount(ensureComboboxStyles);
  const sc = () => inputSizeConfig[local.size ?? contextSize ?? "md"];
  return (() => {
    var _el$ = _tmpl$811();
    var _ref$ = local.ref;
    typeof _ref$ === "function" ? use(_ref$, _el$) : local.ref = _el$;
    insert(_el$, createComponent(Combobox, {
      get options() {
        return optionsForRoot();
      },
      optionValue: "value",
      optionTextValue: "label",
      optionLabel: "label",
      optionDisabled: "disabled",
      get value() {
        return selectedOption();
      },
      get defaultFilter() {
        return local.filterOptions ? () => true : (option, input) => {
          const selectedLabel = selectedOption()?.label;
          if (selectedLabel && input === selectedLabel) return true;
          const label = typeof option === "object" && option !== null ? String(option.label ?? "") : String(option);
          return label.toLowerCase().includes(input.toLowerCase());
        };
      },
      get triggerMode() {
        return local.triggerMode ?? "input";
      },
      get disabled() {
        return local.disabled;
      },
      onChange: handleChange,
      onInputChange: handleInputChange,
      noResetInputOnBlur: true,
      itemComponent: (itemProps) => createComponent(Combobox.Item, {
        get item() {
          return itemProps.item;
        },
        "class": "relative flex items-center justify-between px-3 py-2 text-sm text-ink-900 cursor-pointer outline-none data-[highlighted]:bg-primary-50 data-[highlighted]:text-primary-900 data-[disabled]:bg-surface-dim data-[disabled]:text-ink-500 data-[disabled]:cursor-not-allowed",
        get children() {
          return [createComponent(Combobox.ItemLabel, {
            "class": "flex-1",
            get children() {
              return memo(() => !!local.renderOption)() ? local.renderOption(itemProps.item.rawValue) : (() => {
                var _el$9 = _tmpl$99();
                insert(_el$9, () => itemProps.item.rawValue.label);
                return _el$9;
              })();
            }
          }), createComponent(Combobox.ItemIndicator, {
            "class": "inline-flex items-center",
            get children() {
              return icons.check({
                class: "w-4 h-4 text-primary-500",
                "aria-hidden": "true"
              });
            }
          })];
        }
      }),
      get children() {
        return [createComponent(Combobox.HiddenSelect, {}), createComponent(Show, {
          get when() {
            return memo(() => !!!local.bare)() && local.label;
          },
          get children() {
            var _el$2 = _tmpl$314();
            insert(_el$2, createComponent(Combobox.Label, {
              get ["class"]() {
                return cn("block text-sm font-medium", hasError() ? "text-danger-600" : "text-ink-700");
              },
              get children() {
                return [memo(() => local.label), createComponent(Show, {
                  get when() {
                    return local.required;
                  },
                  get children() {
                    return _tmpl$98();
                  }
                })];
              }
            }), null);
            insert(_el$2, createComponent(Show, {
              get when() {
                return memo(() => !!(local.label && !local.required))() && local.optional;
              },
              get children() {
                return _tmpl$215();
              }
            }), null);
            return _el$2;
          }
        }), createComponent(Combobox.Control, {
          get ["class"]() {
            return cn("w-full flex cursor-pointer items-center rounded-lg transition-colors outline-none text-ink-900 bg-surface-raised border", hasError() ? "border-danger-500 focus-within:ring-2 focus-within:ring-inset focus-within:ring-danger-500" : "border-surface-border focus-within:ring-2 focus-within:ring-inset focus-within:ring-primary-500 focus-within:border-transparent", sc().h, sc().py, sc().text, sc().pl, sc().pr, local.disabled && "bg-surface-base text-ink-500 pointer-events-none");
          },
          get children() {
            return [createComponent(Combobox.Input, {
              "class": "flex-1 min-w-0 bg-transparent outline-none text-ink-900 placeholder:text-ink-400 disabled:cursor-not-allowed",
              get placeholder() {
                return local.placeholder || (zh() ? "\u641C\u7D22..." : "Search...");
              },
              get disabled() {
                return local.disabled;
              },
              get id() {
                return local.id;
              },
              get ["aria-label"]() {
                return local["aria-label"];
              },
              get ["aria-labelledby"]() {
                return local["aria-labelledby"];
              }
            }), (() => {
              var _el$5 = _tmpl$513();
              insert(_el$5, createComponent(Show, {
                get when() {
                  return !local.disableClearable;
                },
                get children() {
                  var _el$6 = _tmpl$414();
                  _el$6.$$click = handleClear;
                  insert(_el$6, () => icons.close({
                    class: "h-4 w-4",
                    "aria-hidden": "true"
                  }));
                  effect((_p$) => {
                    var _v$ = zh() ? "\u6E05\u9664" : "Clear", _v$2 = cn("shrink-0 rounded p-0.5 text-ink-400 hover:bg-surface-overlay hover:text-ink-600 outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-inset", !local.value && inputValue().length === 0 && "invisible"), _v$3 = !local.value && inputValue().length === 0 ? -1 : 0;
                    _v$ !== _p$.e && setAttribute(_el$6, "aria-label", _p$.e = _v$);
                    _v$2 !== _p$.t && className(_el$6, _p$.t = _v$2);
                    _v$3 !== _p$.a && setAttribute(_el$6, "tabindex", _p$.a = _v$3);
                    return _p$;
                  }, {
                    e: void 0,
                    t: void 0,
                    a: void 0
                  });
                  return _el$6;
                }
              }), null);
              insert(_el$5, createComponent(Combobox.Trigger, {
                "class": "shrink-0 rounded p-0.5 text-ink-400 hover:bg-surface-overlay hover:text-ink-600",
                get ["aria-label"]() {
                  return zh() ? "\u6253\u5F00\u9009\u9879" : "Open options";
                },
                get children() {
                  return icons.chevronDown({
                    class: "h-4 w-4",
                    "aria-hidden": "true"
                  });
                }
              }), null);
              return _el$5;
            })()];
          }
        }), createComponent(Show, {
          get when() {
            return memo(() => !!(!local.bare && !hasError()))() && local.helperText;
          },
          get children() {
            var _el$7 = _tmpl$613();
            insert(_el$7, () => local.helperText);
            return _el$7;
          }
        }), createComponent(Show, {
          get when() {
            return memo(() => !!!local.bare)() && hasError();
          },
          get children() {
            var _el$8 = _tmpl$712();
            insert(_el$8, () => local.error);
            return _el$8;
          }
        }), createComponent(Combobox.Portal, {
          get children() {
            return createComponent(Combobox.Content, {
              "data-kb-top-layer": true,
              "class": "torchui-combobox-content bg-surface-raised rounded-lg border border-surface-border shadow-lg mt-2 py-1 max-h-60 overflow-auto z-[80]",
              onCloseAutoFocus: (e) => e.preventDefault(),
              get children() {
                return createComponent(Combobox.Listbox, {
                  "class": "outline-none"
                });
              }
            });
          }
        })];
      }
    }));
    effect(() => className(_el$, cn("w-full", local.class)));
    return _el$;
  })();
}
delegateEvents(["click"]);
function createSortableDrag(options) {
  const [activeId, setActiveId] = createSignal(null);
  const [overId, setOverId] = createSignal(null);
  let itemRects = [];
  let containerEl = null;
  let cleanupListeners = null;
  const isDragging = () => activeId() !== null;
  function getItemEls() {
    if (!containerEl) return [];
    return Array.from(
      containerEl.querySelectorAll("[data-sortable-id]")
    ).map((el) => ({ id: el.dataset.sortableId, el }));
  }
  function measureRects() {
    itemRects = getItemEls().map(({ id, el }) => ({
      id,
      rect: el.getBoundingClientRect()
    }));
  }
  function hitTest(x, y) {
    for (const { id, rect } of itemRects) {
      if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
        return id;
      }
    }
    let closest = null;
    let closestDist = Infinity;
    for (const { id, rect } of itemRects) {
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(x - cx, y - cy);
      if (dist < closestDist) {
        closestDist = dist;
        closest = id;
      }
    }
    return closest;
  }
  function computeDisplacements(dragId, dropId) {
    const result = /* @__PURE__ */ new Map();
    const items = options.items();
    const dragIndex = items.findIndex((i) => i.id === dragId);
    const dropIndex = items.findIndex((i) => i.id === dropId);
    if (dragIndex === -1 || dropIndex === -1) return result;
    const reordered = items.map((i) => i.id);
    reordered.splice(dropIndex, 0, ...reordered.splice(dragIndex, 1));
    const rectById = new Map(itemRects.map((r) => [r.id, r.rect]));
    for (let newIdx = 0; newIdx < reordered.length; newIdx++) {
      const id = reordered[newIdx];
      if (id === dragId) continue;
      const origIdx = items.findIndex((i) => i.id === id);
      if (origIdx === newIdx) continue;
      const originalRect = rectById.get(id);
      const targetItemId = items[newIdx]?.id;
      const targetRect = targetItemId ? rectById.get(targetItemId) : void 0;
      if (!originalRect || !targetRect) continue;
      result.set(id, {
        x: targetRect.left - originalRect.left,
        y: targetRect.top - originalRect.top
      });
    }
    return result;
  }
  const displacementMap = createMemo(() => {
    const dragId = activeId();
    const hoverOverId = overId();
    if (!dragId || !hoverOverId || dragId === hoverOverId) return /* @__PURE__ */ new Map();
    return computeDisplacements(dragId, hoverOverId);
  });
  function getTransform(id) {
    if (id === activeId()) return "";
    const d = displacementMap().get(id);
    if (!d) return "";
    return `translate(${d.x}px, ${d.y}px)`;
  }
  function onPointerMove(e) {
    const hit = hitTest(e.clientX, e.clientY);
    if (hit) setOverId(hit);
  }
  function onPointerUp() {
    const dragId = activeId();
    const dropId = overId();
    cleanupListeners?.();
    cleanupListeners = null;
    if (dragId && dropId && dragId !== dropId) {
      const items = options.items();
      const from = items.findIndex((i) => i.id === dragId);
      const to = items.findIndex((i) => i.id === dropId);
      if (from !== -1 && to !== -1) {
        const next = items.map((i) => i.id);
        next.splice(to, 0, ...next.splice(from, 1));
        options.onReorder(next);
      }
    }
    setActiveId(null);
    setOverId(null);
    itemRects = [];
  }
  function onPointerCancel() {
    cleanupListeners?.();
    cleanupListeners = null;
    setActiveId(null);
    setOverId(null);
    itemRects = [];
  }
  function handlePointerDown(id, e) {
    if (e.button !== 0) return;
    e.preventDefault();
    containerEl = e.currentTarget.closest(
      "[data-sortable-container]"
    );
    measureRects();
    setActiveId(id);
    setOverId(id);
    const move = (e2) => onPointerMove(e2);
    const up = () => onPointerUp();
    const cancel = () => onPointerCancel();
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up);
    document.addEventListener("pointercancel", cancel);
    cleanupListeners = () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);
      document.removeEventListener("pointercancel", cancel);
    };
  }
  onCleanup(() => cleanupListeners?.());
  return { activeId, overId, getTransform, isDragging, handlePointerDown };
}

// src/components/forms/MultiSelect.tsx
var _tmpl$100 = /* @__PURE__ */ template(`<span class="shrink-0 text-current opacity-70">`);
var _tmpl$216 = /* @__PURE__ */ template(`<span style=position:fixed;top:0;left:0;pointer-events:none;z-index:50;will-change:transform><span class="min-w-0 truncate">`);
var _tmpl$315 = /* @__PURE__ */ template(`<button type=button>`);
var _tmpl$415 = /* @__PURE__ */ template(`<span><span class="min-w-0 truncate"></span><button type=button class="rounded p-0.5 hover:bg-surface-overlay outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$514 = /* @__PURE__ */ template(`<span data-sortable-container class="inline-flex flex-wrap items-center gap-2">`);
var _tmpl$614 = /* @__PURE__ */ template(`<span class="text-danger-500 ml-0.5"aria-hidden=true>*`);
var _tmpl$713 = /* @__PURE__ */ template(`<span class="text-xs text-ink-500">optional`);
var _tmpl$812 = /* @__PURE__ */ template(`<div class="flex items-center justify-between mb-2">`);
var _tmpl$910 = /* @__PURE__ */ template(`<div><div class=m-px>`);
var _tmpl$03 = /* @__PURE__ */ template(`<p class="mt-2 text-sm text-danger-600"role=alert>`);
var _tmpl$111 = /* @__PURE__ */ template(`<div class="shrink-0 border-b border-surface-border p-2"><input type=text>`);
var _tmpl$103 = /* @__PURE__ */ template(`<div>`);
var _tmpl$113 = /* @__PURE__ */ template(`<span class="flex-shrink-0 text-ink-500">`);
var _tmpl$122 = /* @__PURE__ */ template(`<span class="flex items-center gap-2"><span class=truncate>`);
var _tmpl$132 = /* @__PURE__ */ template(`<span class=text-ink-400>`);
function ChipDragOverlay(props) {
  const icons = useIcons();
  const contextSize = useComponentSize();
  const effectiveSize = () => props.size ?? contextSize ?? "md";
  let el;
  const onMove = (e) => {
    if (!el) return;
    el.style.transform = `translate(${e.clientX - 12}px, ${e.clientY - 12}px)`;
  };
  const cleanup = () => document.removeEventListener("pointermove", onMove);
  onMount(() => {
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", cleanup, {
      once: true
    });
    document.addEventListener("pointercancel", cleanup, {
      once: true
    });
  });
  onCleanup(cleanup);
  return (() => {
    var _el$ = _tmpl$216(), _el$3 = _el$.firstChild;
    use((e) => el = e, _el$);
    insert(_el$, () => icons.dragHandle({
      class: "h-3.5 w-3.5 text-ink-400",
      "aria-hidden": "true"
    }), _el$3);
    insert(_el$, createComponent(Show, {
      get when() {
        return props.icon;
      },
      get children() {
        var _el$2 = _tmpl$100();
        insert(_el$2, () => props.icon);
        return _el$2;
      }
    }), _el$3);
    insert(_el$3, () => props.label);
    effect((_p$) => {
      var _v$ = `translate(${props.startX - 12}px, ${props.startY - 12}px)`, _v$2 = props.width != null ? `${props.width}px` : void 0, _v$3 = props.height != null ? `${props.height}px` : void 0, _v$4 = cn("inline-flex shrink-0 items-center gap-1.5 rounded-md font-medium bg-ink-100 text-ink-700 shadow-md select-none", props.width == null && "max-w-[200px]", effectiveSize() === "xs" && "px-1.5 py-0.5 text-xs", effectiveSize() === "sm" && "px-1.5 py-0.5 text-xs", (effectiveSize() === "md" || effectiveSize() === "lg" || effectiveSize() === "xl") && "px-2 py-1 text-sm");
      _v$ !== _p$.e && setStyleProperty(_el$, "transform", _p$.e = _v$);
      _v$2 !== _p$.t && setStyleProperty(_el$, "width", _p$.t = _v$2);
      _v$3 !== _p$.a && setStyleProperty(_el$, "height", _p$.a = _v$3);
      _v$4 !== _p$.o && className(_el$, _p$.o = _v$4);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0
    });
    return _el$;
  })();
}
function ChipContent(props) {
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const isActive2 = () => props.isActive?.() === true;
  const isDragging = () => props.isDragging?.() === true;
  return (() => {
    var _el$4 = _tmpl$415(), _el$7 = _el$4.firstChild, _el$8 = _el$7.nextSibling;
    insert(_el$4, createComponent(Show, {
      get when() {
        return props.showGrip;
      },
      get children() {
        var _el$5 = _tmpl$315();
        addEventListener(_el$5, "pointerdown", props.onGripPointerDown, true);
        insert(_el$5, () => icons.dragHandle({
          class: "h-3.5 w-3.5",
          "aria-hidden": "true"
        }));
        effect((_p$) => {
          var _v$5 = cn("shrink-0 text-ink-400 outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 rounded", isDragging() ? "cursor-grabbing" : "cursor-grab"), _v$6 = zh() ? "\u62D6\u52A8\u6392\u5E8F" : "Drag to reorder";
          _v$5 !== _p$.e && className(_el$5, _p$.e = _v$5);
          _v$6 !== _p$.t && setAttribute(_el$5, "aria-label", _p$.t = _v$6);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        return _el$5;
      }
    }), _el$7);
    insert(_el$4, createComponent(Show, {
      get when() {
        return props.opt.icon;
      },
      get children() {
        var _el$6 = _tmpl$100();
        insert(_el$6, () => props.opt.icon);
        return _el$6;
      }
    }), _el$7);
    insert(_el$7, () => props.opt.label);
    _el$8.$$pointerdown = (e) => e.stopPropagation();
    _el$8.$$click = (e) => {
      e.stopPropagation();
      e.preventDefault();
      props.onRemove(props.opt);
    };
    insert(_el$8, () => icons.close({
      class: "h-3.5 w-3.5",
      "aria-hidden": "true"
    }));
    effect((_p$) => {
      var _v$7 = props.opt.value, _v$8 = isActive2() && isDragging() ? "0" : void 0, _v$9 = isActive2() && isDragging() ? "hidden" : void 0, _v$0 = isActive2() && isDragging() ? "none" : void 0, _v$1 = cn("inline-flex shrink-0 items-center gap-1.5 rounded-md font-medium bg-ink-100 text-ink-700", "max-w-[200px]", props.size === "xs" && "px-1.5 py-0.5 text-xs", props.size === "sm" && "px-1.5 py-0.5 text-xs", (props.size === "md" || props.size === "lg" || props.size === "xl") && "px-2 py-1 text-sm"), _v$10 = zh() ? `\u79FB\u9664 ${props.opt.label}` : `Remove ${props.opt.label}`;
      _v$7 !== _p$.e && setAttribute(_el$4, "data-sortable-id", _p$.e = _v$7);
      _v$8 !== _p$.t && setStyleProperty(_el$4, "opacity", _p$.t = _v$8);
      _v$9 !== _p$.a && setStyleProperty(_el$4, "visibility", _p$.a = _v$9);
      _v$0 !== _p$.o && setStyleProperty(_el$4, "pointer-events", _p$.o = _v$0);
      _v$1 !== _p$.i && className(_el$4, _p$.i = _v$1);
      _v$10 !== _p$.n && setAttribute(_el$8, "aria-label", _p$.n = _v$10);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0
    });
    return _el$4;
  })();
}
function ChipsList(props) {
  const drag = createSortableDrag({
    items: () => props.selectedOptions.map((o) => ({
      id: o.value
    })),
    onReorder: props.onReorder
  });
  const previewOptions = createMemo(() => {
    const active = drag.activeId();
    const over = drag.overId();
    const opts = props.selectedOptions;
    if (!active || !over || active === over) return opts;
    const from = opts.findIndex((o) => o.value === active);
    const to = opts.findIndex((o) => o.value === over);
    if (from === -1 || to === -1) return opts;
    const next = opts.slice();
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    return next;
  });
  let pointerX = 0;
  let pointerY = 0;
  let overlayW = 0;
  let overlayH = 0;
  return (() => {
    var _el$9 = _tmpl$514();
    insert(_el$9, createComponent(For, {
      get each() {
        return previewOptions();
      },
      children: (opt) => createComponent(ChipContent, {
        opt,
        get onRemove() {
          return props.onRemove;
        },
        get showGrip() {
          return props.reorderable;
        },
        get size() {
          return props.size;
        },
        isActive: () => drag.activeId() === opt.value,
        get isDragging() {
          return drag.isDragging;
        },
        get onGripPointerDown() {
          return props.reorderable ? (e) => {
            pointerX = e.clientX;
            pointerY = e.clientY;
            const chip = e.currentTarget.closest("[data-sortable-id]");
            if (chip) {
              const r = chip.getBoundingClientRect();
              overlayW = r.width;
              overlayH = r.height;
            }
            drag.handlePointerDown(opt.value, e);
          } : void 0;
        }
      })
    }), null);
    insert(_el$9, createComponent(Show, {
      get when() {
        return drag.activeId();
      },
      children: (activeId) => {
        const opt = () => props.selectedOptions.find((o) => o.value === activeId());
        return createComponent(Show, {
          get when() {
            return opt();
          },
          children: (resolved) => createComponent(ChipDragOverlay, {
            get label() {
              return resolved().label;
            },
            get icon() {
              return resolved().icon;
            },
            startX: pointerX,
            startY: pointerY,
            width: overlayW,
            height: overlayH,
            get size() {
              return props.size;
            }
          })
        });
      }
    }), null);
    return _el$9;
  })();
}
function MultiSelect(props) {
  const [local] = splitProps(props, ["label", "helperText", "error", "bare", "required", "optional", "options", "value", "onValueChange", "onErrorClear", "placeholder", "class", "reorderable", "searchable", "disabled", "size", "ref"]);
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const contextSize = useComponentSize();
  const sc = () => inputSizeConfig[local.size ?? contextSize ?? "md"];
  const size3 = () => local.size ?? contextSize ?? "md";
  const minH = () => {
    const s = size3();
    if (s === "xs") return "min-h-7";
    if (s === "sm") return "min-h-8";
    if (s === "md") return "min-h-9";
    if (s === "lg") return "min-h-10";
    return "min-h-11";
  };
  const uid2 = createUniqueId();
  const helperId = () => local.helperText ? `ms-${uid2}-help` : void 0;
  const errorId = () => local.error ? `ms-${uid2}-error` : void 0;
  const describedBy = () => [helperId(), errorId()].filter(Boolean).join(" ") || void 0;
  const [searchQuery, setSearchQuery] = createSignal("");
  const normalizedSearchQuery = createMemo(() => searchQuery().trim().toLowerCase());
  const selectedOptions = createMemo(() => {
    const base = local.options.filter((o) => local.value.includes(o.value));
    const missing = local.value.filter((v) => !local.options.some((o) => o.value === v)).map((v) => ({
      value: v,
      label: v
    }));
    return missing.length ? [...missing, ...base] : base;
  });
  const optionsForSelect = () => local.options;
  const handleChange = (opts) => {
    if (local.error && local.onErrorClear) local.onErrorClear();
    const arr = opts == null ? [] : Array.isArray(opts) ? opts : [opts];
    local.onValueChange(arr.map((o) => o.value));
  };
  let searchInputRef;
  const handleOpenChange = (open) => {
    if (!open) setSearchQuery("");
    else if (local.searchable) {
      requestAnimationFrame(() => searchInputRef?.focus());
    }
  };
  const observeHighlightedScrollIntoView = (el) => {
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.attributeName === "data-highlighted" && m.target instanceof HTMLElement && m.target.hasAttribute("data-highlighted") && typeof m.target.scrollIntoView === "function") {
          m.target.scrollIntoView({
            block: "nearest"
          });
        }
      }
    });
    observer.observe(el, {
      attributes: true,
      attributeFilter: ["data-highlighted"],
      subtree: true
    });
    onCleanup(() => observer.disconnect());
  };
  return (() => {
    var _el$0 = _tmpl$103();
    var _ref$ = local.ref;
    typeof _ref$ === "function" ? use(_ref$, _el$0) : local.ref = _el$0;
    insert(_el$0, createComponent(Select, {
      multiple: true,
      get options() {
        return optionsForSelect();
      },
      optionValue: "value",
      optionTextValue: "label",
      get value() {
        return selectedOptions();
      },
      onChange: handleChange,
      get placeholder() {
        return local.placeholder ?? (zh() ? "\u8BF7\u9009\u62E9..." : "Select...");
      },
      get disabled() {
        return local.disabled;
      },
      closeOnSelection: false,
      allowDuplicateSelectionEvents: false,
      onOpenChange: handleOpenChange,
      itemComponent: (itemProps) => createComponent(Show, {
        get when() {
          if (!local.searchable) return true;
          const q = normalizedSearchQuery();
          if (!q) return true;
          return itemProps.item.rawValue.label.toLowerCase().includes(q);
        },
        get children() {
          return createComponent(Select.Item, {
            get item() {
              return itemProps.item;
            },
            "class": "relative flex items-center justify-between px-4 py-2.5 text-sm cursor-pointer outline-none text-ink-900 data-[highlighted]:bg-primary-50 data-[highlighted]:text-primary-900 data-[disabled]:bg-surface-dim data-[disabled]:text-ink-500 data-[disabled]:cursor-not-allowed",
            get children() {
              return [createComponent(Select.ItemLabel, {
                "class": "flex-1",
                get children() {
                  var _el$18 = _tmpl$122(), _el$20 = _el$18.firstChild;
                  insert(_el$18, createComponent(Show, {
                    get when() {
                      return itemProps.item.rawValue.icon;
                    },
                    get children() {
                      var _el$19 = _tmpl$113();
                      insert(_el$19, () => itemProps.item.rawValue.icon);
                      return _el$19;
                    }
                  }), _el$20);
                  insert(_el$20, () => itemProps.item.rawValue.label);
                  return _el$18;
                }
              }), createComponent(Select.ItemIndicator, {
                "class": "inline-flex items-center",
                get children() {
                  return icons.check({
                    class: "w-4 h-4 text-primary-500",
                    "aria-hidden": "true"
                  });
                }
              })];
            }
          });
        }
      }),
      get children() {
        return [createComponent(Show, {
          get when() {
            return memo(() => !!!local.bare)() && local.label;
          },
          get children() {
            var _el$1 = _tmpl$812();
            insert(_el$1, createComponent(Select.Label, {
              get ["class"]() {
                return cn("block text-sm font-medium", local.error ? "text-danger-600" : "text-ink-700");
              },
              get children() {
                return [memo(() => local.label), createComponent(Show, {
                  get when() {
                    return local.required;
                  },
                  get children() {
                    return _tmpl$614();
                  }
                })];
              }
            }), null);
            insert(_el$1, createComponent(Show, {
              get when() {
                return memo(() => !!(local.label && !local.required))() && local.optional;
              },
              get children() {
                return _tmpl$713();
              }
            }), null);
            return _el$1;
          }
        }), (() => {
          var _el$12 = _tmpl$910(), _el$13 = _el$12.firstChild;
          insert(_el$13, createComponent(Select.Trigger, {
            as: "button",
            type: "button",
            get ["aria-invalid"]() {
              return local.error ? "true" : void 0;
            },
            get ["aria-describedby"]() {
              return describedBy();
            },
            get ["aria-errormessage"]() {
              return memo(() => !!local.error)() ? errorId() : void 0;
            },
            get ["class"]() {
              return cn("w-full min-h-0 min-w-0 flex items-center gap-2 rounded-[7px] transition-all outline-none bg-transparent text-ink-900 text-left border-0 cursor-pointer", sc().py, sc().text, sc().pl, sc().pr, "data-[expanded]:hover:bg-transparent", "data-[disabled]:bg-surface-base data-[disabled]:text-ink-500 data-[disabled]:cursor-not-allowed", "data-[placeholder-shown]:text-ink-400");
            },
            get children() {
              return [createComponent(Select.Value, {
                "class": "min-w-0 flex-1 flex flex-wrap items-center gap-2 basis-0",
                children: (state) => {
                  const selected = state.selectedOptions();
                  if (selected.length === 0) {
                    return (() => {
                      var _el$21 = _tmpl$132();
                      insert(_el$21, () => local.placeholder ?? (zh() ? "\u8BF7\u9009\u62E9..." : "Select..."));
                      return _el$21;
                    })();
                  }
                  return createComponent(ChipsList, {
                    selectedOptions: selected,
                    onRemove: (opt) => state.remove(opt),
                    get reorderable() {
                      return local.reorderable ?? false;
                    },
                    onReorder: (newOrder) => local.onValueChange(newOrder),
                    get size() {
                      return size3();
                    }
                  });
                }
              }), createComponent(Select.Icon, {
                "class": "inline-flex shrink-0 w-4 items-center justify-center text-ink-400 transition-transform data-[expanded]:rotate-180",
                get children() {
                  return icons.chevronDown({
                    class: "h-3.5 w-3.5",
                    "aria-hidden": "true"
                  });
                }
              })];
            }
          }));
          effect(() => className(_el$12, cn("w-full flex flex-col min-h-0 rounded-lg border transition-all overflow-hidden", minH(), local.error ? "border-danger-500 focus-within:ring-2 focus-within:ring-inset focus-within:ring-danger-500 focus-within:border-transparent" : "border-surface-border focus-within:ring-2 focus-within:ring-inset focus-within:ring-primary-500 focus-within:border-transparent", "bg-surface-raised")));
          return _el$12;
        })(), createComponent(Show, {
          get when() {
            return memo(() => !!(!local.bare && !local.error))() && local.helperText;
          },
          get children() {
            return createComponent(Select.Description, {
              get id() {
                return helperId();
              },
              "class": "mt-2 text-sm text-ink-500",
              get children() {
                return local.helperText;
              }
            });
          }
        }), createComponent(Show, {
          get when() {
            return memo(() => !!!local.bare)() && local.error;
          },
          get children() {
            var _el$14 = _tmpl$03();
            insert(_el$14, () => local.error);
            effect(() => setAttribute(_el$14, "id", errorId()));
            return _el$14;
          }
        }), createComponent(Select.Portal, {
          get children() {
            return createComponent(Select.Content, {
              "data-kb-top-layer": true,
              get ["class"]() {
                return cn("bg-surface-raised rounded-lg border border-surface-border shadow-lg mt-2 z-[100] flex flex-col max-h-60", local.searchable ? "py-0 overflow-hidden" : "py-1 overflow-auto");
              },
              get children() {
                return [createComponent(Show, {
                  get when() {
                    return local.searchable;
                  },
                  get children() {
                    var _el$15 = _tmpl$111(), _el$16 = _el$15.firstChild;
                    _el$15.$$mousedown = (e) => e.stopPropagation();
                    _el$15.$$pointerdown = (e) => e.stopPropagation();
                    _el$15.$$keydown = (e) => e.stopPropagation();
                    _el$16.$$input = (e) => setSearchQuery(e.currentTarget.value);
                    use((el) => searchInputRef = el, _el$16);
                    effect((_p$) => {
                      var _v$11 = zh() ? "\u641C\u7D22..." : "Search...", _v$12 = cn("h-9 w-full rounded-md border border-surface-border bg-surface-raised px-3 py-1.5 text-sm text-ink-900 placeholder:text-ink-400 outline-none focus:ring-2 focus:ring-inset focus:border-transparent", local.error ? "focus:ring-danger-500" : "focus:ring-primary-500");
                      _v$11 !== _p$.e && setAttribute(_el$16, "placeholder", _p$.e = _v$11);
                      _v$12 !== _p$.t && className(_el$16, _p$.t = _v$12);
                      return _p$;
                    }, {
                      e: void 0,
                      t: void 0
                    });
                    effect(() => _el$16.value = searchQuery());
                    return _el$15;
                  }
                }), (() => {
                  var _el$17 = _tmpl$103();
                  use(observeHighlightedScrollIntoView, _el$17);
                  insert(_el$17, createComponent(Select.Listbox, {
                    "class": "outline-none"
                  }));
                  effect(() => className(_el$17, cn("outline-none min-h-0", local.searchable && "flex-1 overflow-auto py-1")));
                  return _el$17;
                })()];
              }
            });
          }
        })];
      }
    }));
    effect(() => className(_el$0, cn("w-full", local.class)));
    return _el$0;
  })();
}
delegateEvents(["pointerdown", "click", "keydown", "mousedown", "input"]);
var checkbox_exports = {};
__export(checkbox_exports, {
  Checkbox: () => Checkbox,
  Control: () => CheckboxControl,
  Description: () => CheckboxDescription,
  ErrorMessage: () => CheckboxErrorMessage,
  Indicator: () => CheckboxIndicator,
  Input: () => CheckboxInput,
  Label: () => CheckboxLabel,
  Root: () => CheckboxRoot,
  useCheckboxContext: () => useCheckboxContext
});
var CheckboxContext = createContext();
function useCheckboxContext() {
  const context = useContext(CheckboxContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useCheckboxContext` must be used within a `Checkbox` component");
  }
  return context;
}
function CheckboxControl(props) {
  const formControlContext = useFormControlContext();
  const context = useCheckboxContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("control")
  }, props);
  const [local, others] = splitProps(mergedProps, ["onClick", "onKeyDown"]);
  const onClick = (e) => {
    callHandler(e, local.onClick);
    context.toggle();
    context.inputRef()?.focus({
      preventScroll: true
    });
  };
  const onKeyDown = (e) => {
    callHandler(e, local.onKeyDown);
    if (e.key === EventKey.Space) {
      context.toggle();
      context.inputRef()?.focus({
        preventScroll: true
      });
    }
  };
  return createComponent(Polymorphic, mergeProps({
    as: "div",
    onClick,
    onKeyDown
  }, () => formControlContext.dataset(), () => context.dataset(), others));
}
function CheckboxDescription(props) {
  const context = useCheckboxContext();
  return createComponent(FormControlDescription, mergeProps(() => context.dataset(), props));
}
function CheckboxErrorMessage(props) {
  const context = useCheckboxContext();
  return createComponent(FormControlErrorMessage, mergeProps(() => context.dataset(), props));
}
function CheckboxIndicator(props) {
  const formControlContext = useFormControlContext();
  const context = useCheckboxContext();
  const [ref, setRef] = createSignal();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("indicator")
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "forceMount"]);
  const {
    present
  } = index_default2({
    show: () => local.forceMount || context.indeterminate() || context.checked(),
    element: () => ref() ?? null
  });
  return createComponent(Show, {
    get when() {
      return present();
    },
    get children() {
      return createComponent(Polymorphic, mergeProps({
        as: "div",
        ref(r$) {
          const _ref$ = mergeRefs(setRef, local.ref);
          typeof _ref$ === "function" && _ref$(r$);
        }
      }, () => formControlContext.dataset(), () => context.dataset(), others));
    }
  });
}
function CheckboxInput(props) {
  let ref;
  const formControlContext = useFormControlContext();
  const context = useCheckboxContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("input")
  }, props);
  const [local, formControlFieldProps, others] = splitProps(mergedProps, ["ref", "style", "onChange", "onFocus", "onBlur"], FORM_CONTROL_FIELD_PROP_NAMES);
  const {
    fieldProps
  } = createFormControlField(formControlFieldProps);
  const [isInternalChangeEvent, setIsInternalChangeEvent] = createSignal(false);
  const onChange = (e) => {
    callHandler(e, local.onChange);
    e.stopPropagation();
    if (!isInternalChangeEvent()) {
      const target = e.target;
      context.setIsChecked(target.checked);
      target.checked = context.checked();
    }
    setIsInternalChangeEvent(false);
  };
  const onFocus = (e) => {
    callHandler(e, local.onFocus);
    context.setIsFocused(true);
  };
  const onBlur = (e) => {
    callHandler(e, local.onBlur);
    context.setIsFocused(false);
  };
  createEffect(on([() => context.checked(), () => context.value()], () => {
    setIsInternalChangeEvent(true);
    ref?.dispatchEvent(new Event("input", {
      bubbles: true,
      cancelable: true
    }));
    ref?.dispatchEvent(new Event("change", {
      bubbles: true,
      cancelable: true
    }));
  }, {
    defer: true
  }));
  createEffect(on([() => ref, () => context.indeterminate(), () => context.checked()], ([ref2, indeterminate]) => {
    if (ref2) {
      ref2.indeterminate = indeterminate;
    }
  }));
  return createComponent(Polymorphic, mergeProps({
    as: "input",
    ref(r$) {
      const _ref$ = mergeRefs((el) => {
        context.setInputRef(el);
        ref = el;
      }, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    type: "checkbox",
    get id() {
      return fieldProps.id();
    },
    get name() {
      return formControlContext.name();
    },
    get value() {
      return context.value();
    },
    get checked() {
      return context.checked();
    },
    get required() {
      return formControlContext.isRequired();
    },
    get disabled() {
      return formControlContext.isDisabled();
    },
    get readonly() {
      return formControlContext.isReadOnly();
    },
    get style() {
      return combineStyle(visuallyHiddenStyles, local.style);
    },
    get ["aria-label"]() {
      return fieldProps.ariaLabel();
    },
    get ["aria-labelledby"]() {
      return fieldProps.ariaLabelledBy();
    },
    get ["aria-describedby"]() {
      return fieldProps.ariaDescribedBy();
    },
    get ["aria-invalid"]() {
      return formControlContext.validationState() === "invalid" || void 0;
    },
    get ["aria-required"]() {
      return formControlContext.isRequired();
    },
    get ["aria-disabled"]() {
      return formControlContext.isDisabled();
    },
    get ["aria-readonly"]() {
      return formControlContext.isReadOnly();
    },
    onChange,
    onFocus,
    onBlur
  }, () => formControlContext.dataset(), () => context.dataset(), others));
}
function CheckboxLabel(props) {
  const context = useCheckboxContext();
  return createComponent(FormControlLabel, mergeProps(() => context.dataset(), props));
}
function CheckboxRoot(props) {
  let ref;
  const defaultId = `checkbox-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    value: "on",
    id: defaultId
  }, props);
  const [local, formControlProps, others] = splitProps(mergedProps, ["ref", "children", "value", "checked", "defaultChecked", "indeterminate", "onChange", "onPointerDown"], FORM_CONTROL_PROP_NAMES);
  const [inputRef, setInputRef] = createSignal();
  const [isFocused, setIsFocused] = createSignal(false);
  const {
    formControlContext
  } = createFormControl(formControlProps);
  const state = createToggleState({
    isSelected: () => local.checked,
    defaultIsSelected: () => local.defaultChecked,
    onSelectedChange: (selected) => local.onChange?.(selected),
    isDisabled: () => formControlContext.isDisabled(),
    isReadOnly: () => formControlContext.isReadOnly()
  });
  createFormResetListener(() => ref, () => state.setIsSelected(local.defaultChecked ?? false));
  const onPointerDown = (e) => {
    callHandler(e, local.onPointerDown);
    if (isFocused()) {
      e.preventDefault();
    }
  };
  const dataset = createMemo(() => ({
    "data-checked": state.isSelected() ? "" : void 0,
    "data-indeterminate": local.indeterminate ? "" : void 0
  }));
  const context = {
    value: () => local.value,
    dataset,
    checked: () => state.isSelected(),
    indeterminate: () => local.indeterminate ?? false,
    inputRef,
    generateId: createGenerateId(() => access(formControlProps.id)),
    toggle: () => state.toggle(),
    setIsChecked: (isChecked) => state.setIsSelected(isChecked),
    setIsFocused,
    setInputRef
  };
  return createComponent(FormControlContext.Provider, {
    value: formControlContext,
    get children() {
      return createComponent(CheckboxContext.Provider, {
        value: context,
        get children() {
          return createComponent(Polymorphic, mergeProps({
            as: "div",
            ref(r$) {
              const _ref$ = mergeRefs((el) => ref = el, local.ref);
              typeof _ref$ === "function" && _ref$(r$);
            },
            role: "group",
            get id() {
              return access(formControlProps.id);
            },
            onPointerDown
          }, () => formControlContext.dataset(), dataset, others, {
            get children() {
              return createComponent(CheckboxRootChild, {
                state: context,
                get children() {
                  return local.children;
                }
              });
            }
          }));
        }
      });
    }
  });
}
function CheckboxRootChild(props) {
  const resolvedChildren = children(() => {
    const body = props.children;
    return isFunction(body) ? body(props.state) : body;
  });
  return memo(resolvedChildren);
}
var Checkbox = Object.assign(CheckboxRoot, {
  Control: CheckboxControl,
  Description: CheckboxDescription,
  ErrorMessage: CheckboxErrorMessage,
  Indicator: CheckboxIndicator,
  Input: CheckboxInput,
  Label: CheckboxLabel
});

// src/components/forms/Checkbox.tsx
var _tmpl$101 = /* @__PURE__ */ template(`<span class="text-danger-500 ml-0.5"aria-hidden=true>*`);
var _tmpl$217 = /* @__PURE__ */ template(`<span class="text-xs text-ink-500 ml-1">optional`);
var _tmpl$316 = /* @__PURE__ */ template(`<div class=min-w-0>`);
var _tmpl$416 = /* @__PURE__ */ template(`<div>`);
var sizeClasses = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4"
};
function Checkbox2(props) {
  const icons = useIcons();
  const [local, others] = splitProps(props, ["label", "error", "helperText", "bare", "required", "optional", "checked", "onValueChange", "onErrorClear", "size", "indeterminate", "class", "id", "disabled", "children", "name", "value"]);
  const contextSize = useComponentSize();
  const hasError = () => !!local.error;
  const size3 = () => local.size ?? (contextSize === "xs" || contextSize === "sm" ? "sm" : "md");
  const iconSize = () => size3() === "sm" ? "w-2.5 h-2.5" : "w-3 h-3";
  return createComponent(Checkbox, {
    get checked() {
      return local.checked;
    },
    onChange: (v) => {
      if (local.error && local.onErrorClear) local.onErrorClear();
      local.onValueChange?.(v === true);
    },
    get indeterminate() {
      return local.indeterminate;
    },
    get validationState() {
      return hasError() ? "invalid" : void 0;
    },
    get required() {
      return local.required;
    },
    get disabled() {
      return local.disabled;
    },
    get name() {
      return local.name;
    },
    get value() {
      return local.value;
    },
    get id() {
      return local.id;
    },
    get ["class"]() {
      return cn(local.bare ? "inline-flex" : "w-full", local.class);
    },
    get children() {
      var _el$ = _tmpl$416();
      insert(_el$, createComponent(Checkbox.Input, others), null);
      insert(_el$, createComponent(Checkbox.Control, {
        get ["class"]() {
          return cn("relative inline-flex shrink-0 items-center justify-center rounded border cursor-pointer outline-none transition-colors", sizeClasses[size3()], "bg-surface-raised border-surface-border", "data-[checked]:border-primary-500 data-[checked]:bg-primary-500", "data-[indeterminate]:border-primary-500 data-[indeterminate]:bg-primary-500", hasError() && "border-danger-500", hasError() ? "data-[focus-visible]:ring-2 data-[focus-visible]:ring-inset data-[focus-visible]:ring-danger-500 data-[focus-visible]:border-transparent" : "data-[focus-visible]:ring-2 data-[focus-visible]:ring-inset data-[focus-visible]:ring-primary-500 data-[focus-visible]:border-transparent", local.disabled && "");
        },
        get children() {
          return createComponent(Checkbox.Indicator, {
            "class": "absolute inset-0 flex items-center justify-center text-white",
            get children() {
              return createComponent(Show, {
                get when() {
                  return !local.indeterminate;
                },
                get fallback() {
                  return icons.minus({
                    class: iconSize(),
                    "aria-hidden": "true"
                  });
                },
                get children() {
                  return icons.check({
                    class: iconSize(),
                    "aria-hidden": "true"
                  });
                }
              });
            }
          });
        }
      }), null);
      insert(_el$, createComponent(Show, {
        get when() {
          return memo(() => !!!local.bare)() && (local.label ?? local.children);
        },
        get fallback() {
          return [createComponent(Show, {
            get when() {
              return memo(() => !!(!local.bare && local.helperText))() && !hasError();
            },
            get children() {
              return createComponent(Checkbox.Description, {
                "class": "mt-1.5 text-sm text-ink-500",
                get children() {
                  return local.helperText;
                }
              });
            }
          }), createComponent(Show, {
            get when() {
              return memo(() => !!!local.bare)() && local.error;
            },
            get children() {
              return createComponent(Checkbox.ErrorMessage, {
                "class": "mt-1.5 text-sm text-danger-600",
                get children() {
                  return local.error;
                }
              });
            }
          })];
        },
        get children() {
          var _el$2 = _tmpl$316();
          insert(_el$2, createComponent(Checkbox.Label, {
            get ["class"]() {
              return cn("text-ink-700 cursor-pointer", size3() === "sm" ? "text-xs" : "text-sm", local.disabled && "");
            },
            get children() {
              return [memo(() => local.label ?? local.children), createComponent(Show, {
                get when() {
                  return local.required;
                },
                get children() {
                  return _tmpl$101();
                }
              }), createComponent(Show, {
                get when() {
                  return memo(() => !!!local.required)() && local.optional;
                },
                get children() {
                  return _tmpl$217();
                }
              })];
            }
          }), null);
          insert(_el$2, createComponent(Show, {
            get when() {
              return memo(() => !!(!local.bare && local.helperText))() && !hasError();
            },
            get children() {
              return createComponent(Checkbox.Description, {
                "class": "mt-1 text-sm text-ink-500",
                get children() {
                  return local.helperText;
                }
              });
            }
          }), null);
          insert(_el$2, createComponent(Show, {
            get when() {
              return memo(() => !!!local.bare)() && local.error;
            },
            get children() {
              return createComponent(Checkbox.ErrorMessage, {
                "class": "mt-1 text-sm text-danger-600",
                get children() {
                  return local.error;
                }
              });
            }
          }), null);
          return _el$2;
        }
      }), null);
      effect(() => className(_el$, cn("flex items-center select-none", size3() === "sm" ? "gap-1.5" : "gap-2", local.disabled && "opacity-50", hasError() && "text-danger-600")));
      return _el$;
    }
  });
}
var switch_exports = {};
__export(switch_exports, {
  Control: () => SwitchControl,
  Description: () => SwitchDescription,
  ErrorMessage: () => SwitchErrorMessage,
  Input: () => SwitchInput,
  Label: () => SwitchLabel,
  Root: () => SwitchRoot,
  Switch: () => Switch2,
  Thumb: () => SwitchThumb,
  useSwitchContext: () => useSwitchContext
});
var SwitchContext = createContext();
function useSwitchContext() {
  const context = useContext(SwitchContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useSwitchContext` must be used within a `Switch` component");
  }
  return context;
}
function SwitchControl(props) {
  const formControlContext = useFormControlContext();
  const context = useSwitchContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("control")
  }, props);
  const [local, others] = splitProps(mergedProps, ["onClick", "onKeyDown"]);
  const onClick = (e) => {
    callHandler(e, local.onClick);
    context.toggle();
    context.inputRef()?.focus({
      preventScroll: true
    });
  };
  const onKeyDown = (e) => {
    callHandler(e, local.onKeyDown);
    if (e.key === EventKey.Space) {
      context.toggle();
      context.inputRef()?.focus({
        preventScroll: true
      });
    }
  };
  return createComponent(Polymorphic, mergeProps({
    as: "div",
    onClick,
    onKeyDown
  }, () => formControlContext.dataset(), () => context.dataset(), others));
}
function SwitchDescription(props) {
  const context = useSwitchContext();
  return createComponent(FormControlDescription, mergeProps(() => context.dataset(), props));
}
function SwitchErrorMessage(props) {
  const context = useSwitchContext();
  return createComponent(FormControlErrorMessage, mergeProps(() => context.dataset(), props));
}
function SwitchInput(props) {
  const formControlContext = useFormControlContext();
  const context = useSwitchContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("input")
  }, props);
  const [local, formControlFieldProps, others] = splitProps(mergedProps, ["ref", "style", "onChange", "onFocus", "onBlur"], FORM_CONTROL_FIELD_PROP_NAMES);
  const {
    fieldProps
  } = createFormControlField(formControlFieldProps);
  const onChange = (e) => {
    callHandler(e, local.onChange);
    e.stopPropagation();
    const target = e.target;
    context.setIsChecked(target.checked);
    target.checked = context.checked();
  };
  const onFocus = (e) => {
    callHandler(e, local.onFocus);
    context.setIsFocused(true);
  };
  const onBlur = (e) => {
    callHandler(e, local.onBlur);
    context.setIsFocused(false);
  };
  return createComponent(Polymorphic, mergeProps({
    as: "input",
    ref(r$) {
      const _ref$ = mergeRefs(context.setInputRef, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    type: "checkbox",
    role: "switch",
    get id() {
      return fieldProps.id();
    },
    get name() {
      return formControlContext.name();
    },
    get value() {
      return context.value();
    },
    get checked() {
      return context.checked();
    },
    get required() {
      return formControlContext.isRequired();
    },
    get disabled() {
      return formControlContext.isDisabled();
    },
    get readonly() {
      return formControlContext.isReadOnly();
    },
    get style() {
      return combineStyle({
        ...visuallyHiddenStyles
      }, local.style);
    },
    get ["aria-checked"]() {
      return context.checked();
    },
    get ["aria-label"]() {
      return fieldProps.ariaLabel();
    },
    get ["aria-labelledby"]() {
      return fieldProps.ariaLabelledBy();
    },
    get ["aria-describedby"]() {
      return fieldProps.ariaDescribedBy();
    },
    get ["aria-invalid"]() {
      return formControlContext.validationState() === "invalid" || void 0;
    },
    get ["aria-required"]() {
      return formControlContext.isRequired() || void 0;
    },
    get ["aria-disabled"]() {
      return formControlContext.isDisabled() || void 0;
    },
    get ["aria-readonly"]() {
      return formControlContext.isReadOnly() || void 0;
    },
    onChange,
    onFocus,
    onBlur
  }, () => formControlContext.dataset(), () => context.dataset(), others));
}
function SwitchLabel(props) {
  const context = useSwitchContext();
  return createComponent(FormControlLabel, mergeProps(() => context.dataset(), props));
}
function SwitchRoot(props) {
  let ref;
  const defaultId = `switch-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    value: "on",
    id: defaultId
  }, props);
  const [local, formControlProps, others] = splitProps(mergedProps, ["ref", "children", "value", "checked", "defaultChecked", "onChange", "onPointerDown"], FORM_CONTROL_PROP_NAMES);
  const [inputRef, setInputRef] = createSignal();
  const [isFocused, setIsFocused] = createSignal(false);
  const {
    formControlContext
  } = createFormControl(formControlProps);
  const state = createToggleState({
    isSelected: () => local.checked,
    defaultIsSelected: () => local.defaultChecked,
    onSelectedChange: (selected) => local.onChange?.(selected),
    isDisabled: () => formControlContext.isDisabled(),
    isReadOnly: () => formControlContext.isReadOnly()
  });
  createFormResetListener(() => ref, () => state.setIsSelected(local.defaultChecked ?? false));
  const onPointerDown = (e) => {
    callHandler(e, local.onPointerDown);
    if (isFocused()) {
      e.preventDefault();
    }
  };
  const dataset = createMemo(() => ({
    "data-checked": state.isSelected() ? "" : void 0
  }));
  const context = {
    value: () => local.value,
    dataset,
    checked: () => state.isSelected(),
    inputRef,
    generateId: createGenerateId(() => access(formControlProps.id)),
    toggle: () => state.toggle(),
    setIsChecked: (isChecked) => state.setIsSelected(isChecked),
    setIsFocused,
    setInputRef
  };
  return createComponent(FormControlContext.Provider, {
    value: formControlContext,
    get children() {
      return createComponent(SwitchContext.Provider, {
        value: context,
        get children() {
          return createComponent(Polymorphic, mergeProps({
            as: "div",
            ref(r$) {
              const _ref$ = mergeRefs((el) => ref = el, local.ref);
              typeof _ref$ === "function" && _ref$(r$);
            },
            role: "group",
            get id() {
              return access(formControlProps.id);
            },
            onPointerDown
          }, () => formControlContext.dataset(), dataset, others, {
            get children() {
              return createComponent(SwitchRootChild, {
                state: context,
                get children() {
                  return local.children;
                }
              });
            }
          }));
        }
      });
    }
  });
}
function SwitchRootChild(props) {
  const resolvedChildren = children(() => {
    const body = props.children;
    return isFunction(body) ? body(props.state) : body;
  });
  return memo(resolvedChildren);
}
function SwitchThumb(props) {
  const formControlContext = useFormControlContext();
  const context = useSwitchContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("thumb")
  }, props);
  return createComponent(Polymorphic, mergeProps({
    as: "div"
  }, () => formControlContext.dataset(), () => context.dataset(), mergedProps));
}
var Switch2 = Object.assign(SwitchRoot, {
  Control: SwitchControl,
  Description: SwitchDescription,
  ErrorMessage: SwitchErrorMessage,
  Input: SwitchInput,
  Label: SwitchLabel,
  Thumb: SwitchThumb
});

// src/components/forms/Switch.tsx
var _tmpl$104 = /* @__PURE__ */ template(`<span>`);
var _tmpl$218 = /* @__PURE__ */ template(`<span class="text-danger-500 ml-0.5"aria-hidden=true>*`);
var _tmpl$317 = /* @__PURE__ */ template(`<span class="text-xs text-ink-400 ml-1">optional`);
var _tmpl$417 = /* @__PURE__ */ template(`<div class="flex items-start justify-between gap-3"><div class=min-w-0></div><div class=shrink-0>`);
var _tmpl$515 = /* @__PURE__ */ template(`<div>`);
var _tmpl$615 = /* @__PURE__ */ template(`<div class="flex items-center gap-2">`);
var SIZE_MAP = {
  xs: {
    track: "h-4 w-8",
    thumb: "h-3 w-3",
    checked: "group-data-[checked]:translate-x-4",
    top: "1px"
  },
  sm: {
    track: "h-5 w-9",
    thumb: "h-4 w-4",
    checked: "group-data-[checked]:translate-x-4",
    top: "1px"
  },
  md: {
    track: "h-6 w-11",
    thumb: "h-5 w-5",
    checked: "group-data-[checked]:translate-x-5",
    top: "1px"
  },
  lg: {
    track: "h-8 w-14",
    thumb: "h-6 w-6",
    checked: "group-data-[checked]:translate-x-7",
    top: "3px"
  },
  xl: {
    track: "h-9 w-16",
    thumb: "h-7 w-7",
    checked: "group-data-[checked]:translate-x-8",
    top: "3px"
  }
};
function SwitchControl2(props) {
  return [createComponent(Switch2.Input, {
    "class": "peer sr-only"
  }), createComponent(Switch2.Control, {
    get style() {
      return props.trackStyle();
    },
    get ["class"]() {
      return cn("group relative inline-flex shrink-0 cursor-pointer rounded-full border border-surface-border transition-colors", props.sz().track, "outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-primary-500", "data-[disabled]:opacity-50", "bg-surface-dim data-[checked]:bg-success-500 data-[checked]:border-success-500", props.hasError() && "border-danger-500 peer-focus-visible:ring-danger-500 data-[checked]:border-danger-500", props.controlClass);
    },
    get children() {
      return createComponent(Switch2.Thumb, {
        get style() {
          return {
            top: props.sz().top,
            left: "1px"
          };
        },
        get ["class"]() {
          return cn("pointer-events-none absolute flex items-center justify-center rounded-full bg-surface-base shadow ring-0 transition-transform", props.sz().thumb, "translate-x-0", props.sz().checked);
        },
        get children() {
          return memo(() => !!(props.iconVariant() && (props.thumbOffIcon || props.thumbOnIcon)))() ? [(() => {
            var _el$ = _tmpl$104();
            insert(_el$, () => props.thumbOffIcon);
            effect(() => className(_el$, cn("block", "group-data-[checked]:hidden")));
            return _el$;
          })(), (() => {
            var _el$2 = _tmpl$104();
            insert(_el$2, () => props.thumbOnIcon);
            effect(() => className(_el$2, cn("hidden", "group-data-[checked]:block")));
            return _el$2;
          })()] : null;
        }
      });
    }
  })];
}
function SwitchHelperError(props) {
  return [createComponent(Show, {
    get when() {
      return memo(() => !!props.helperText)() && !props.hasError();
    },
    get children() {
      return createComponent(Switch2.Description, {
        get ["class"]() {
          return cn(props.descMargin, "text-sm text-ink-500");
        },
        get children() {
          return props.helperText;
        }
      });
    }
  }), createComponent(Show, {
    get when() {
      return props.hasError();
    },
    get children() {
      return createComponent(Switch2.ErrorMessage, {
        get ["class"]() {
          return cn(props.descMargin, "text-sm text-danger-600");
        },
        get children() {
          return props.error;
        }
      });
    }
  })];
}
function Switch3(props) {
  const [local, others] = splitProps(props, ["label", "variant", "thumbOffIcon", "thumbOnIcon", "trackColor", "trackCheckedColor", "helperText", "error", "bare", "required", "optional", "checked", "defaultChecked", "onValueChange", "onErrorClear", "disabled", "value", "name", "size", "fullWidth", "class", "controlClass", "ref"]);
  const hasError = () => !!local.error;
  const iconVariant = () => local.variant === "icon";
  const sz = () => SIZE_MAP[local.size ?? "md"];
  const [isChecked, setIsChecked] = createSignal(!!(local.checked ?? local.defaultChecked));
  createEffect(on(() => local.checked, (checked) => {
    if (checked !== void 0) setIsChecked(!!checked);
  }, {
    defer: true
  }));
  const trackStyle = () => {
    if (!local.trackColor && !local.trackCheckedColor) return void 0;
    const bg = isChecked() ? local.trackCheckedColor ?? local.trackColor : local.trackColor;
    return bg ? {
      "background-color": bg
    } : void 0;
  };
  const switchA11yProps = () => ({
    "aria-label": local.label ? void 0 : others["aria-label"],
    "aria-labelledby": local.label ? void 0 : others["aria-labelledby"],
    title: local.label ? void 0 : others["title"]
  });
  return (() => {
    var _el$3 = _tmpl$515();
    var _ref$ = local.ref;
    typeof _ref$ === "function" ? use(_ref$, _el$3) : local.ref = _el$3;
    spread(_el$3, mergeProps({
      get ["class"]() {
        return cn(local.fullWidth === false ? "w-auto" : "w-full", local.class);
      }
    }, others), false, true);
    insert(_el$3, createComponent(Switch2, mergeProps({
      get ["class"]() {
        return !local.label ? "flex items-center" : void 0;
      }
    }, switchA11yProps, {
      get checked() {
        return local.checked;
      },
      get defaultChecked() {
        return local.defaultChecked;
      },
      onChange: (checked) => {
        if (local.error && local.onErrorClear) local.onErrorClear();
        setIsChecked(!!checked);
        local.onValueChange?.(!!checked);
      },
      get disabled() {
        return local.disabled;
      },
      get validationState() {
        return hasError() ? "invalid" : void 0;
      },
      get name() {
        return local.name;
      },
      get value() {
        return local.value ?? "on";
      },
      get children() {
        return createComponent(Show, {
          get when() {
            return local.label;
          },
          get fallback() {
            return [(() => {
              var _el$9 = _tmpl$615();
              insert(_el$9, createComponent(SwitchControl2, {
                trackStyle,
                sz,
                iconVariant,
                get controlClass() {
                  return local.controlClass;
                },
                hasError,
                get thumbOffIcon() {
                  return local.thumbOffIcon;
                },
                get thumbOnIcon() {
                  return local.thumbOnIcon;
                }
              }));
              return _el$9;
            })(), createComponent(SwitchHelperError, {
              descMargin: "mt-1.5",
              hasError,
              get helperText() {
                return local.helperText;
              },
              get error() {
                return local.error;
              }
            })];
          },
          get children() {
            var _el$4 = _tmpl$417(), _el$5 = _el$4.firstChild, _el$8 = _el$5.nextSibling;
            insert(_el$5, createComponent(Switch2.Label, {
              get ["class"]() {
                return cn("text-sm font-medium cursor-pointer select-none", hasError() ? "text-danger-600" : "text-ink-700", local.disabled && "opacity-50");
              },
              get children() {
                return [memo(() => local.label), createComponent(Show, {
                  get when() {
                    return local.required;
                  },
                  get children() {
                    return _tmpl$218();
                  }
                }), createComponent(Show, {
                  get when() {
                    return memo(() => !!!local.required)() && local.optional;
                  },
                  get children() {
                    return _tmpl$317();
                  }
                })];
              }
            }), null);
            insert(_el$5, createComponent(SwitchHelperError, {
              descMargin: "mt-1",
              hasError,
              get helperText() {
                return local.helperText;
              },
              get error() {
                return local.error;
              }
            }), null);
            insert(_el$8, createComponent(SwitchControl2, {
              trackStyle,
              sz,
              iconVariant,
              get controlClass() {
                return local.controlClass;
              },
              hasError,
              get thumbOffIcon() {
                return local.thumbOffIcon;
              },
              get thumbOnIcon() {
                return local.thumbOnIcon;
              }
            }));
            return _el$4;
          }
        });
      }
    })));
    return _el$3;
  })();
}
var radio_group_exports = {};
__export(radio_group_exports, {
  Description: () => FormControlDescription,
  ErrorMessage: () => FormControlErrorMessage,
  Item: () => RadioGroupItem,
  ItemControl: () => RadioGroupItemControl,
  ItemDescription: () => RadioGroupItemDescription,
  ItemIndicator: () => RadioGroupItemIndicator,
  ItemInput: () => RadioGroupItemInput,
  ItemLabel: () => RadioGroupItemLabel,
  Label: () => RadioGroupLabel,
  RadioGroup: () => RadioGroup,
  Root: () => RadioGroupRoot,
  useRadioGroupContext: () => useRadioGroupContext
});
var RadioGroupContext = createContext();
function useRadioGroupContext() {
  const context = useContext(RadioGroupContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useRadioGroupContext` must be used within a `RadioGroup` component");
  }
  return context;
}
var RadioGroupItemContext = createContext();
function useRadioGroupItemContext() {
  const context = useContext(RadioGroupItemContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useRadioGroupItemContext` must be used within a `RadioGroup.Item` component");
  }
  return context;
}
function RadioGroupItem(props) {
  const formControlContext = useFormControlContext();
  const radioGroupContext = useRadioGroupContext();
  const defaultId = `${formControlContext.generateId("item")}-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId
  }, props);
  const [local, others] = splitProps(mergedProps, ["value", "disabled", "onPointerDown"]);
  const [inputId, setInputId] = createSignal();
  const [labelId, setLabelId] = createSignal();
  const [descriptionId, setDescriptionId] = createSignal();
  const [inputRef, setInputRef] = createSignal();
  const [isFocused, setIsFocused] = createSignal(false);
  const isDefault = createMemo(() => {
    return radioGroupContext.isDefaultValue(local.value);
  });
  const isSelected = createMemo(() => {
    return radioGroupContext.isSelectedValue(local.value);
  });
  const isDisabled = createMemo(() => {
    return local.disabled || formControlContext.isDisabled() || false;
  });
  const onPointerDown = (e) => {
    callHandler(e, local.onPointerDown);
    if (isFocused()) {
      e.preventDefault();
    }
  };
  const dataset = createMemo(() => ({
    ...formControlContext.dataset(),
    "data-disabled": isDisabled() ? "" : void 0,
    "data-checked": isSelected() ? "" : void 0
  }));
  const context = {
    value: () => local.value,
    dataset,
    isDefault,
    isSelected,
    isDisabled,
    inputId,
    labelId,
    descriptionId,
    inputRef,
    select: () => radioGroupContext.setSelectedValue(local.value),
    generateId: createGenerateId(() => others.id),
    registerInput: createRegisterId(setInputId),
    registerLabel: createRegisterId(setLabelId),
    registerDescription: createRegisterId(setDescriptionId),
    setIsFocused,
    setInputRef
  };
  return createComponent(RadioGroupItemContext.Provider, {
    value: context,
    get children() {
      return createComponent(Polymorphic, mergeProps({
        as: "div",
        role: "group",
        onPointerDown
      }, dataset, others));
    }
  });
}
function RadioGroupItemControl(props) {
  const context = useRadioGroupItemContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("control")
  }, props);
  const [local, others] = splitProps(mergedProps, ["onClick", "onKeyDown"]);
  const onClick = (e) => {
    callHandler(e, local.onClick);
    context.select();
    context.inputRef()?.focus({
      preventScroll: true
    });
  };
  const onKeyDown = (e) => {
    callHandler(e, local.onKeyDown);
    if (e.key === EventKey.Space) {
      context.select();
      context.inputRef()?.focus({
        preventScroll: true
      });
    }
  };
  return createComponent(Polymorphic, mergeProps({
    as: "div",
    onClick,
    onKeyDown
  }, () => context.dataset(), others));
}
function RadioGroupItemDescription(props) {
  const context = useRadioGroupItemContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("description")
  }, props);
  createEffect(() => onCleanup(context.registerDescription(mergedProps.id)));
  return createComponent(Polymorphic, mergeProps({
    as: "div"
  }, () => context.dataset(), mergedProps));
}
function RadioGroupItemIndicator(props) {
  const context = useRadioGroupItemContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("indicator")
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "forceMount"]);
  const [ref, setRef] = createSignal();
  const {
    present
  } = index_default2({
    show: () => local.forceMount || context.isSelected(),
    element: () => ref() ?? null
  });
  return createComponent(Show, {
    get when() {
      return present();
    },
    get children() {
      return createComponent(Polymorphic, mergeProps({
        as: "div",
        ref(r$) {
          const _ref$ = mergeRefs(setRef, local.ref);
          typeof _ref$ === "function" && _ref$(r$);
        }
      }, () => context.dataset(), others));
    }
  });
}
function RadioGroupItemInput(props) {
  const formControlContext = useFormControlContext();
  const radioGroupContext = useRadioGroupContext();
  const radioContext = useRadioGroupItemContext();
  const mergedProps = mergeDefaultProps({
    id: radioContext.generateId("input")
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "style", "aria-labelledby", "aria-describedby", "onChange", "onFocus", "onBlur"]);
  const ariaLabelledBy = () => {
    return [
      local["aria-labelledby"],
      radioContext.labelId(),
      // If there is both an aria-label and aria-labelledby, add the input itself has an aria-labelledby
      local["aria-labelledby"] != null && others["aria-label"] != null ? others.id : void 0
    ].filter(Boolean).join(" ") || void 0;
  };
  const ariaDescribedBy = () => {
    return [local["aria-describedby"], radioContext.descriptionId(), radioGroupContext.ariaDescribedBy()].filter(Boolean).join(" ") || void 0;
  };
  const [isInternalChangeEvent, setIsInternalChangeEvent] = createSignal(false);
  const onChange = (e) => {
    callHandler(e, local.onChange);
    e.stopPropagation();
    if (!isInternalChangeEvent()) {
      radioGroupContext.setSelectedValue(radioContext.value());
      const target = e.target;
      target.checked = radioContext.isSelected();
    }
    setIsInternalChangeEvent(false);
  };
  const onFocus = (e) => {
    callHandler(e, local.onFocus);
    radioContext.setIsFocused(true);
  };
  const onBlur = (e) => {
    callHandler(e, local.onBlur);
    radioContext.setIsFocused(false);
  };
  createEffect(on([() => radioContext.isSelected(), () => radioContext.value()], (c) => {
    if (!c[0] && c[1] === radioContext.value())
      return;
    setIsInternalChangeEvent(true);
    const ref = radioContext.inputRef();
    ref?.dispatchEvent(new Event("input", {
      bubbles: true,
      cancelable: true
    }));
    ref?.dispatchEvent(new Event("change", {
      bubbles: true,
      cancelable: true
    }));
  }, {
    defer: true
  }));
  createEffect(() => onCleanup(radioContext.registerInput(others.id)));
  return createComponent(Polymorphic, mergeProps({
    as: "input",
    ref(r$) {
      const _ref$ = mergeRefs(radioContext.setInputRef, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    type: "radio",
    get name() {
      return formControlContext.name();
    },
    get value() {
      return radioContext.value();
    },
    get checked() {
      return radioContext.isSelected();
    },
    get required() {
      return formControlContext.isRequired();
    },
    get disabled() {
      return radioContext.isDisabled();
    },
    get readonly() {
      return formControlContext.isReadOnly();
    },
    get style() {
      return combineStyle({
        ...visuallyHiddenStyles
      }, local.style);
    },
    get ["aria-labelledby"]() {
      return ariaLabelledBy();
    },
    get ["aria-describedby"]() {
      return ariaDescribedBy();
    },
    onChange,
    onFocus,
    onBlur
  }, () => radioContext.dataset(), others));
}
function RadioGroupItemLabel(props) {
  const context = useRadioGroupItemContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("label")
  }, props);
  createEffect(() => onCleanup(context.registerLabel(mergedProps.id)));
  return createComponent(Polymorphic, mergeProps({
    as: "label",
    get ["for"]() {
      return context.inputId();
    }
  }, () => context.dataset(), mergedProps));
}
function RadioGroupLabel(props) {
  return createComponent(FormControlLabel, mergeProps({
    as: "span"
  }, props));
}
function RadioGroupRoot(props) {
  let ref;
  const defaultId = `radiogroup-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    orientation: "vertical"
  }, props);
  const [local, formControlProps, others] = splitProps(mergedProps, ["ref", "value", "defaultValue", "onChange", "orientation", "aria-labelledby", "aria-describedby"], FORM_CONTROL_PROP_NAMES);
  const [selected, setSelected] = createControllableSignal({
    value: () => local.value,
    defaultValue: () => local.defaultValue,
    onChange: (value) => local.onChange?.(value)
  });
  const {
    formControlContext
  } = createFormControl(formControlProps);
  createFormResetListener(() => ref, () => setSelected(local.defaultValue ?? ""));
  const ariaLabelledBy = () => {
    return formControlContext.getAriaLabelledBy(access(formControlProps.id), others["aria-label"], local["aria-labelledby"]);
  };
  const ariaDescribedBy = () => {
    return formControlContext.getAriaDescribedBy(local["aria-describedby"]);
  };
  const isDefaultValue = (value) => {
    return value === props.defaultValue;
  };
  const isSelectedValue = (value) => {
    return value === selected();
  };
  const setSelectedValue = (value) => {
    if (formControlContext.isReadOnly() || formControlContext.isDisabled()) {
      return;
    }
    setSelected(value);
    if (ref)
      for (const el of ref.querySelectorAll("[type='radio']")) {
        const radio = el;
        radio.checked = isSelectedValue(radio.value);
      }
  };
  const context = {
    ariaDescribedBy,
    isDefaultValue,
    isSelectedValue,
    setSelectedValue
  };
  return createComponent(FormControlContext.Provider, {
    value: formControlContext,
    get children() {
      return createComponent(RadioGroupContext.Provider, {
        value: context,
        get children() {
          return createComponent(Polymorphic, mergeProps({
            as: "div",
            ref(r$) {
              const _ref$ = mergeRefs((el) => ref = el, local.ref);
              typeof _ref$ === "function" && _ref$(r$);
            },
            role: "radiogroup",
            get id() {
              return access(formControlProps.id);
            },
            get ["aria-invalid"]() {
              return formControlContext.validationState() === "invalid" || void 0;
            },
            get ["aria-required"]() {
              return formControlContext.isRequired() || void 0;
            },
            get ["aria-disabled"]() {
              return formControlContext.isDisabled() || void 0;
            },
            get ["aria-readonly"]() {
              return formControlContext.isReadOnly() || void 0;
            },
            get ["aria-orientation"]() {
              return local.orientation;
            },
            get ["aria-labelledby"]() {
              return ariaLabelledBy();
            },
            get ["aria-describedby"]() {
              return ariaDescribedBy();
            }
          }, () => formControlContext.dataset(), others));
        }
      });
    }
  });
}
var RadioGroup = Object.assign(RadioGroupRoot, {
  Description: FormControlDescription,
  ErrorMessage: FormControlErrorMessage,
  Item: RadioGroupItem,
  ItemControl: RadioGroupItemControl,
  ItemDescription: RadioGroupItemDescription,
  ItemIndicator: RadioGroupItemIndicator,
  ItemInput: RadioGroupItemInput,
  ItemLabel: RadioGroupItemLabel,
  Label: RadioGroupLabel
});

// src/components/forms/RadioGroup.tsx
var _tmpl$105 = /* @__PURE__ */ template(`<div class="flex items-center justify-between mb-2">`);
var _tmpl$219 = /* @__PURE__ */ template(`<div role=presentation>`);
var _tmpl$318 = /* @__PURE__ */ template(`<div>`);
var _tmpl$418 = /* @__PURE__ */ template(`<span class="text-danger-500 ml-0.5"aria-hidden=true>*`);
var _tmpl$516 = /* @__PURE__ */ template(`<span class="text-xs text-ink-500">optional`);
var _tmpl$616 = /* @__PURE__ */ template(`<span class="flex flex-col gap-0.5">`);
function RadioGroup2(props) {
  const [local, others] = splitProps(props, ["label", "helperText", "error", "bare", "required", "optional", "options", "value", "onValueChange", "onErrorClear", "disabled", "name", "orientation", "size", "compact", "class"]);
  const hasError = () => !!local.error;
  return (() => {
    var _el$ = _tmpl$318();
    insert(_el$, createComponent(RadioGroup, mergeProps({
      get value() {
        return local.value;
      },
      onChange: (v) => {
        if (local.error && local.onErrorClear) local.onErrorClear();
        local.onValueChange?.(v);
      },
      get disabled() {
        return local.disabled;
      },
      get validationState() {
        return hasError() ? "invalid" : void 0;
      },
      get name() {
        return local.name;
      },
      get orientation() {
        return local.orientation ?? "vertical";
      }
    }, others, {
      get children() {
        return [createComponent(Show, {
          get when() {
            return local.label;
          },
          get children() {
            var _el$2 = _tmpl$105();
            insert(_el$2, createComponent(RadioGroup.Label, {
              get ["class"]() {
                return cn("block text-sm font-medium", hasError() ? "text-danger-600" : "text-ink-700", local.disabled && "opacity-50");
              },
              get children() {
                return [memo(() => local.label), memo(() => memo(() => !!local.required)() && _tmpl$418())];
              }
            }), null);
            insert(_el$2, (() => {
              var _c$ = memo(() => !!(!local.required && local.optional));
              return () => _c$() && _tmpl$516();
            })(), null);
            return _el$2;
          }
        }), (() => {
          var _el$3 = _tmpl$219();
          insert(_el$3, createComponent(For, {
            get each() {
              return local.options;
            },
            children: (opt) => createComponent(RadioGroup.Item, {
              get value() {
                return opt.value;
              },
              get ["class"]() {
                return cn(local.compact ? "inline-flex gap-2 cursor-pointer select-none rounded border border-transparent px-1 py-1 transition-colors outline-none" : local.size === "sm" ? "inline-flex gap-2 cursor-pointer select-none rounded-md border border-transparent px-2 py-1.5 transition-colors outline-none" : "inline-flex gap-3 cursor-pointer select-none rounded-lg border border-transparent p-3 transition-colors outline-none", opt.description ? "items-start" : "items-center", "data-[disabled]:cursor-not-allowed", "data-[highlighted]:bg-surface-overlay", hasError() ? "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-danger-500" : "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500");
              },
              get children() {
                return [createComponent(RadioGroup.ItemInput, {
                  "class": "sr-only"
                }), createComponent(RadioGroup.ItemControl, {
                  get ["class"]() {
                    return cn(
                      "h-4 w-4 shrink-0 rounded-full flex items-center justify-center transition-colors box-border",
                      opt.description && "mt-0.5",
                      // Unselected: gray ring, transparent interior
                      "border-2 border-surface-border bg-transparent",
                      // Selected: primary ring, transparent interior; dot is the ItemIndicator
                      "data-[checked]:border-primary-500 data-[checked]:bg-transparent",
                      "data-[disabled]:border-surface-border"
                    );
                  },
                  get children() {
                    return createComponent(RadioGroup.ItemIndicator, {
                      "class": "h-2 w-2 rounded-full bg-primary-500 shrink-0 pointer-events-none"
                    });
                  }
                }), (() => {
                  var _el$6 = _tmpl$616();
                  insert(_el$6, createComponent(RadioGroup.ItemLabel, {
                    "class": "text-sm font-medium text-ink-900",
                    get children() {
                      return opt.label;
                    }
                  }), null);
                  insert(_el$6, createComponent(Show, {
                    get when() {
                      return opt.description;
                    },
                    get children() {
                      return createComponent(RadioGroup.ItemDescription, {
                        "class": "text-xs text-ink-500",
                        get children() {
                          return opt.description;
                        }
                      });
                    }
                  }), null);
                  return _el$6;
                })()];
              }
            })
          }));
          effect(() => className(_el$3, cn("flex", local.compact ? "gap-0" : local.size === "sm" ? "gap-1" : "gap-3", local.orientation === "horizontal" ? "flex-row flex-wrap" : "flex-col", local.disabled && "opacity-50 pointer-events-none")));
          return _el$3;
        })(), createComponent(Show, {
          get when() {
            return memo(() => !!local.helperText)() && !hasError();
          },
          get children() {
            return createComponent(RadioGroup.Description, {
              "class": "mt-2 text-sm text-ink-500",
              get children() {
                return local.helperText;
              }
            });
          }
        }), createComponent(Show, {
          get when() {
            return hasError();
          },
          get children() {
            return createComponent(RadioGroup.ErrorMessage, {
              "class": "mt-2 text-sm text-danger-600",
              get children() {
                return local.error;
              }
            });
          }
        })];
      }
    })));
    effect(() => className(_el$, cn("w-full", local.class)));
    return _el$;
  })();
}
var SPIN_BUTTON_INTL_TRANSLATIONS = {
  // Used for voice over when text value is empty
  empty: "Empty"
};
function SpinButtonRoot(props) {
  const mergedProps = mergeDefaultProps({
    translations: SPIN_BUTTON_INTL_TRANSLATIONS
  }, props);
  const [local, others] = splitProps(mergedProps, ["style", "translations", "value", "textValue", "minValue", "maxValue", "validationState", "onIncrement", "onIncrementPage", "onDecrement", "onDecrementPage", "onDecrementToMin", "onIncrementToMax", "onKeyDown", "onFocus", "onBlur"]);
  let isFocused = false;
  const textValue = createMemo(() => {
    if (local.textValue === "") {
      return local.translations?.empty;
    }
    return (local.textValue || `${local.value}`).replace("-", "\u2212");
  });
  const onKeyDown = (e) => {
    callHandler(e, local.onKeyDown);
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || props.readOnly) {
      return;
    }
    switch (e.key) {
      case "PageUp":
        if (local.onIncrementPage) {
          e.preventDefault();
          local.onIncrementPage();
          break;
        }
      case "ArrowUp":
      case "Up":
        if (local.onIncrement) {
          e.preventDefault();
          local.onIncrement();
        }
        break;
      case "PageDown":
        if (local.onDecrementPage) {
          e.preventDefault();
          local.onDecrementPage();
          break;
        }
      case "ArrowDown":
      case "Down":
        if (local.onDecrement) {
          e.preventDefault();
          local.onDecrement();
        }
        break;
      case "Home":
        if (local.onDecrementToMin) {
          e.preventDefault();
          local.onDecrementToMin();
        }
        break;
      case "End":
        if (local.onIncrementToMax) {
          e.preventDefault();
          local.onIncrementToMax();
        }
        break;
    }
  };
  const onFocus = (e) => {
    callHandler(e, local.onFocus);
    isFocused = true;
  };
  const onBlur = (e) => {
    callHandler(e, local.onBlur);
    isFocused = false;
  };
  createEffect(on(textValue, (textValue2) => {
    if (isFocused) {
      clearAnnouncer("assertive");
      announce(textValue2 ?? "", "assertive");
    }
  }));
  return createComponent(Polymorphic, mergeProps({
    as: "div",
    role: "spinbutton",
    get style() {
      return combineStyle({
        "touch-action": "none"
      }, local.style);
    },
    get ["aria-valuenow"]() {
      return local.value != null && !Number.isNaN(local.value) ? local.value : void 0;
    },
    get ["aria-valuetext"]() {
      return textValue();
    },
    get ["aria-valuemin"]() {
      return local.minValue;
    },
    get ["aria-valuemax"]() {
      return local.maxValue;
    },
    get ["aria-required"]() {
      return props.required || void 0;
    },
    get ["aria-disabled"]() {
      return props.disabled || void 0;
    },
    get ["aria-readonly"]() {
      return props.readOnly || void 0;
    },
    get ["aria-invalid"]() {
      return local.validationState === "invalid" || void 0;
    },
    onKeyDown,
    onFocus,
    onBlur
  }, others));
}
var number_field_exports = {};
__export(number_field_exports, {
  DecrementTrigger: () => NumberFieldDecrementTrigger,
  Description: () => FormControlDescription,
  ErrorMessage: () => FormControlErrorMessage,
  HiddenInput: () => NumberFieldHiddenInput,
  IncrementTrigger: () => NumberFieldIncrementTrigger,
  Input: () => NumberFieldInput,
  Label: () => FormControlLabel,
  NumberField: () => NumberField,
  Root: () => NumberFieldRoot,
  useNumberFieldContext: () => useNumberFieldContext
});
var NumberFieldContext = createContext();
function useNumberFieldContext() {
  const context = useContext(NumberFieldContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useNumberFieldContext` must be used within a `NumberField` component");
  }
  return context;
}
function NumberFieldVaryTrigger(props) {
  const formControlContext = useFormControlContext();
  const context = useNumberFieldContext();
  const [local, others] = splitProps(props, ["numberFieldVaryType", "onClick"]);
  return createComponent(ButtonRoot, mergeProps({
    tabIndex: -1,
    get disabled() {
      return formControlContext.isDisabled() || context.rawValue() === (local.numberFieldVaryType === "increment" ? context.maxValue() : context.minValue());
    },
    get ["aria-controls"]() {
      return formControlContext.fieldId();
    },
    onClick: (e) => {
      callHandler(e, local.onClick);
      context.varyValue(context.step() * (local.numberFieldVaryType === "increment" ? 1 : -1));
      context.inputRef()?.focus({
        preventScroll: true
      });
    }
  }, others));
}
function NumberFieldDecrementTrigger(props) {
  return createComponent(NumberFieldVaryTrigger, mergeProps({
    numberFieldVaryType: "decrement"
  }, props));
}
var _tmpl$106 = /* @__PURE__ */ template(`<div aria-hidden="true"><input type="text" tabindex="-1">`);
function NumberFieldHiddenInput(props) {
  const context = useNumberFieldContext();
  const [local, others] = splitProps(props, ["ref", "onChange"]);
  const formControlContext = useFormControlContext();
  return (() => {
    const _el$ = _tmpl$106(), _el$2 = _el$.firstChild;
    _el$2.addEventListener("change", (e) => {
      callHandler(e, local.onChange);
      batch(() => {
        context.setValue(e.target.value);
        context.format();
      });
    });
    const _ref$ = mergeRefs(context.setHiddenInputRef, local.ref);
    typeof _ref$ === "function" && use(_ref$, _el$2);
    _el$2.style.setProperty("font-size", "16px");
    spread(_el$2, mergeProps({
      get name() {
        return formControlContext.name();
      },
      get value() {
        return memo(() => !!Number.isNaN(context.rawValue()))() ? "" : context.rawValue();
      },
      get required() {
        return formControlContext.isRequired();
      },
      get disabled() {
        return formControlContext.isDisabled();
      },
      get readOnly() {
        return formControlContext.isReadOnly();
      }
    }, others), false, false);
    effect((_$p) => style(_el$, visuallyHiddenStyles, _$p));
    return _el$;
  })();
}
function NumberFieldIncrementTrigger(props) {
  return createComponent(NumberFieldVaryTrigger, mergeProps({
    numberFieldVaryType: "increment"
  }, props));
}
function NumberFieldInput(props) {
  const formControlContext = useFormControlContext();
  const context = useNumberFieldContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("input"),
    inputMode: "decimal",
    autocomplete: "off",
    autocorrect: "off",
    spellcheck: false
  }, props);
  const [local, formControlFieldProps, others] = splitProps(mergedProps, ["ref", "onInput", "onChange", "onWheel", "as"], FORM_CONTROL_FIELD_PROP_NAMES);
  const {
    fieldProps
  } = createFormControlField(formControlFieldProps);
  return createComponent(SpinButtonRoot, mergeProps({
    type: "text",
    get id() {
      return fieldProps.id();
    },
    ref(r$) {
      const _ref$ = mergeRefs(context.setInputRef, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get value() {
      return context.value();
    },
    get validationState() {
      return formControlContext.validationState();
    },
    get required() {
      return formControlContext.isRequired();
    },
    get disabled() {
      return formControlContext.isDisabled();
    },
    get readOnly() {
      return formControlContext.isReadOnly();
    },
    get textValue() {
      return context.textValue();
    },
    get minValue() {
      return context.minValue();
    },
    get maxValue() {
      return context.maxValue();
    },
    onIncrement: () => {
      context.varyValue(context.step());
    },
    onIncrementPage: () => {
      context.varyValue(context.largeStep());
    },
    onIncrementToMax: () => {
      context.setValue(context.maxValue());
      context.format();
    },
    onDecrement: () => {
      context.varyValue(-context.step());
    },
    onDecrementPage: () => {
      context.varyValue(-context.largeStep());
    },
    onDecrementToMin: () => {
      context.setValue(context.minValue());
      context.format();
    },
    get translations() {
      return context.translations();
    },
    onChange: (e) => {
      callHandler(e, local.onChange);
      context.format();
    },
    onWheel: (e) => {
      callHandler(e, local.onWheel);
      if (!context.changeOnWheel() || document.activeElement !== context.inputRef())
        return;
      e.preventDefault();
      if (e.deltaY < 0)
        context.varyValue(context.step());
      else
        context.varyValue(-context.step());
    },
    get onInput() {
      return composeEventHandlers([local.onInput, context.onInput]);
    },
    get ["aria-label"]() {
      return fieldProps.ariaLabel();
    },
    get ["aria-labelledby"]() {
      return fieldProps.ariaLabelledBy();
    },
    get ["aria-describedby"]() {
      return fieldProps.ariaDescribedBy();
    }
  }, () => formControlContext.dataset(), {
    as: (props2) => createComponent(Polymorphic, mergeProps({
      get as() {
        return local.as || "input";
      },
      get value() {
        return memo(() => !!(Number.isNaN(context.rawValue()) || context.value() === void 0))() ? "" : context.formatNumber(context.rawValue());
      },
      get required() {
        return formControlContext.isRequired();
      },
      get disabled() {
        return formControlContext.isDisabled();
      },
      get readOnly() {
        return formControlContext.isReadOnly();
      }
    }, props2, others))
  }));
}
function NumberFieldRoot(props) {
  let ref;
  const defaultId = `NumberField-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    format: true,
    minValue: Number.MIN_SAFE_INTEGER,
    maxValue: Number.MAX_SAFE_INTEGER,
    step: 1,
    changeOnWheel: true
  }, props);
  const [local, formControlProps, others] = splitProps(mergedProps, ["ref", "value", "defaultValue", "onChange", "rawValue", "onRawValueChange", "translations", "format", "formatOptions", "textValue", "minValue", "maxValue", "step", "largeStep", "changeOnWheel", "translations", "allowedInput"], FORM_CONTROL_PROP_NAMES);
  const {
    locale
  } = useLocale();
  const numberParser = createMemo(() => {
    return new $eb76cf4feb040f77$export$cd11ab140839f11d(locale(), local.formatOptions);
  });
  const numberFormatter = createMemo(() => {
    return new $1dfb119a85e764e5$export$cc77c4ff7e8673c5(locale(), local.formatOptions);
  });
  const formatNumber = (number) => local.format ? numberFormatter().format(number) : number.toString();
  const parseRawValue = (value2) => local.format && typeof value2 !== "number" ? numberParser().parse(value2 ?? "") : Number(value2 ?? "");
  const isValidPartialValue = (value2) => local.format && typeof value2 !== "number" ? numberParser().isValidPartialNumber(value2 ?? "", mergedProps.minValue, mergedProps.maxValue) : !Number.isNaN(Number(value2));
  const [value, setValue] = createControllableSignal({
    value: () => local.value,
    defaultValue: () => local.defaultValue ?? local.rawValue,
    onChange: (value2) => {
      local.onChange?.(typeof value2 === "number" ? formatNumber(value2) : value2);
      local.onRawValueChange?.(parseRawValue(value2));
    }
  });
  if (value() !== void 0)
    local.onRawValueChange?.(parseRawValue(value()));
  function isAllowedInput(char) {
    if (local.allowedInput !== void 0)
      return local.allowedInput.test(char);
    return true;
  }
  const {
    formControlContext
  } = createFormControl(formControlProps);
  createFormResetListener(() => ref, () => {
    setValue(local.defaultValue ?? "");
  });
  const [inputRef, setInputRef] = createSignal();
  const [hiddenInputRef, setHiddenInputRef] = createSignal();
  const onInput = (e) => {
    if (formControlContext.isReadOnly() || formControlContext.isDisabled()) {
      return;
    }
    const target = e.target;
    let cursorPosition = target.selectionStart;
    if (isValidPartialValue(target.value)) {
      if (e.inputType !== "insertText" || isAllowedInput(e.data || "")) {
        setValue(target.value);
      }
    } else {
      if (e.inputType === "deleteContentBackward") {
        if (cursorPosition !== null)
          cursorPosition += 1;
      }
    }
    const v = value();
    if (v !== target.value) {
      target.value = String(v ?? "");
      if (cursorPosition !== null) {
        target.selectionStart = cursorPosition;
        target.selectionEnd = cursorPosition;
      }
    }
  };
  const context = {
    value,
    setValue,
    rawValue: () => parseRawValue(value()),
    generateId: createGenerateId(() => access(formControlProps.id)),
    formatNumber,
    format: () => {
      if (!local.format)
        return;
      let rawValue = context.rawValue();
      if (Number.isNaN(rawValue)) {
        if (hiddenInputRef())
          hiddenInputRef().value = "";
        local.onRawValueChange?.(rawValue);
        return;
      }
      if (context.minValue())
        rawValue = Math.max(rawValue, context.minValue());
      if (context.maxValue())
        rawValue = Math.min(rawValue, context.maxValue());
      const formattedValue = context.formatNumber(rawValue);
      if (value() != formattedValue)
        setValue(formattedValue);
      if (inputRef())
        inputRef().value = formattedValue;
      if (hiddenInputRef())
        hiddenInputRef().value = String(rawValue);
    },
    onInput,
    textValue: () => local.textValue,
    minValue: () => local.minValue,
    maxValue: () => local.maxValue,
    step: () => local.step,
    largeStep: () => local.largeStep ?? local.step * 10,
    changeOnWheel: () => local.changeOnWheel,
    translations: () => local.translations,
    inputRef,
    setInputRef,
    hiddenInputRef,
    setHiddenInputRef,
    varyValue: (offset3) => {
      let rawValue = context.rawValue() ?? 0;
      if (Number.isNaN(rawValue))
        rawValue = 0;
      batch(() => {
        let newValue = rawValue;
        const operation = offset3 > 0 ? "+" : "-";
        const localStep = Math.abs(offset3);
        const min2 = props.minValue === void 0 ? Number.NaN : context.minValue();
        const max2 = props.maxValue === void 0 ? Number.NaN : context.maxValue();
        newValue = snapValueToStep(rawValue, min2, max2, localStep);
        if (!(operation === "+" && newValue > rawValue || operation === "-" && newValue < rawValue)) {
          newValue = snapValueToStep(handleDecimalOperation(operation, rawValue, localStep), min2, max2, localStep);
        }
        context.setValue(newValue);
        context.format();
      });
    }
  };
  createEffect(on(() => local.rawValue, (rawValue) => {
    if (rawValue !== context.rawValue()) {
      if (Number.isNaN(rawValue))
        return;
      batch(() => {
        setValue(rawValue ?? "");
        context.format();
      });
    }
  }, {
    defer: true
  }));
  return createComponent(FormControlContext.Provider, {
    value: formControlContext,
    get children() {
      return createComponent(NumberFieldContext.Provider, {
        value: context,
        get children() {
          return createComponent(Polymorphic, mergeProps({
            as: "div",
            ref(r$) {
              const _ref$ = mergeRefs((el) => ref = el, local.ref);
              typeof _ref$ === "function" && _ref$(r$);
            },
            role: "group",
            get id() {
              return access(formControlProps.id);
            }
          }, () => formControlContext.dataset(), others));
        }
      });
    }
  });
}
function handleDecimalOperation(operator, value1, value2) {
  let result = operator === "+" ? value1 + value2 : value1 - value2;
  if (Number.isFinite(value1) && Number.isFinite(value2) && (value2 % 1 !== 0 || value1 % 1 !== 0)) {
    const offsetPrecision = getPrecision(value2);
    const valuePrecision = getPrecision(value1);
    const multiplier = 10 ** Math.max(offsetPrecision, valuePrecision);
    const multipliedOffset = Math.round(value2 * multiplier);
    const multipliedValue = Math.round(value1 * multiplier);
    const next = operator === "+" ? multipliedValue + multipliedOffset : multipliedValue - multipliedOffset;
    result = next / multiplier;
  }
  return result;
}
var NumberField = Object.assign(NumberFieldRoot, {
  Description: FormControlDescription,
  ErrorMessage: FormControlErrorMessage,
  HiddenInput: NumberFieldHiddenInput,
  Input: NumberFieldInput,
  IncrementTrigger: NumberFieldIncrementTrigger,
  DecrementTrigger: NumberFieldDecrementTrigger,
  Label: FormControlLabel
});

// src/components/forms/NumberField.tsx
var _tmpl$107 = /* @__PURE__ */ template(`<div class="flex items-center justify-between mb-1.5">`);
var _tmpl$220 = /* @__PURE__ */ template(`<div>`);
var _tmpl$319 = /* @__PURE__ */ template(`<span>`);
var _tmpl$419 = /* @__PURE__ */ template(`<span class="text-danger-500 ml-0.5"aria-hidden=true>*`);
var _tmpl$517 = /* @__PURE__ */ template(`<span class="text-xs text-ink-500">`);
function NumberField2(props) {
  const [local, others] = splitProps(props, ["label", "error", "helperText", "bare", "required", "optional", "value", "onValueChange", "onErrorClear", "minValue", "maxValue", "step", "disabled", "placeholder", "size", "showStepper", "stepperVariant", "class", "ref"]);
  const icons = useIcons();
  const contextSize = useComponentSize();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const effectiveSize = () => local.size ?? contextSize ?? "md";
  const hasError = () => !!local.error;
  const sc = () => inputSizeConfig[effectiveSize()];
  const stepperButtonW = () => {
    switch (effectiveSize()) {
      case "xs":
        return "w-7";
      case "sm":
        return "w-8";
      case "lg":
        return "w-10";
      case "xl":
        return "w-11";
      case "md":
      default:
        return "w-9";
    }
  };
  const stepperIconClass = () => effectiveSize() === "xs" || effectiveSize() === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  const stepperIconButtonBox = () => {
    switch (effectiveSize()) {
      case "xs":
        return "h-5 w-5";
      case "sm":
        return "h-6 w-6";
      case "lg":
        return "h-8 w-8";
      case "xl":
        return "h-9 w-9";
      case "md":
      default:
        return "h-7 w-7";
    }
  };
  const effectiveStepperVariant = () => local.stepperVariant ?? "compact";
  const showInline = () => local.showStepper && effectiveStepperVariant() === "inlineLabel";
  const handleRawValueChange = (v) => {
    if (local.error && local.onErrorClear) local.onErrorClear();
    local.onValueChange?.(v);
  };
  return (() => {
    var _el$ = _tmpl$220();
    insert(_el$, createComponent(NumberField, mergeProps({
      get rawValue() {
        return local.value;
      },
      onRawValueChange: handleRawValueChange,
      get minValue() {
        return local.minValue;
      },
      get maxValue() {
        return local.maxValue;
      },
      get step() {
        return local.step;
      },
      get disabled() {
        return local.disabled;
      },
      get validationState() {
        return hasError() ? "invalid" : void 0;
      }
    }, others, {
      get children() {
        return [createComponent(Show, {
          get when() {
            return memo(() => !!(!local.bare && local.label))() && !showInline();
          },
          get children() {
            var _el$2 = _tmpl$107();
            insert(_el$2, createComponent(NumberField.Label, {
              get ["class"]() {
                return cn("block text-sm font-medium", hasError() ? "text-danger-600" : "text-ink-700");
              },
              get children() {
                return [memo(() => local.label), memo(() => memo(() => !!local.required)() && _tmpl$419())];
              }
            }), null);
            insert(_el$2, (() => {
              var _c$ = memo(() => !!(local.label && !local.required && local.optional));
              return () => _c$() && (() => {
                var _el$8 = _tmpl$517();
                insert(_el$8, () => zh() ? "\u9009\u586B" : "optional");
                return _el$8;
              })();
            })(), null);
            return _el$2;
          }
        }), createComponent(Show, {
          get when() {
            return local.showStepper;
          },
          get fallback() {
            return createComponent(NumberField.Input, {
              ref(r$) {
                var _ref$2 = local.ref;
                typeof _ref$2 === "function" ? _ref$2(r$) : local.ref = r$;
              },
              get placeholder() {
                return local.placeholder;
              },
              get ["class"]() {
                return cn("w-full rounded-lg transition-all outline-none border text-ink-900 placeholder:text-ink-400 bg-surface-raised", sc().h, sc().py, sc().text, sc().pl, sc().pr, hasError() ? "border-danger-500 focus:ring-2 focus:ring-inset focus:ring-danger-500 focus:border-transparent" : "border-surface-border focus:ring-2 focus:ring-inset focus:ring-primary-500 focus:border-transparent", "disabled:bg-surface-dim disabled:text-ink-500 disabled:cursor-not-allowed");
              }
            });
          },
          get children() {
            var _el$3 = _tmpl$220();
            insert(_el$3, createComponent(Show, {
              get when() {
                return memo(() => effectiveStepperVariant() === "inlineLabel")() && local.label;
              },
              get children() {
                var _el$4 = _tmpl$220();
                insert(_el$4, () => local.label);
                effect(() => className(_el$4, cn("flex-1 min-w-0 flex items-center truncate text-ink-700", sc().text, sc().pl, "pr-4", sc().h)));
                return _el$4;
              }
            }), null);
            insert(_el$3, createComponent(NumberField.DecrementTrigger, {
              get ["class"]() {
                return cn("flex-none flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500/50 rounded-md group", stepperButtonW(), "disabled:bg-surface-dim disabled:text-ink-500 disabled:cursor-not-allowed");
              },
              get ["aria-label"]() {
                return zh() ? "\u51CF\u5C11" : "Decrease";
              },
              get children() {
                var _el$5 = _tmpl$319();
                insert(_el$5, () => icons.minus({
                  class: stepperIconClass(),
                  "aria-hidden": "true"
                }));
                effect(() => className(_el$5, cn("flex items-center justify-center rounded-md text-ink-600", stepperIconButtonBox(), !local.disabled && "group-hover:bg-surface-overlay")));
                return _el$5;
              }
            }), null);
            insert(_el$3, createComponent(NumberField.Input, {
              ref(r$) {
                var _ref$ = local.ref;
                typeof _ref$ === "function" ? _ref$(r$) : local.ref = r$;
              },
              get placeholder() {
                return local.placeholder;
              },
              get ["class"]() {
                return cn(effectiveStepperVariant() === "inlineLabel" ? "flex-none w-14 min-w-0 bg-transparent outline-none text-center tabular-nums" : "flex-1 min-w-0 bg-transparent outline-none text-center tabular-nums", sc().h, sc().py, sc().text, "px-2 text-ink-900 placeholder:text-ink-400", "disabled:bg-surface-dim disabled:text-ink-500 disabled:cursor-not-allowed");
              },
              get ["aria-label"]() {
                return local.label;
              }
            }), null);
            insert(_el$3, createComponent(NumberField.IncrementTrigger, {
              get ["class"]() {
                return cn("flex-none flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500/50 rounded-md group", stepperButtonW(), "disabled:bg-surface-dim disabled:text-ink-500 disabled:cursor-not-allowed");
              },
              get ["aria-label"]() {
                return zh() ? "\u589E\u52A0" : "Increase";
              },
              get children() {
                var _el$6 = _tmpl$319();
                insert(_el$6, () => icons.plus({
                  class: stepperIconClass(),
                  "aria-hidden": "true"
                }));
                effect(() => className(_el$6, cn("flex items-center justify-center rounded-md text-ink-600", stepperIconButtonBox(), !local.disabled && "group-hover:bg-surface-overlay")));
                return _el$6;
              }
            }), null);
            effect(() => className(_el$3, cn("relative flex items-stretch gap-1 px-1 overflow-hidden rounded-lg border transition-all", local.disabled ? "bg-surface-dim" : "bg-surface-raised", hasError() ? "border-danger-500 focus-within:ring-2 focus-within:ring-inset focus-within:ring-danger-500" : "border-surface-border focus-within:ring-2 focus-within:ring-inset focus-within:ring-primary-500")));
            return _el$3;
          }
        }), createComponent(Show, {
          get when() {
            return memo(() => !!(!local.bare && !hasError()))() && local.helperText;
          },
          get children() {
            return createComponent(NumberField.Description, {
              "class": "mt-2 text-sm text-ink-500",
              get children() {
                return local.helperText;
              }
            });
          }
        }), createComponent(Show, {
          get when() {
            return memo(() => !!!local.bare)() && hasError();
          },
          get children() {
            return createComponent(NumberField.ErrorMessage, {
              "class": "mt-2 text-sm text-danger-600",
              get children() {
                return local.error;
              }
            });
          }
        })];
      }
    })));
    effect(() => className(_el$, cn("w-full", local.class)));
    return _el$;
  })();
}
var _tmpl$108 = /* @__PURE__ */ template(`<div class=w-full><input type=text inputmode=numeric autocomplete=one-time-code pattern=[0-9]*>`);
var _tmpl$221 = /* @__PURE__ */ template(`<div class="mb-1.5 flex items-center justify-between gap-2"><label>`);
var _tmpl$320 = /* @__PURE__ */ template(`<span class="text-danger-500 ml-0.5"aria-hidden=true>*`);
var _tmpl$420 = /* @__PURE__ */ template(`<span class="text-xs text-ink-500">`);
var _tmpl$518 = /* @__PURE__ */ template(`<p>`);
var _tmpl$617 = /* @__PURE__ */ template(`<div><div class="flex gap-2 justify-center"role=group>`);
var _tmpl$714 = /* @__PURE__ */ template(`<div class="mb-2 flex items-center justify-between gap-2"><label>`);
var _tmpl$813 = /* @__PURE__ */ template(`<input type=text inputmode=numeric maxlength=1>`);
function CodeInput(props) {
  const variant = () => props.variant ?? "single";
  if (variant() === "digits") {
    return createComponent(CodeInputDigits, props);
  }
  return createComponent(CodeInputSingle, props);
}
function CodeInputSingle(props) {
  const [local, others] = splitProps(props, ["variant", "label", "error", "helperText", "bare", "required", "optional", "length", "value", "onValueChange", "onErrorClear", "class", "id", "onInput", "disabled", "size"]);
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const length = () => local.length ?? 6;
  const generatedId = createUniqueId();
  const inputId = () => local.id ?? `code-input-${generatedId}`;
  const hasError = () => !!local.error;
  const msgId = () => local.error || local.helperText ? `${inputId()}-msg` : void 0;
  const describedBy = () => {
    const user = others["aria-describedby"];
    const own = msgId();
    return user && own ? `${user} ${own}` : user ?? own;
  };
  const handleInput = (e) => {
    const input = e.target;
    const raw = input.value.replace(/\D/g, "").slice(0, length());
    input.value = raw;
    if (local.error && local.onErrorClear) local.onErrorClear();
    local.onValueChange?.(raw);
    if (local.onInput) local.onInput(e);
  };
  return (() => {
    var _el$ = _tmpl$108(), _el$2 = _el$.firstChild;
    insert(_el$, (() => {
      var _c$ = memo(() => !!(!local.bare && local.label));
      return () => _c$() && (() => {
        var _el$3 = _tmpl$221(), _el$4 = _el$3.firstChild;
        insert(_el$4, () => local.label, null);
        insert(_el$4, (() => {
          var _c$3 = memo(() => !!local.required);
          return () => _c$3() && _tmpl$320();
        })(), null);
        insert(_el$3, (() => {
          var _c$4 = memo(() => !!(!local.required && local.optional));
          return () => _c$4() && (() => {
            var _el$6 = _tmpl$420();
            insert(_el$6, () => zh() ? "\u9009\u586B" : "optional");
            return _el$6;
          })();
        })(), null);
        effect((_p$) => {
          var _v$ = inputId(), _v$2 = cn("block text-sm font-medium", hasError() ? "text-danger-600" : "text-ink-700");
          _v$ !== _p$.e && setAttribute(_el$4, "for", _p$.e = _v$);
          _v$2 !== _p$.t && className(_el$4, _p$.t = _v$2);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        return _el$3;
      })();
    })(), _el$2);
    _el$2.$$input = handleInput;
    spread(_el$2, mergeProps({
      get id() {
        return inputId();
      },
      get maxLength() {
        return length();
      },
      get value() {
        return local.value;
      },
      get disabled() {
        return local.disabled;
      },
      get ["aria-invalid"]() {
        return hasError() ? "true" : void 0;
      },
      get ["aria-describedby"]() {
        return describedBy();
      },
      get ["class"]() {
        return cn("w-full px-4 py-3 rounded-lg transition-all outline-none text-center text-xl tracking-[0.25em] font-mono", "text-ink-900 placeholder:text-ink-400 placeholder:tracking-normal", "bg-surface-raised border", hasError() ? "border-danger-500 focus:ring-2 focus:ring-inset focus:ring-danger-500 focus:border-transparent" : "border-surface-border focus:ring-2 focus:ring-inset focus:ring-primary-500 focus:border-transparent", "disabled:bg-surface-dim disabled:text-ink-500 disabled:cursor-not-allowed", local.class);
      }
    }, others), false, false);
    insert(_el$, (() => {
      var _c$2 = memo(() => !!(local.error || local.helperText));
      return () => _c$2() && (() => {
        var _el$7 = _tmpl$518();
        insert(_el$7, () => local.error || local.helperText);
        effect((_p$) => {
          var _v$3 = msgId(), _v$4 = local.error ? "alert" : void 0, _v$5 = cn("mt-2 text-sm", hasError() ? "text-danger-600" : "text-ink-500");
          _v$3 !== _p$.e && setAttribute(_el$7, "id", _p$.e = _v$3);
          _v$4 !== _p$.t && setAttribute(_el$7, "role", _p$.t = _v$4);
          _v$5 !== _p$.a && className(_el$7, _p$.a = _v$5);
          return _p$;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        });
        return _el$7;
      })();
    })(), null);
    return _el$;
  })();
}
function CodeInputDigits(props) {
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const length = () => props.length ?? 6;
  const inputRefs = [];
  createEffect(on(length, (l) => {
    inputRefs.length = l;
  }));
  const emit = (next) => {
    if (props.error && props.onErrorClear) props.onErrorClear();
    props.onValueChange?.(next);
  };
  createEffect(() => {
    const val = (props.value ?? "").replace(/\D/g, "").slice(0, length());
    if (val !== (props.value ?? "")) emit(val);
  });
  const onInput = (index, e) => {
    const target = e.currentTarget;
    const raw = (target.value ?? "").replace(/\D/g, "");
    const val = props.value ?? "";
    if (!raw) {
      target.value = val[index] ?? "";
      emit((val.slice(0, index) + val.slice(index + 1)).slice(0, length()));
      return;
    }
    const rest = raw.slice(0, length() - index);
    const next = (val.slice(0, index) + rest).slice(0, length());
    emit(next);
    requestAnimationFrame(() => inputRefs[Math.min(index + rest.length, length() - 1)]?.focus());
  };
  const onKeyDown = (index, e) => {
    const val = props.value ?? "";
    if (e.key === "Backspace" && !val[index] && index > 0) {
      e.preventDefault();
      emit(val.slice(0, index - 1) + val.slice(index));
      requestAnimationFrame(() => inputRefs[index - 1]?.focus());
    } else if (e.key === "Backspace" && val[index]) {
      e.preventDefault();
      emit(val.slice(0, index) + val.slice(index + 1));
      requestAnimationFrame(() => inputRefs[Math.max(index - 1, 0)]?.focus());
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      inputRefs[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < length() - 1) {
      e.preventDefault();
      inputRefs[index + 1]?.focus();
    }
  };
  const onPaste = (e) => {
    e.preventDefault();
    const pasted = (e.clipboardData?.getData("text") ?? "").replace(/\D/g, "").slice(0, length());
    if (!pasted) return;
    emit(pasted);
    requestAnimationFrame(() => inputRefs[Math.min(pasted.length, length() - 1)]?.focus());
  };
  const generatedId = createUniqueId();
  const firstId = () => props.id ?? `code-digits-${generatedId}`;
  const hasError = () => !!props.error;
  return (() => {
    var _el$8 = _tmpl$617(), _el$9 = _el$8.firstChild;
    insert(_el$8, (() => {
      var _c$5 = memo(() => !!(!props.bare && props.label));
      return () => _c$5() && (() => {
        var _el$0 = _tmpl$714(), _el$1 = _el$0.firstChild;
        insert(_el$1, () => props.label, null);
        insert(_el$1, (() => {
          var _c$7 = memo(() => !!props.required);
          return () => _c$7() && _tmpl$320();
        })(), null);
        insert(_el$0, (() => {
          var _c$8 = memo(() => !!(!props.required && props.optional));
          return () => _c$8() && (() => {
            var _el$11 = _tmpl$420();
            insert(_el$11, () => zh() ? "\u9009\u586B" : "optional");
            return _el$11;
          })();
        })(), null);
        effect((_p$) => {
          var _v$8 = firstId(), _v$9 = cn("block text-sm font-medium", hasError() ? "text-danger-600" : "text-ink-700");
          _v$8 !== _p$.e && setAttribute(_el$1, "for", _p$.e = _v$8);
          _v$9 !== _p$.t && className(_el$1, _p$.t = _v$9);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        return _el$0;
      })();
    })(), _el$9);
    insert(_el$9, () => Array.from({
      length: length()
    }, (_, i) => (() => {
      var _el$12 = _tmpl$813();
      _el$12.addEventListener("paste", onPaste);
      _el$12.$$keydown = (e) => onKeyDown(i, e);
      _el$12.$$input = (e) => onInput(i, e);
      var _ref$ = i === 0 ? mergeRefs3((el) => inputRefs[i] = el, props.ref) : (el) => inputRefs[i] = el;
      typeof _ref$ === "function" && use(_ref$, _el$12);
      setAttribute(_el$12, "autocomplete", i === 0 ? "one-time-code" : "off");
      effect((_p$) => {
        var _v$0 = i === 0 ? firstId() : void 0, _v$1 = props.disabled, _v$10 = cn("w-11 h-12 rounded-lg border text-center text-xl font-semibold font-mono tabular-nums outline-none transition-colors", "text-ink-900 bg-surface-raised", hasError() ? "border-danger-500 focus:ring-2 focus:ring-inset focus:ring-danger-500 focus:border-transparent" : "border-surface-border focus:ring-2 focus:ring-inset focus:ring-primary-500 focus:border-transparent", "disabled:bg-surface-dim disabled:text-ink-500 disabled:cursor-not-allowed"), _v$11 = zh() ? `\u7B2C ${i + 1} \u4F4D` : `Digit ${i + 1}`, _v$12 = hasError() ? "true" : void 0;
        _v$0 !== _p$.e && setAttribute(_el$12, "id", _p$.e = _v$0);
        _v$1 !== _p$.t && (_el$12.disabled = _p$.t = _v$1);
        _v$10 !== _p$.a && className(_el$12, _p$.a = _v$10);
        _v$11 !== _p$.o && setAttribute(_el$12, "aria-label", _p$.o = _v$11);
        _v$12 !== _p$.i && setAttribute(_el$12, "aria-invalid", _p$.i = _v$12);
        return _p$;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0,
        i: void 0
      });
      effect(() => _el$12.value = (props.value ?? "")[i] ?? "");
      return _el$12;
    })()));
    insert(_el$8, (() => {
      var _c$6 = memo(() => !!(props.error || props.helperText));
      return () => _c$6() && (() => {
        var _el$13 = _tmpl$518();
        insert(_el$13, () => props.error || props.helperText);
        effect((_p$) => {
          var _v$13 = cn("mt-1.5 text-sm", hasError() ? "text-danger-600" : "text-ink-500"), _v$14 = props.error ? "alert" : void 0;
          _v$13 !== _p$.e && className(_el$13, _p$.e = _v$13);
          _v$14 !== _p$.t && setAttribute(_el$13, "role", _p$.t = _v$14);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        return _el$13;
      })();
    })(), null);
    effect((_p$) => {
      var _v$6 = cn("w-full", props.class), _v$7 = zh() ? "\u9A8C\u8BC1\u7801\u6570\u5B57" : "Verification code digits";
      _v$6 !== _p$.e && className(_el$8, _p$.e = _v$6);
      _v$7 !== _p$.t && setAttribute(_el$9, "aria-label", _p$.t = _v$7);
      return _p$;
    }, {
      e: void 0,
      t: void 0
    });
    return _el$8;
  })();
}
delegateEvents(["input", "keydown"]);

// node_modules/@kobalte/core/dist/chunk/YSW4UOAR.js
function getNextSortedValues(prevValues, nextValue, atIndex) {
  const nextValues = [...prevValues];
  nextValues[atIndex] = nextValue;
  return nextValues.sort((a, b) => a - b);
}
function getClosestValueIndex(values, nextValue) {
  if (values.length === 1)
    return 0;
  const distances = values.map((value) => Math.abs(value - nextValue));
  const closestDistance = Math.min(...distances);
  const closestIndex = distances.indexOf(closestDistance);
  return nextValue < values[closestIndex] ? closestIndex : distances.lastIndexOf(closestDistance);
}
function getStepsBetweenValues(values) {
  return values.slice(0, -1).map((value, index) => values[index + 1] - value);
}
function hasMinStepsBetweenValues(values, minStepsBetweenValues) {
  if (minStepsBetweenValues > 0) {
    const stepsBetweenValues = getStepsBetweenValues(values);
    const actualMinStepsBetweenValues = Math.min(...stepsBetweenValues);
    return actualMinStepsBetweenValues >= minStepsBetweenValues;
  }
  return true;
}
function linearScale(input, output) {
  return (value) => {
    if (input[0] === input[1] || output[0] === output[1])
      return output[0];
    const ratio = (output[1] - output[0]) / (input[1] - input[0]);
    return output[0] + ratio * (value - input[0]);
  };
}
function stopEventDefaultAndPropagation(event) {
  event.preventDefault();
  event.stopPropagation();
}
var slider_exports = {};
__export(slider_exports, {
  Description: () => FormControlDescription,
  ErrorMessage: () => FormControlErrorMessage,
  Fill: () => SliderFill,
  Input: () => SliderInput,
  Label: () => FormControlLabel,
  Root: () => SliderRoot,
  Slider: () => Slider,
  Thumb: () => SliderThumb,
  Track: () => SliderTrack,
  ValueLabel: () => SliderValueLabel,
  useSliderContext: () => useSliderContext
});
var SliderContext = createContext();
function useSliderContext() {
  const context = useContext(SliderContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useSliderContext` must be used within a `Slider.Root` component");
  }
  return context;
}
function SliderFill(props) {
  const context = useSliderContext();
  const [local, others] = splitProps(props, ["style"]);
  const percentages = () => {
    return context.state.values().map((value) => context.state.getValuePercent(value) * 100);
  };
  const offsetStart = () => {
    return context.state.values().length > 1 ? Math.min(...percentages()) : 0;
  };
  const offsetEnd = () => {
    return 100 - Math.max(...percentages());
  };
  return createComponent(Polymorphic, mergeProps({
    as: "div",
    get style() {
      return combineStyle({
        [context.startEdge()]: `${offsetStart()}%`,
        [context.endEdge()]: `${offsetEnd()}%`
      }, local.style);
    }
  }, () => context.dataset(), others));
}
function SliderThumb(props) {
  let ref;
  const context = useSliderContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId(`thumb-${createUniqueId()}`)
  }, props);
  const [local, formControlFieldProps, others] = splitProps(mergedProps, ["ref", "style", "onKeyDown", "onPointerDown", "onPointerMove", "onPointerUp", "onFocus", "onBlur"], FORM_CONTROL_FIELD_PROP_NAMES);
  const {
    fieldProps
  } = createFormControlField(formControlFieldProps);
  createDomCollectionItem({
    getItem: () => ({
      ref: () => ref,
      disabled: context.state.isDisabled(),
      key: fieldProps.id(),
      textValue: "",
      type: "item"
    })
  });
  const index = () => ref ? context.thumbs().findIndex((v) => v.ref() === ref) : -1;
  const value = () => context.state.getThumbValue(index());
  const position = () => {
    return context.state.getThumbPercent(index());
  };
  const transform = () => {
    if (context.state.orientation() === "vertical") {
      return context.inverted() ? "translateY(-50%)" : "translateY(50%)";
    }
    return context.inverted() ? "translateX(50%)" : "translateX(-50%)";
  };
  let startPosition = 0;
  const onKeyDown = (e) => {
    callHandler(e, local.onKeyDown);
    context.onStepKeyDown(e, index());
  };
  const onPointerDown = (e) => {
    callHandler(e, local.onPointerDown);
    const target = e.currentTarget;
    e.preventDefault();
    e.stopPropagation();
    target.setPointerCapture(e.pointerId);
    target.focus();
    startPosition = context.state.orientation() === "horizontal" ? e.clientX : e.clientY;
    if (value() !== void 0) {
      context.onSlideStart?.(index(), value());
    }
  };
  const onPointerMove = (e) => {
    e.stopPropagation();
    callHandler(e, local.onPointerMove);
    const target = e.currentTarget;
    if (target.hasPointerCapture(e.pointerId)) {
      const delta = {
        deltaX: e.clientX - startPosition,
        deltaY: e.clientY - startPosition
      };
      context.onSlideMove?.(delta);
      startPosition = context.state.orientation() === "horizontal" ? e.clientX : e.clientY;
    }
  };
  const onPointerUp = (e) => {
    e.stopPropagation();
    callHandler(e, local.onPointerUp);
    const target = e.currentTarget;
    if (target.hasPointerCapture(e.pointerId)) {
      target.releasePointerCapture(e.pointerId);
      context.onSlideEnd?.();
    }
  };
  const onFocus = (e) => {
    callHandler(e, local.onFocus);
    context.state.setFocusedThumb(index());
  };
  const onBlur = (e) => {
    callHandler(e, local.onBlur);
    context.state.setFocusedThumb(void 0);
  };
  onMount(() => {
    context.state.setThumbEditable(index(), !context.state.isDisabled());
  });
  return createComponent(ThumbContext.Provider, {
    value: {
      index
    },
    get children() {
      return createComponent(Polymorphic, mergeProps({
        as: "span",
        ref(r$) {
          const _ref$ = mergeRefs((el) => ref = el, local.ref);
          typeof _ref$ === "function" && _ref$(r$);
        },
        role: "slider",
        get id() {
          return fieldProps.id();
        },
        get tabIndex() {
          return context.state.isDisabled() ? void 0 : 0;
        },
        get style() {
          return combineStyle({
            display: value() === void 0 ? "none" : void 0,
            position: "absolute",
            [context.startEdge()]: `calc(${position() * 100}%)`,
            transform: transform(),
            "touch-action": "none"
          }, local.style);
        },
        get ["aria-valuetext"]() {
          return context.state.getThumbValueLabel(index());
        },
        get ["aria-valuemin"]() {
          return context.minValue();
        },
        get ["aria-valuenow"]() {
          return value();
        },
        get ["aria-valuemax"]() {
          return context.maxValue();
        },
        get ["aria-orientation"]() {
          return context.state.orientation();
        },
        get ["aria-label"]() {
          return fieldProps.ariaLabel();
        },
        get ["aria-labelledby"]() {
          return fieldProps.ariaLabelledBy();
        },
        get ["aria-describedby"]() {
          return fieldProps.ariaDescribedBy();
        },
        onKeyDown,
        onPointerDown,
        onPointerMove,
        onPointerUp,
        onFocus,
        onBlur
      }, () => context.dataset(), others));
    }
  });
}
var ThumbContext = createContext();
function useThumbContext() {
  const context = useContext(ThumbContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useThumbContext` must be used within a `Slider.Thumb` component");
  }
  return context;
}
var _tmpl$109 = /* @__PURE__ */ template(`<input type="range">`);
function SliderInput(props) {
  const formControlContext = useFormControlContext();
  const context = useSliderContext();
  const thumb = useThumbContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("input")
  }, props);
  const [local, formControlFieldProps, others] = splitProps(mergedProps, ["style", "onChange"], FORM_CONTROL_FIELD_PROP_NAMES);
  const {
    fieldProps
  } = createFormControlField(formControlFieldProps);
  const [valueText, setValueText] = createSignal("");
  const onChange = (e) => {
    callHandler(e, local.onChange);
    const target = e.target;
    context.state.setThumbValue(thumb.index(), Number.parseFloat(target.value));
    target.value = String(context.state.values()[thumb.index()]) ?? "";
  };
  createEffect(() => {
    setValueText(thumb.index() === -1 ? "" : context.state.getThumbValueLabel(thumb.index()));
  });
  return (() => {
    const _el$ = _tmpl$109();
    _el$.addEventListener("change", onChange);
    spread(_el$, mergeProps({
      get id() {
        return fieldProps.id();
      },
      get name() {
        return formControlContext.name();
      },
      get tabIndex() {
        return context.state.isDisabled() ? void 0 : -1;
      },
      get min() {
        return context.state.getThumbMinValue(thumb.index());
      },
      get max() {
        return context.state.getThumbMaxValue(thumb.index());
      },
      get step() {
        return context.state.step();
      },
      get value() {
        return context.state.values()[thumb.index()];
      },
      get required() {
        return formControlContext.isRequired();
      },
      get disabled() {
        return formControlContext.isDisabled();
      },
      get readonly() {
        return formControlContext.isReadOnly();
      },
      get style() {
        return combineStyle({
          ...visuallyHiddenStyles
        }, local.style);
      },
      get ["aria-orientation"]() {
        return context.state.orientation();
      },
      get ["aria-valuetext"]() {
        return valueText();
      },
      get ["aria-label"]() {
        return fieldProps.ariaLabel();
      },
      get ["aria-labelledby"]() {
        return fieldProps.ariaLabelledBy();
      },
      get ["aria-describedby"]() {
        return fieldProps.ariaDescribedBy();
      },
      get ["aria-invalid"]() {
        return formControlContext.validationState() === "invalid" || void 0;
      },
      get ["aria-required"]() {
        return formControlContext.isRequired() || void 0;
      },
      get ["aria-disabled"]() {
        return formControlContext.isDisabled() || void 0;
      },
      get ["aria-readonly"]() {
        return formControlContext.isReadOnly() || void 0;
      }
    }, () => context.dataset(), others), false, false);
    return _el$;
  })();
}
function createSliderState(props) {
  let dirty = false;
  const mergedProps = mergeDefaultProps(
    {
      minValue: () => 0,
      maxValue: () => 100,
      step: () => 1,
      minStepsBetweenThumbs: () => 0,
      orientation: () => "horizontal",
      isDisabled: () => false
    },
    props
  );
  const pageSize = createMemo(() => {
    let calcPageSize = (mergedProps.maxValue() - mergedProps.minValue()) / 10;
    calcPageSize = snapValueToStep(
      calcPageSize,
      0,
      calcPageSize + mergedProps.step(),
      mergedProps.step()
    );
    return Math.max(calcPageSize, mergedProps.step());
  });
  const defaultValue = createMemo(() => {
    return mergedProps.defaultValue() ?? [mergedProps.minValue()];
  });
  const [values, setValues] = createControllableArraySignal({
    value: () => mergedProps.value(),
    defaultValue,
    onChange: (values2) => mergedProps.onChange?.(values2)
  });
  const [isDragging, setIsDragging] = createSignal(
    new Array(values().length).fill(false)
  );
  const [isEditables, setEditables] = createSignal(
    new Array(values().length).fill(false)
  );
  const [focusedIndex, setFocusedIndex] = createSignal(
    void 0
  );
  const resetValues = () => {
    setValues(defaultValue());
  };
  const getValuePercent = (value) => {
    return (value - mergedProps.minValue()) / (mergedProps.maxValue() - mergedProps.minValue());
  };
  const getThumbMinValue = (index) => {
    return index === 0 ? props.minValue() : values()[index - 1] + props.minStepsBetweenThumbs() * props.step();
  };
  const getThumbMaxValue = (index) => {
    return index === values().length - 1 ? props.maxValue() : values()[index + 1] - props.minStepsBetweenThumbs() * props.step();
  };
  const isThumbEditable = (index) => {
    return isEditables()[index];
  };
  const setThumbEditable = (index) => {
    setEditables((p) => {
      p[index] = true;
      return p;
    });
  };
  const updateValue = (index, value) => {
    if (mergedProps.isDisabled() || !isThumbEditable(index))
      return;
    const snappedValue = snapValueToStep(
      value,
      getThumbMinValue(index),
      getThumbMaxValue(index),
      mergedProps.step()
    );
    const nextValues = getNextSortedValues(values(), snappedValue, index);
    if (!hasMinStepsBetweenValues(
      nextValues,
      mergedProps.minStepsBetweenThumbs() * mergedProps.step()
    )) {
      return;
    }
    setValues((prev) => [...replaceIndex(prev, index, snappedValue)]);
  };
  const updateDragging = (index, dragging) => {
    if (mergedProps.isDisabled() || !isThumbEditable(index))
      return;
    const wasDragging = isDragging()[index];
    setIsDragging((p) => [...replaceIndex(p, index, dragging)]);
    if (wasDragging && !isDragging().some(Boolean)) {
      mergedProps.onChangeEnd?.(values());
    }
  };
  const getFormattedValue = (value) => {
    return mergedProps.numberFormatter.format(value);
  };
  const setThumbPercent = (index, percent) => {
    updateValue(index, getPercentValue(percent));
  };
  const getRoundedValue = (value) => {
    return Math.round((value - mergedProps.minValue()) / mergedProps.step()) * mergedProps.step() + mergedProps.minValue();
  };
  const getPercentValue = (percent) => {
    const val = percent * (mergedProps.maxValue() - mergedProps.minValue()) + mergedProps.minValue();
    return clamp(
      getRoundedValue(val),
      mergedProps.minValue(),
      mergedProps.maxValue()
    );
  };
  const snapThumbValue = (index, value) => {
    const nextValue = values()[index] + value;
    const nextValues = getNextSortedValues(values(), nextValue, index);
    if (hasMinStepsBetweenValues(
      nextValues,
      mergedProps.minStepsBetweenThumbs() * mergedProps.step()
    )) {
      updateValue(
        index,
        snapValueToStep(
          nextValue,
          mergedProps.minValue(),
          mergedProps.maxValue(),
          mergedProps.step()
        )
      );
    }
  };
  const incrementThumb = (index, stepSize = 1) => {
    dirty = true;
    snapThumbValue(index, Math.max(stepSize, props.step()));
  };
  const decrementThumb = (index, stepSize = 1) => {
    dirty = true;
    snapThumbValue(index, -Math.max(stepSize, props.step()));
  };
  return {
    values,
    getThumbValue: (index) => values()[index],
    setThumbValue: updateValue,
    setThumbPercent,
    isThumbDragging: (index) => isDragging()[index],
    setThumbDragging: updateDragging,
    focusedThumb: focusedIndex,
    setFocusedThumb: (index) => {
      if (index === void 0 && dirty) {
        dirty = false;
        mergedProps.onChangeEnd?.(values());
      }
      setFocusedIndex(index);
    },
    getThumbPercent: (index) => getValuePercent(values()[index]),
    getValuePercent,
    getThumbValueLabel: (index) => getFormattedValue(values()[index]),
    getFormattedValue,
    getThumbMinValue,
    getThumbMaxValue,
    getPercentValue,
    isThumbEditable,
    setThumbEditable,
    incrementThumb,
    decrementThumb,
    step: mergedProps.step,
    pageSize,
    orientation: mergedProps.orientation,
    isDisabled: mergedProps.isDisabled,
    setValues,
    resetValues
  };
}
function replaceIndex(array, index, value) {
  if (array[index] === value) {
    return array;
  }
  return [...array.slice(0, index), value, ...array.slice(index + 1)];
}
function SliderRoot(props) {
  let ref;
  const defaultId = `slider-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    minValue: 0,
    maxValue: 100,
    step: 1,
    minStepsBetweenThumbs: 0,
    orientation: "horizontal",
    disabled: false,
    inverted: false,
    getValueLabel: (params) => params.values.join(", ")
  }, props);
  const [local, formControlProps, others] = splitProps(mergedProps, ["ref", "value", "defaultValue", "onChange", "onChangeEnd", "inverted", "minValue", "maxValue", "step", "minStepsBetweenThumbs", "getValueLabel", "orientation"], FORM_CONTROL_PROP_NAMES);
  const {
    formControlContext
  } = createFormControl(formControlProps);
  const defaultFormatter = createNumberFormatter(() => ({
    style: "decimal"
  }));
  const {
    direction
  } = useLocale();
  const state = createSliderState({
    value: () => local.value,
    defaultValue: () => local.defaultValue ?? [local.minValue],
    maxValue: () => local.maxValue,
    minValue: () => local.minValue,
    minStepsBetweenThumbs: () => local.minStepsBetweenThumbs,
    isDisabled: () => formControlContext.isDisabled() ?? false,
    orientation: () => local.orientation,
    step: () => local.step,
    numberFormatter: defaultFormatter(),
    onChange: local.onChange,
    onChangeEnd: local.onChangeEnd
  });
  const [thumbs, setThumbs] = createSignal([]);
  const {
    DomCollectionProvider
  } = createDomCollection({
    items: thumbs,
    onItemsChange: setThumbs
  });
  createFormResetListener(() => ref, () => state.resetValues());
  const isLTR = () => direction() === "ltr";
  const isSlidingFromLeft = () => {
    return isLTR() && !local.inverted || !isLTR() && local.inverted;
  };
  const isSlidingFromBottom = () => !local.inverted;
  const isVertical = () => state.orientation() === "vertical";
  const dataset = createMemo(() => {
    return {
      ...formControlContext.dataset(),
      "data-orientation": local.orientation
    };
  });
  const [trackRef, setTrackRef] = createSignal();
  let currentPosition = null;
  const onSlideStart = (index, value) => {
    state.setFocusedThumb(index);
    state.setThumbDragging(index, true);
    state.setThumbValue(index, value);
    currentPosition = null;
  };
  const onSlideMove = ({
    deltaX,
    deltaY
  }) => {
    const active = state.focusedThumb();
    if (active === void 0) {
      return;
    }
    const {
      width,
      height
    } = trackRef().getBoundingClientRect();
    const size3 = isVertical() ? height : width;
    if (currentPosition === null) {
      currentPosition = state.getThumbPercent(state.focusedThumb()) * size3;
    }
    let delta = isVertical() ? deltaY : deltaX;
    if (!isVertical() && local.inverted || isVertical() && isSlidingFromBottom()) {
      delta = -delta;
    }
    currentPosition += delta;
    const percent = clamp(currentPosition / size3, 0, 1);
    const nextValues = getNextSortedValues(state.values(), currentPosition, active);
    if (hasMinStepsBetweenValues(nextValues, local.minStepsBetweenThumbs * state.step())) {
      state.setThumbPercent(state.focusedThumb(), percent);
      local.onChange?.(state.values());
    }
  };
  const onSlideEnd = () => {
    const activeThumb = state.focusedThumb();
    if (activeThumb !== void 0) {
      state.setThumbDragging(activeThumb, false);
      thumbs()[activeThumb].ref().focus();
    }
  };
  const onHomeKeyDown = (event) => {
    const focusedThumb = state.focusedThumb();
    if (!formControlContext.isDisabled() && focusedThumb !== void 0) {
      stopEventDefaultAndPropagation(event);
      state.setThumbValue(focusedThumb, state.getThumbMinValue(focusedThumb));
    }
  };
  const onEndKeyDown = (event) => {
    const focusedThumb = state.focusedThumb();
    if (!formControlContext.isDisabled() && focusedThumb !== void 0) {
      stopEventDefaultAndPropagation(event);
      state.setThumbValue(focusedThumb, state.getThumbMaxValue(focusedThumb));
    }
  };
  const onStepKeyDown = (event, index) => {
    if (!formControlContext.isDisabled()) {
      switch (event.key) {
        case "Left":
        case "ArrowLeft":
        case "Down":
        case "ArrowDown":
          stopEventDefaultAndPropagation(event);
          if (!isLTR()) {
            state.incrementThumb(index, event.shiftKey ? state.pageSize() : state.step());
          } else {
            state.decrementThumb(index, event.shiftKey ? state.pageSize() : state.step());
          }
          break;
        case "Right":
        case "ArrowRight":
        case "Up":
        case "ArrowUp":
          stopEventDefaultAndPropagation(event);
          if (!isLTR()) {
            state.decrementThumb(index, event.shiftKey ? state.pageSize() : state.step());
          } else {
            state.incrementThumb(index, event.shiftKey ? state.pageSize() : state.step());
          }
          break;
        case "Home":
          onHomeKeyDown(event);
          break;
        case "End":
          onEndKeyDown(event);
          break;
        case "PageUp":
          stopEventDefaultAndPropagation(event);
          state.incrementThumb(index, state.pageSize());
          break;
        case "PageDown":
          stopEventDefaultAndPropagation(event);
          state.decrementThumb(index, state.pageSize());
          break;
      }
    }
  };
  const startEdge = createMemo(() => {
    if (isVertical()) {
      return isSlidingFromBottom() ? "bottom" : "top";
    }
    return isSlidingFromLeft() ? "left" : "right";
  });
  const endEdge = createMemo(() => {
    if (isVertical()) {
      return isSlidingFromBottom() ? "top" : "bottom";
    }
    return isSlidingFromLeft() ? "right" : "left";
  });
  const context = {
    dataset,
    state,
    thumbs,
    setThumbs,
    onSlideStart,
    onSlideMove,
    onSlideEnd,
    onStepKeyDown,
    isSlidingFromLeft,
    isSlidingFromBottom,
    trackRef,
    minValue: () => local.minValue,
    maxValue: () => local.maxValue,
    inverted: () => local.inverted,
    startEdge,
    endEdge,
    registerTrack: (ref2) => setTrackRef(ref2),
    generateId: createGenerateId(() => access(formControlProps.id)),
    getValueLabel: local.getValueLabel
  };
  return createComponent(DomCollectionProvider, {
    get children() {
      return createComponent(FormControlContext.Provider, {
        value: formControlContext,
        get children() {
          return createComponent(SliderContext.Provider, {
            value: context,
            get children() {
              return createComponent(Polymorphic, mergeProps({
                as: "div",
                ref(r$) {
                  const _ref$ = mergeRefs((el) => ref = el, local.ref);
                  typeof _ref$ === "function" && _ref$(r$);
                },
                role: "group",
                get id() {
                  return access(formControlProps.id);
                }
              }, dataset, others));
            }
          });
        }
      });
    }
  });
}
function SliderTrack(props) {
  const context = useSliderContext();
  const [local, others] = splitProps(props, ["onPointerDown", "onPointerMove", "onPointerUp"]);
  const [sRect, setRect] = createSignal();
  function getValueFromPointer(pointerPosition) {
    const rect = sRect() || context.trackRef().getBoundingClientRect();
    const input = [0, context.state.orientation() === "vertical" ? rect.height : rect.width];
    let output = context.isSlidingFromLeft() ? [context.minValue(), context.maxValue()] : [context.maxValue(), context.minValue()];
    if (context.state.orientation() === "vertical") {
      output = context.isSlidingFromBottom() ? [context.maxValue(), context.minValue()] : [context.minValue(), context.maxValue()];
    }
    const value = linearScale(input, output);
    setRect(rect);
    return value(pointerPosition - (context.state.orientation() === "vertical" ? rect.top : rect.left));
  }
  let startPosition = 0;
  const onPointerDown = (e) => {
    callHandler(e, local.onPointerDown);
    const target = e.target;
    target.setPointerCapture(e.pointerId);
    e.preventDefault();
    const value = getValueFromPointer(context.state.orientation() === "horizontal" ? e.clientX : e.clientY);
    startPosition = context.state.orientation() === "horizontal" ? e.clientX : e.clientY;
    const closestIndex = getClosestValueIndex(context.state.values(), value);
    context.onSlideStart?.(closestIndex, value);
  };
  const onPointerMove = (e) => {
    callHandler(e, local.onPointerMove);
    const target = e.target;
    if (target.hasPointerCapture(e.pointerId)) {
      context.onSlideMove?.({
        deltaX: e.clientX - startPosition,
        deltaY: e.clientY - startPosition
      });
      startPosition = context.state.orientation() === "horizontal" ? e.clientX : e.clientY;
    }
  };
  const onPointerUp = (e) => {
    callHandler(e, local.onPointerUp);
    const target = e.target;
    if (target.hasPointerCapture(e.pointerId)) {
      target.releasePointerCapture(e.pointerId);
      setRect(void 0);
      context.onSlideEnd?.();
    }
  };
  return createComponent(Polymorphic, mergeProps({
    as: "div",
    ref(r$) {
      const _ref$ = mergeRefs(context.registerTrack, props.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    onPointerDown,
    onPointerMove,
    onPointerUp
  }, () => context.dataset(), others));
}
function SliderValueLabel(props) {
  const context = useSliderContext();
  return createComponent(Polymorphic, mergeProps({
    as: "div"
  }, () => context.dataset(), props, {
    get children() {
      return context.getValueLabel?.({
        values: context.state.values(),
        max: context.maxValue(),
        min: context.minValue()
      });
    }
  }));
}
var Slider = Object.assign(SliderRoot, {
  Description: FormControlDescription,
  ErrorMessage: FormControlErrorMessage,
  Fill: SliderFill,
  Input: SliderInput,
  Label: FormControlLabel,
  Thumb: SliderThumb,
  Track: SliderTrack,
  ValueLabel: SliderValueLabel
});

// src/components/forms/Slider.tsx
var _tmpl$114 = /* @__PURE__ */ template(`<div class="flex items-center justify-between gap-2 min-w-0"><div class="flex items-center gap-1 min-w-0">`);
var _tmpl$222 = /* @__PURE__ */ template(`<div class="shrink-0 text-ink-500 [&amp;>svg]:h-4 [&amp;>svg]:w-4">`);
var _tmpl$321 = /* @__PURE__ */ template(`<div class="relative min-h-[1.25rem] w-full min-w-0 pt-0.5 text-xs text-ink-500">`);
var _tmpl$421 = /* @__PURE__ */ template(`<div><div>`);
var _tmpl$519 = /* @__PURE__ */ template(`<span class="text-danger-500 ml-0.5"aria-hidden=true>*`);
var _tmpl$618 = /* @__PURE__ */ template(`<span class="text-xs text-ink-500">optional`);
var _tmpl$715 = /* @__PURE__ */ template(`<span class="text-xs text-ink-500 mb-2">optional`);
var _tmpl$814 = /* @__PURE__ */ template(`<span class="absolute -translate-x-1/2">`);
function Slider2(props) {
  const [local, others] = splitProps(props, ["label", "helperText", "error", "bare", "required", "optional", "value", "defaultValue", "onValueChange", "onValueChangeEnd", "onErrorClear", "minValue", "maxValue", "step", "minStepsBetweenThumbs", "getValueLabel", "orientation", "startContent", "endContent", "size", "color", "marks", "disabled", "name", "class"]);
  const hasError = () => !!local.error;
  const thumbCount = () => {
    const v = local.value ?? local.defaultValue ?? [50];
    return Math.max(1, Math.min(v.length, 2));
  };
  const orientation = () => local.orientation ?? "horizontal";
  const isHorizontal = () => orientation() === "horizontal";
  const size3 = () => local.size ?? "sm";
  const trackSizeClass = () => isHorizontal() ? size3() === "sm" ? "h-2" : size3() === "lg" ? "h-4" : "h-3" : size3() === "sm" ? "w-2" : size3() === "lg" ? "w-4" : "w-3";
  const thumbSizeClass = () => size3() === "sm" ? "h-4 w-4" : size3() === "lg" ? "h-6 w-6" : "h-5 w-5";
  const color = () => local.color ?? "primary";
  const trackBgClass = () => color() === "indigo" ? "bg-indigo-300/80" : color() === "rose" ? "bg-rose-300/80" : "bg-primary-300/80";
  const fillThumbClass = () => color() === "indigo" ? "bg-indigo-500" : color() === "rose" ? "bg-rose-500" : "bg-primary-500";
  const focusRingClass = () => color() === "indigo" ? "focus-visible:ring-indigo-400" : color() === "rose" ? "focus-visible:ring-rose-400" : "focus-visible:ring-primary-400";
  const thumbCenterStyle = () => isHorizontal() ? {
    top: "50%",
    transform: "translate(-50%, -50%)"
  } : {
    left: "50%",
    transform: "translate(-50%, 50%)"
  };
  return createComponent(Slider, {
    get value() {
      return local.value;
    },
    get defaultValue() {
      return local.defaultValue ?? [50];
    },
    onChange: (v) => {
      if (local.error && local.onErrorClear) local.onErrorClear();
      local.onValueChange?.(v);
    },
    get onChangeEnd() {
      return local.onValueChangeEnd;
    },
    get minValue() {
      return local.minValue ?? 0;
    },
    get maxValue() {
      return local.maxValue ?? 100;
    },
    get step() {
      return local.step ?? 1;
    },
    get minStepsBetweenThumbs() {
      return local.minStepsBetweenThumbs;
    },
    get getValueLabel() {
      return local.getValueLabel;
    },
    get orientation() {
      return orientation();
    },
    get disabled() {
      return local.disabled;
    },
    get name() {
      return local.name;
    },
    get validationState() {
      return hasError() ? "invalid" : void 0;
    },
    get ["class"]() {
      return cn("group/slider flex flex-col gap-1.5", isHorizontal() ? "w-full" : "h-full w-fit min-h-0 flex-col items-center", local.disabled && "is-disabled", local.class);
    },
    get children() {
      return [createComponent(Show, {
        get when() {
          return memo(() => !!local.label)() && isHorizontal();
        },
        get children() {
          var _el$ = _tmpl$114(), _el$2 = _el$.firstChild;
          insert(_el$2, createComponent(Slider.Label, {
            get ["class"]() {
              return cn("text-sm font-medium text-ink-700 shrink-0", hasError() && "text-danger-600");
            },
            get children() {
              return [memo(() => local.label), memo(() => memo(() => !!local.required)() && _tmpl$519())];
            }
          }), null);
          insert(_el$2, (() => {
            var _c$ = memo(() => !!(!local.required && local.optional));
            return () => _c$() && _tmpl$618();
          })(), null);
          insert(_el$, createComponent(Slider.ValueLabel, {
            "class": "text-sm text-ink-500 shrink-0 min-w-[2.5rem] text-right tabular-nums"
          }), null);
          return _el$;
        }
      }), createComponent(Show, {
        get when() {
          return memo(() => !!local.label)() && !isHorizontal();
        },
        get children() {
          return [createComponent(Slider.Label, {
            get ["class"]() {
              return cn("text-sm font-medium text-ink-700 mb-2", hasError() && "text-danger-600");
            },
            get children() {
              return [memo(() => local.label), memo(() => memo(() => !!local.required)() && _tmpl$519())];
            }
          }), memo(() => memo(() => !!(!local.required && local.optional))() && _tmpl$715())];
        }
      }), (() => {
        var _el$3 = _tmpl$421(), _el$5 = _el$3.firstChild;
        insert(_el$3, createComponent(Show, {
          get when() {
            return local.startContent;
          },
          get children() {
            var _el$4 = _tmpl$222();
            insert(_el$4, () => local.startContent);
            return _el$4;
          }
        }), _el$5);
        insert(_el$5, createComponent(Slider.Track, {
          get ["class"]() {
            return cn("relative shrink-0 overflow-visible rounded-full transition-colors", trackBgClass(), "group-[.is-disabled]/slider:bg-surface-dim", trackSizeClass(), isHorizontal() ? "w-full min-w-0" : "h-full min-h-0");
          },
          get children() {
            return [createComponent(Slider.Fill, {
              get ["class"]() {
                return cn("absolute rounded-full transition-colors", isHorizontal() ? "inset-y-0 left-0" : "inset-x-0", fillThumbClass(), "group-[.is-disabled]/slider:bg-surface-border");
              }
            }), createComponent(For, {
              get each() {
                return Array.from({
                  length: thumbCount()
                });
              },
              children: () => createComponent(Slider.Thumb, {
                get style() {
                  return thumbCenterStyle();
                },
                get ["class"]() {
                  return cn("relative z-10 block rounded-full border-0 outline-none transition cursor-pointer touch-none", thumbSizeClass(), fillThumbClass(), "shadow-[0_1px_3px_rgba(0,0,0,0.12)]", "ring-0 hover:ring-0 focus-visible:ring-2", focusRingClass(), "group-[.is-disabled]/slider:bg-surface-border group-[.is-disabled]/slider:group-[.is-disabled]/slider:shadow-none");
                },
                get children() {
                  return createComponent(Slider.Input, {});
                }
              })
            })];
          }
        }), null);
        insert(_el$5, createComponent(Show, {
          get when() {
            return memo(() => !!(local.marks && local.marks.length > 0))() && isHorizontal();
          },
          get children() {
            var _el$6 = _tmpl$321();
            insert(_el$6, createComponent(For, {
              get each() {
                return local.marks;
              },
              children: (m) => {
                const min2 = local.minValue ?? 0;
                const max2 = local.maxValue ?? 100;
                const range = max2 - min2;
                const pct = range === 0 ? 0 : (m - min2) / range * 100;
                return (() => {
                  var _el$10 = _tmpl$814();
                  setStyleProperty(_el$10, "left", `${pct}%`);
                  insert(_el$10, m);
                  return _el$10;
                })();
              }
            }));
            return _el$6;
          }
        }), null);
        insert(_el$3, createComponent(Show, {
          get when() {
            return local.endContent;
          },
          get children() {
            var _el$7 = _tmpl$222();
            insert(_el$7, () => local.endContent);
            return _el$7;
          }
        }), null);
        effect((_p$) => {
          var _v$ = cn("flex min-w-0", isHorizontal() ? "w-full flex-row items-center gap-2" : "h-full min-h-0 w-fit flex-col items-center gap-2"), _v$2 = cn("flex min-w-0 flex-col gap-1", isHorizontal() ? "flex-1" : "min-h-0 flex-1");
          _v$ !== _p$.e && className(_el$3, _p$.e = _v$);
          _v$2 !== _p$.t && className(_el$5, _p$.t = _v$2);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        return _el$3;
      })(), createComponent(Show, {
        get when() {
          return memo(() => !!local.label)() && !isHorizontal();
        },
        get children() {
          return createComponent(Slider.ValueLabel, {
            "class": "text-sm text-ink-500 text-center tabular-nums mt-2"
          });
        }
      }), createComponent(Show, {
        get when() {
          return local.helperText;
        },
        get children() {
          return createComponent(Slider.Description, {
            "class": "mt-1 text-xs text-ink-500",
            get children() {
              return local.helperText;
            }
          });
        }
      }), createComponent(Show, {
        get when() {
          return local.error;
        },
        get children() {
          return createComponent(Slider.ErrorMessage, {
            "class": "mt-1 text-xs text-danger-600",
            get children() {
              return local.error;
            }
          });
        }
      })];
    }
  });
}
var MeterContext = createContext();
function useMeterContext() {
  const context = useContext(MeterContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useMeterContext` must be used within a `Meter.Root` component");
  }
  return context;
}
function MeterFill(props) {
  const context = useMeterContext();
  const [local, others] = splitProps(props, ["style"]);
  return createComponent(Polymorphic, mergeProps({
    as: "div",
    get style() {
      return combineStyle({
        "--kb-meter-fill-width": context.meterFillWidth()
      }, local.style);
    }
  }, () => context.dataset(), others));
}
function MeterLabel(props) {
  const context = useMeterContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("label")
  }, props);
  const [local, others] = splitProps(mergedProps, ["id"]);
  createEffect(() => onCleanup(context.registerLabelId(local.id)));
  return createComponent(Polymorphic, mergeProps({
    as: "span",
    get id() {
      return local.id;
    }
  }, () => context.dataset(), others));
}
function MeterRoot(props) {
  const defaultId = `meter-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    value: 0,
    minValue: 0,
    maxValue: 100,
    role: "meter",
    indeterminate: false
  }, props);
  const [local, others] = splitProps(mergedProps, ["value", "minValue", "maxValue", "getValueLabel", "role", "aria-valuetext", "aria-labelledby", "aria-valuemax", "aria-valuemin", "aria-valuenow", "indeterminate"]);
  const [labelId, setLabelId] = createSignal();
  const defaultFormatter = createNumberFormatter(() => ({
    style: "percent"
  }));
  const value = () => {
    return clamp(local.value, local.minValue, local.maxValue);
  };
  const valuePercent = () => {
    return (value() - local.minValue) / (local.maxValue - local.minValue);
  };
  const valueLabel = () => {
    if (local.indeterminate) {
      return void 0;
    }
    if (local.getValueLabel) {
      return local.getValueLabel({
        value: value(),
        min: local.minValue,
        max: local.maxValue
      });
    }
    return defaultFormatter().format(valuePercent());
  };
  const meterFillWidth = () => {
    return `${valuePercent() * 100}%`;
  };
  const dataset = createMemo(() => {
    return {};
  });
  const context = {
    dataset,
    value,
    valuePercent,
    valueLabel,
    labelId,
    meterFillWidth,
    generateId: createGenerateId(() => others.id),
    registerLabelId: createRegisterId(setLabelId)
  };
  return createComponent(MeterContext.Provider, {
    value: context,
    get children() {
      return createComponent(Polymorphic, mergeProps({
        as: "div",
        get role() {
          return local.role || "meter";
        },
        get ["aria-valuenow"]() {
          return memo(() => !!local.indeterminate)() ? void 0 : value();
        },
        get ["aria-valuemin"]() {
          return local.minValue;
        },
        get ["aria-valuemax"]() {
          return local.maxValue;
        },
        get ["aria-valuetext"]() {
          return valueLabel();
        },
        get ["aria-labelledby"]() {
          return labelId();
        }
      }, dataset, others));
    }
  });
}
function MeterTrack(props) {
  const context = useMeterContext();
  return createComponent(Polymorphic, mergeProps({
    as: "div"
  }, () => context.dataset(), props));
}
function MeterValueLabel(props) {
  const context = useMeterContext();
  return createComponent(Polymorphic, mergeProps({
    as: "div"
  }, () => context.dataset(), props, {
    get children() {
      return context.valueLabel();
    }
  }));
}
var Meter = Object.assign(MeterRoot, {
  Fill: MeterFill,
  Label: MeterLabel,
  Track: MeterTrack,
  ValueLabel: MeterValueLabel
});
var progress_exports = {};
__export(progress_exports, {
  Fill: () => ProgressFill,
  Label: () => ProgressLabel,
  Progress: () => Progress,
  Root: () => ProgressRoot,
  Track: () => ProgressTrack,
  ValueLabel: () => ProgressValueLabel,
  useProgressContext: () => useProgressContext
});
var ProgressContext = createContext();
function useProgressContext() {
  const context = useContext(ProgressContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useProgressContext` must be used within a `Progress.Root` component");
  }
  return context;
}
function ProgressFill(props) {
  const context = useProgressContext();
  const [local, others] = splitProps(props, ["style"]);
  return createComponent(Meter.Fill, mergeProps({
    get style() {
      return combineStyle({
        "--kb-progress-fill-width": context.progressFillWidth()
      }, local.style);
    }
  }, () => context.dataset(), others));
}
function ProgressLabel(props) {
  const context = useProgressContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("label")
  }, props);
  const [local, others] = splitProps(mergedProps, ["id"]);
  createEffect(() => onCleanup(context.registerLabelId(local.id)));
  return createComponent(Meter.Label, mergeProps({
    get id() {
      return local.id;
    }
  }, () => context.dataset(), others));
}
function ProgressRoot(props) {
  const defaultId = `progress-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    value: 0,
    minValue: 0,
    maxValue: 100
  }, props);
  const [local, others] = splitProps(mergedProps, ["value", "minValue", "maxValue", "indeterminate", "getValueLabel"]);
  const [labelId, setLabelId] = createSignal();
  const defaultFormatter = createNumberFormatter(() => ({
    style: "percent"
  }));
  const value = () => {
    return clamp(local.value, local.minValue, local.maxValue);
  };
  const valuePercent = () => {
    return (value() - local.minValue) / (local.maxValue - local.minValue);
  };
  const valueLabel = () => {
    if (local.indeterminate) {
      return void 0;
    }
    if (local.getValueLabel) {
      return local.getValueLabel({
        value: value(),
        min: local.minValue,
        max: local.maxValue
      });
    }
    return defaultFormatter().format(valuePercent());
  };
  const progressFillWidth = () => {
    return local.indeterminate ? void 0 : `${valuePercent() * 100}%`;
  };
  const dataset = createMemo(() => {
    let dataProgress = void 0;
    if (!local.indeterminate) {
      dataProgress = valuePercent() === 1 ? "complete" : "loading";
    }
    return {
      "data-progress": dataProgress,
      "data-indeterminate": local.indeterminate ? "" : void 0
    };
  });
  const context = {
    dataset,
    value,
    valuePercent,
    valueLabel,
    labelId,
    progressFillWidth,
    generateId: createGenerateId(() => others.id),
    registerLabelId: createRegisterId(setLabelId)
  };
  return createComponent(ProgressContext.Provider, {
    value: context,
    get children() {
      return createComponent(Meter, mergeProps({
        role: "progressbar",
        get indeterminate() {
          return local.indeterminate || false;
        }
      }, dataset, mergedProps));
    }
  });
}
function ProgressTrack(props) {
  const context = useProgressContext();
  return createComponent(Meter.Track, mergeProps(() => context.dataset(), props));
}
function ProgressValueLabel(props) {
  const context = useProgressContext();
  return createComponent(Meter.ValueLabel, mergeProps(() => context.dataset(), props));
}
var Progress = Object.assign(ProgressRoot, {
  Fill: ProgressFill,
  Label: ProgressLabel,
  Track: ProgressTrack,
  ValueLabel: ProgressValueLabel
});

// src/components/feedback/Progress.tsx
var _tmpl$115 = /* @__PURE__ */ template(`<div>`);
var _tmpl$223 = /* @__PURE__ */ template(`<div class="h-full w-full flex gap-0.5">`);
var _tmpl$322 = /* @__PURE__ */ template(`<div class=torchui-progress-stripes aria-hidden=true>`);
var ANIMATION_NAME = "torchui-progress-fill";
var INDETERMINATE_NAME = "torchui-progress-indeterminate";
var PROGRESS_STYLE_ID = "torchui-progress-styles";
function ensureProgressStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById(PROGRESS_STYLE_ID)) return;
  const style3 = document.createElement("style");
  style3.id = PROGRESS_STYLE_ID;
  style3.textContent = `@keyframes ${ANIMATION_NAME} { to { width: 100%; } }
@keyframes ${INDETERMINATE_NAME} {
	0% { transform: translateX(-100%); }
	100% { transform: translateX(400%); }
}
.torchui-progress-stripes {
	position: absolute;
	inset: 0;
	pointer-events: none;
	background-image: repeating-linear-gradient(
		-45deg,
		transparent 0,
		transparent 10px,
		rgba(255,255,255,.25) 10px,
		rgba(255,255,255,.25) 20px
	);
	border-radius: inherit;
}`;
  document.head.appendChild(style3);
}
var SIZE_CLASSES = {
  sm: "h-1",
  md: "h-1.5",
  lg: "h-2"
};
var RADIUS_CLASSES = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full"
};
var EDGE_RADIUS_CLASSES = {
  none: {
    left: "rounded-l-none",
    right: "rounded-r-none"
  },
  sm: {
    left: "rounded-l-sm",
    right: "rounded-r-sm"
  },
  md: {
    left: "rounded-l-md",
    right: "rounded-r-md"
  },
  lg: {
    left: "rounded-l-lg",
    right: "rounded-r-lg"
  },
  full: {
    left: "rounded-l-full",
    right: "rounded-r-full"
  }
};
var COLOR_CLASSES = {
  default: "bg-ink-500",
  primary: "bg-primary-500",
  secondary: "bg-secondary-500",
  success: "bg-success-500",
  warning: "bg-warning-500",
  danger: "bg-danger-500"
};
function getPercent(value, min2, max2) {
  if (min2 >= max2) {
    return 0;
  }
  return Math.min(100, Math.max(0, (value - min2) / (max2 - min2) * 100));
}
function Progress2(props) {
  const [local] = splitProps(props, ["value", "minValue", "maxValue", "label", "valueLabel", "size", "color", "radius", "formatOptions", "showValueLabel", "isIndeterminate", "isStriped", "disabled", "disableAnimation", "segments", "durationMs", "aria-label", "aria-labelledby", "aria-describedby", "aria-valuetext", "aria-valuenow", "aria-valuemin", "aria-valuemax", "classNames", "class", "trackClass", "fillClass"]);
  const min2 = () => local.minValue ?? 0;
  const max2 = () => local.maxValue ?? 100;
  const rawValue = () => local.value ?? 0;
  const percent = () => getPercent(rawValue(), min2(), max2());
  const segments = () => local.segments;
  const durationMs = () => local.durationMs;
  const size3 = () => local.size ?? "md";
  const color = () => local.color ?? "primary";
  const radius = () => local.radius ?? "full";
  const isIndeterminate = () => local.isIndeterminate === true;
  const showValue = () => local.showValueLabel !== false && local.valueLabel == null && durationMs() == null && !isIndeterminate();
  const ariaLabel = () => local["aria-label"] ?? (typeof local.label === "string" ? local.label : void 0);
  createEffect(() => {
  });
  const formatter = createMemo(() => new Intl.NumberFormat(void 0, local.formatOptions ?? {
    style: "percent",
    maximumFractionDigits: 0
  }));
  const valueDisplay = () => {
    if (local.valueLabel != null) return local.valueLabel;
    if (!showValue()) return null;
    return formatter().format(percent() / 100);
  };
  const segmentIndexes = createMemo(() => segments() != null ? Array.from({
    length: segments()
  }, (_, i) => i) : []);
  const classNames = () => local.classNames ?? {};
  onMount(ensureProgressStyles);
  return createComponent(Progress, {
    get value() {
      return memo(() => !!(isIndeterminate() || durationMs() != null))() ? void 0 : rawValue();
    },
    get minValue() {
      return min2();
    },
    get maxValue() {
      return max2();
    },
    get indeterminate() {
      return isIndeterminate() || durationMs() != null;
    },
    getValueLabel: ({
      value,
      min: min3,
      max: max3
    }) => {
      if (local["aria-valuetext"]) return local["aria-valuetext"];
      const pct = getPercent(value, min3, max3);
      return formatter().format(pct / 100);
    },
    get ["class"]() {
      return cn("w-full", local.class, classNames().base);
    },
    get ["aria-label"]() {
      return ariaLabel();
    },
    get ["aria-labelledby"]() {
      return local["aria-labelledby"];
    },
    get ["aria-describedby"]() {
      return local["aria-describedby"];
    },
    get ["aria-disabled"]() {
      return local.disabled ? "true" : void 0;
    },
    get children() {
      return [createComponent(Show, {
        get when() {
          return local.label != null || valueDisplay() != null;
        },
        get children() {
          var _el$ = _tmpl$115();
          insert(_el$, createComponent(Show, {
            get when() {
              return local.label != null;
            },
            get children() {
              return createComponent(Progress.Label, {
                get ["class"]() {
                  return cn("text-sm font-medium text-ink-700", classNames().label);
                },
                get children() {
                  return local.label;
                }
              });
            }
          }), null);
          insert(_el$, createComponent(Show, {
            get when() {
              return valueDisplay() != null;
            },
            get children() {
              return createComponent(Progress.ValueLabel, {
                get ["class"]() {
                  return cn("text-sm text-ink-600", classNames().value);
                },
                get children() {
                  return valueDisplay();
                }
              });
            }
          }), null);
          effect(() => className(_el$, cn("flex items-center justify-between gap-2 mb-1", classNames().labelWrapper)));
          return _el$;
        }
      }), createComponent(Progress.Track, {
        get ["class"]() {
          return cn("w-full overflow-hidden bg-surface-dim", SIZE_CLASSES[size3()], RADIUS_CLASSES[radius()], local.trackClass, classNames().track);
        },
        get children() {
          return memo(() => segments() != null)() ? (() => {
            var _el$2 = _tmpl$223();
            insert(_el$2, createComponent(For, {
              get each() {
                return segmentIndexes();
              },
              children: (i) => {
                const count = segments();
                const filled = () => percent() / 100 * count > i;
                const segRadius = () => i === 0 ? EDGE_RADIUS_CLASSES[radius()].left : i === count - 1 ? EDGE_RADIUS_CLASSES[radius()].right : "rounded-none";
                return (() => {
                  var _el$3 = _tmpl$115();
                  effect(() => className(_el$3, cn("h-full flex-1 transition-colors duration-200", segRadius(), filled() ? local.fillClass ?? COLOR_CLASSES[color()] : "bg-surface-dim", classNames().indicator)));
                  return _el$3;
                })();
              }
            }));
            return _el$2;
          })() : createComponent(Progress.Fill, {
            get ["class"]() {
              return cn("h-full transition-[width] ease-linear relative", RADIUS_CLASSES[radius()], !durationMs() && !isIndeterminate() && !local.disableAnimation && "duration-200", local.fillClass ?? COLOR_CLASSES[color()], classNames().indicator);
            },
            get style() {
              return memo(() => !!isIndeterminate())() ? {
                width: "25%",
                animation: local.disableAnimation ? void 0 : `${INDETERMINATE_NAME} 1.5s ease-in-out infinite`
              } : memo(() => durationMs() != null)() ? {
                width: "0%",
                animation: `${ANIMATION_NAME} ${durationMs()}ms linear forwards`
              } : {
                width: "var(--kb-progress-fill-width)"
              };
            },
            get children() {
              return createComponent(Show, {
                get when() {
                  return local.isStriped;
                },
                get children() {
                  return _tmpl$322();
                }
              });
            }
          });
        }
      })];
    }
  });
}
var _tmpl$116 = /* @__PURE__ */ template(`<span>`);
var _tmpl$224 = /* @__PURE__ */ template(`<div>`);
var _tmpl$323 = /* @__PURE__ */ template(`<div><div>`);
var _tmpl$422 = /* @__PURE__ */ template(`<div class=contents><div>`);
var DEFAULT_DURATION_MS = 200;
var sizeClasses2 = {
  xs: "max-w-xs",
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  full: ""
  // No longer needed - positioning handled conditionally
};
var dialogStyles = `
@keyframes torchui-dialog-fade-in {
	from { opacity: 0; }
	to { opacity: 1; }
}
@keyframes torchui-dialog-fade-out {
	from { opacity: 1; }
	to { opacity: 0; }
}
@keyframes torchui-dialog-scale-in {
	from { opacity: 0; transform: scale(0.96); }
	to { opacity: 1; transform: scale(1); }
}
@keyframes torchui-dialog-scale-out {
	from { opacity: 1; transform: scale(1); }
	to { opacity: 0; transform: scale(0.96); }
}
@keyframes torchui-dialog-slide-up-in {
	from { opacity: 0; transform: translateY(0.5rem); }
	to { opacity: 1; transform: translateY(0); }
}
@keyframes torchui-dialog-slide-up-out {
	from { opacity: 1; transform: translateY(0); }
	to { opacity: 0; transform: translateY(0.5rem); }
}
.torchui-dialog-overlay {
	opacity: 0;
	animation: torchui-dialog-fade-out var(--dialog-exit-duration, 0.16s) ease-in forwards;
}
.torchui-dialog-overlay[data-expanded] {
	opacity: 1;
	animation: torchui-dialog-fade-in var(--dialog-duration, 0.2s) ease-out forwards;
}
.torchui-dialog-content[data-animation="fade"] {
	opacity: 0;
	animation: torchui-dialog-fade-out var(--dialog-exit-duration, 0.16s) ease-in forwards;
}
.torchui-dialog-content[data-animation="fade"][data-expanded] {
	opacity: 1;
	animation: torchui-dialog-fade-in var(--dialog-duration, 0.2s) ease-out forwards;
}
.torchui-dialog-content[data-animation="scale"] {
	opacity: 0;
	animation: torchui-dialog-scale-out var(--dialog-exit-duration, 0.16s) ease-in forwards;
}
.torchui-dialog-content[data-animation="scale"][data-expanded] {
	opacity: 1;
	animation: torchui-dialog-scale-in var(--dialog-duration, 0.2s) ease-out forwards;
}
.torchui-dialog-content[data-animation="slide-up"] {
	opacity: 0;
	animation: torchui-dialog-slide-up-out var(--dialog-exit-duration, 0.16s) ease-in forwards;
}
.torchui-dialog-content[data-animation="slide-up"][data-expanded] {
	opacity: 1;
	animation: torchui-dialog-slide-up-in var(--dialog-duration, 0.2s) ease-out forwards;
}
`;
var STYLE_ID = "torchui-dialog-styles";
function ensureDialogStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById(STYLE_ID)) return;
  const style3 = document.createElement("style");
  style3.id = STYLE_ID;
  style3.textContent = dialogStyles;
  document.head.appendChild(style3);
}
function Dialog2(props) {
  const icons = useIcons();
  const [local, others] = splitProps(props, ["open", "onOpenChange", "onClose", "size", "overlay", "closeOnOverlayClick", "overlayClass", "overlayDim", "overlayBlur", "showCloseButton", "overlayAnimation", "panelAnimation", "animationDuration", "animationExitDuration", "onCloseComplete", "onCloseAutoFocus", "class", "children", "header", "footer", "ref"]);
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  onMount(ensureDialogStyles);
  const duration = () => local.animationDuration ?? DEFAULT_DURATION_MS;
  const exitDuration = () => local.animationExitDuration ?? Math.round((local.animationDuration ?? DEFAULT_DURATION_MS) * 0.8);
  const cssVars = () => ({
    "--dialog-duration": `${duration()}ms`,
    "--dialog-exit-duration": `${exitDuration()}ms`
  });
  const [effectiveSize, setEffectiveSize] = createSignal(local.size ?? "md");
  createEffect(on(() => [local.open, local.size], ([open, size3]) => {
    if (open) setEffectiveSize(size3 ?? "md");
  }));
  createEffect(on(() => local.open, (isOpen, wasOpen) => {
    if (wasOpen === true && !isOpen) {
      const t = setTimeout(() => local.onCloseComplete?.(), exitDuration());
      onCleanup(() => clearTimeout(t));
    }
  }));
  const sizeClass = () => sizeClasses2[effectiveSize()];
  const isFull = () => effectiveSize() === "full";
  const showOverlay = () => local.overlay !== false;
  const closeOnOverlay = () => local.closeOnOverlayClick !== false;
  const overlayAnimation = () => local.overlayAnimation ?? "fade";
  const panelAnimation = () => local.panelAnimation ?? "scale";
  const hasCloseRow = () => (local.onClose != null || local.onOpenChange != null) && local.showCloseButton !== false;
  const hasHeaderRow = () => !!(local.header || hasCloseRow());
  let previouslyFocusedElement = null;
  const mergedContentRef = (el) => {
    if (el) {
      const active = document.activeElement;
      if (active instanceof HTMLElement && active !== document.body && active !== document.documentElement && !el.contains(active)) {
        previouslyFocusedElement = active;
      }
      const focusable = el.querySelector('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (focusable) focusable.focus({
        preventScroll: true
      });
      else el.focus({
        preventScroll: true
      });
    }
    if (typeof local.ref === "function") local.ref(el);
  };
  const onCloseAutoFocus = (e) => {
    local.onCloseAutoFocus?.(e);
    if (e.defaultPrevented) return;
    const target = previouslyFocusedElement;
    previouslyFocusedElement = null;
    if (target?.isConnected) target.focus({
      preventScroll: true
    });
  };
  return createComponent(Dialog, {
    get open() {
      return local.open;
    },
    onOpenChange: (isOpen) => {
      local.onOpenChange?.(isOpen);
      if (!isOpen) local.onClose?.();
    },
    modal: true,
    get children() {
      return createComponent(Dialog.Portal, {
        get children() {
          var _el$ = _tmpl$422(), _el$2 = _el$.firstChild;
          insert(_el$, createComponent(Show, {
            get when() {
              return showOverlay();
            },
            get children() {
              return createComponent(Dialog.Overlay, {
                get ["class"]() {
                  return cn("fixed inset-0 z-[60]", overlayAnimation() !== "none" && "torchui-dialog-overlay", local.overlayDim !== false && "bg-black/30 dark:bg-black/50", local.overlayBlur !== false && "backdrop-blur-md dark:backdrop-blur-sm", local.overlayClass);
                }
              });
            }
          }), _el$2);
          insert(_el$2, createComponent(Dialog.Content, mergeProps({
            ref: mergedContentRef,
            get ["class"]() {
              return cn(panelAnimation() !== "none" && "torchui-dialog-content", isFull() && "h-full min-h-0 flex flex-col");
            },
            get ["data-animation"]() {
              return memo(() => panelAnimation() !== "none")() ? panelAnimation() : void 0;
            },
            onInteractOutside: (e) => {
              if (!closeOnOverlay()) e.preventDefault();
            },
            onCloseAutoFocus
          }, others, {
            get children() {
              var _el$3 = _tmpl$323(), _el$6 = _el$3.firstChild;
              insert(_el$3, createComponent(Show, {
                get when() {
                  return hasHeaderRow();
                },
                get children() {
                  var _el$4 = _tmpl$224();
                  insert(_el$4, createComponent(Show, {
                    get when() {
                      return local.header;
                    },
                    get children() {
                      return createComponent(Dialog.Title, {
                        as: "div",
                        "class": "min-w-0 flex-1",
                        get children() {
                          return local.header;
                        }
                      });
                    }
                  }), null);
                  insert(_el$4, createComponent(Show, {
                    get when() {
                      return !local.header;
                    },
                    get children() {
                      return _tmpl$116();
                    }
                  }), null);
                  insert(_el$4, createComponent(Show, {
                    get when() {
                      return hasCloseRow();
                    },
                    get children() {
                      return createComponent(Dialog.CloseButton, {
                        get ["aria-label"]() {
                          return zh() ? "\u5173\u95ED" : "Close";
                        },
                        "class": "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-overlay text-ink-500 hover:bg-surface-dim hover:text-ink-700",
                        get children() {
                          return icons.close({
                            class: "h-5 w-5",
                            "aria-hidden": "true"
                          });
                        }
                      });
                    }
                  }), null);
                  effect(() => className(_el$4, cn("flex items-center justify-between gap-4", isFull() ? "shrink-0 border-b border-surface-border px-4 py-3" : "")));
                  return _el$4;
                }
              }), _el$6);
              insert(_el$6, () => local.children);
              insert(_el$3, createComponent(Show, {
                get when() {
                  return local.footer;
                },
                get children() {
                  var _el$7 = _tmpl$224();
                  insert(_el$7, () => local.footer);
                  effect(() => className(_el$7, cn(isFull() ? "shrink-0 border-t border-surface-border px-4 py-4" : "mt-8 border-t border-surface-border pt-5")));
                  return _el$7;
                }
              }), null);
              effect((_p$) => {
                var _v$ = cn(
                  "bg-surface-raised text-ink-900",
                  isFull() ? "h-full min-h-0 flex-1 flex flex-col" : "overflow-y-auto max-h-[90vh] rounded-lg border border-surface-border p-6 shadow-[0_20px_50px_-12px_rgba(0,0,0,.2)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,.5)]"
                  // Normal dialog
                ), _v$2 = cn(isFull() ? "flex-1 overflow-y-auto px-4 py-4" : hasHeaderRow() ? "mt-7" : "");
                _v$ !== _p$.e && className(_el$3, _p$.e = _v$);
                _v$2 !== _p$.t && className(_el$6, _p$.t = _v$2);
                return _p$;
              }, {
                e: void 0,
                t: void 0
              });
              return _el$3;
            }
          })));
          effect((_p$) => {
            var _v$3 = cssVars(), _v$4 = cn(
              "fixed z-[70] w-full",
              isFull() ? "inset-0 p-0" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 p-4",
              // centering for normal dialogs
              !isFull() && sizeClass(),
              local.class
            );
            _p$.e = style(_el$, _v$3, _p$.e);
            _v$4 !== _p$.t && className(_el$2, _p$.t = _v$4);
            return _p$;
          }, {
            e: void 0,
            t: void 0
          });
          return _el$;
        }
      });
    }
  });
}

// src/components/forms/FileUpload.tsx
var _tmpl$117 = /* @__PURE__ */ template(`<div class="mb-1.5 block text-sm font-medium text-ink-700">`);
var _tmpl$225 = /* @__PURE__ */ template(`<ul class="mt-3 space-y-2">`);
var _tmpl$324 = /* @__PURE__ */ template(`<div class="mt-3 flex w-full items-center justify-between gap-2">`);
var _tmpl$423 = /* @__PURE__ */ template(`<p class="mt-2 text-xs text-ink-500">`);
var _tmpl$520 = /* @__PURE__ */ template(`<span class=sr-only>`);
var _tmpl$619 = /* @__PURE__ */ template(`<ul role=alert class="mt-2 flex flex-col gap-0.5 text-sm text-danger-600 dark:text-danger-400">`);
var _tmpl$716 = /* @__PURE__ */ template(`<p class="mt-2 flex items-center gap-1.5 text-sm text-danger-600 dark:text-danger-400">`);
var _tmpl$815 = /* @__PURE__ */ template(`<div>`);
var _tmpl$911 = /* @__PURE__ */ template(`<span class="text-xs text-ink-500">`);
var _tmpl$04 = /* @__PURE__ */ template(`<div class="flex min-h-[140px] flex-col items-center justify-center gap-3 px-4 py-6"><div class="flex flex-col items-center justify-center gap-1 text-center"><span class="text-sm font-medium text-ink-700"></span><span class="text-sm text-ink-500"></span></div><button type=button>`);
var _tmpl$118 = /* @__PURE__ */ template(`<div role=group><input type=file class=sr-only>`);
var _tmpl$1010 = /* @__PURE__ */ template(`<div role=button class="flex min-h-[120px] cursor-pointer flex-col items-center justify-center gap-1 px-4 py-6 text-center outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500 rounded-lg"><span class="text-sm font-medium text-ink-700">`);
var _tmpl$119 = /* @__PURE__ */ template(`<span class="text-sm text-ink-500">`);
var _tmpl$123 = /* @__PURE__ */ template(`<span class="min-w-0 flex-1 truncate text-sm font-medium text-ink-900">`);
var _tmpl$133 = /* @__PURE__ */ template(`<span class="shrink-0 text-xs text-ink-500">`);
var _tmpl$142 = /* @__PURE__ */ template(`<div class="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-surface-border bg-surface-raised px-3 py-2"><button type=button class="shrink-0 rounded p-1.5 text-ink-500 hover:bg-surface-overlay hover:text-ink-700 outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$152 = /* @__PURE__ */ template(`<div class="flex flex-wrap items-center gap-2"><input type=file class=sr-only><button type=button>`);
var _tmpl$162 = /* @__PURE__ */ template(`<p class="mb-3 text-sm text-ink-500">`);
var _tmpl$172 = /* @__PURE__ */ template(`<ul class=space-y-2>`);
var _tmpl$182 = /* @__PURE__ */ template(`<span class="min-w-0 flex-1 text-sm text-ink-900">`);
var _tmpl$192 = /* @__PURE__ */ template(`<h2 class="text-lg font-semibold text-ink-900">`);
var _tmpl$202 = /* @__PURE__ */ template(`<li class="flex items-center gap-2 rounded-lg border border-surface-border bg-surface-base px-3 py-2"><span class="min-w-0 flex-1 truncate text-sm font-medium text-ink-900"></span><span class="shrink-0 text-xs text-ink-500"></span><span class="shrink-0 text-xs text-ink-500"></span><div class="flex shrink-0 items-center gap-1"><button type=button class="rounded p-1 text-ink-500 hover:bg-surface-overlay hover:text-ink-700 outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$2110 = /* @__PURE__ */ template(`<button type=button class="rounded p-1 text-ink-500 hover:bg-surface-overlay hover:text-ink-700 outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$226 = /* @__PURE__ */ template(`<li class="flex flex-col gap-1.5 rounded-lg border border-surface-border bg-surface-raised px-3 py-2"><div class="flex items-center gap-2"><span class="min-w-0 flex-1 truncate text-sm font-medium text-ink-900"></span><span class="shrink-0 text-xs text-ink-500"></span><span class="shrink-0 text-xs text-ink-500"></span><div class="flex shrink-0 items-center gap-1"><button type=button class="rounded p-1 text-ink-500 hover:bg-surface-overlay hover:text-ink-700 outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$232 = /* @__PURE__ */ template(`<li>`);
var DEFAULT_MAX_FILES = 10;
var DEFAULT_LABELS = {
  dropzonePrompt: "Choose a file or drag & drop here",
  dropzoneDragTitle: "Drag and drop your files here",
  dropzoneDragSubtitle: "or click Browse below",
  dropzoneBrowseButton: "Browse",
  browseFilesButton: "Browse Files",
  ariaChooseFile: "Choose file",
  ariaChooseFiles: "Choose files",
  ariaBrowseFiles: "Browse files",
  ariaFileUpload: "File upload",
  ariaViewFiles: "View files",
  ariaUploadedFiles: "Uploaded files",
  ariaRetry: (name) => `Retry ${name}`,
  ariaRemove: (name) => `Remove ${name}`,
  ariaProgress: (name) => `Upload progress for ${name}`,
  statusDone: "Uploaded",
  statusPending: "Pending",
  statusFailed: "Failed",
  statusUploading: "\u2026",
  summaryUploading: (n) => `Uploading ${n}\u2026`,
  summaryDone: (n) => n === 1 ? "1 file uploaded" : `${n} files uploaded`,
  summaryFailed: (done, failed) => `${done} uploaded, ${failed} failed`,
  limitsMaxSize: (size3) => `Max ${size3}`,
  limitsOneFile: "1 file",
  limitsMaxFiles: (n) => `Up to ${n} files`,
  errorMaxOneFile: "Maximum 1 file allowed.",
  errorMaxFiles: (n) => `Maximum ${n} files allowed.`,
  errorOverLimit: (skipped, limitLabel) => `${skipped} file${skipped > 1 ? "s" : ""} not added: ${limitLabel} reached.`,
  errorTooLarge: (name, maxSize) => `${name}: exceeds ${maxSize}.`,
  errorBadType: (name) => `${name}: type not accepted.`
};
var ZH_LABELS = {
  dropzonePrompt: "\u9009\u62E9\u6587\u4EF6\u6216\u5C06\u6587\u4EF6\u62D6\u62FD\u5230\u6B64\u5904",
  dropzoneDragTitle: "\u5C06\u6587\u4EF6\u62D6\u5230\u8FD9\u91CC",
  dropzoneDragSubtitle: "\u6216\u70B9\u51FB\u4E0B\u65B9\u6D4F\u89C8\u6309\u94AE",
  dropzoneBrowseButton: "\u6D4F\u89C8",
  browseFilesButton: "\u6D4F\u89C8\u6587\u4EF6",
  ariaChooseFile: "\u9009\u62E9\u6587\u4EF6",
  ariaChooseFiles: "\u9009\u62E9\u6587\u4EF6",
  ariaBrowseFiles: "\u6D4F\u89C8\u6587\u4EF6",
  ariaFileUpload: "\u6587\u4EF6\u4E0A\u4F20",
  ariaViewFiles: "\u67E5\u770B\u6587\u4EF6",
  ariaUploadedFiles: "\u5DF2\u4E0A\u4F20\u6587\u4EF6",
  ariaRetry: (name) => `\u91CD\u8BD5 ${name}`,
  ariaRemove: (name) => `\u79FB\u9664 ${name}`,
  ariaProgress: (name) => `${name} \u7684\u4E0A\u4F20\u8FDB\u5EA6`,
  statusDone: "\u5DF2\u4E0A\u4F20",
  statusPending: "\u7B49\u5F85\u4E2D",
  statusFailed: "\u5931\u8D25",
  statusUploading: "\u2026",
  summaryUploading: (n) => `\u6B63\u5728\u4E0A\u4F20 ${n} \u4E2A\u2026`,
  summaryDone: (n) => n === 1 ? "\u5DF2\u4E0A\u4F20 1 \u4E2A\u6587\u4EF6" : `\u5DF2\u4E0A\u4F20 ${n} \u4E2A\u6587\u4EF6`,
  summaryFailed: (done, failed) => `\u5DF2\u4E0A\u4F20 ${done} \u4E2A\uFF0C\u5931\u8D25 ${failed} \u4E2A`,
  limitsMaxSize: (size3) => `\u6700\u5927 ${size3}`,
  limitsOneFile: "1 \u4E2A\u6587\u4EF6",
  limitsMaxFiles: (n) => `\u6700\u591A ${n} \u4E2A\u6587\u4EF6`,
  errorMaxOneFile: "\u6700\u591A\u5141\u8BB8 1 \u4E2A\u6587\u4EF6\u3002",
  errorMaxFiles: (n) => `\u6700\u591A\u5141\u8BB8 ${n} \u4E2A\u6587\u4EF6\u3002`,
  errorOverLimit: (skipped, limitLabel) => `\u672A\u6DFB\u52A0 ${skipped} \u4E2A\u6587\u4EF6\uFF1A\u5DF2\u8FBE${limitLabel}\u4E0A\u9650\u3002`,
  errorTooLarge: (name, maxSize) => `${name}\uFF1A\u8D85\u8FC7 ${maxSize}\u3002`,
  errorBadType: (name) => `${name}\uFF1A\u6587\u4EF6\u7C7B\u578B\u4E0D\u53D7\u652F\u6301\u3002`
};
var CODE_EXT = /* @__PURE__ */ new Set(["txt", "js", "jsx", "ts", "tsx", "mjs", "cjs", "json", "html", "htm", "css", "scss", "sass", "less", "md", "xml", "yml", "yaml", "sh", "bash", "py", "rb", "php", "java", "c", "cpp", "h", "hpp", "cs", "go", "rs", "vue", "svelte"]);
var SPREADSHEET_EXT = /* @__PURE__ */ new Set(["csv", "xls", "xlsx", "xlsm", "ods"]);
var ARCHIVE_EXT = /* @__PURE__ */ new Set(["zip", "rar", "7z", "tar", "gz", "bz2", "xz", "zst"]);
function defaultFileIcon(file, icons) {
  const t = (file.type || "").toLowerCase();
  const ext = (file.name.split(".").pop() ?? "").toLowerCase();
  const cls = "h-4 w-4 shrink-0 text-ink-400";
  if (t === "application/pdf") return icons.fileText({
    class: cls,
    "aria-hidden": "true"
  });
  if (t.startsWith("image/")) return icons.fileImage({
    class: cls,
    "aria-hidden": "true"
  });
  if (t.startsWith("video/")) return icons.filePlay({
    class: cls,
    "aria-hidden": "true"
  });
  if (t === "text/csv" || t.includes("spreadsheet") || t.includes("excel") || SPREADSHEET_EXT.has(ext)) return icons.fileSpreadsheet({
    class: cls,
    "aria-hidden": "true"
  });
  if (t.includes("zip") || t.includes("rar") || t.includes("gzip") || t.includes("compress") || ARCHIVE_EXT.has(ext)) return icons.folderArchive({
    class: cls,
    "aria-hidden": "true"
  });
  if (t.startsWith("text/") || CODE_EXT.has(ext)) return icons.fileCode({
    class: cls,
    "aria-hidden": "true"
  });
  return icons.file({
    class: cls,
    "aria-hidden": "true"
  });
}
function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
function validateFiles(files, accept, maxFileSize, maxFiles, currentCount, labels) {
  const errors = [];
  const valid = [];
  const remaining = Math.max(0, maxFiles - currentCount);
  if (remaining === 0) {
    errors.push(maxFiles === 1 ? labels.errorMaxOneFile : labels.errorMaxFiles(maxFiles));
    return {
      valid,
      errors
    };
  }
  const types = accept?.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean) ?? [];
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    if (valid.length >= remaining) {
      const skipped = files.length - i;
      const limitLabel = maxFiles === 1 ? labels.limitsOneFile : labels.limitsMaxFiles(maxFiles);
      errors.push(labels.errorOverLimit(skipped, limitLabel));
      break;
    }
    if (maxFileSize != null && file.size > maxFileSize) {
      errors.push(labels.errorTooLarge(file.name, formatFileSize(maxFileSize)));
      continue;
    }
    if (types.length > 0) {
      const mime = (file.type || "").toLowerCase();
      const ext = "." + (file.name.split(".").pop() ?? "").toLowerCase();
      const allowed = types.some((t) => t === "*/*") || types.some((t) => t.startsWith(".") && ext === t) || types.some((t) => mime === t || t.endsWith("/*") && mime && mime.startsWith(t.slice(0, -1)));
      if (!allowed) {
        errors.push(labels.errorBadType(file.name));
        continue;
      }
    }
    valid.push(file);
  }
  return {
    valid,
    errors
  };
}
function FileUpload(props) {
  const [local, rest] = splitProps(props, ["files", "onAddFiles", "onRemove", "onRetry", "label", "description", "accept", "maxFiles", "maxFileSize", "variant", "error", "onErrorClear", "disabled", "id", "ref", "class", "browseButton", "actions", "multiple", "fileIcon", "fileInline", "labels"]);
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const l = () => ({
    ...DEFAULT_LABELS,
    ...resolveLocale(void 0, contextLocale) === "zh" ? ZH_LABELS : {},
    ...local.labels
  });
  const uid2 = createUniqueId();
  const id = () => local.id ?? `file-upload-${uid2}`;
  const labelId = () => `${id()}-label`;
  const descId = () => `${id()}-desc`;
  const validationId = () => `${id()}-validation`;
  const errorId = () => `${id()}-error`;
  const variant = () => local.variant ?? "dropzone";
  const isMultiple = () => local.multiple !== false;
  const maxFiles = () => local.maxFiles ?? (isMultiple() ? DEFAULT_MAX_FILES : 1);
  const fileIcon = (file) => local.fileIcon ? local.fileIcon(file) : defaultFileIcon(file, icons);
  const canAddMore = () => local.files.length < maxFiles();
  const atLimit = () => !canAddMore();
  const [dragDepth, setDragDepth] = createSignal(0);
  const dragOver = () => dragDepth() > 0;
  const [validationErrors, setValidationErrors] = createSignal([]);
  const [viewModalOpen, setViewModalOpen] = createSignal(false);
  const zoneDisabled = () => local.disabled || atLimit();
  const isFileDrag = (e) => Array.from(e.dataTransfer?.types ?? []).includes("Files");
  onMount(() => {
    const reset = () => setDragDepth(0);
    const onWinDragLeave = (e) => {
      if (e.relatedTarget == null) reset();
    };
    window.addEventListener("drop", reset);
    window.addEventListener("dragend", reset);
    window.addEventListener("dragleave", onWinDragLeave);
    document.addEventListener("drop", reset);
    document.addEventListener("dragend", reset);
    onCleanup(() => {
      window.removeEventListener("drop", reset);
      window.removeEventListener("dragend", reset);
      window.removeEventListener("dragleave", onWinDragLeave);
      document.removeEventListener("drop", reset);
      document.removeEventListener("dragend", reset);
    });
  });
  const describedBy = () => {
    const parts = [];
    if (local.description || limitsText()) parts.push(descId());
    if (validationErrors().length > 0) parts.push(validationId());
    if (local.error) parts.push(errorId());
    return parts.length > 0 ? parts.join(" ") : void 0;
  };
  const hasAnyError = () => validationErrors().length > 0 || !!local.error;
  const ariaErrorMessage = () => validationErrors().length > 0 ? validationId() : local.error ? errorId() : void 0;
  let inputEl;
  let eyeButtonEl;
  const handleInputChange = (e) => {
    setValidationErrors([]);
    if (local.error && local.onErrorClear) local.onErrorClear();
    const input = e.currentTarget;
    const list = input.files;
    if (!list?.length) return;
    const newFiles = Array.from(list);
    const {
      valid,
      errors
    } = validateFiles(newFiles, local.accept, local.maxFileSize, maxFiles(), local.files.length, l());
    setValidationErrors(errors);
    if (valid.length) local.onAddFiles(valid);
    input.value = "";
  };
  const handleDrop = (e) => {
    e.preventDefault();
    setDragDepth(0);
    setValidationErrors([]);
    if (local.error && local.onErrorClear) local.onErrorClear();
    if (local.disabled || atLimit()) return;
    const list = e.dataTransfer?.files;
    if (!list?.length) return;
    const newFiles = Array.from(list);
    const {
      valid,
      errors
    } = validateFiles(newFiles, local.accept, local.maxFileSize, maxFiles(), local.files.length, l());
    setValidationErrors(errors);
    if (valid.length) local.onAddFiles(valid);
  };
  const handleDragOver = (e) => {
    e.preventDefault();
  };
  const handleDragEnter = (e) => {
    e.preventDefault();
    if (!isFileDrag(e) || local.disabled || atLimit()) return;
    setDragDepth((d) => Math.min(1, d + 1));
  };
  const handleDragLeave = (e) => {
    e.preventDefault();
    const next = e.relatedTarget;
    if (next && e.currentTarget.contains(next)) return;
    setDragDepth((d) => Math.max(0, d - 1));
  };
  const isSingleFileMode = () => local.multiple === false || maxFiles() === 1;
  const hideTrigger = () => isSingleFileMode() && local.files.length > 0;
  const showFileListBelow = () => local.files.length > 0 && (hideTrigger() || !(variant() === "button" && local.fileInline));
  const limitsText = () => {
    const parts = [];
    if (local.maxFileSize != null) parts.push(l().limitsMaxSize(formatFileSize(local.maxFileSize)));
    if (maxFiles() === 1) parts.push(l().limitsOneFile);
    else if (maxFiles() !== DEFAULT_MAX_FILES) parts.push(l().limitsMaxFiles(maxFiles()));
    return parts.length ? parts.join(". ") : void 0;
  };
  const summary = () => {
    const list = local.files;
    const done = list.filter((f) => f.status === "done").length;
    const failed = list.filter((f) => f.status === "error").length;
    const uploading = list.filter((f) => f.status === "uploading").length;
    if (failed > 0) return l().summaryFailed(done, failed);
    if (uploading > 0) return l().summaryUploading(uploading);
    if (done > 0) return l().summaryDone(done);
    return void 0;
  };
  return (() => {
    var _el$ = _tmpl$815();
    spread(_el$, mergeProps({
      get ["class"]() {
        return cn("w-full", local.class);
      }
    }, rest), false, true);
    insert(_el$, createComponent(Show, {
      get when() {
        return local.label;
      },
      get children() {
        var _el$2 = _tmpl$117();
        insert(_el$2, () => local.label);
        effect(() => setAttribute(_el$2, "id", labelId()));
        return _el$2;
      }
    }), null);
    insert(_el$, (() => {
      var _c$ = memo(() => variant() === "dropzone");
      return () => _c$() && createComponent(Show, {
        get when() {
          return !hideTrigger();
        },
        get children() {
          var _el$9 = _tmpl$118(), _el$0 = _el$9.firstChild;
          _el$9.addEventListener("dragleave", handleDragLeave);
          _el$9.addEventListener("dragenter", handleDragEnter);
          _el$9.addEventListener("dragover", handleDragOver);
          _el$9.addEventListener("drop", handleDrop);
          _el$0.addEventListener("change", handleInputChange);
          var _ref$ = mergeRefs3((el) => inputEl = el, local.ref);
          typeof _ref$ === "function" && use(_ref$, _el$0);
          insert(_el$9, createComponent(Show, {
            get when() {
              return local.browseButton;
            },
            get fallback() {
              return (() => {
                var _el$16 = _tmpl$1010(), _el$17 = _el$16.firstChild;
                _el$16.$$keydown = (e) => {
                  if (zoneDisabled()) return;
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    inputEl?.click();
                  }
                };
                _el$16.$$click = () => !zoneDisabled() && inputEl?.click();
                insert(_el$16, () => icons.fileUpload({
                  class: "h-8 w-8 text-ink-400",
                  "aria-hidden": "true"
                }), _el$17);
                insert(_el$17, () => l().dropzonePrompt);
                insert(_el$16, createComponent(Show, {
                  get when() {
                    return limitsText();
                  },
                  get children() {
                    var _el$18 = _tmpl$911();
                    insert(_el$18, limitsText);
                    return _el$18;
                  }
                }), null);
                insert(_el$16, createComponent(Show, {
                  get when() {
                    return memo(() => !!local.description)() && !limitsText();
                  },
                  get children() {
                    var _el$19 = _tmpl$911();
                    insert(_el$19, () => local.description);
                    return _el$19;
                  }
                }), null);
                effect((_p$) => {
                  var _v$13 = zoneDisabled() ? -1 : 0, _v$14 = zoneDisabled() ? "true" : void 0;
                  _v$13 !== _p$.e && setAttribute(_el$16, "tabindex", _p$.e = _v$13);
                  _v$14 !== _p$.t && setAttribute(_el$16, "aria-disabled", _p$.t = _v$14);
                  return _p$;
                }, {
                  e: void 0,
                  t: void 0
                });
                return _el$16;
              })();
            },
            get children() {
              var _el$1 = _tmpl$04(), _el$10 = _el$1.firstChild, _el$11 = _el$10.firstChild, _el$12 = _el$11.nextSibling, _el$15 = _el$10.nextSibling;
              insert(_el$10, () => icons.fileUpload({
                class: "h-10 w-10 text-ink-400",
                "aria-hidden": "true"
              }), _el$11);
              insert(_el$11, () => l().dropzoneDragTitle);
              insert(_el$12, () => l().dropzoneDragSubtitle);
              insert(_el$10, createComponent(Show, {
                get when() {
                  return limitsText();
                },
                get children() {
                  var _el$13 = _tmpl$911();
                  insert(_el$13, limitsText);
                  return _el$13;
                }
              }), null);
              insert(_el$10, createComponent(Show, {
                get when() {
                  return memo(() => !!local.description)() && !limitsText();
                },
                get children() {
                  var _el$14 = _tmpl$911();
                  insert(_el$14, () => local.description);
                  return _el$14;
                }
              }), null);
              _el$15.$$click = () => inputEl?.click();
              insert(_el$15, () => icons.fileUpload({
                class: "h-4 w-4",
                "aria-hidden": "true"
              }), null);
              insert(_el$15, () => l().dropzoneBrowseButton, null);
              effect((_p$) => {
                var _v$ = local.disabled || atLimit(), _v$2 = cn("inline-flex items-center gap-2 rounded-lg bg-primary-500 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary-600 outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50", (local.disabled || atLimit()) && "opacity-50");
                _v$ !== _p$.e && (_el$15.disabled = _p$.e = _v$);
                _v$2 !== _p$.t && className(_el$15, _p$.t = _v$2);
                return _p$;
              }, {
                e: void 0,
                t: void 0
              });
              return _el$1;
            }
          }), null);
          effect((_p$) => {
            var _v$3 = local.label ? labelId() : void 0, _v$4 = local.label ? void 0 : l().ariaFileUpload, _v$5 = cn("rounded-lg border-2 border-dashed transition-colors", dragOver() ? "border-primary-500 bg-primary-50" : "border-surface-border bg-surface-base/50", (local.disabled || atLimit()) && "pointer-events-none opacity-50"), _v$6 = id(), _v$7 = local.accept, _v$8 = isMultiple(), _v$9 = local.disabled || atLimit(), _v$0 = local.label ? labelId() : void 0, _v$1 = local.label ? void 0 : isMultiple() ? l().ariaChooseFiles : l().ariaChooseFile, _v$10 = describedBy(), _v$11 = hasAnyError() ? "true" : void 0, _v$12 = ariaErrorMessage();
            _v$3 !== _p$.e && setAttribute(_el$9, "aria-labelledby", _p$.e = _v$3);
            _v$4 !== _p$.t && setAttribute(_el$9, "aria-label", _p$.t = _v$4);
            _v$5 !== _p$.a && className(_el$9, _p$.a = _v$5);
            _v$6 !== _p$.o && setAttribute(_el$0, "id", _p$.o = _v$6);
            _v$7 !== _p$.i && setAttribute(_el$0, "accept", _p$.i = _v$7);
            _v$8 !== _p$.n && (_el$0.multiple = _p$.n = _v$8);
            _v$9 !== _p$.s && (_el$0.disabled = _p$.s = _v$9);
            _v$0 !== _p$.h && setAttribute(_el$0, "aria-labelledby", _p$.h = _v$0);
            _v$1 !== _p$.r && setAttribute(_el$0, "aria-label", _p$.r = _v$1);
            _v$10 !== _p$.d && setAttribute(_el$0, "aria-describedby", _p$.d = _v$10);
            _v$11 !== _p$.l && setAttribute(_el$0, "aria-invalid", _p$.l = _v$11);
            _v$12 !== _p$.u && setAttribute(_el$0, "aria-errormessage", _p$.u = _v$12);
            return _p$;
          }, {
            e: void 0,
            t: void 0,
            a: void 0,
            o: void 0,
            i: void 0,
            n: void 0,
            s: void 0,
            h: void 0,
            r: void 0,
            d: void 0,
            l: void 0,
            u: void 0
          });
          return _el$9;
        }
      });
    })(), null);
    insert(_el$, (() => {
      var _c$2 = memo(() => variant() === "button");
      return () => _c$2() && [createComponent(Show, {
        get when() {
          return !hideTrigger();
        },
        get children() {
          var _el$20 = _tmpl$152(), _el$21 = _el$20.firstChild, _el$22 = _el$21.nextSibling;
          _el$21.addEventListener("change", handleInputChange);
          var _ref$2 = mergeRefs3((el) => inputEl = el, local.ref);
          typeof _ref$2 === "function" && use(_ref$2, _el$21);
          _el$22.$$click = () => inputEl?.click();
          insert(_el$22, () => icons.fileUpload({
            class: "h-4 w-4",
            "aria-hidden": "true"
          }), null);
          insert(_el$22, () => l().browseFilesButton, null);
          insert(_el$20, createComponent(Show, {
            get when() {
              return local.description;
            },
            get children() {
              var _el$23 = _tmpl$119();
              insert(_el$23, () => local.description);
              return _el$23;
            }
          }), null);
          insert(_el$20, createComponent(Show, {
            get when() {
              return memo(() => !!local.fileInline)() && local.files.length > 0;
            },
            get children() {
              var _el$24 = _tmpl$142(), _el$27 = _el$24.firstChild;
              insert(_el$24, createComponent(Show, {
                get when() {
                  return memo(() => local.files.length === 1)() && local.files[0];
                },
                get fallback() {
                  return (() => {
                    var _el$30 = _tmpl$182();
                    insert(_el$30, (() => {
                      var _c$6 = memo(() => local.files.length === 1);
                      return () => _c$6() ? zh() ? "1 \u4E2A\u6587\u4EF6" : "1 file" : memo(() => !!zh())() ? `${local.files.length} \u4E2A\u6587\u4EF6` : `${local.files.length} files`;
                    })());
                    return _el$30;
                  })();
                },
                get children() {
                  return [memo(() => memo(() => !!local.files[0])() && fileIcon(local.files[0].file)), (() => {
                    var _el$25 = _tmpl$123();
                    insert(_el$25, () => local.files[0]?.file.name);
                    return _el$25;
                  })(), (() => {
                    var _el$26 = _tmpl$133();
                    insert(_el$26, (() => {
                      var _c$4 = memo(() => !!local.files[0]);
                      return () => _c$4() && formatFileSize(local.files[0].file.size);
                    })());
                    return _el$26;
                  })()];
                }
              }), _el$27);
              _el$27.$$click = (e) => {
                e.currentTarget.blur();
                setViewModalOpen(true);
              };
              use((el) => eyeButtonEl = el, _el$27);
              insert(_el$27, () => icons.eye({
                class: "h-4 w-4",
                "aria-hidden": "true"
              }));
              effect((_p$) => {
                var _v$15 = l().ariaViewFiles, _v$16 = l().ariaViewFiles;
                _v$15 !== _p$.e && setAttribute(_el$27, "title", _p$.e = _v$15);
                _v$16 !== _p$.t && setAttribute(_el$27, "aria-label", _p$.t = _v$16);
                return _p$;
              }, {
                e: void 0,
                t: void 0
              });
              return _el$24;
            }
          }), null);
          effect((_p$) => {
            var _v$17 = id(), _v$18 = local.accept, _v$19 = isMultiple(), _v$20 = local.disabled || atLimit(), _v$21 = local.label ? labelId() : void 0, _v$22 = local.label ? void 0 : l().ariaBrowseFiles, _v$23 = describedBy(), _v$24 = hasAnyError() ? "true" : void 0, _v$25 = ariaErrorMessage(), _v$26 = local.disabled || atLimit(), _v$27 = cn("inline-flex items-center gap-2 rounded-lg border border-surface-border bg-surface-raised px-3 py-2 text-sm font-medium text-ink-700 hover:bg-surface-overlay transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50", (local.disabled || atLimit()) && "opacity-50");
            _v$17 !== _p$.e && setAttribute(_el$21, "id", _p$.e = _v$17);
            _v$18 !== _p$.t && setAttribute(_el$21, "accept", _p$.t = _v$18);
            _v$19 !== _p$.a && (_el$21.multiple = _p$.a = _v$19);
            _v$20 !== _p$.o && (_el$21.disabled = _p$.o = _v$20);
            _v$21 !== _p$.i && setAttribute(_el$21, "aria-labelledby", _p$.i = _v$21);
            _v$22 !== _p$.n && setAttribute(_el$21, "aria-label", _p$.n = _v$22);
            _v$23 !== _p$.s && setAttribute(_el$21, "aria-describedby", _p$.s = _v$23);
            _v$24 !== _p$.h && setAttribute(_el$21, "aria-invalid", _p$.h = _v$24);
            _v$25 !== _p$.r && setAttribute(_el$21, "aria-errormessage", _p$.r = _v$25);
            _v$26 !== _p$.d && (_el$22.disabled = _p$.d = _v$26);
            _v$27 !== _p$.l && className(_el$22, _p$.l = _v$27);
            return _p$;
          }, {
            e: void 0,
            t: void 0,
            a: void 0,
            o: void 0,
            i: void 0,
            n: void 0,
            s: void 0,
            h: void 0,
            r: void 0,
            d: void 0,
            l: void 0
          });
          return _el$20;
        }
      }), createComponent(Dialog2, {
        get open() {
          return viewModalOpen();
        },
        onClose: () => setViewModalOpen(false),
        onCloseComplete: () => eyeButtonEl?.focus({
          preventScroll: true
        }),
        size: "md",
        showCloseButton: true,
        get header() {
          return (() => {
            var _el$31 = _tmpl$192();
            insert(_el$31, () => l().ariaUploadedFiles);
            return _el$31;
          })();
        },
        get children() {
          return [(() => {
            var _el$28 = _tmpl$162();
            insert(_el$28, (() => {
              var _c$5 = memo(() => local.files.length === 1);
              return () => _c$5() ? zh() ? "1 \u4E2A\u6587\u4EF6" : "1 file" : memo(() => !!zh())() ? `${local.files.length} \u4E2A\u6587\u4EF6` : `${local.files.length} files`;
            })());
            return _el$28;
          })(), (() => {
            var _el$29 = _tmpl$172();
            insert(_el$29, createComponent(For, {
              get each() {
                return local.files;
              },
              children: (item) => (() => {
                var _el$32 = _tmpl$202(), _el$33 = _el$32.firstChild, _el$34 = _el$33.nextSibling, _el$35 = _el$34.nextSibling, _el$36 = _el$35.nextSibling, _el$37 = _el$36.firstChild;
                insert(_el$32, () => fileIcon(item.file), _el$33);
                insert(_el$33, () => item.file.name);
                insert(_el$34, () => formatFileSize(item.file.size));
                insert(_el$35, (() => {
                  var _c$7 = memo(() => item.status === "done");
                  return () => _c$7() && l().statusDone;
                })(), null);
                insert(_el$35, (() => {
                  var _c$8 = memo(() => item.status === "uploading");
                  return () => _c$8() && (item.progress != null ? `${item.progress}%` : l().statusUploading);
                })(), null);
                insert(_el$35, (() => {
                  var _c$9 = memo(() => item.status === "error");
                  return () => _c$9() && (item.error ?? l().statusFailed);
                })(), null);
                insert(_el$35, (() => {
                  var _c$0 = memo(() => item.status === "pending");
                  return () => _c$0() && l().statusPending;
                })(), null);
                insert(_el$36, (() => {
                  var _c$1 = memo(() => !!(item.status === "error" && local.onRetry));
                  return () => _c$1() && (() => {
                    var _el$38 = _tmpl$2110();
                    _el$38.$$click = () => local.onRetry?.(item.id);
                    insert(_el$38, () => icons.refresh({
                      class: "h-4 w-4",
                      "aria-hidden": "true"
                    }));
                    effect(() => setAttribute(_el$38, "aria-label", l().ariaRetry(item.file.name)));
                    return _el$38;
                  })();
                })(), _el$37);
                _el$37.$$click = () => local.onRemove(item.id);
                insert(_el$37, () => icons.trash({
                  class: "h-4 w-4",
                  "aria-hidden": "true"
                }));
                effect(() => setAttribute(_el$37, "aria-label", l().ariaRemove(item.file.name)));
                return _el$32;
              })()
            }));
            effect(() => setAttribute(_el$29, "aria-label", l().ariaUploadedFiles));
            return _el$29;
          })()];
        }
      })];
    })(), null);
    insert(_el$, createComponent(Show, {
      get when() {
        return showFileListBelow();
      },
      get children() {
        var _el$3 = _tmpl$225();
        insert(_el$3, createComponent(For, {
          get each() {
            return local.files;
          },
          children: (item) => (() => {
            var _el$39 = _tmpl$226(), _el$40 = _el$39.firstChild, _el$41 = _el$40.firstChild, _el$42 = _el$41.nextSibling, _el$43 = _el$42.nextSibling, _el$44 = _el$43.nextSibling, _el$45 = _el$44.firstChild;
            insert(_el$40, () => fileIcon(item.file), _el$41);
            insert(_el$41, () => item.file.name);
            insert(_el$42, () => formatFileSize(item.file.size));
            insert(_el$43, (() => {
              var _c$10 = memo(() => item.status === "uploading");
              return () => _c$10() && (item.progress != null ? `${item.progress}%` : l().statusUploading);
            })(), null);
            insert(_el$43, (() => {
              var _c$11 = memo(() => item.status === "done");
              return () => _c$11() && l().statusDone;
            })(), null);
            insert(_el$43, (() => {
              var _c$12 = memo(() => item.status === "error");
              return () => _c$12() && (item.error ?? l().statusFailed);
            })(), null);
            insert(_el$43, (() => {
              var _c$13 = memo(() => item.status === "pending");
              return () => _c$13() && l().statusPending;
            })(), null);
            insert(_el$44, (() => {
              var _c$14 = memo(() => item.status === "uploading");
              return () => _c$14() && icons.spinner({
                class: "h-4 w-4 animate-spin text-ink-400",
                "aria-hidden": "true"
              });
            })(), _el$45);
            insert(_el$44, (() => {
              var _c$15 = memo(() => !!(item.status === "error" && local.onRetry));
              return () => _c$15() && (() => {
                var _el$46 = _tmpl$2110();
                _el$46.$$click = () => local.onRetry?.(item.id);
                insert(_el$46, () => icons.refresh({
                  class: "h-4 w-4",
                  "aria-hidden": "true"
                }));
                effect(() => setAttribute(_el$46, "aria-label", l().ariaRetry(item.file.name)));
                return _el$46;
              })();
            })(), _el$45);
            _el$45.$$click = () => local.onRemove(item.id);
            insert(_el$45, () => icons.trash({
              class: "h-4 w-4",
              "aria-hidden": "true"
            }));
            insert(_el$39, createComponent(Show, {
              get when() {
                return memo(() => item.status === "uploading")() && item.progress != null;
              },
              get children() {
                return createComponent(Progress2, {
                  get value() {
                    return item.progress;
                  },
                  size: "sm",
                  showValueLabel: false,
                  "class": "h-1.5",
                  get ["aria-label"]() {
                    return l().ariaProgress(item.file.name);
                  }
                });
              }
            }), null);
            effect(() => setAttribute(_el$45, "aria-label", l().ariaRemove(item.file.name)));
            return _el$39;
          })()
        }));
        effect(() => setAttribute(_el$3, "aria-label", l().ariaUploadedFiles));
        return _el$3;
      }
    }), null);
    insert(_el$, createComponent(Show, {
      get when() {
        return memo(() => !!local.actions)() && !(variant() === "button" && local.fileInline);
      },
      get children() {
        var _el$4 = _tmpl$324();
        insert(_el$4, () => local.actions);
        return _el$4;
      }
    }), null);
    insert(_el$, createComponent(Show, {
      get when() {
        return memo(() => !!summary())() && !(variant() === "button" && local.fileInline);
      },
      get children() {
        var _el$5 = _tmpl$423();
        insert(_el$5, summary);
        return _el$5;
      }
    }), null);
    insert(_el$, createComponent(Show, {
      get when() {
        return local.description || limitsText();
      },
      get children() {
        var _el$6 = _tmpl$520();
        insert(_el$6, (() => {
          var _c$3 = memo(() => variant() === "button");
          return () => _c$3() ? limitsText() : [memo(() => local.description), memo(() => local.description && limitsText() ? " " : ""), memo(limitsText)];
        })());
        effect(() => setAttribute(_el$6, "id", descId()));
        return _el$6;
      }
    }), null);
    insert(_el$, createComponent(Show, {
      get when() {
        return validationErrors().length > 0;
      },
      get children() {
        var _el$7 = _tmpl$619();
        insert(_el$7, createComponent(For, {
          get each() {
            return validationErrors();
          },
          children: (msg) => (() => {
            var _el$47 = _tmpl$232();
            insert(_el$47, msg);
            return _el$47;
          })()
        }));
        effect(() => setAttribute(_el$7, "id", validationId()));
        return _el$7;
      }
    }), null);
    insert(_el$, createComponent(Show, {
      get when() {
        return local.error;
      },
      get children() {
        var _el$8 = _tmpl$716();
        insert(_el$8, () => local.error);
        effect(() => setAttribute(_el$8, "id", errorId()));
        return _el$8;
      }
    }), null);
    return _el$;
  })();
}
delegateEvents(["click", "keydown"]);
var popover_exports = {};
__export(popover_exports, {
  Anchor: () => PopoverAnchor,
  Arrow: () => PopperArrow,
  CloseButton: () => PopoverCloseButton,
  Content: () => PopoverContent,
  Description: () => PopoverDescription,
  Popover: () => Popover,
  Portal: () => PopoverPortal,
  Root: () => PopoverRoot,
  Title: () => PopoverTitle,
  Trigger: () => PopoverTrigger,
  usePopoverContext: () => usePopoverContext
});
var PopoverContext = createContext();
function usePopoverContext() {
  const context = useContext(PopoverContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `usePopoverContext` must be used within a `Popover` component");
  }
  return context;
}
function PopoverAnchor(props) {
  const context = usePopoverContext();
  const [local, others] = splitProps(props, ["ref"]);
  return createComponent(Polymorphic, mergeProps({
    as: "div",
    ref(r$) {
      const _ref$ = mergeRefs(context.setDefaultAnchorRef, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    }
  }, () => context.dataset(), others));
}
function PopoverCloseButton(props) {
  const context = usePopoverContext();
  const [local, others] = splitProps(props, ["aria-label", "onClick"]);
  const onClick = (e) => {
    callHandler(e, local.onClick);
    context.close();
  };
  return createComponent(ButtonRoot, mergeProps({
    get ["aria-label"]() {
      return local["aria-label"] || context.translations().dismiss;
    },
    onClick
  }, () => context.dataset(), others));
}
function PopoverContent(props) {
  let ref;
  const context = usePopoverContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("content")
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "style", "onOpenAutoFocus", "onCloseAutoFocus", "onPointerDownOutside", "onFocusOutside", "onInteractOutside"]);
  let isRightClickOutside = false;
  let hasInteractedOutside = false;
  let hasPointerDownOutside = false;
  const onCloseAutoFocus = (e) => {
    local.onCloseAutoFocus?.(e);
    if (context.isModal()) {
      e.preventDefault();
      if (!isRightClickOutside) {
        focusWithoutScrolling(context.triggerRef());
      }
    } else {
      if (!e.defaultPrevented) {
        if (!hasInteractedOutside) {
          focusWithoutScrolling(context.triggerRef());
        }
        e.preventDefault();
      }
      hasInteractedOutside = false;
      hasPointerDownOutside = false;
    }
  };
  const onPointerDownOutside = (e) => {
    local.onPointerDownOutside?.(e);
    if (context.isModal()) {
      isRightClickOutside = e.detail.isContextMenu;
    }
  };
  const onFocusOutside = (e) => {
    local.onFocusOutside?.(e);
    if (context.isOpen() && context.isModal()) {
      e.preventDefault();
    }
  };
  const onInteractOutside = (e) => {
    local.onInteractOutside?.(e);
    if (context.isModal()) {
      return;
    }
    if (!e.defaultPrevented) {
      hasInteractedOutside = true;
      if (e.detail.originalEvent.type === "pointerdown") {
        hasPointerDownOutside = true;
      }
    }
    if (contains(context.triggerRef(), e.target)) {
      e.preventDefault();
    }
    if (e.detail.originalEvent.type === "focusin" && hasPointerDownOutside) {
      e.preventDefault();
    }
  };
  createHideOutside({
    isDisabled: () => !(context.isOpen() && context.isModal()),
    targets: () => ref ? [ref] : []
  });
  index_default({
    element: () => ref ?? null,
    enabled: () => context.contentPresent() && context.preventScroll()
  });
  createFocusScope({
    trapFocus: () => context.isOpen() && context.isModal(),
    onMountAutoFocus: local.onOpenAutoFocus,
    onUnmountAutoFocus: onCloseAutoFocus
  }, () => ref);
  createEffect(() => onCleanup(context.registerContentId(others.id)));
  return createComponent(Show, {
    get when() {
      return context.contentPresent();
    },
    get children() {
      return createComponent(Popper.Positioner, {
        get children() {
          return createComponent(DismissableLayer, mergeProps({
            ref(r$) {
              const _ref$ = mergeRefs((el) => {
                context.setContentRef(el);
                ref = el;
              }, local.ref);
              typeof _ref$ === "function" && _ref$(r$);
            },
            role: "dialog",
            tabIndex: -1,
            get disableOutsidePointerEvents() {
              return memo(() => !!context.isOpen())() && context.isModal();
            },
            get excludedElements() {
              return [context.triggerRef];
            },
            get style() {
              return combineStyle({
                "--kb-popover-content-transform-origin": "var(--kb-popper-content-transform-origin)",
                position: "relative"
              }, local.style);
            },
            get ["aria-labelledby"]() {
              return context.titleId();
            },
            get ["aria-describedby"]() {
              return context.descriptionId();
            },
            onPointerDownOutside,
            onFocusOutside,
            onInteractOutside,
            get onDismiss() {
              return context.close;
            }
          }, () => context.dataset(), others));
        }
      });
    }
  });
}
function PopoverDescription(props) {
  const context = usePopoverContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("description")
  }, props);
  const [local, others] = splitProps(mergedProps, ["id"]);
  createEffect(() => onCleanup(context.registerDescriptionId(local.id)));
  return createComponent(Polymorphic, mergeProps({
    as: "p",
    get id() {
      return local.id;
    }
  }, () => context.dataset(), others));
}
function PopoverPortal(props) {
  const context = usePopoverContext();
  return createComponent(Show, {
    get when() {
      return context.contentPresent();
    },
    get children() {
      return createComponent(Portal, props);
    }
  });
}
var POPOVER_INTL_TRANSLATIONS = {
  // `aria-label` of Popover.CloseButton.
  dismiss: "Dismiss"
};
function PopoverRoot(props) {
  const defaultId = `popover-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    modal: false,
    translations: POPOVER_INTL_TRANSLATIONS
  }, props);
  const [local, others] = splitProps(mergedProps, ["translations", "id", "open", "defaultOpen", "onOpenChange", "modal", "preventScroll", "forceMount", "anchorRef"]);
  const [defaultAnchorRef, setDefaultAnchorRef] = createSignal();
  const [triggerRef, setTriggerRef] = createSignal();
  const [contentRef, setContentRef] = createSignal();
  const [contentId, setContentId] = createSignal();
  const [titleId, setTitleId] = createSignal();
  const [descriptionId, setDescriptionId] = createSignal();
  const disclosureState = createDisclosureState({
    open: () => local.open,
    defaultOpen: () => local.defaultOpen,
    onOpenChange: (isOpen) => local.onOpenChange?.(isOpen)
  });
  const anchorRef = () => {
    return local.anchorRef?.() ?? defaultAnchorRef() ?? triggerRef();
  };
  const {
    present: contentPresent
  } = index_default2({
    show: () => local.forceMount || disclosureState.isOpen(),
    element: () => contentRef() ?? null
  });
  const dataset = createMemo(() => ({
    "data-expanded": disclosureState.isOpen() ? "" : void 0,
    "data-closed": !disclosureState.isOpen() ? "" : void 0
  }));
  const context = {
    translations: () => local.translations ?? POPOVER_INTL_TRANSLATIONS,
    dataset,
    isOpen: disclosureState.isOpen,
    isModal: () => local.modal ?? false,
    preventScroll: () => local.preventScroll ?? context.isModal(),
    contentPresent,
    triggerRef,
    contentId,
    titleId,
    descriptionId,
    setDefaultAnchorRef,
    setTriggerRef,
    setContentRef,
    close: disclosureState.close,
    toggle: disclosureState.toggle,
    generateId: createGenerateId(() => local.id),
    registerContentId: createRegisterId(setContentId),
    registerTitleId: createRegisterId(setTitleId),
    registerDescriptionId: createRegisterId(setDescriptionId)
  };
  return createComponent(PopoverContext.Provider, {
    value: context,
    get children() {
      return createComponent(Popper, mergeProps({
        anchorRef,
        contentRef
      }, others));
    }
  });
}
function PopoverTitle(props) {
  const context = usePopoverContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("title")
  }, props);
  const [local, others] = splitProps(mergedProps, ["id"]);
  createEffect(() => onCleanup(context.registerTitleId(local.id)));
  return createComponent(Polymorphic, mergeProps({
    as: "h2",
    get id() {
      return local.id;
    }
  }, () => context.dataset(), others));
}
function PopoverTrigger(props) {
  const context = usePopoverContext();
  const [local, others] = splitProps(props, ["ref", "onClick", "onPointerDown"]);
  const onPointerDown = (e) => {
    callHandler(e, local.onPointerDown);
    e.preventDefault();
  };
  const onClick = (e) => {
    callHandler(e, local.onClick);
    context.toggle();
  };
  return createComponent(ButtonRoot, mergeProps({
    ref(r$) {
      const _ref$ = mergeRefs(context.setTriggerRef, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    "aria-haspopup": "dialog",
    get ["aria-expanded"]() {
      return context.isOpen();
    },
    get ["aria-controls"]() {
      return memo(() => !!context.isOpen())() ? context.contentId() : void 0;
    },
    onPointerDown,
    onClick
  }, () => context.dataset(), others));
}
var Popover = Object.assign(PopoverRoot, {
  Anchor: PopoverAnchor,
  Arrow: PopperArrow,
  CloseButton: PopoverCloseButton,
  Content: PopoverContent,
  Description: PopoverDescription,
  Portal: PopoverPortal,
  Title: PopoverTitle,
  Trigger: PopoverTrigger
});

// src/components/forms/DatePicker.tsx
var _tmpl$120 = /* @__PURE__ */ template(`<span class="text-xs text-ink-400">`);
var _tmpl$227 = /* @__PURE__ */ template(`<div class="mb-2 flex items-center justify-between"><label>`);
var _tmpl$325 = /* @__PURE__ */ template(`<span>`);
var _tmpl$424 = /* @__PURE__ */ template(`<button type=button class="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-ink-400 hover:text-ink-700 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$521 = /* @__PURE__ */ template(`<div class=relative>`);
var _tmpl$620 = /* @__PURE__ */ template(`<div class="flex flex-col gap-1 border-r border-surface-border pr-3 min-w-[110px]">`);
var _tmpl$717 = /* @__PURE__ */ template(`<div><div class="grid grid-cols-7 mb-2">`);
var _tmpl$816 = /* @__PURE__ */ template(`<div class="grid grid-cols-3 gap-1">`);
var _tmpl$912 = /* @__PURE__ */ template(`<div class="grid max-h-48 grid-cols-4 gap-1 overflow-y-auto">`);
var _tmpl$05 = /* @__PURE__ */ template(`<button type=button class="ml-1 rounded-md border border-surface-border bg-surface-raised px-2 py-1 text-xs font-medium text-ink-700 hover:bg-surface-overlay transition-colors min-w-[2.5rem] outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$121 = /* @__PURE__ */ template(`<div class="mt-3 border-t border-surface-border pt-3"><div class="flex items-center justify-center gap-1"><div class="flex flex-col items-center gap-0.5"><button type=button class="flex h-6 w-6 items-center justify-center rounded text-ink-500 hover:bg-surface-overlay transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"></button><input type=text name=hour inputmode=numeric class="w-9 rounded-md border border-surface-border bg-surface-raised py-0.5 text-center text-sm font-medium text-ink-900 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500"><button type=button class="flex h-6 w-6 items-center justify-center rounded text-ink-500 hover:bg-surface-overlay transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"></button></div><span class="text-sm font-bold text-ink-400 mb-0.5">:</span><div class="flex flex-col items-center gap-0.5"><button type=button class="flex h-6 w-6 items-center justify-center rounded text-ink-500 hover:bg-surface-overlay transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"></button><input type=text name=minute inputmode=numeric class="w-9 rounded-md border border-surface-border bg-surface-raised py-0.5 text-center text-sm font-medium text-ink-900 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500"><button type=button class="flex h-6 w-6 items-center justify-center rounded text-ink-500 hover:bg-surface-overlay transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$1011 = /* @__PURE__ */ template(`<button type=button>`);
var _tmpl$1110 = /* @__PURE__ */ template(`<button type=button class="rounded-md px-2 py-1 text-xs font-medium text-white bg-primary-500 hover:bg-primary-600 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$124 = /* @__PURE__ */ template(`<div><div class="flex-1 min-w-0"><div class="flex items-center justify-between gap-2 mb-3"><div class="flex min-w-[140px] items-center justify-center gap-1"></div></div><div class="mt-3 flex items-center justify-between border-t border-surface-border pt-3"><div class="text-xs text-ink-400"></div><div class="flex gap-2"><button type=button>`);
var _tmpl$134 = /* @__PURE__ */ template(`<p>`);
var _tmpl$143 = /* @__PURE__ */ template(`<div>`);
var _tmpl$153 = /* @__PURE__ */ template(`<span class="text-danger-500 ml-0.5"aria-hidden=true>*`);
var _tmpl$163 = /* @__PURE__ */ template(`<button type=button class="rounded-md px-2 py-1 text-sm font-semibold text-ink-900 hover:bg-surface-overlay transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$173 = /* @__PURE__ */ template(`<span class="text-sm font-semibold text-ink-900">`);
var _tmpl$183 = /* @__PURE__ */ template(`<div class=w-7 aria-hidden=true>`);
var _tmpl$193 = /* @__PURE__ */ template(`<div class="py-1 text-center text-xs font-medium text-ink-400">`);
var _tmpl$203 = /* @__PURE__ */ template(`<div class="grid grid-cols-7">`);
var _tmpl$2111 = /* @__PURE__ */ template(`<div class="relative h-8 flex items-center justify-center"><button type=button>`);
var _tmpl$228 = /* @__PURE__ */ template(`<span class="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary-500">`);
var DAY_NAMES = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
var MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var ZH_DAY_NAMES = ["\u65E5", "\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D"];
var ZH_MONTH_NAMES = ["\u4E00\u6708", "\u4E8C\u6708", "\u4E09\u6708", "\u56DB\u6708", "\u4E94\u6708", "\u516D\u6708", "\u4E03\u6708", "\u516B\u6708", "\u4E5D\u6708", "\u5341\u6708", "\u5341\u4E00\u6708", "\u5341\u4E8C\u6708"];
function parseDate(s) {
  if (!s) return null;
  const datePart = s.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(datePart)) return null;
  const d = /* @__PURE__ */ new Date(datePart + "T12:00:00");
  return isNaN(d.getTime()) ? null : d;
}
function toISODate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function formatDisplay(s, showTime, timeFormat) {
  if (!s) return "";
  const d = parseDate(s);
  if (!d) return "";
  const dateStr = d.toLocaleDateString(void 0, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
  if (!showTime || s.length < 16) return dateStr;
  const timePart = s.slice(11, 16);
  const [h, m] = timePart.split(":").map(Number);
  if (isNaN(h) || isNaN(m)) return dateStr;
  const mm = String(m).padStart(2, "0");
  if (timeFormat === "24h") return `${dateStr}, ${String(h).padStart(2, "0")}:${mm}`;
  const hour12 = h % 12 || 12;
  const ampm = h < 12 ? "AM" : "PM";
  return `${dateStr}, ${hour12}:${mm} ${ampm}`;
}
function getCalendarDays(year, month) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const startPad = first.getDay();
  const flat = [];
  for (let i = 0; i < startPad; i++) flat.push(new Date(year, month, 1 - (startPad - i)));
  for (let d = 1; d <= last.getDate(); d++) flat.push(new Date(year, month, d));
  for (let n = 1; flat.length < 42; n++) flat.push(new Date(year, month + 1, n));
  const grid = [];
  for (let r = 0; r < 6; r++) grid.push(flat.slice(r * 7, (r + 1) * 7));
  return grid;
}
function DatePicker(props) {
  const [local] = splitProps(props, ["value", "onValueChange", "onErrorClear", "placeholder", "disabled", "min", "max", "label", "error", "helperText", "bare", "required", "optional", "size", "class", "id", "presets", "showTime", "timeFormat"]);
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const contextSize = useComponentSize();
  const sc = () => inputSizeConfig[local.size ?? contextSize ?? "md"];
  const generatedId = createUniqueId();
  const inputId = () => local.id || `datepicker-${generatedId}`;
  const hourInputId = createUniqueId();
  const minuteInputId = createUniqueId();
  const [open, setOpen] = createSignal(false);
  const valueDatePart = () => local.value ? local.value.slice(0, 10) : "";
  const valueDate = () => parseDate(valueDatePart());
  const viewDate = () => valueDate() ?? /* @__PURE__ */ new Date();
  const [viewMonthYear, setViewMonthYear] = createSignal(null);
  const effectiveViewYear = () => viewMonthYear()?.year ?? viewDate().getFullYear();
  const effectiveViewMonth = () => viewMonthYear()?.month ?? viewDate().getMonth();
  const calendarDays = createMemo(() => getCalendarDays(effectiveViewYear(), effectiveViewMonth()));
  const [viewMode, setViewMode] = createSignal("calendar");
  const minDate = createMemo(() => local.min ? parseDate(local.min) : null);
  const maxDate = createMemo(() => local.max ? parseDate(local.max) : null);
  const [pendingHour, setPendingHour] = createSignal(0);
  const [pendingMinute, setPendingMinute] = createSignal(0);
  const is12h = () => local.timeFormat !== "24h";
  const displayHour12 = () => {
    const h = pendingHour();
    return h === 0 ? 12 : h > 12 ? h - 12 : h;
  };
  const displayAmPm = () => pendingHour() < 12 ? "AM" : "PM";
  function syncTimeFromValue() {
    if (local.value && local.value.length >= 16) {
      const [h, m] = local.value.slice(11, 16).split(":").map(Number);
      if (!isNaN(h) && !isNaN(m)) {
        setPendingHour(h);
        setPendingMinute(m);
        return;
      }
    }
    setPendingHour(0);
    setPendingMinute(0);
  }
  function buildValue(dateStr, h, m) {
    if (!local.showTime) return dateStr;
    return `${dateStr}T${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }
  function commitTime(h, m) {
    setPendingHour(h);
    setPendingMinute(m);
    const dp = valueDatePart();
    if (dp) {
      if (local.error && local.onErrorClear) local.onErrorClear();
      local.onValueChange?.(buildValue(dp, h, m));
    }
  }
  function toggleAmPm() {
    const h = pendingHour();
    commitTime(h < 12 ? h + 12 : h - 12, pendingMinute());
  }
  const yearsList = () => {
    const current = effectiveViewYear();
    const minY = minDate()?.getFullYear() ?? current - 20;
    const maxY = maxDate()?.getFullYear() ?? current + 5;
    return Array.from({
      length: maxY - minY + 1
    }, (_, i) => minY + i);
  };
  function isDisabled(d) {
    const t = d.getTime();
    if (minDate() && t < minDate().getTime()) return true;
    if (maxDate() && t > maxDate().getTime()) return true;
    return false;
  }
  function isCurrentMonth(d) {
    return d.getMonth() === effectiveViewMonth() && d.getFullYear() === effectiveViewYear();
  }
  function isSelected(d) {
    return !!valueDatePart() && toISODate(d) === valueDatePart();
  }
  function selectDate(d) {
    if (isDisabled(d)) return;
    if (local.error && local.onErrorClear) local.onErrorClear();
    const dateStr = toISODate(d);
    local.onValueChange?.(buildValue(dateStr, pendingHour(), pendingMinute()));
    if (!local.showTime) setOpen(false);
  }
  function selectPreset(value) {
    if (local.error && local.onErrorClear) local.onErrorClear();
    if (local.showTime) {
      local.onValueChange?.(buildValue(value, pendingHour(), pendingMinute()));
    } else {
      local.onValueChange?.(value);
      setOpen(false);
    }
  }
  const todayISO = () => toISODate(/* @__PURE__ */ new Date());
  const todayDisabled = () => isDisabled(/* @__PURE__ */ new Date());
  function selectToday() {
    if (todayDisabled()) return;
    if (local.error && local.onErrorClear) local.onErrorClear();
    local.onValueChange?.(buildValue(todayISO(), pendingHour(), pendingMinute()));
    if (!local.showTime) setOpen(false);
  }
  function goPrevMonth() {
    const d = new Date(effectiveViewYear(), effectiveViewMonth() - 1, 1);
    setViewMonthYear({
      year: d.getFullYear(),
      month: d.getMonth()
    });
  }
  function goNextMonth() {
    const d = new Date(effectiveViewYear(), effectiveViewMonth() + 1, 1);
    setViewMonthYear({
      year: d.getFullYear(),
      month: d.getMonth()
    });
  }
  function goPrevYear() {
    setViewMonthYear({
      year: effectiveViewYear() - 1,
      month: effectiveViewMonth()
    });
  }
  function goNextYear() {
    setViewMonthYear({
      year: effectiveViewYear() + 1,
      month: effectiveViewMonth()
    });
  }
  function setMonth(m) {
    setViewMonthYear({
      year: effectiveViewYear(),
      month: m
    });
    setViewMode("calendar");
  }
  function setYear(y) {
    setViewMonthYear({
      year: y,
      month: effectiveViewMonth()
    });
    setViewMode("calendar");
  }
  const canGoPrevMonth = () => {
    const mn = minDate();
    if (!mn) return true;
    return new Date(effectiveViewYear(), effectiveViewMonth(), 0).getTime() >= mn.getTime();
  };
  const canGoNextMonth = () => {
    const mx = maxDate();
    if (!mx) return true;
    return new Date(effectiveViewYear(), effectiveViewMonth() + 1, 1).getTime() <= mx.getTime();
  };
  const canGoPrevYear = () => {
    const mn = minDate();
    if (!mn) return true;
    return effectiveViewYear() > mn.getFullYear();
  };
  const canGoNextYear = () => {
    const mx = maxDate();
    if (!mx) return true;
    return effectiveViewYear() < mx.getFullYear();
  };
  const isMonthDisabled = (m) => {
    const y = effectiveViewYear();
    const mn = minDate();
    const mx = maxDate();
    if (mn && new Date(y, m + 1, 0).getTime() < mn.getTime()) return true;
    if (mx && new Date(y, m, 1).getTime() > mx.getTime()) return true;
    return false;
  };
  const displayValue = () => formatDisplay(local.value ?? "", local.showTime, local.timeFormat);
  const hasError = () => !!local.error;
  const msgId = () => local.error || local.helperText ? `${inputId()}-msg` : void 0;
  const hasPresets = () => !!(local.presets && local.presets.length > 0);
  const timeHourDisplay = () => is12h() ? String(displayHour12()) : String(pendingHour()).padStart(2, "0");
  const timeMinuteDisplay = () => String(pendingMinute()).padStart(2, "0");
  const navBtnSm = "flex h-7 w-7 items-center justify-center rounded-md hover:bg-surface-overlay transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50";
  return (() => {
    var _el$ = _tmpl$143();
    insert(_el$, createComponent(Show, {
      get when() {
        return memo(() => !!!local.bare)() && local.label;
      },
      get children() {
        var _el$2 = _tmpl$227(), _el$3 = _el$2.firstChild;
        insert(_el$3, () => local.label, null);
        insert(_el$3, (() => {
          var _c$ = memo(() => !!local.required);
          return () => _c$() && _tmpl$153();
        })(), null);
        insert(_el$2, createComponent(Show, {
          get when() {
            return memo(() => !!!local.required)() && local.optional;
          },
          get children() {
            var _el$4 = _tmpl$120();
            insert(_el$4, () => zh() ? "\u9009\u586B" : "optional");
            return _el$4;
          }
        }), null);
        effect((_p$) => {
          var _v$ = inputId(), _v$2 = cn("block text-sm font-medium", hasError() ? "text-danger-600" : "text-ink-700");
          _v$ !== _p$.e && setAttribute(_el$3, "for", _p$.e = _v$);
          _v$2 !== _p$.t && className(_el$3, _p$.t = _v$2);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        return _el$2;
      }
    }), null);
    insert(_el$, createComponent(Popover, {
      get open() {
        return open();
      },
      onOpenChange: (next) => {
        setOpen(next);
        if (next) {
          const d = valueDate() ?? minDate() ?? /* @__PURE__ */ new Date();
          setViewMonthYear({
            year: d.getFullYear(),
            month: d.getMonth()
          });
          syncTimeFromValue();
        }
        setViewMode("calendar");
      },
      gutter: 8,
      get children() {
        return [(() => {
          var _el$5 = _tmpl$521();
          insert(_el$5, createComponent(Popover.Trigger, {
            as: "button",
            type: "button",
            get id() {
              return inputId();
            },
            get disabled() {
              return local.disabled;
            },
            get ["aria-describedby"]() {
              return msgId();
            },
            get ["aria-invalid"]() {
              return hasError() ? "true" : void 0;
            },
            get ["class"]() {
              return cn("inline-flex w-full items-center gap-2 rounded-lg border transition-colors", sc().h, sc().py, sc().pl, sc().text, displayValue() && !local.disabled ? "pr-8" : sc().pr, hasError() ? "border-danger-500 bg-surface-raised text-ink-900 hover:border-danger-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-danger-500 focus-visible:border-transparent" : "border-surface-border bg-surface-raised text-ink-900 hover:border-ink-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500 focus-visible:border-transparent", local.disabled && "opacity-50");
            },
            get children() {
              return [memo(() => icons.calendar({
                class: "h-4 w-4 shrink-0 text-ink-400",
                "aria-hidden": "true"
              })), (() => {
                var _el$6 = _tmpl$325();
                insert(_el$6, () => displayValue() || (local.placeholder ?? (zh() ? "\u9009\u62E9\u65E5\u671F" : "Select date")));
                effect(() => className(_el$6, cn("truncate", displayValue() ? "text-ink-900" : "text-ink-400")));
                return _el$6;
              })()];
            }
          }), null);
          insert(_el$5, createComponent(Show, {
            get when() {
              return memo(() => !!displayValue())() && !local.disabled;
            },
            get children() {
              var _el$7 = _tmpl$424();
              _el$7.$$click = (e) => {
                e.stopPropagation();
                local.onValueChange?.("");
              };
              insert(_el$7, () => icons.close({
                class: "h-3.5 w-3.5",
                "aria-hidden": "true"
              }));
              effect(() => setAttribute(_el$7, "aria-label", zh() ? "\u6E05\u9664\u65E5\u671F" : "Clear date"));
              return _el$7;
            }
          }), null);
          return _el$5;
        })(), createComponent(Popover.Portal, {
          get children() {
            return createComponent(Popover.Content, {
              "data-kb-top-layer": "",
              role: "dialog",
              get ["aria-label"]() {
                return zh() ? "\u9009\u62E9\u65E5\u671F" : "Choose date";
              },
              get ["class"]() {
                return cn("z-[80] rounded-xl border border-surface-border bg-surface-raised shadow-xl outline-none", "origin-top data-[expanded]:animate-in data-[expanded]:fade-in-0 data-[expanded]:zoom-in-95", "data-[closed]:animate-out data-[closed]:fade-out-0 data-[closed]:zoom-out-95");
              },
              get children() {
                var _el$8 = _tmpl$124(), _el$0 = _el$8.firstChild, _el$1 = _el$0.firstChild, _el$10 = _el$1.firstChild, _el$27 = _el$1.nextSibling, _el$28 = _el$27.firstChild, _el$29 = _el$28.nextSibling, _el$30 = _el$29.firstChild;
                insert(_el$8, createComponent(Show, {
                  get when() {
                    return hasPresets();
                  },
                  get children() {
                    var _el$9 = _tmpl$620();
                    insert(_el$9, createComponent(For, {
                      get each() {
                        return local.presets;
                      },
                      children: (preset) => (() => {
                        var _el$35 = _tmpl$1011();
                        _el$35.$$click = () => selectPreset(preset.value);
                        insert(_el$35, () => preset.label);
                        effect(() => className(_el$35, cn("w-full rounded-md px-3 py-1.5 text-left text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50", valueDatePart() === preset.value ? "bg-primary-500 text-white" : "text-ink-700 hover:bg-surface-overlay")));
                        return _el$35;
                      })()
                    }));
                    return _el$9;
                  }
                }), _el$0);
                insert(_el$1, (() => {
                  var _c$2 = memo(() => viewMode() !== "calendar");
                  return () => _c$2() ? (() => {
                    var _el$36 = _tmpl$1011();
                    _el$36.$$click = () => setViewMode("calendar");
                    insert(_el$36, () => icons.chevronLeft({
                      class: "h-4 w-4",
                      "aria-hidden": "true"
                    }));
                    effect((_p$) => {
                      var _v$13 = cn(navBtnSm, "text-ink-500"), _v$14 = zh() ? "\u8FD4\u56DE\u65E5\u5386" : "Back to calendar";
                      _v$13 !== _p$.e && className(_el$36, _p$.e = _v$13);
                      _v$14 !== _p$.t && setAttribute(_el$36, "aria-label", _p$.t = _v$14);
                      return _p$;
                    }, {
                      e: void 0,
                      t: void 0
                    });
                    return _el$36;
                  })() : (() => {
                    var _el$37 = _tmpl$1011();
                    _el$37.$$click = goPrevMonth;
                    insert(_el$37, () => icons.chevronLeft({
                      class: "h-4 w-4",
                      "aria-hidden": "true"
                    }));
                    effect((_p$) => {
                      var _v$15 = !canGoPrevMonth(), _v$16 = cn(navBtnSm, "text-ink-500", !canGoPrevMonth() && "opacity-30 pointer-events-none"), _v$17 = zh() ? "\u4E0A\u4E2A\u6708" : "Previous month";
                      _v$15 !== _p$.e && (_el$37.disabled = _p$.e = _v$15);
                      _v$16 !== _p$.t && className(_el$37, _p$.t = _v$16);
                      _v$17 !== _p$.a && setAttribute(_el$37, "aria-label", _p$.a = _v$17);
                      return _p$;
                    }, {
                      e: void 0,
                      t: void 0,
                      a: void 0
                    });
                    return _el$37;
                  })();
                })(), _el$10);
                insert(_el$10, (() => {
                  var _c$3 = memo(() => viewMode() === "calendar");
                  return () => _c$3() && [(() => {
                    var _el$38 = _tmpl$163();
                    _el$38.$$click = () => setViewMode("months");
                    insert(_el$38, (() => {
                      var _c$7 = memo(() => !!zh());
                      return () => _c$7() ? ZH_MONTH_NAMES[effectiveViewMonth()] : MONTH_NAMES[effectiveViewMonth()];
                    })());
                    return _el$38;
                  })(), (() => {
                    var _el$39 = _tmpl$163();
                    _el$39.$$click = () => setViewMode("years");
                    insert(_el$39, effectiveViewYear);
                    return _el$39;
                  })()];
                })(), null);
                insert(_el$10, (() => {
                  var _c$4 = memo(() => viewMode() === "months");
                  return () => _c$4() && [(() => {
                    var _el$40 = _tmpl$1011();
                    _el$40.$$click = goPrevYear;
                    insert(_el$40, () => icons.chevronLeft({
                      class: "h-4 w-4",
                      "aria-hidden": "true"
                    }));
                    effect((_p$) => {
                      var _v$18 = !canGoPrevYear(), _v$19 = cn(navBtnSm, "text-ink-400", !canGoPrevYear() && "opacity-30 pointer-events-none"), _v$20 = zh() ? "\u4E0A\u4E00\u5E74" : "Previous year";
                      _v$18 !== _p$.e && (_el$40.disabled = _p$.e = _v$18);
                      _v$19 !== _p$.t && className(_el$40, _p$.t = _v$19);
                      _v$20 !== _p$.a && setAttribute(_el$40, "aria-label", _p$.a = _v$20);
                      return _p$;
                    }, {
                      e: void 0,
                      t: void 0,
                      a: void 0
                    });
                    return _el$40;
                  })(), (() => {
                    var _el$41 = _tmpl$163();
                    _el$41.$$click = () => setViewMode("years");
                    insert(_el$41, effectiveViewYear);
                    return _el$41;
                  })(), (() => {
                    var _el$42 = _tmpl$1011();
                    _el$42.$$click = goNextYear;
                    insert(_el$42, () => icons.chevronRight({
                      class: "h-4 w-4",
                      "aria-hidden": "true"
                    }));
                    effect((_p$) => {
                      var _v$21 = !canGoNextYear(), _v$22 = cn(navBtnSm, "text-ink-400", !canGoNextYear() && "opacity-30 pointer-events-none"), _v$23 = zh() ? "\u4E0B\u4E00\u5E74" : "Next year";
                      _v$21 !== _p$.e && (_el$42.disabled = _p$.e = _v$21);
                      _v$22 !== _p$.t && className(_el$42, _p$.t = _v$22);
                      _v$23 !== _p$.a && setAttribute(_el$42, "aria-label", _p$.a = _v$23);
                      return _p$;
                    }, {
                      e: void 0,
                      t: void 0,
                      a: void 0
                    });
                    return _el$42;
                  })()];
                })(), null);
                insert(_el$10, (() => {
                  var _c$5 = memo(() => viewMode() === "years");
                  return () => _c$5() && (() => {
                    var _el$43 = _tmpl$173();
                    insert(_el$43, () => zh() ? "\u9009\u62E9\u5E74\u4EFD" : "Select year");
                    return _el$43;
                  })();
                })(), null);
                insert(_el$1, (() => {
                  var _c$6 = memo(() => viewMode() !== "calendar");
                  return () => _c$6() ? _tmpl$183() : (() => {
                    var _el$45 = _tmpl$1011();
                    _el$45.$$click = goNextMonth;
                    insert(_el$45, () => icons.chevronRight({
                      class: "h-4 w-4",
                      "aria-hidden": "true"
                    }));
                    effect((_p$) => {
                      var _v$24 = !canGoNextMonth(), _v$25 = cn(navBtnSm, "text-ink-500", !canGoNextMonth() && "opacity-30 pointer-events-none"), _v$26 = zh() ? "\u4E0B\u4E2A\u6708" : "Next month";
                      _v$24 !== _p$.e && (_el$45.disabled = _p$.e = _v$24);
                      _v$25 !== _p$.t && className(_el$45, _p$.t = _v$25);
                      _v$26 !== _p$.a && setAttribute(_el$45, "aria-label", _p$.a = _v$26);
                      return _p$;
                    }, {
                      e: void 0,
                      t: void 0,
                      a: void 0
                    });
                    return _el$45;
                  })();
                })(), null);
                insert(_el$0, createComponent(Show, {
                  get when() {
                    return viewMode() === "calendar";
                  },
                  get children() {
                    var _el$11 = _tmpl$717(), _el$12 = _el$11.firstChild;
                    insert(_el$12, createComponent(For, {
                      each: DAY_NAMES,
                      children: (name, i) => (() => {
                        var _el$46 = _tmpl$193();
                        insert(_el$46, (() => {
                          var _c$8 = memo(() => !!zh());
                          return () => _c$8() ? ZH_DAY_NAMES[i()] : name;
                        })());
                        return _el$46;
                      })()
                    }));
                    insert(_el$11, createComponent(For, {
                      get each() {
                        return calendarDays();
                      },
                      children: (week) => (() => {
                        var _el$47 = _tmpl$203();
                        insert(_el$47, createComponent(For, {
                          each: week,
                          children: (d) => {
                            const disabled = isDisabled(d);
                            const currentMonth = isCurrentMonth(d);
                            const selected = isSelected(d);
                            const isToday = toISODate(d) === todayISO();
                            return (() => {
                              var _el$48 = _tmpl$2111(), _el$49 = _el$48.firstChild;
                              _el$49.$$click = () => selectDate(d);
                              _el$49.disabled = disabled;
                              setAttribute(_el$49, "aria-current", selected ? "date" : void 0);
                              insert(_el$49, () => d.getDate(), null);
                              insert(_el$49, isToday && !selected && _tmpl$228(), null);
                              effect((_p$) => {
                                var _v$27 = d.toLocaleDateString(void 0, {
                                  weekday: "long",
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric"
                                }), _v$28 = cn("relative z-10 h-7 w-7 rounded-full text-xs transition-colors", "outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50", selected ? "bg-primary-500 text-white font-semibold hover:bg-primary-600" : !currentMonth ? "text-ink-300 hover:bg-surface-overlay" : isToday ? "text-primary-600 font-semibold hover:bg-surface-overlay" : "text-ink-800 hover:bg-surface-overlay", disabled && "opacity-30");
                                _v$27 !== _p$.e && setAttribute(_el$49, "aria-label", _p$.e = _v$27);
                                _v$28 !== _p$.t && className(_el$49, _p$.t = _v$28);
                                return _p$;
                              }, {
                                e: void 0,
                                t: void 0
                              });
                              return _el$48;
                            })();
                          }
                        }));
                        return _el$47;
                      })()
                    }), null);
                    return _el$11;
                  }
                }), _el$27);
                insert(_el$0, createComponent(Show, {
                  get when() {
                    return viewMode() === "months";
                  },
                  get children() {
                    var _el$13 = _tmpl$816();
                    insert(_el$13, createComponent(For, {
                      each: MONTH_NAMES,
                      children: (name, m) => (() => {
                        var _el$51 = _tmpl$1011();
                        _el$51.$$click = () => setMonth(m());
                        insert(_el$51, (() => {
                          var _c$9 = memo(() => !!zh());
                          return () => _c$9() ? ZH_MONTH_NAMES[m()] : name;
                        })());
                        effect((_p$) => {
                          var _v$29 = isMonthDisabled(m()), _v$30 = cn("rounded-lg py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50", isMonthDisabled(m()) ? "text-ink-300 opacity-50" : m() === effectiveViewMonth() ? "bg-primary-500 text-white" : "text-ink-700 hover:bg-surface-overlay");
                          _v$29 !== _p$.e && (_el$51.disabled = _p$.e = _v$29);
                          _v$30 !== _p$.t && className(_el$51, _p$.t = _v$30);
                          return _p$;
                        }, {
                          e: void 0,
                          t: void 0
                        });
                        return _el$51;
                      })()
                    }));
                    return _el$13;
                  }
                }), _el$27);
                insert(_el$0, createComponent(Show, {
                  get when() {
                    return viewMode() === "years";
                  },
                  get children() {
                    var _el$14 = _tmpl$912();
                    insert(_el$14, createComponent(For, {
                      get each() {
                        return yearsList();
                      },
                      children: (y) => (() => {
                        var _el$52 = _tmpl$1011();
                        _el$52.$$click = () => setYear(y);
                        insert(_el$52, y);
                        effect(() => className(_el$52, cn("rounded-lg py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50", y === effectiveViewYear() ? "bg-primary-500 text-white" : "text-ink-700 hover:bg-surface-overlay")));
                        return _el$52;
                      })()
                    }));
                    return _el$14;
                  }
                }), _el$27);
                insert(_el$0, createComponent(Show, {
                  get when() {
                    return local.showTime;
                  },
                  get children() {
                    var _el$15 = _tmpl$121(), _el$16 = _el$15.firstChild, _el$17 = _el$16.firstChild, _el$18 = _el$17.firstChild, _el$19 = _el$18.nextSibling, _el$20 = _el$19.nextSibling, _el$21 = _el$17.nextSibling, _el$22 = _el$21.nextSibling, _el$23 = _el$22.firstChild, _el$24 = _el$23.nextSibling, _el$25 = _el$24.nextSibling;
                    _el$18.$$click = () => commitTime((pendingHour() + 1) % 24, pendingMinute());
                    insert(_el$18, () => icons.chevronUp({
                      class: "h-3.5 w-3.5",
                      "aria-hidden": "true"
                    }));
                    _el$19.$$input = (e) => {
                      const v = parseInt(e.currentTarget.value, 10);
                      if (isNaN(v)) return;
                      if (is12h()) {
                        if (v < 1 || v > 12) return;
                        const isAm = pendingHour() < 12;
                        commitTime(isAm ? v === 12 ? 0 : v : v === 12 ? 12 : v + 12, pendingMinute());
                      } else {
                        if (v < 0 || v > 23) return;
                        commitTime(v, pendingMinute());
                      }
                    };
                    setAttribute(_el$19, "id", hourInputId);
                    _el$20.$$click = () => commitTime((pendingHour() + 23) % 24, pendingMinute());
                    insert(_el$20, () => icons.chevronDown({
                      class: "h-3.5 w-3.5",
                      "aria-hidden": "true"
                    }));
                    _el$23.$$click = () => commitTime(pendingHour(), (pendingMinute() + 1) % 60);
                    insert(_el$23, () => icons.chevronUp({
                      class: "h-3.5 w-3.5",
                      "aria-hidden": "true"
                    }));
                    _el$24.$$input = (e) => {
                      const v = parseInt(e.currentTarget.value, 10);
                      if (isNaN(v) || v < 0 || v > 59) return;
                      commitTime(pendingHour(), v);
                    };
                    setAttribute(_el$24, "id", minuteInputId);
                    _el$25.$$click = () => commitTime(pendingHour(), (pendingMinute() + 59) % 60);
                    insert(_el$25, () => icons.chevronDown({
                      class: "h-3.5 w-3.5",
                      "aria-hidden": "true"
                    }));
                    insert(_el$16, createComponent(Show, {
                      get when() {
                        return is12h();
                      },
                      get children() {
                        var _el$26 = _tmpl$05();
                        _el$26.$$click = toggleAmPm;
                        insert(_el$26, displayAmPm);
                        return _el$26;
                      }
                    }), null);
                    effect((_p$) => {
                      var _v$3 = zh() ? "\u589E\u52A0\u5C0F\u65F6" : "Increment hour", _v$4 = zh() ? "\u5C0F\u65F6" : "Hour", _v$5 = zh() ? "\u51CF\u5C11\u5C0F\u65F6" : "Decrement hour", _v$6 = zh() ? "\u589E\u52A0\u5206\u949F" : "Increment minute", _v$7 = zh() ? "\u5206\u949F" : "Minute", _v$8 = zh() ? "\u51CF\u5C11\u5206\u949F" : "Decrement minute";
                      _v$3 !== _p$.e && setAttribute(_el$18, "aria-label", _p$.e = _v$3);
                      _v$4 !== _p$.t && setAttribute(_el$19, "aria-label", _p$.t = _v$4);
                      _v$5 !== _p$.a && setAttribute(_el$20, "aria-label", _p$.a = _v$5);
                      _v$6 !== _p$.o && setAttribute(_el$23, "aria-label", _p$.o = _v$6);
                      _v$7 !== _p$.i && setAttribute(_el$24, "aria-label", _p$.i = _v$7);
                      _v$8 !== _p$.n && setAttribute(_el$25, "aria-label", _p$.n = _v$8);
                      return _p$;
                    }, {
                      e: void 0,
                      t: void 0,
                      a: void 0,
                      o: void 0,
                      i: void 0,
                      n: void 0
                    });
                    effect(() => _el$19.value = timeHourDisplay());
                    effect(() => _el$24.value = timeMinuteDisplay());
                    return _el$15;
                  }
                }), _el$27);
                insert(_el$28, () => displayValue() || (zh() ? "\u672A\u9009\u62E9\u65E5\u671F" : "No date selected"));
                _el$30.$$click = () => {
                  local.onValueChange?.("");
                  if (!local.showTime) setOpen(false);
                };
                insert(_el$30, () => zh() ? "\u6E05\u9664" : "Clear");
                insert(_el$29, createComponent(Show, {
                  get when() {
                    return !local.showTime;
                  },
                  get children() {
                    var _el$31 = _tmpl$1011();
                    _el$31.$$click = selectToday;
                    insert(_el$31, () => zh() ? "\u4ECA\u5929" : "Today");
                    effect((_p$) => {
                      var _v$9 = todayDisabled(), _v$0 = cn("rounded-md px-2 py-1 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50", todayDisabled() ? "text-ink-300" : "text-primary-600 hover:bg-primary-50");
                      _v$9 !== _p$.e && (_el$31.disabled = _p$.e = _v$9);
                      _v$0 !== _p$.t && className(_el$31, _p$.t = _v$0);
                      return _p$;
                    }, {
                      e: void 0,
                      t: void 0
                    });
                    return _el$31;
                  }
                }), null);
                insert(_el$29, createComponent(Show, {
                  get when() {
                    return local.showTime;
                  },
                  get children() {
                    var _el$32 = _tmpl$1110();
                    _el$32.$$click = () => setOpen(false);
                    insert(_el$32, () => zh() ? "\u5B8C\u6210" : "Done");
                    return _el$32;
                  }
                }), null);
                effect((_p$) => {
                  var _v$1 = cn("p-3 flex gap-3"), _v$10 = cn("rounded-md px-2 py-1 text-xs text-ink-500 hover:bg-surface-overlay hover:text-ink-700 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50", !displayValue() && "invisible");
                  _v$1 !== _p$.e && className(_el$8, _p$.e = _v$1);
                  _v$10 !== _p$.t && className(_el$30, _p$.t = _v$10);
                  return _p$;
                }, {
                  e: void 0,
                  t: void 0
                });
                return _el$8;
              }
            });
          }
        })];
      }
    }), null);
    insert(_el$, createComponent(Show, {
      get when() {
        return local.error || local.helperText;
      },
      get children() {
        var _el$33 = _tmpl$134();
        insert(_el$33, () => local.error ?? local.helperText);
        effect((_p$) => {
          var _v$11 = msgId(), _v$12 = cn("mt-1.5 text-xs", hasError() ? "text-danger-600" : "text-ink-500");
          _v$11 !== _p$.e && setAttribute(_el$33, "id", _p$.e = _v$11);
          _v$12 !== _p$.t && className(_el$33, _p$.t = _v$12);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        return _el$33;
      }
    }), null);
    effect(() => className(_el$, cn("w-full", local.class)));
    return _el$;
  })();
}
delegateEvents(["click", "input"]);
var fmt = (v) => String(v).padStart(2, "0");
function TimeSelect(props) {
  return createComponent(Select, {
    get value() {
      return fmt(props.value);
    },
    onChange: (v) => {
      if (v !== null) props.onChange(Number(v));
    },
    get options() {
      return props.options.map(fmt);
    },
    gutter: 4,
    sameWidth: true,
    itemComponent: (p) => createComponent(Select.Item, {
      get item() {
        return p.item;
      },
      "class": "flex cursor-default select-none items-center rounded px-2 py-0.5 text-xs text-ink-900 data-[highlighted]:bg-primary-50 data-[highlighted]:text-primary-900 data-[selected]:font-semibold",
      get children() {
        return createComponent(Select.ItemLabel, {
          get children() {
            return p.item.rawValue;
          }
        });
      }
    }),
    get children() {
      return [createComponent(Select.Trigger, {
        get ["class"]() {
          return cn("flex min-w-[2.75rem] items-center justify-between gap-1 rounded-md border border-surface-border bg-surface-raised px-2 py-1", "text-xs text-ink-900 focus:outline-none focus:ring-1 focus:ring-primary-500");
        },
        get children() {
          return [createComponent(Select.Value, {
            children: (state) => state.selectedOption()
          }), createComponent(Select.Icon, {
            "class": "text-[8px] text-ink-400 leading-none",
            children: "\u25BE"
          })];
        }
      }), createComponent(Select.Portal, {
        get children() {
          return createComponent(Select.Content, {
            "data-kb-top-layer": true,
            get ["class"]() {
              return cn("z-[80] min-w-[3rem] rounded-md border border-surface-border bg-surface-raised shadow-md", "origin-top data-[expanded]:animate-in data-[expanded]:fade-in-0 data-[expanded]:zoom-in-95", "data-[closed]:animate-out data-[closed]:fade-out-0 data-[closed]:zoom-out-95");
            },
            get children() {
              return createComponent(Select.Listbox, {
                "class": "max-h-48 overflow-y-auto p-1 focus:outline-none"
              });
            }
          });
        }
      })];
    }
  });
}

// src/components/forms/DateRangePicker.tsx
var _tmpl$125 = /* @__PURE__ */ template(`<div><div class="grid grid-cols-7 mb-2"></div><div class="grid grid-cols-7 gap-y-1">`);
var _tmpl$229 = /* @__PURE__ */ template(`<div class="py-1 text-center text-xs font-medium text-ink-400">`);
var _tmpl$326 = /* @__PURE__ */ template(`<div><button type=button>`);
var _tmpl$425 = /* @__PURE__ */ template(`<span class="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary-500">`);
var _tmpl$522 = /* @__PURE__ */ template(`<button type=button class="rounded-md border border-surface-border bg-surface-raised px-2 py-1 text-xs font-medium text-ink-700 hover:bg-surface-overlay transition-colors min-w-[2.5rem] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500/50">`);
var _tmpl$621 = /* @__PURE__ */ template(`<div class="mt-2 pt-2 border-t border-surface-border flex items-center justify-between"><span class="text-xs text-ink-500"></span><div class="flex items-center gap-2"><span class="text-xs font-medium text-ink-400">:`);
var _tmpl$718 = /* @__PURE__ */ template(`<div class="grid grid-cols-3 gap-1">`);
var _tmpl$817 = /* @__PURE__ */ template(`<div class="grid max-h-48 grid-cols-3 gap-1 overflow-y-auto">`);
var _tmpl$913 = /* @__PURE__ */ template(`<button type=button>`);
var _tmpl$06 = /* @__PURE__ */ template(`<span class="text-xs text-ink-400">`);
var _tmpl$126 = /* @__PURE__ */ template(`<div class="mb-2 flex items-center justify-between"><label>`);
var _tmpl$1012 = /* @__PURE__ */ template(`<span>`);
var _tmpl$1111 = /* @__PURE__ */ template(`<button type=button class="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-ink-400 hover:text-ink-700 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$127 = /* @__PURE__ */ template(`<div class=relative>`);
var _tmpl$135 = /* @__PURE__ */ template(`<div class="flex gap-4"><div class="flex-1 min-w-0"><div class="flex items-center justify-between mb-2"><button type=button class="flex h-7 w-7 items-center justify-center rounded-md text-ink-500 hover:bg-surface-overlay transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"></button><div class="flex items-center justify-center gap-0.5"><button type=button class="rounded-md px-2 py-1 text-sm font-semibold text-ink-900 hover:bg-surface-overlay transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"></button><button type=button class="rounded-md px-2 py-1 text-sm font-semibold text-ink-900 hover:bg-surface-overlay transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"></button></div><button type=button class="flex h-7 w-7 items-center justify-center rounded-md text-ink-500 hover:bg-surface-overlay transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"></button></div></div><div class="w-px bg-surface-border self-stretch"></div><div class="flex-1 min-w-0"><div class="flex items-center justify-between mb-2"><button type=button class="flex h-7 w-7 items-center justify-center rounded-md text-ink-500 hover:bg-surface-overlay transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"></button><div class="flex items-center justify-center gap-0.5"><button type=button class="rounded-md px-2 py-1 text-sm font-semibold text-ink-900 hover:bg-surface-overlay transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"></button><button type=button class="rounded-md px-2 py-1 text-sm font-semibold text-ink-900 hover:bg-surface-overlay transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"></button></div><button type=button class="flex h-7 w-7 items-center justify-center rounded-md text-ink-500 hover:bg-surface-overlay transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$144 = /* @__PURE__ */ template(`<button type=button class="flex h-7 w-7 items-center justify-center rounded-md text-ink-500 hover:bg-surface-overlay transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$154 = /* @__PURE__ */ template(`<div class="flex items-center justify-between mb-2"><div class="flex items-center justify-center gap-0.5"><button type=button class="rounded-md px-2 py-1 text-sm font-semibold text-ink-900 hover:bg-surface-overlay transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"></button><button type=button class="rounded-md px-2 py-1 text-sm font-semibold text-ink-900 hover:bg-surface-overlay transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$164 = /* @__PURE__ */ template(`<button type=button class="rounded-md px-2 py-1 text-xs text-ink-500 hover:bg-surface-overlay hover:text-ink-700 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$174 = /* @__PURE__ */ template(`<div><div class="mt-3 space-y-2 border-t border-surface-border pt-3"><div class="flex items-center justify-between"><div class="text-xs text-ink-400"></div><div class="flex gap-2"><button type=button class="rounded-md px-2 py-1 text-xs font-medium text-primary-600 hover:bg-primary-50 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$184 = /* @__PURE__ */ template(`<p>`);
var _tmpl$194 = /* @__PURE__ */ template(`<div>`);
var _tmpl$204 = /* @__PURE__ */ template(`<span class="text-danger-500 ml-0.5"aria-hidden=true>*`);
var _tmpl$2112 = /* @__PURE__ */ template(`<div class=w-7>`);
var DAY_NAMES2 = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
var MONTH_NAMES2 = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var ZH_DAY_NAMES2 = ["\u65E5", "\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D"];
var ZH_MONTH_NAMES2 = ["\u4E00\u6708", "\u4E8C\u6708", "\u4E09\u6708", "\u56DB\u6708", "\u4E94\u6708", "\u516D\u6708", "\u4E03\u6708", "\u516B\u6708", "\u4E5D\u6708", "\u5341\u6708", "\u5341\u4E00\u6708", "\u5341\u4E8C\u6708"];
function parseDate2(s) {
  if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const d = /* @__PURE__ */ new Date(s + "T12:00:00");
  return isNaN(d.getTime()) ? null : d;
}
function toISODate2(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function formatDisplay2(s) {
  const d = parseDate2(s);
  if (!d) return "";
  return d.toLocaleDateString(void 0, {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function sameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
function getCalendarDays2(year, month) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const startPad = first.getDay();
  const flat = [];
  for (let i = 0; i < startPad; i++) {
    flat.push(new Date(year, month, 1 - (startPad - i)));
  }
  for (let d = 1; d <= last.getDate(); d++) {
    flat.push(new Date(year, month, d));
  }
  while (flat.length < 42) {
    flat.push(new Date(year, month + 1, flat.length - last.getDate() - startPad + 1));
  }
  return flat;
}
function MonthGrid(props) {
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const days = createMemo(() => getCalendarDays2(props.year, props.month));
  const isCurrentMonth = (d) => d.getMonth() === props.month;
  const isDisabled = (d) => {
    if (props.min && d < props.min) return true;
    if (props.max && d > props.max) return true;
    if (props.selectableFrom && d < props.selectableFrom) return true;
    return false;
  };
  const isStart = (d) => !!props.start && sameDay(d, props.start);
  const effectiveEndDate = () => !props.end && props.hover ? props.hover : props.end;
  const orderedRange = () => {
    const s = props.start;
    const e = effectiveEndDate();
    if (!s || !e) return null;
    return e < s ? [e, s] : [s, e];
  };
  const isInRange = (d) => {
    const range = orderedRange();
    if (!range) return false;
    return d > range[0] && d < range[1];
  };
  const isRangeStart = (d) => {
    const range = orderedRange();
    if (!range) return isStart(d);
    return sameDay(d, range[0]);
  };
  const isRangeEnd = (d) => {
    const range = orderedRange();
    if (!range) return false;
    return sameDay(d, range[1]);
  };
  const isToday = (d) => sameDay(d, /* @__PURE__ */ new Date());
  return (() => {
    var _el$ = _tmpl$125(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;
    insert(_el$2, createComponent(For, {
      each: DAY_NAMES2,
      children: (name, i) => (() => {
        var _el$4 = _tmpl$229();
        insert(_el$4, (() => {
          var _c$ = memo(() => !!zh());
          return () => _c$() ? ZH_DAY_NAMES2[i()] : name;
        })());
        return _el$4;
      })()
    }));
    insert(_el$3, createComponent(For, {
      get each() {
        return days();
      },
      children: (day) => {
        const rangeStart = () => isRangeStart(day);
        const rangeEnd = () => isRangeEnd(day);
        const inRange = () => isInRange(day);
        const disabled = () => isDisabled(day);
        const otherMonth = () => !isCurrentMonth(day);
        const today = () => isToday(day);
        const selected = () => rangeStart() || rangeEnd();
        return (() => {
          var _el$5 = _tmpl$326(), _el$6 = _el$5.firstChild;
          _el$6.addEventListener("mouseleave", () => props.onDayHover(null));
          _el$6.addEventListener("mouseenter", () => !disabled() && props.onDayHover(day));
          _el$6.$$click = () => !disabled() && props.onDayClick(day);
          insert(_el$6, () => day.getDate(), null);
          insert(_el$6, (() => {
            var _c$2 = memo(() => !!(today() && !selected()));
            return () => _c$2() && _tmpl$425();
          })(), null);
          effect((_p$) => {
            var _v$ = cn("relative h-8 flex items-center justify-center", inRange() && "bg-primary-50", rangeStart() && "rounded-l-full", rangeEnd() && "rounded-r-full"), _v$2 = disabled(), _v$3 = cn("relative z-10 h-7 w-7 rounded-full text-xs transition-colors", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50", selected() ? "bg-primary-500 text-white font-semibold hover:bg-primary-600" : inRange() ? "text-primary-700 hover:bg-primary-100" : otherMonth() ? "text-ink-300 hover:bg-surface-overlay" : today() ? "text-primary-600 font-semibold hover:bg-surface-overlay" : "text-ink-800 hover:bg-surface-overlay", disabled() && "opacity-30");
            _v$ !== _p$.e && className(_el$5, _p$.e = _v$);
            _v$2 !== _p$.t && (_el$6.disabled = _p$.t = _v$2);
            _v$3 !== _p$.a && className(_el$6, _p$.a = _v$3);
            return _p$;
          }, {
            e: void 0,
            t: void 0,
            a: void 0
          });
          return _el$5;
        })();
      }
    }));
    return _el$;
  })();
}
function DateRangePicker(props) {
  const [local] = splitProps(props, ["start", "end", "onValueChange", "onErrorClear", "placeholder", "disabled", "min", "max", "label", "error", "helperText", "bare", "required", "optional", "dualMonth", "clearable", "size", "class", "id", "showTime", "timeFormat", "minuteStep"]);
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const contextSize = useComponentSize();
  const sc = () => inputSizeConfig[local.size ?? contextSize ?? "md"];
  const generatedId = createUniqueId();
  const inputId = () => local.id || `drp-${generatedId}`;
  const [open, setOpen] = createSignal(false);
  const [hover, setHover] = createSignal(null);
  const [pickingEnd, setPickingEnd] = createSignal(false);
  const [pendingStartHour, setPendingStartHour] = createSignal(0);
  const [pendingStartMinute, setPendingStartMinute] = createSignal(0);
  const [pendingEndHour, setPendingEndHour] = createSignal(23);
  const [pendingEndMinute, setPendingEndMinute] = createSignal(59);
  const is12h = () => local.timeFormat !== "24h";
  const displayStartHour12 = () => {
    const h = pendingStartHour();
    return h === 0 ? 12 : h > 12 ? h - 12 : h;
  };
  const displayStartAmPm = () => pendingStartHour() < 12 ? "AM" : "PM";
  const displayEndHour12 = () => {
    const h = pendingEndHour();
    return h === 0 ? 12 : h > 12 ? h - 12 : h;
  };
  const displayEndAmPm = () => pendingEndHour() < 12 ? "AM" : "PM";
  function toggleStartAmPm() {
    const h = pendingStartHour();
    handleStartTimeChange(h < 12 ? h + 12 : h - 12, pendingStartMinute());
  }
  function handleStartHour12Change(h12) {
    const isAm = pendingStartHour() < 12;
    handleStartTimeChange(isAm ? h12 === 12 ? 0 : h12 : h12 === 12 ? 12 : h12 + 12, pendingStartMinute());
  }
  function toggleEndAmPm() {
    const h = pendingEndHour();
    handleEndTimeChange(h < 12 ? h + 12 : h - 12, pendingEndMinute());
  }
  function handleEndHour12Change(h12) {
    const isAm = pendingEndHour() < 12;
    handleEndTimeChange(isAm ? h12 === 12 ? 0 : h12 : h12 === 12 ? 12 : h12 + 12, pendingEndMinute());
  }
  function handleStartTimeChange(h, m) {
    setPendingStartHour(h);
    setPendingStartMinute(m);
    const dateStr = local.start ? local.start.split("T")[0] : "";
    if (dateStr) local.onValueChange?.(`${dateStr}T${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`, local.end ?? "");
  }
  function handleEndTimeChange(h, m) {
    setPendingEndHour(h);
    setPendingEndMinute(m);
    const dateStr = local.end ? local.end.split("T")[0] : "";
    if (dateStr) local.onValueChange?.(local.start ?? "", `${dateStr}T${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
  }
  const startDate = () => parseDate2((local.start ?? "").split("T")[0]);
  const endDate = () => parseDate2((local.end ?? "").split("T")[0]);
  const minDate = () => parseDate2(local.min ?? "");
  const maxDate = () => parseDate2(local.max ?? "");
  const dual = () => local.dualMonth !== false;
  const clearable = () => local.clearable !== false;
  const initView = () => {
    const s = startDate();
    const mn = minDate();
    const base = s ?? mn ?? /* @__PURE__ */ new Date();
    return {
      year: base.getFullYear(),
      month: base.getMonth()
    };
  };
  const initViewRight = () => {
    const {
      year,
      month
    } = initView();
    const next = new Date(year, month + 1, 1);
    return {
      year: next.getFullYear(),
      month: next.getMonth()
    };
  };
  const [viewLeft, _setViewLeft] = createSignal(initView());
  const [viewRight, _setViewRight] = createSignal(initViewRight());
  const [viewModeLeft, setViewModeLeft] = createSignal("calendar");
  const [viewModeRight, setViewModeRight] = createSignal("calendar");
  function setViewLeft(v) {
    _setViewLeft(v);
    const r = viewRight();
    if (v.year > r.year || v.year === r.year && v.month >= r.month) {
      const next = new Date(v.year, v.month + 1, 1);
      _setViewRight({
        year: next.getFullYear(),
        month: next.getMonth()
      });
    }
  }
  function setViewRight(v) {
    _setViewRight(v);
    const l = viewLeft();
    if (v.year < l.year || v.year === l.year && v.month <= l.month) {
      const prev = new Date(v.year, v.month - 1, 1);
      _setViewLeft({
        year: prev.getFullYear(),
        month: prev.getMonth()
      });
    }
  }
  createEffect(on(open, (isOpen) => {
    if (isOpen) {
      setViewLeft(initView());
      _setViewRight(initViewRight());
      setViewModeLeft("calendar");
      setViewModeRight("calendar");
      if (local.showTime) {
        if (local.start?.includes("T")) {
          const [, t] = local.start.split("T");
          const [h, m] = t.split(":").map(Number);
          setPendingStartHour(h || 0);
          setPendingStartMinute(m || 0);
        } else {
          setPendingStartHour(0);
          setPendingStartMinute(0);
        }
        const maxMinute = Math.floor(59 / (local.minuteStep ?? 1)) * (local.minuteStep ?? 1);
        if (local.end?.includes("T")) {
          const [, t] = local.end.split("T");
          const [h, m] = t.split(":").map(Number);
          setPendingEndHour(h || 23);
          setPendingEndMinute(m || maxMinute);
        } else {
          setPendingEndHour(23);
          setPendingEndMinute(maxMinute);
        }
      }
    } else {
      setPickingEnd(false);
      setHover(null);
    }
  }, {
    defer: true
  }));
  function handleDayClick(d) {
    if (local.error && local.onErrorClear) local.onErrorClear();
    if (!pickingEnd()) {
      if (local.showTime) {
        const h = String(pendingStartHour()).padStart(2, "0");
        const m = String(pendingStartMinute()).padStart(2, "0");
        local.onValueChange?.(`${toISODate2(d)}T${h}:${m}`, "");
      } else {
        local.onValueChange?.(toISODate2(d), "");
      }
      setPickingEnd(true);
    } else {
      const s = startDate();
      if (s && d < s) return;
      if (local.showTime) {
        const sh = String(pendingStartHour()).padStart(2, "0");
        const sm = String(pendingStartMinute()).padStart(2, "0");
        const eh = String(pendingEndHour()).padStart(2, "0");
        const em = String(pendingEndMinute()).padStart(2, "0");
        const startStr = local.start ? local.start.split("T")[0] : toISODate2(d);
        local.onValueChange?.(`${startStr}T${sh}:${sm}`, `${toISODate2(d)}T${eh}:${em}`);
        setPickingEnd(false);
      } else {
        local.onValueChange?.(local.start ?? toISODate2(d), toISODate2(d));
        setPickingEnd(false);
        setOpen(false);
      }
    }
  }
  function clearRange() {
    local.onValueChange?.("", "");
    setPickingEnd(false);
  }
  function prevLeft() {
    const {
      year,
      month
    } = viewLeft();
    const d = new Date(year, month - 1, 1);
    setViewLeft({
      year: d.getFullYear(),
      month: d.getMonth()
    });
  }
  function nextLeft() {
    const {
      year,
      month
    } = viewLeft();
    const d = new Date(year, month + 1, 1);
    setViewLeft({
      year: d.getFullYear(),
      month: d.getMonth()
    });
  }
  function setLeftMonth(m) {
    setViewLeft({
      year: viewLeft().year,
      month: m
    });
    setViewModeLeft("calendar");
  }
  function setLeftYear(y) {
    setViewLeft({
      year: y,
      month: viewLeft().month
    });
    setViewModeLeft("calendar");
  }
  function prevRight() {
    const {
      year,
      month
    } = viewRight();
    const d = new Date(year, month - 1, 1);
    setViewRight({
      year: d.getFullYear(),
      month: d.getMonth()
    });
  }
  function nextRight() {
    const {
      year,
      month
    } = viewRight();
    const d = new Date(year, month + 1, 1);
    setViewRight({
      year: d.getFullYear(),
      month: d.getMonth()
    });
  }
  function setRightMonth(m) {
    setViewRight({
      year: viewRight().year,
      month: m
    });
    setViewModeRight("calendar");
  }
  function setRightYear(y) {
    setViewRight({
      year: y,
      month: viewRight().month
    });
    setViewModeRight("calendar");
  }
  function prevMonth() {
    const {
      year,
      month
    } = viewLeft();
    const d = new Date(year, month - 1, 1);
    _setViewLeft({
      year: d.getFullYear(),
      month: d.getMonth()
    });
  }
  function nextMonth() {
    const {
      year,
      month
    } = viewLeft();
    const d = new Date(year, month + 1, 1);
    _setViewLeft({
      year: d.getFullYear(),
      month: d.getMonth()
    });
  }
  const isMonthDisabledFor = (viewYear, m) => {
    const mn = minDate();
    const mx = maxDate();
    if (mn && new Date(viewYear, m + 1, 0).getTime() < mn.getTime()) return true;
    if (mx && new Date(viewYear, m, 1).getTime() > mx.getTime()) return true;
    return false;
  };
  const yearsListFor = (viewYear) => {
    const minY = minDate()?.getFullYear() ?? viewYear - 20;
    const maxY = maxDate()?.getFullYear() ?? viewYear + 5;
    return Array.from({
      length: maxY - minY + 1
    }, (_, i) => minY + i);
  };
  const formatOne = (raw) => {
    if (!raw) return "";
    if (local.showTime && raw.includes("T")) {
      const [datePart, timePart] = raw.split("T");
      const d = parseDate2(datePart);
      if (!d) return "";
      const [h, m] = timePart.split(":").map(Number);
      const dateStr = d.toLocaleDateString(void 0, {
        month: "short",
        day: "numeric",
        year: "numeric"
      });
      if (local.timeFormat === "24h") {
        return `${dateStr} ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
      }
      const hour12 = h % 12 || 12;
      const ampm = h < 12 ? "AM" : "PM";
      return `${dateStr} ${hour12}:${String(m).padStart(2, "0")} ${ampm}`;
    }
    return formatDisplay2(raw.split("T")[0]);
  };
  const displayValue = () => {
    const s = formatOne(local.start ?? "");
    const e = formatOne(local.end ?? "");
    if (s && e) return `${s} \u2013 ${e}`;
    if (s) return `${s} \u2013 \u2026`;
    return "";
  };
  const TimeRow = (p) => (() => {
    var _el$8 = _tmpl$621(), _el$9 = _el$8.firstChild, _el$0 = _el$9.nextSibling, _el$1 = _el$0.firstChild;
    insert(_el$9, () => p.label);
    insert(_el$0, createComponent(Show, {
      get when() {
        return is12h();
      },
      get fallback() {
        return createComponent(TimeSelect, {
          get value() {
            return p.hour();
          },
          get options() {
            return Array.from({
              length: 24
            }, (_, i) => i);
          },
          get onChange() {
            return p.onHour24;
          }
        });
      },
      get children() {
        return createComponent(TimeSelect, {
          get value() {
            return p.hour12();
          },
          get options() {
            return Array.from({
              length: 12
            }, (_, i) => i + 1);
          },
          get onChange() {
            return p.onHour12;
          }
        });
      }
    }), _el$1);
    insert(_el$0, createComponent(TimeSelect, {
      get value() {
        return p.minute();
      },
      get options() {
        return Array.from({
          length: Math.ceil(60 / (local.minuteStep ?? 1))
        }, (_, i) => i * (local.minuteStep ?? 1));
      },
      get onChange() {
        return p.onMinute;
      }
    }), null);
    insert(_el$0, createComponent(Show, {
      get when() {
        return is12h();
      },
      get children() {
        var _el$10 = _tmpl$522();
        addEventListener(_el$10, "click", p.onToggleAmPm, true);
        insert(_el$10, () => p.ampm());
        return _el$10;
      }
    }), null);
    return _el$8;
  })();
  const hasError = () => !!local.error;
  const msgId = () => local.error || local.helperText ? `${inputId()}-msg` : void 0;
  const ColumnPicker = (colProps) => [createComponent(Show, {
    get when() {
      return colProps.viewMode === "months";
    },
    get children() {
      var _el$11 = _tmpl$718();
      insert(_el$11, createComponent(For, {
        each: MONTH_NAMES2,
        children: (name, mi) => (() => {
          var _el$13 = _tmpl$913();
          _el$13.$$click = () => colProps.onSelectMonth(mi());
          insert(_el$13, (() => {
            var _c$3 = memo(() => !!zh());
            return () => _c$3() ? ZH_MONTH_NAMES2[mi()] : name.slice(0, 3);
          })());
          effect((_p$) => {
            var _v$4 = isMonthDisabledFor(colProps.viewYear, mi()), _v$5 = cn("rounded-lg py-2 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500/50", isMonthDisabledFor(colProps.viewYear, mi()) ? "opacity-30" : mi() === colProps.viewMonth ? "bg-primary-500 text-white" : "text-ink-700 hover:bg-surface-overlay");
            _v$4 !== _p$.e && (_el$13.disabled = _p$.e = _v$4);
            _v$5 !== _p$.t && className(_el$13, _p$.t = _v$5);
            return _p$;
          }, {
            e: void 0,
            t: void 0
          });
          return _el$13;
        })()
      }));
      return _el$11;
    }
  }), createComponent(Show, {
    get when() {
      return colProps.viewMode === "years";
    },
    get children() {
      var _el$12 = _tmpl$817();
      insert(_el$12, createComponent(For, {
        get each() {
          return yearsListFor(colProps.viewYear);
        },
        children: (y) => (() => {
          var _el$14 = _tmpl$913();
          _el$14.$$click = () => colProps.onSelectYear(y);
          insert(_el$14, y);
          effect(() => className(_el$14, cn("rounded-lg py-2 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500/50", y === colProps.viewYear ? "bg-primary-500 text-white" : "text-ink-700 hover:bg-surface-overlay")));
          return _el$14;
        })()
      }));
      return _el$12;
    }
  })];
  return (() => {
    var _el$15 = _tmpl$194();
    insert(_el$15, createComponent(Show, {
      get when() {
        return memo(() => !!!local.bare)() && local.label;
      },
      get children() {
        var _el$16 = _tmpl$126(), _el$17 = _el$16.firstChild;
        insert(_el$17, () => local.label, null);
        insert(_el$17, (() => {
          var _c$4 = memo(() => !!local.required);
          return () => _c$4() && _tmpl$204();
        })(), null);
        insert(_el$16, createComponent(Show, {
          get when() {
            return memo(() => !!!local.required)() && local.optional;
          },
          get children() {
            var _el$18 = _tmpl$06();
            insert(_el$18, () => zh() ? "\u9009\u586B" : "optional");
            return _el$18;
          }
        }), null);
        effect((_p$) => {
          var _v$6 = inputId(), _v$7 = cn("block text-sm font-medium", hasError() ? "text-danger-600 dark:text-danger-400" : "text-ink-700");
          _v$6 !== _p$.e && setAttribute(_el$17, "for", _p$.e = _v$6);
          _v$7 !== _p$.t && className(_el$17, _p$.t = _v$7);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        return _el$16;
      }
    }), null);
    insert(_el$15, createComponent(Popover, {
      get open() {
        return open();
      },
      onOpenChange: (next) => {
        setOpen(next);
      },
      gutter: 8,
      get children() {
        return [(() => {
          var _el$19 = _tmpl$127();
          insert(_el$19, createComponent(Popover.Trigger, {
            as: "button",
            type: "button",
            get id() {
              return inputId();
            },
            get disabled() {
              return local.disabled;
            },
            get ["aria-describedby"]() {
              return msgId();
            },
            get ["aria-invalid"]() {
              return hasError() ? "true" : void 0;
            },
            get ["class"]() {
              return cn("inline-flex w-full items-center gap-2 rounded-lg border transition-colors", sc().h, sc().py, sc().pl, sc().text, sc().pr, "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500", hasError() ? "border-danger-500 bg-surface-raised text-ink-900 hover:border-danger-600" : "border-surface-border bg-surface-raised text-ink-900 hover:border-ink-400", local.disabled && "opacity-50", clearable() && (local.start || local.end) && !local.disabled && "pr-8");
            },
            get children() {
              return [memo(() => icons.calendar({
                class: "h-4 w-4 shrink-0 text-ink-400",
                "aria-hidden": "true"
              })), (() => {
                var _el$20 = _tmpl$1012();
                insert(_el$20, () => displayValue() || (local.placeholder ?? (zh() ? "\u9009\u62E9\u65E5\u671F\u8303\u56F4" : "Pick a date range")));
                effect(() => className(_el$20, cn("truncate", displayValue() ? "text-ink-900" : "text-ink-400")));
                return _el$20;
              })()];
            }
          }), null);
          insert(_el$19, createComponent(Show, {
            get when() {
              return memo(() => !!(clearable() && (local.start || local.end)))() && !local.disabled;
            },
            get children() {
              var _el$21 = _tmpl$1111();
              _el$21.$$click = (e) => {
                e.stopPropagation();
                clearRange();
              };
              insert(_el$21, () => icons.close({
                class: "h-3.5 w-3.5",
                "aria-hidden": "true"
              }));
              effect(() => setAttribute(_el$21, "aria-label", zh() ? "\u6E05\u9664\u65E5\u671F\u8303\u56F4" : "Clear date range"));
              return _el$21;
            }
          }), null);
          return _el$19;
        })(), createComponent(Popover.Portal, {
          get children() {
            return createComponent(Popover.Content, {
              "data-kb-top-layer": "",
              get ["class"]() {
                return cn("z-[80] rounded-xl border border-surface-border bg-surface-raised shadow-xl", "origin-top data-[expanded]:animate-in data-[expanded]:fade-in-0 data-[expanded]:zoom-in-95", "data-[closed]:animate-out data-[closed]:fade-out-0 data-[closed]:zoom-out-95");
              },
              get children() {
                var _el$22 = _tmpl$174(), _el$45 = _el$22.firstChild, _el$46 = _el$45.firstChild, _el$47 = _el$46.firstChild, _el$48 = _el$47.nextSibling, _el$50 = _el$48.firstChild;
                insert(_el$22, createComponent(Show, {
                  get when() {
                    return dual();
                  },
                  get children() {
                    var _el$23 = _tmpl$135(), _el$24 = _el$23.firstChild, _el$25 = _el$24.firstChild, _el$26 = _el$25.firstChild, _el$27 = _el$26.nextSibling, _el$28 = _el$27.firstChild, _el$29 = _el$28.nextSibling, _el$30 = _el$27.nextSibling, _el$31 = _el$24.nextSibling, _el$32 = _el$31.nextSibling, _el$33 = _el$32.firstChild, _el$34 = _el$33.firstChild, _el$35 = _el$34.nextSibling, _el$36 = _el$35.firstChild, _el$37 = _el$36.nextSibling, _el$38 = _el$35.nextSibling;
                    _el$26.$$click = prevLeft;
                    insert(_el$26, () => icons.chevronLeft({
                      class: "h-4 w-4",
                      "aria-hidden": "true"
                    }));
                    _el$28.$$click = () => setViewModeLeft(viewModeLeft() === "months" ? "calendar" : "months");
                    insert(_el$28, (() => {
                      var _c$5 = memo(() => !!zh());
                      return () => _c$5() ? ZH_MONTH_NAMES2[viewLeft().month] : MONTH_NAMES2[viewLeft().month];
                    })());
                    _el$29.$$click = () => setViewModeLeft(viewModeLeft() === "years" ? "calendar" : "years");
                    insert(_el$29, () => viewLeft().year);
                    _el$30.$$click = nextLeft;
                    insert(_el$30, () => icons.chevronRight({
                      class: "h-4 w-4",
                      "aria-hidden": "true"
                    }));
                    insert(_el$24, createComponent(Show, {
                      get when() {
                        return viewModeLeft() === "calendar";
                      },
                      get fallback() {
                        return createComponent(ColumnPicker, {
                          get viewYear() {
                            return viewLeft().year;
                          },
                          get viewMonth() {
                            return viewLeft().month;
                          },
                          get viewMode() {
                            return viewModeLeft();
                          },
                          onSelectMonth: setLeftMonth,
                          onSelectYear: setLeftYear
                        });
                      },
                      get children() {
                        return createComponent(MonthGrid, {
                          get year() {
                            return viewLeft().year;
                          },
                          get month() {
                            return viewLeft().month;
                          },
                          get start() {
                            return startDate();
                          },
                          get end() {
                            return endDate();
                          },
                          get hover() {
                            return hover();
                          },
                          get min() {
                            return minDate();
                          },
                          get max() {
                            return maxDate();
                          },
                          get selectableFrom() {
                            return memo(() => !!pickingEnd())() ? startDate() : null;
                          },
                          onDayClick: handleDayClick,
                          onDayHover: setHover
                        });
                      }
                    }), null);
                    insert(_el$24, createComponent(Show, {
                      get when() {
                        return local.showTime;
                      },
                      get children() {
                        return createComponent(TimeRow, {
                          get label() {
                            return zh() ? "\u5F00\u59CB" : "Start";
                          },
                          hour: pendingStartHour,
                          hour12: displayStartHour12,
                          ampm: displayStartAmPm,
                          minute: pendingStartMinute,
                          onHour24: (h) => handleStartTimeChange(h, pendingStartMinute()),
                          onHour12: handleStartHour12Change,
                          onMinute: (m) => handleStartTimeChange(pendingStartHour(), m),
                          onToggleAmPm: toggleStartAmPm
                        });
                      }
                    }), null);
                    _el$34.$$click = prevRight;
                    insert(_el$34, () => icons.chevronLeft({
                      class: "h-4 w-4",
                      "aria-hidden": "true"
                    }));
                    _el$36.$$click = () => setViewModeRight(viewModeRight() === "months" ? "calendar" : "months");
                    insert(_el$36, (() => {
                      var _c$6 = memo(() => !!zh());
                      return () => _c$6() ? ZH_MONTH_NAMES2[viewRight().month] : MONTH_NAMES2[viewRight().month];
                    })());
                    _el$37.$$click = () => setViewModeRight(viewModeRight() === "years" ? "calendar" : "years");
                    insert(_el$37, () => viewRight().year);
                    _el$38.$$click = nextRight;
                    insert(_el$38, () => icons.chevronRight({
                      class: "h-4 w-4",
                      "aria-hidden": "true"
                    }));
                    insert(_el$32, createComponent(Show, {
                      get when() {
                        return viewModeRight() === "calendar";
                      },
                      get fallback() {
                        return createComponent(ColumnPicker, {
                          get viewYear() {
                            return viewRight().year;
                          },
                          get viewMonth() {
                            return viewRight().month;
                          },
                          get viewMode() {
                            return viewModeRight();
                          },
                          onSelectMonth: setRightMonth,
                          onSelectYear: setRightYear
                        });
                      },
                      get children() {
                        return createComponent(MonthGrid, {
                          get year() {
                            return viewRight().year;
                          },
                          get month() {
                            return viewRight().month;
                          },
                          get start() {
                            return startDate();
                          },
                          get end() {
                            return endDate();
                          },
                          get hover() {
                            return hover();
                          },
                          get min() {
                            return minDate();
                          },
                          get max() {
                            return maxDate();
                          },
                          get selectableFrom() {
                            return memo(() => !!pickingEnd())() ? startDate() : null;
                          },
                          onDayClick: handleDayClick,
                          onDayHover: setHover
                        });
                      }
                    }), null);
                    insert(_el$32, createComponent(Show, {
                      get when() {
                        return local.showTime;
                      },
                      get children() {
                        return createComponent(TimeRow, {
                          get label() {
                            return zh() ? "\u7ED3\u675F" : "End";
                          },
                          hour: pendingEndHour,
                          hour12: displayEndHour12,
                          ampm: displayEndAmPm,
                          minute: pendingEndMinute,
                          onHour24: (h) => handleEndTimeChange(h, pendingEndMinute()),
                          onHour12: handleEndHour12Change,
                          onMinute: (m) => handleEndTimeChange(pendingEndHour(), m),
                          onToggleAmPm: toggleEndAmPm
                        });
                      }
                    }), null);
                    effect((_p$) => {
                      var _v$8 = zh() ? "\u4E0A\u4E2A\u6708" : "Previous month", _v$9 = zh() ? "\u4E0B\u4E2A\u6708" : "Next month", _v$0 = zh() ? "\u4E0A\u4E2A\u6708" : "Previous month", _v$1 = zh() ? "\u4E0B\u4E2A\u6708" : "Next month";
                      _v$8 !== _p$.e && setAttribute(_el$26, "aria-label", _p$.e = _v$8);
                      _v$9 !== _p$.t && setAttribute(_el$30, "aria-label", _p$.t = _v$9);
                      _v$0 !== _p$.a && setAttribute(_el$34, "aria-label", _p$.a = _v$0);
                      _v$1 !== _p$.o && setAttribute(_el$38, "aria-label", _p$.o = _v$1);
                      return _p$;
                    }, {
                      e: void 0,
                      t: void 0,
                      a: void 0,
                      o: void 0
                    });
                    return _el$23;
                  }
                }), _el$45);
                insert(_el$22, createComponent(Show, {
                  get when() {
                    return !dual();
                  },
                  get children() {
                    return [(() => {
                      var _el$39 = _tmpl$154(), _el$41 = _el$39.firstChild, _el$42 = _el$41.firstChild, _el$43 = _el$42.nextSibling;
                      insert(_el$39, createComponent(Show, {
                        get when() {
                          return viewModeLeft() !== "calendar";
                        },
                        get fallback() {
                          return (() => {
                            var _el$53 = _tmpl$144();
                            _el$53.$$click = prevMonth;
                            insert(_el$53, () => icons.chevronLeft({
                              class: "h-4 w-4",
                              "aria-hidden": "true"
                            }));
                            effect(() => setAttribute(_el$53, "aria-label", zh() ? "\u4E0A\u4E2A\u6708" : "Previous month"));
                            return _el$53;
                          })();
                        },
                        get children() {
                          var _el$40 = _tmpl$144();
                          _el$40.$$click = () => setViewModeLeft("calendar");
                          insert(_el$40, () => icons.chevronLeft({
                            class: "h-4 w-4",
                            "aria-hidden": "true"
                          }));
                          effect(() => setAttribute(_el$40, "aria-label", zh() ? "\u8FD4\u56DE\u65E5\u5386" : "Back to calendar"));
                          return _el$40;
                        }
                      }), _el$41);
                      _el$42.$$click = () => setViewModeLeft(viewModeLeft() === "months" ? "calendar" : "months");
                      insert(_el$42, (() => {
                        var _c$7 = memo(() => !!zh());
                        return () => _c$7() ? ZH_MONTH_NAMES2[viewLeft().month] : MONTH_NAMES2[viewLeft().month];
                      })());
                      _el$43.$$click = () => setViewModeLeft(viewModeLeft() === "years" ? "calendar" : "years");
                      insert(_el$43, () => viewLeft().year);
                      insert(_el$39, createComponent(Show, {
                        get when() {
                          return viewModeLeft() === "calendar";
                        },
                        get fallback() {
                          return _tmpl$2112();
                        },
                        get children() {
                          var _el$44 = _tmpl$144();
                          _el$44.$$click = nextMonth;
                          insert(_el$44, () => icons.chevronRight({
                            class: "h-4 w-4",
                            "aria-hidden": "true"
                          }));
                          effect(() => setAttribute(_el$44, "aria-label", zh() ? "\u4E0B\u4E2A\u6708" : "Next month"));
                          return _el$44;
                        }
                      }), null);
                      return _el$39;
                    })(), createComponent(Show, {
                      get when() {
                        return viewModeLeft() === "calendar";
                      },
                      get fallback() {
                        return createComponent(ColumnPicker, {
                          get viewYear() {
                            return viewLeft().year;
                          },
                          get viewMonth() {
                            return viewLeft().month;
                          },
                          get viewMode() {
                            return viewModeLeft();
                          },
                          onSelectMonth: (m) => {
                            _setViewLeft({
                              year: viewLeft().year,
                              month: m
                            });
                            setViewModeLeft("calendar");
                          },
                          onSelectYear: (y) => {
                            _setViewLeft({
                              year: y,
                              month: viewLeft().month
                            });
                            setViewModeLeft("calendar");
                          }
                        });
                      },
                      get children() {
                        return createComponent(MonthGrid, {
                          get year() {
                            return viewLeft().year;
                          },
                          get month() {
                            return viewLeft().month;
                          },
                          get start() {
                            return startDate();
                          },
                          get end() {
                            return endDate();
                          },
                          get hover() {
                            return hover();
                          },
                          get min() {
                            return minDate();
                          },
                          get max() {
                            return maxDate();
                          },
                          get selectableFrom() {
                            return memo(() => !!pickingEnd())() ? startDate() : null;
                          },
                          onDayClick: handleDayClick,
                          onDayHover: setHover
                        });
                      }
                    }), createComponent(Show, {
                      get when() {
                        return local.showTime;
                      },
                      get children() {
                        return [createComponent(TimeRow, {
                          get label() {
                            return zh() ? "\u5F00\u59CB" : "Start";
                          },
                          hour: pendingStartHour,
                          hour12: displayStartHour12,
                          ampm: displayStartAmPm,
                          minute: pendingStartMinute,
                          onHour24: (h) => handleStartTimeChange(h, pendingStartMinute()),
                          onHour12: handleStartHour12Change,
                          onMinute: (m) => handleStartTimeChange(pendingStartHour(), m),
                          onToggleAmPm: toggleStartAmPm
                        }), createComponent(TimeRow, {
                          get label() {
                            return zh() ? "\u7ED3\u675F" : "End";
                          },
                          hour: pendingEndHour,
                          hour12: displayEndHour12,
                          ampm: displayEndAmPm,
                          minute: pendingEndMinute,
                          onHour24: (h) => handleEndTimeChange(h, pendingEndMinute()),
                          onHour12: handleEndHour12Change,
                          onMinute: (m) => handleEndTimeChange(pendingEndHour(), m),
                          onToggleAmPm: toggleEndAmPm
                        })];
                      }
                    })];
                  }
                }), _el$45);
                insert(_el$47, (() => {
                  var _c$8 = memo(() => !!pickingEnd());
                  return () => _c$8() ? zh() ? "\u73B0\u5728\u9009\u62E9\u7ED3\u675F\u65E5\u671F" : "Now select an end date" : memo(() => !!(local.start && local.end))() ? displayValue() : zh() ? "\u9009\u62E9\u5F00\u59CB\u65E5\u671F" : "Select a start date";
                })());
                insert(_el$48, createComponent(Show, {
                  get when() {
                    return memo(() => !!clearable())() && (local.start || local.end);
                  },
                  get children() {
                    var _el$49 = _tmpl$164();
                    _el$49.$$click = clearRange;
                    insert(_el$49, () => zh() ? "\u6E05\u9664" : "Clear");
                    return _el$49;
                  }
                }), _el$50);
                _el$50.$$click = () => setOpen(false);
                insert(_el$50, () => zh() ? "\u5B8C\u6210" : "Done");
                effect(() => className(_el$22, cn("p-3", dual() ? "w-[596px]" : "w-[268px]")));
                return _el$22;
              }
            });
          }
        })];
      }
    }), null);
    insert(_el$15, createComponent(Show, {
      get when() {
        return local.error || local.helperText;
      },
      get children() {
        var _el$51 = _tmpl$184();
        insert(_el$51, () => local.error ?? local.helperText);
        effect((_p$) => {
          var _v$10 = msgId(), _v$11 = cn("mt-1.5 text-xs", hasError() ? "text-danger-600 dark:text-danger-400" : "text-ink-500");
          _v$10 !== _p$.e && setAttribute(_el$51, "id", _p$.e = _v$10);
          _v$11 !== _p$.t && className(_el$51, _p$.t = _v$11);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        return _el$51;
      }
    }), null);
    effect(() => className(_el$15, cn("w-full", local.class)));
    return _el$15;
  })();
}
delegateEvents(["click"]);
var _tmpl$128 = /* @__PURE__ */ template(`<span class="text-xs text-ink-400">`);
var _tmpl$230 = /* @__PURE__ */ template(`<div class="mb-2 flex items-center justify-between"><label>`);
var _tmpl$327 = /* @__PURE__ */ template(`<span>`);
var _tmpl$426 = /* @__PURE__ */ template(`<button type=button class="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-ink-400 hover:text-ink-700 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$523 = /* @__PURE__ */ template(`<div class=relative>`);
var _tmpl$622 = /* @__PURE__ */ template(`<button type=button class="rounded-md border border-surface-border bg-surface-raised px-2 py-1 text-xs font-medium text-ink-700 hover:bg-surface-overlay transition-colors min-w-[2.5rem] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500/50">`);
var _tmpl$719 = /* @__PURE__ */ template(`<button type=button class="rounded-md px-2 py-1 text-xs text-ink-500 hover:bg-surface-overlay hover:text-ink-700 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$818 = /* @__PURE__ */ template(`<div class="w-[220px] p-4"><div class="flex items-center justify-center gap-2"><span class="text-sm font-semibold text-ink-400">:</span></div><div class="mt-3 flex items-center justify-between border-t border-surface-border pt-3"><div class="text-xs text-ink-400"></div><div class="flex gap-2"><button type=button class="rounded-md px-2 py-1 text-xs font-medium text-primary-600 hover:bg-primary-50 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$914 = /* @__PURE__ */ template(`<p>`);
var _tmpl$07 = /* @__PURE__ */ template(`<div>`);
var _tmpl$129 = /* @__PURE__ */ template(`<span class="text-danger-500 ml-0.5"aria-hidden=true>*`);
function TimePicker(props) {
  const [local] = splitProps(props, ["value", "onValueChange", "onErrorClear", "placeholder", "disabled", "label", "error", "helperText", "bare", "required", "optional", "size", "class", "id", "timeFormat", "minuteStep"]);
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const contextSize = useComponentSize();
  const sc = () => inputSizeConfig[local.size ?? contextSize ?? "md"];
  const generatedId = createUniqueId();
  const inputId = () => local.id || `timepicker-${generatedId}`;
  const [open, setOpen] = createSignal(false);
  const is12h = () => local.timeFormat !== "24h";
  const step = () => local.minuteStep ?? 1;
  const parseValue = () => {
    if (!local.value) return null;
    const [h, m] = local.value.split(":").map(Number);
    if (isNaN(h) || isNaN(m)) return null;
    return {
      h,
      m
    };
  };
  const [pendingHour, setPendingHour] = createSignal(0);
  const [pendingMinute, setPendingMinute] = createSignal(0);
  const displayHour12 = () => {
    const h = pendingHour();
    return h === 0 ? 12 : h > 12 ? h - 12 : h;
  };
  const displayAmPm = () => pendingHour() < 12 ? "AM" : "PM";
  function toggleAmPm() {
    const h = pendingHour();
    const next = h < 12 ? h + 12 : h - 12;
    commit(next, pendingMinute());
  }
  function handleHour12Change(h12) {
    const isAm = pendingHour() < 12;
    const next24 = isAm ? h12 === 12 ? 0 : h12 : h12 === 12 ? 12 : h12 + 12;
    commit(next24, pendingMinute());
  }
  function commit(h, m) {
    setPendingHour(h);
    setPendingMinute(m);
    if (local.error && local.onErrorClear) local.onErrorClear();
    local.onValueChange?.(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
  }
  function clearValue() {
    if (local.error && local.onErrorClear) local.onErrorClear();
    local.onValueChange?.("");
  }
  const displayValue = () => {
    const parsed = parseValue();
    if (!parsed) return "";
    const {
      h,
      m
    } = parsed;
    const mm = String(m).padStart(2, "0");
    if (local.timeFormat === "24h") return `${String(h).padStart(2, "0")}:${mm}`;
    const hour12 = h % 12 || 12;
    const ampm = h < 12 ? "AM" : "PM";
    return `${hour12}:${mm} ${ampm}`;
  };
  function onOpenChange(next) {
    if (next) {
      const parsed = parseValue();
      if (parsed) {
        setPendingHour(parsed.h);
        setPendingMinute(parsed.m);
      } else {
        setPendingHour(0);
        setPendingMinute(0);
      }
    }
    setOpen(next);
  }
  const hasError = () => !!local.error;
  const msgId = () => local.error || local.helperText ? `${inputId()}-msg` : void 0;
  return (() => {
    var _el$ = _tmpl$07();
    insert(_el$, createComponent(Show, {
      get when() {
        return memo(() => !!!local.bare)() && local.label;
      },
      get children() {
        var _el$2 = _tmpl$230(), _el$3 = _el$2.firstChild;
        insert(_el$3, () => local.label, null);
        insert(_el$3, (() => {
          var _c$ = memo(() => !!local.required);
          return () => _c$() && _tmpl$129();
        })(), null);
        insert(_el$2, createComponent(Show, {
          get when() {
            return memo(() => !!!local.required)() && local.optional;
          },
          get children() {
            var _el$4 = _tmpl$128();
            insert(_el$4, () => zh() ? "\u9009\u586B" : "optional");
            return _el$4;
          }
        }), null);
        effect((_p$) => {
          var _v$ = inputId(), _v$2 = cn("block text-sm font-medium", hasError() ? "text-danger-600 dark:text-danger-400" : "text-ink-700");
          _v$ !== _p$.e && setAttribute(_el$3, "for", _p$.e = _v$);
          _v$2 !== _p$.t && className(_el$3, _p$.t = _v$2);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        return _el$2;
      }
    }), null);
    insert(_el$, createComponent(Popover, {
      get open() {
        return open();
      },
      onOpenChange,
      gutter: 8,
      get children() {
        return [(() => {
          var _el$5 = _tmpl$523();
          insert(_el$5, createComponent(Popover.Trigger, {
            as: "button",
            type: "button",
            get id() {
              return inputId();
            },
            get disabled() {
              return local.disabled;
            },
            get ["aria-describedby"]() {
              return msgId();
            },
            get ["aria-invalid"]() {
              return hasError() ? "true" : void 0;
            },
            get ["class"]() {
              return cn("inline-flex w-full items-center gap-2 rounded-lg border transition-colors", sc().h, sc().py, sc().pl, sc().text, displayValue() && !local.disabled ? "pr-8" : sc().pr, hasError() ? "border-danger-500 bg-surface-raised text-ink-900 hover:border-danger-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-danger-500 focus-visible:border-transparent" : "border-surface-border bg-surface-raised text-ink-900 hover:border-ink-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500 focus-visible:border-transparent", local.disabled && "opacity-50");
            },
            get children() {
              return [memo(() => icons.clock({
                class: "h-4 w-4 shrink-0 text-ink-400",
                "aria-hidden": "true"
              })), (() => {
                var _el$6 = _tmpl$327();
                insert(_el$6, () => displayValue() || (local.placeholder ?? (zh() ? "\u9009\u62E9\u65F6\u95F4" : "Select time")));
                effect(() => className(_el$6, cn("truncate", displayValue() ? "text-ink-900" : "text-ink-400")));
                return _el$6;
              })()];
            }
          }), null);
          insert(_el$5, createComponent(Show, {
            get when() {
              return memo(() => !!displayValue())() && !local.disabled;
            },
            get children() {
              var _el$7 = _tmpl$426();
              _el$7.$$click = (e) => {
                e.stopPropagation();
                clearValue();
              };
              insert(_el$7, () => icons.close({
                class: "h-3.5 w-3.5",
                "aria-hidden": "true"
              }));
              effect(() => setAttribute(_el$7, "aria-label", zh() ? "\u6E05\u9664\u65F6\u95F4" : "Clear time"));
              return _el$7;
            }
          }), null);
          return _el$5;
        })(), createComponent(Popover.Portal, {
          get children() {
            return createComponent(Popover.Content, {
              "data-kb-top-layer": "",
              role: "dialog",
              get ["aria-label"]() {
                return zh() ? "\u9009\u62E9\u65F6\u95F4" : "Choose time";
              },
              get ["class"]() {
                return cn("z-[80] rounded-xl border border-surface-border bg-surface-raised shadow-xl outline-none", "origin-top data-[expanded]:animate-in data-[expanded]:fade-in-0 data-[expanded]:zoom-in-95", "data-[closed]:animate-out data-[closed]:fade-out-0 data-[closed]:zoom-out-95");
              },
              get children() {
                var _el$8 = _tmpl$818(), _el$9 = _el$8.firstChild, _el$0 = _el$9.firstChild, _el$10 = _el$9.nextSibling, _el$11 = _el$10.firstChild, _el$12 = _el$11.nextSibling, _el$14 = _el$12.firstChild;
                insert(_el$9, createComponent(Show, {
                  get when() {
                    return is12h();
                  },
                  get fallback() {
                    return createComponent(TimeSelect, {
                      get value() {
                        return pendingHour();
                      },
                      get options() {
                        return Array.from({
                          length: 24
                        }, (_, i) => i);
                      },
                      onChange: (v) => commit(v, pendingMinute())
                    });
                  },
                  get children() {
                    return createComponent(TimeSelect, {
                      get value() {
                        return displayHour12();
                      },
                      get options() {
                        return Array.from({
                          length: 12
                        }, (_, i) => i + 1);
                      },
                      onChange: handleHour12Change
                    });
                  }
                }), _el$0);
                insert(_el$9, createComponent(TimeSelect, {
                  get value() {
                    return pendingMinute();
                  },
                  get options() {
                    return Array.from({
                      length: Math.ceil(60 / step())
                    }, (_, i) => i * step());
                  },
                  onChange: (v) => commit(pendingHour(), v)
                }), null);
                insert(_el$9, createComponent(Show, {
                  get when() {
                    return is12h();
                  },
                  get children() {
                    var _el$1 = _tmpl$622();
                    _el$1.$$click = toggleAmPm;
                    insert(_el$1, displayAmPm);
                    return _el$1;
                  }
                }), null);
                insert(_el$11, () => displayValue() || (zh() ? "\u672A\u9009\u62E9\u65F6\u95F4" : "No time selected"));
                insert(_el$12, createComponent(Show, {
                  get when() {
                    return displayValue();
                  },
                  get children() {
                    var _el$13 = _tmpl$719();
                    _el$13.$$click = () => {
                      clearValue();
                      setOpen(false);
                    };
                    insert(_el$13, () => zh() ? "\u6E05\u9664" : "Clear");
                    return _el$13;
                  }
                }), _el$14);
                _el$14.$$click = () => setOpen(false);
                insert(_el$14, () => zh() ? "\u5B8C\u6210" : "Done");
                return _el$8;
              }
            });
          }
        })];
      }
    }), null);
    insert(_el$, createComponent(Show, {
      get when() {
        return local.error || local.helperText;
      },
      get children() {
        var _el$15 = _tmpl$914();
        insert(_el$15, () => local.error ?? local.helperText);
        effect((_p$) => {
          var _v$3 = msgId(), _v$4 = cn("mt-1.5 text-xs", hasError() ? "text-danger-600 dark:text-danger-400" : "text-ink-500");
          _v$3 !== _p$.e && setAttribute(_el$15, "id", _p$.e = _v$3);
          _v$4 !== _p$.t && className(_el$15, _p$.t = _v$4);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        return _el$15;
      }
    }), null);
    effect(() => className(_el$, cn("w-full", local.class)));
    return _el$;
  })();
}
delegateEvents(["click"]);
var _tmpl$130 = /* @__PURE__ */ template(`<div class="flex items-center gap-2 rounded-lg border border-surface-border bg-surface-raised px-3 py-3 text-sm shadow-xl select-none text-ink-700"style=position:fixed;top:0;left:0;pointer-events:none;z-index:50;will-change:transform><span class=truncate>`);
var _tmpl$231 = /* @__PURE__ */ template(`<div class="min-w-[140px] flex-1">`);
var _tmpl$328 = /* @__PURE__ */ template(`<div class="flex items-center gap-2 rounded-lg border border-surface-border bg-surface-raised p-3"><button type=button></button><div class="flex min-w-0 flex-1 flex-wrap items-end gap-2"><div class="min-w-[140px] flex-1"></div><div class="min-w-[140px] flex-1"></div></div><button type=button class="mb-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-ink-400 hover:bg-surface-overlay hover:text-ink-700">`);
var _tmpl$427 = /* @__PURE__ */ template(`<div>`);
var _tmpl$524 = /* @__PURE__ */ template(`<svg xmlns=http://www.w3.org/2000/svg viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"></path><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"></path><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65">`);
var _tmpl$623 = /* @__PURE__ */ template(`<div class="flex items-center gap-1 mb-1"><button type=button></button><span class="flex-1 text-xs font-medium text-ink-500 uppercase tracking-wide"></span><button type=button class="inline-flex h-6 w-6 items-center justify-center rounded text-ink-400 hover:bg-surface-overlay hover:text-ink-700">`);
var _tmpl$720 = /* @__PURE__ */ template(`<div class="flex items-center gap-2"><span class="text-sm text-ink-500"></span><button type=button class="inline-flex items-center gap-1.5 rounded-lg border border-surface-border bg-surface-raised px-3 py-1.5 text-sm font-medium text-ink-700 hover:bg-surface-overlay"></button><span class="text-sm text-ink-500">`);
var _tmpl$819 = /* @__PURE__ */ template(`<div class="flex items-center gap-2 pt-1">`);
var _tmpl$915 = /* @__PURE__ */ template(`<div><div data-sortable-container class=space-y-2>`);
var _tmpl$08 = /* @__PURE__ */ template(`<div class="flex flex-col items-center gap-3 rounded-lg border border-dashed border-surface-border py-8 text-center"><p class="text-sm text-ink-500"></p><div class="flex items-center gap-2">`);
var _seq = 0;
var uid = (prefix) => `${prefix}-${++_seq}`;
function newGroup(logic = "and") {
  return {
    type: "group",
    id: uid("g"),
    logic,
    items: []
  };
}
function newRule(fields, getOperators) {
  const first = fields[0];
  const ops = getOperators(first);
  return {
    type: "rule",
    id: uid("r"),
    fieldId: first?.id ?? "",
    operator: ops[0]?.value ?? "equals",
    value: ""
  };
}
function updateGroupItems(root, groupId, updater) {
  if (root.id === groupId) return {
    ...root,
    items: updater(root.items)
  };
  return {
    ...root,
    items: root.items.map((item) => item.type === "group" ? updateGroupItems(item, groupId, updater) : item)
  };
}
function updateRule(root, ruleId, patch) {
  return {
    ...root,
    items: root.items.map((item) => {
      if (item.type === "rule" && item.id === ruleId) return {
        ...item,
        ...patch
      };
      if (item.type === "group") return updateRule(item, ruleId, patch);
      return item;
    })
  };
}
function extractItem(root, itemId) {
  for (const item of root.items) {
    if (item.id === itemId) {
      return {
        root: {
          ...root,
          items: root.items.filter((i) => i.id !== itemId)
        },
        item
      };
    }
    if (item.type === "group") {
      const result = extractItem(item, itemId);
      if (result.item) {
        return {
          root: {
            ...root,
            items: root.items.map((i) => i.id === item.id ? result.root : i)
          },
          item: result.item
        };
      }
    }
  }
  return {
    root,
    item: null
  };
}
function insertIntoGroup(root, groupId, item) {
  if (root.id === groupId) return {
    ...root,
    items: [...root.items, item]
  };
  return {
    ...root,
    items: root.items.map((i) => i.type === "group" ? insertIntoGroup(i, groupId, item) : i)
  };
}
function setGroupLogic(root, groupId, logic) {
  if (root.id === groupId) return {
    ...root,
    logic
  };
  return {
    ...root,
    items: root.items.map((item) => item.type === "group" ? setGroupLogic(item, groupId, logic) : item)
  };
}
function FilterDragOverlay(props) {
  const icons = useIcons();
  let el;
  const onMove = (e) => {
    if (el) el.style.transform = `translate(${e.clientX - 16}px, ${e.clientY - 16}px)`;
  };
  const cleanup = () => {
    document.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerup", cleanup);
    document.removeEventListener("pointercancel", cleanup);
  };
  document.addEventListener("pointermove", onMove);
  document.addEventListener("pointerup", cleanup, {
    once: true
  });
  document.addEventListener("pointercancel", cleanup, {
    once: true
  });
  onCleanup(cleanup);
  return (() => {
    var _el$ = _tmpl$130(), _el$2 = _el$.firstChild;
    var _ref$ = el;
    typeof _ref$ === "function" ? use(_ref$, _el$) : el = _el$;
    insert(_el$, () => icons.dragHandle({
      class: "h-4 w-4 shrink-0 text-ink-400",
      "aria-hidden": "true"
    }), _el$2);
    insert(_el$2, () => props.label);
    effect((_p$) => {
      var _v$ = `translate(${props.startX - 16}px, ${props.startY - 16}px)`, _v$2 = props.width ? `${props.width}px` : void 0, _v$3 = props.height ? `${props.height}px` : void 0;
      _v$ !== _p$.e && setStyleProperty(_el$, "transform", _p$.e = _v$);
      _v$2 !== _p$.t && setStyleProperty(_el$, "width", _p$.t = _v$2);
      _v$3 !== _p$.a && setStyleProperty(_el$, "height", _p$.a = _v$3);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    });
    return _el$;
  })();
}
function RuleRow(props) {
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const field = () => props.fields.find((f) => f.id === props.rule.fieldId);
  const operators = () => props.getOperators(field());
  const needsValue = () => !["is_empty", "is_not_empty"].includes(props.rule.operator);
  const isSelect = () => field()?.type === "select";
  const [localText, setLocalText] = createSignal(props.rule.value);
  createEffect(() => setLocalText(props.rule.value));
  return (() => {
    var _el$3 = _tmpl$328(), _el$4 = _el$3.firstChild, _el$5 = _el$4.nextSibling, _el$6 = _el$5.firstChild, _el$7 = _el$6.nextSibling, _el$9 = _el$5.nextSibling;
    _el$4.$$pointerdown = (e) => props.onDragHandle(e);
    insert(_el$4, () => icons.dragHandle({
      class: "h-4 w-4",
      "aria-hidden": "true"
    }));
    insert(_el$6, createComponent(Select2, {
      get label() {
        return zh() ? "\u5B57\u6BB5" : "Field";
      },
      size: "sm",
      get options() {
        return props.fields.map((f) => ({
          value: f.id,
          label: f.label
        }));
      },
      get value() {
        return props.rule.fieldId;
      },
      onValueChange: (v) => {
        const newField = props.fields.find((f) => f.id === v);
        const ops = props.getOperators(newField);
        props.onRuleChange({
          fieldId: v,
          operator: ops[0]?.value ?? "equals",
          value: ""
        });
      },
      get placeholder() {
        return zh() ? "\u8BF7\u9009\u62E9\u5B57\u6BB5\u2026" : "Select field\u2026";
      }
    }));
    insert(_el$7, createComponent(Select2, {
      get label() {
        return zh() ? "\u8FD0\u7B97\u7B26" : "Operator";
      },
      size: "sm",
      get options() {
        return operators();
      },
      get value() {
        return props.rule.operator;
      },
      onValueChange: (v) => props.onRuleChange({
        operator: v
      })
    }));
    insert(_el$5, createComponent(Show, {
      get when() {
        return memo(() => !!needsValue())() && props.rule.fieldId;
      },
      get children() {
        var _el$8 = _tmpl$231();
        insert(_el$8, createComponent(Show, {
          get when() {
            return isSelect();
          },
          get fallback() {
            return (() => {
              var _el$0 = _tmpl$427();
              _el$0.$$focusout = () => props.onRuleChange({
                value: localText()
              });
              insert(_el$0, createComponent(Input, {
                get label() {
                  return zh() ? "\u503C" : "Value";
                },
                size: "sm",
                get value() {
                  return localText();
                },
                onValueChange: setLocalText,
                get placeholder() {
                  return zh() ? "\u8BF7\u8F93\u5165\u503C\u2026" : "Enter value\u2026";
                }
              }));
              return _el$0;
            })();
          },
          get children() {
            return createComponent(Select2, {
              get label() {
                return zh() ? "\u503C" : "Value";
              },
              size: "sm",
              get options() {
                return field()?.options ?? [];
              },
              get value() {
                return props.rule.value;
              },
              onValueChange: (v) => props.onRuleChange({
                value: v
              }),
              get placeholder() {
                return zh() ? "\u8BF7\u9009\u62E9\u503C\u2026" : "Select value\u2026";
              }
            });
          }
        }));
        return _el$8;
      }
    }), null);
    addEventListener(_el$9, "click", props.onRemove, true);
    insert(_el$9, () => icons.close({
      class: "h-4 w-4",
      "aria-hidden": "true"
    }));
    effect((_p$) => {
      var _v$4 = `inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-ink-400 hover:bg-surface-overlay touch-none self-center ${props.isDraggingActive ? "cursor-grabbing" : "cursor-grab"}`, _v$5 = zh() ? "\u62D6\u52A8\u6392\u5E8F" : "Drag to reorder", _v$6 = zh() ? "\u5220\u9664\u6761\u4EF6" : "Remove condition";
      _v$4 !== _p$.e && className(_el$4, _p$.e = _v$4);
      _v$5 !== _p$.t && setAttribute(_el$4, "aria-label", _p$.t = _v$5);
      _v$6 !== _p$.a && setAttribute(_el$9, "aria-label", _p$.a = _v$6);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    });
    return _el$3;
  })();
}
function LayersIcon(props) {
  return (() => {
    var _el$1 = _tmpl$524();
    effect(() => setAttribute(_el$1, "class", props.class));
    return _el$1;
  })();
}
function FilterGroupBlock(props) {
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const hasItems = () => props.group.items.length > 0;
  const showLogic = () => props.group.items.length > 1;
  let overlayStartX = 0, overlayStartY = 0, overlayWidth = 0, overlayHeight = 0;
  const [dropHover, setDropHover] = createSignal(false);
  const isCrossDropTarget = () => {
    const cd = props.activeCrossDrag();
    return cd !== null && cd.fromGroupId !== props.group.id;
  };
  const drag = createSortableDrag({
    items: () => props.group.items,
    onReorder: (ids) => {
      const map = new Map(props.group.items.map((i) => [i.id, i]));
      const reordered = ids.map((id) => map.get(id)).filter(Boolean);
      props.onGroupChange({
        ...props.group,
        items: reordered
      });
    }
  });
  const addRule = () => {
    const rule = newRule(props.fields, props.getOperators);
    props.onGroupChange(updateGroupItems(props.group, props.group.id, (items) => [...items, rule]));
  };
  const addSubGroup = () => {
    const sub = newGroup("and");
    props.onGroupChange(updateGroupItems(props.group, props.group.id, (items) => [...items, sub]));
  };
  const removeItem = (id) => {
    props.onGroupChange(updateGroupItems(props.group, props.group.id, (items) => items.filter((i) => i.id !== id)));
  };
  const toggleLogic = () => {
    props.onGroupChange(setGroupLogic(props.group, props.group.id, props.group.logic === "and" ? "or" : "and"));
  };
  const handleRuleChange = (ruleId, patch) => {
    props.onGroupChange(updateRule(props.group, ruleId, patch));
  };
  const handleSubGroupChange = (updated) => {
    props.onGroupChange({
      ...props.group,
      items: props.group.items.map((i) => i.id === updated.id ? updated : i)
    });
  };
  const isNested = () => props.depth > 0;
  return (() => {
    var _el$10 = _tmpl$915(), _el$19 = _el$10.firstChild;
    insert(_el$10, createComponent(Show, {
      get when() {
        return isNested();
      },
      get children() {
        var _el$11 = _tmpl$623(), _el$12 = _el$11.firstChild, _el$13 = _el$12.nextSibling, _el$14 = _el$13.nextSibling;
        _el$12.$$pointerdown = (e) => props.onDragHandle?.(e);
        insert(_el$12, () => icons.dragHandle({
          class: "h-3.5 w-3.5",
          "aria-hidden": "true"
        }));
        insert(_el$13, () => zh() ? "\u5206\u7EC4" : "Group");
        addEventListener(_el$14, "click", props.onRemoveSelf, true);
        insert(_el$14, () => icons.close({
          class: "h-3.5 w-3.5",
          "aria-hidden": "true"
        }));
        effect((_p$) => {
          var _v$7 = `inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-ink-400 hover:bg-surface-overlay touch-none ${drag.isDragging() ? "cursor-grabbing" : "cursor-grab"}`, _v$8 = zh() ? "\u62D6\u52A8\u5206\u7EC4" : "Drag group", _v$9 = zh() ? "\u5220\u9664\u5206\u7EC4" : "Remove group";
          _v$7 !== _p$.e && className(_el$12, _p$.e = _v$7);
          _v$8 !== _p$.t && setAttribute(_el$12, "aria-label", _p$.t = _v$8);
          _v$9 !== _p$.a && setAttribute(_el$14, "aria-label", _p$.a = _v$9);
          return _p$;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        });
        return _el$11;
      }
    }), _el$19);
    insert(_el$10, createComponent(Show, {
      get when() {
        return showLogic();
      },
      get children() {
        var _el$15 = _tmpl$720(), _el$16 = _el$15.firstChild, _el$17 = _el$16.nextSibling, _el$18 = _el$17.nextSibling;
        insert(_el$16, () => zh() ? "\u5339\u914D" : "Match");
        _el$17.$$click = toggleLogic;
        insert(_el$17, (() => {
          var _c$ = memo(() => props.group.logic === "and");
          return () => _c$() ? zh() ? "\u5168\u90E8" : "All" : zh() ? "\u4EFB\u4E00" : "Any";
        })(), null);
        insert(_el$17, () => icons.refresh({
          class: "h-3 w-3 text-ink-400",
          "aria-hidden": "true"
        }), null);
        insert(_el$18, () => zh() ? "\u4E0B\u5217\u6761\u4EF6" : "of the following");
        return _el$15;
      }
    }), _el$19);
    insert(_el$19, createComponent(For, {
      get each() {
        return props.group.items;
      },
      children: (item) => {
        const isActive2 = () => drag.activeId() === item.id;
        const transform = () => item.type === "group" && props.activeCrossDrag() ? "" : drag.getTransform(item.id);
        const startDrag = (e) => {
          overlayStartX = e.clientX;
          overlayStartY = e.clientY;
          const row = e.target.closest("[data-sortable-id]");
          if (row) {
            const r = row.getBoundingClientRect();
            overlayWidth = r.width;
            overlayHeight = r.height;
          }
          drag.handlePointerDown(item.id, e);
          if (drag.isDragging()) props.onCrossDragStart(item.id, props.group.id);
        };
        return (() => {
          var _el$22 = _tmpl$427();
          insert(_el$22, createComponent(Show, {
            get when() {
              return item.type === "rule";
            },
            get fallback() {
              return createComponent(FilterGroupBlock, {
                group: item,
                get fields() {
                  return props.fields;
                },
                get getOperators() {
                  return props.getOperators;
                },
                get depth() {
                  return props.depth + 1;
                },
                onGroupChange: handleSubGroupChange,
                onRemoveSelf: () => removeItem(item.id),
                onDragHandle: startDrag,
                get isDraggingActive() {
                  return drag.isDragging();
                },
                get onTransferItem() {
                  return props.onTransferItem;
                },
                get activeCrossDrag() {
                  return props.activeCrossDrag;
                },
                get onCrossDragStart() {
                  return props.onCrossDragStart;
                }
              });
            },
            get children() {
              return createComponent(RuleRow, {
                rule: item,
                get fields() {
                  return props.fields;
                },
                get getOperators() {
                  return props.getOperators;
                },
                onRuleChange: (patch) => handleRuleChange(item.id, patch),
                onRemove: () => removeItem(item.id),
                onDragHandle: startDrag,
                get isDraggingActive() {
                  return drag.isDragging();
                }
              });
            }
          }));
          effect((_p$) => {
            var _v$0 = item.id, _v$1 = transform() || void 0, _v$10 = drag.isDragging() && !isActive2() ? "transform 200ms ease" : void 0, _v$11 = isActive2() && drag.isDragging() ? "0.3" : void 0, _v$12 = isActive2() && drag.isDragging() ? "none" : void 0;
            _v$0 !== _p$.e && setAttribute(_el$22, "data-sortable-id", _p$.e = _v$0);
            _v$1 !== _p$.t && setStyleProperty(_el$22, "transform", _p$.t = _v$1);
            _v$10 !== _p$.a && setStyleProperty(_el$22, "transition", _p$.a = _v$10);
            _v$11 !== _p$.o && setStyleProperty(_el$22, "opacity", _p$.o = _v$11);
            _v$12 !== _p$.i && setStyleProperty(_el$22, "pointer-events", _p$.i = _v$12);
            return _p$;
          }, {
            e: void 0,
            t: void 0,
            a: void 0,
            o: void 0,
            i: void 0
          });
          return _el$22;
        })();
      }
    }));
    insert(_el$10, createComponent(Show, {
      get when() {
        return isCrossDropTarget();
      },
      get children() {
        var _el$20 = _tmpl$427();
        _el$20.$$pointerup = () => {
          const cd = props.activeCrossDrag();
          if (cd) props.onTransferItem?.(cd.itemId, props.group.id);
          setDropHover(false);
        };
        _el$20.addEventListener("pointerleave", () => setDropHover(false));
        _el$20.addEventListener("pointerenter", () => setDropHover(true));
        insert(_el$20, () => zh() ? "\u62D6\u5165\u6B64\u5206\u7EC4" : "Drop into this group");
        effect(() => className(_el$20, `rounded-lg border-2 border-dashed px-3 py-4 text-center text-sm transition-colors cursor-copy ${dropHover() ? "border-primary-400 bg-primary-50/20 text-primary-600" : "border-surface-border text-ink-400"}`));
        return _el$20;
      }
    }), null);
    insert(_el$10, createComponent(Show, {
      get when() {
        return drag.activeId();
      },
      children: (activeId) => {
        const found = () => props.group.items.find((i) => i.id === activeId());
        const label = () => {
          const item = found();
          if (!item) return "";
          if (item.type === "rule") return props.fields.find((f) => f.id === item.fieldId)?.label ?? item.fieldId;
          return zh() ? `\u5206\u7EC4\uFF08${item.items.length} \u6761\u6761\u4EF6\uFF09` : `Group (${item.items.length} condition${item.items.length !== 1 ? "s" : ""})`;
        };
        return createComponent(Show, {
          get when() {
            return found();
          },
          get children() {
            return createComponent(FilterDragOverlay, {
              get label() {
                return label();
              },
              startX: overlayStartX,
              startY: overlayStartY,
              width: overlayWidth,
              height: overlayHeight
            });
          }
        });
      }
    }), null);
    insert(_el$10, createComponent(Show, {
      get when() {
        return hasItems();
      },
      get fallback() {
        return (() => {
          var _el$23 = _tmpl$08(), _el$24 = _el$23.firstChild, _el$25 = _el$24.nextSibling;
          insert(_el$24, () => zh() ? "\u672A\u5E94\u7528\u7B5B\u9009\u6761\u4EF6\uFF0C\u663E\u793A\u6240\u6709\u8BB0\u5F55\u3002" : "No filters applied. All records are shown.");
          insert(_el$25, createComponent(Button2, {
            variant: "outlined",
            size: "sm",
            get icon() {
              return icons.plus({
                class: "h-4 w-4"
              });
            },
            onClick: addRule,
            get children() {
              return zh() ? "\u6DFB\u52A0\u6761\u4EF6" : "Add condition";
            }
          }), null);
          insert(_el$25, createComponent(Button2, {
            variant: "outlined",
            size: "sm",
            get icon() {
              return createComponent(LayersIcon, {
                "class": "h-4 w-4"
              });
            },
            onClick: addSubGroup,
            get children() {
              return zh() ? "\u6DFB\u52A0\u5206\u7EC4" : "Add group";
            }
          }), null);
          return _el$23;
        })();
      },
      get children() {
        var _el$21 = _tmpl$819();
        insert(_el$21, createComponent(Button2, {
          variant: "ghost",
          size: "sm",
          get icon() {
            return icons.plus({
              class: "h-4 w-4"
            });
          },
          onClick: addRule,
          get children() {
            return zh() ? "\u6DFB\u52A0\u6761\u4EF6" : "Add condition";
          }
        }), null);
        insert(_el$21, createComponent(Button2, {
          variant: "ghost",
          size: "sm",
          get icon() {
            return createComponent(LayersIcon, {
              "class": "h-4 w-4"
            });
          },
          onClick: addSubGroup,
          get children() {
            return zh() ? "\u6DFB\u52A0\u5206\u7EC4" : "Add group";
          }
        }), null);
        return _el$21;
      }
    }), null);
    effect(() => className(_el$10, isNested() ? "rounded-lg border border-surface-border bg-surface-dim/30 p-3 space-y-2" : "space-y-2"));
    return _el$10;
  })();
}
function ruleToExpr(rule, fields) {
  const fieldLabel = fields.find((f) => f.id === rule.fieldId)?.label ?? rule.fieldId;
  const op = rule.operator.replace(/_/g, " ");
  if (["is_empty", "is_not_empty"].includes(rule.operator)) return `${fieldLabel} ${op}`;
  return `${fieldLabel} ${op} ${rule.value ? `"${rule.value}"` : "\u2026"}`;
}
function groupToExpr(group, fields, depth) {
  if (group.items.length === 0) return "(empty)";
  const sep = ` ${group.logic.toUpperCase()} `;
  const parts = group.items.map((item) => item.type === "rule" ? ruleToExpr(item, fields) : groupToExpr(item, fields, depth + 1));
  const expr = parts.join(sep);
  return depth > 0 ? `(${expr})` : expr;
}
function filterGroupToExpression(group, fields) {
  return groupToExpr(group, fields, 0);
}
function FilterBuilder(props) {
  const [activeCrossDrag, setActiveCrossDrag] = createSignal(null);
  let cleanupCrossDrag = null;
  const clearCrossDrag = () => {
    cleanupCrossDrag?.();
    cleanupCrossDrag = null;
    setActiveCrossDrag(null);
  };
  const beginCrossDrag = (itemId, fromGroupId) => {
    clearCrossDrag();
    setActiveCrossDrag({
      itemId,
      fromGroupId
    });
    const onEnd = () => clearCrossDrag();
    document.addEventListener("pointerup", onEnd, {
      once: true
    });
    document.addEventListener("pointercancel", onEnd, {
      once: true
    });
    cleanupCrossDrag = () => {
      document.removeEventListener("pointerup", onEnd);
      document.removeEventListener("pointercancel", onEnd);
    };
  };
  onCleanup(clearCrossDrag);
  const handleTransfer = (itemId, toGroupId) => {
    const {
      root,
      item
    } = extractItem(props.value, itemId);
    if (!item) return;
    props.onValueChange(insertIntoGroup(root, toGroupId, item));
  };
  return createComponent(FilterGroupBlock, {
    get group() {
      return props.value;
    },
    get fields() {
      return props.fields;
    },
    get getOperators() {
      return props.getOperators;
    },
    depth: 0,
    get onGroupChange() {
      return props.onValueChange;
    },
    onTransferItem: handleTransfer,
    activeCrossDrag,
    onCrossDragStart: beginCrossDrag
  });
}
delegateEvents(["pointerdown", "click", "focusout", "pointerup"]);

// node_modules/@kobalte/core/dist/chunk/CWAEFUDR.js
var COLOR_INTL_TRANSLATIONS = {
  hue: "Hue",
  saturation: "Saturation",
  lightness: "Lightness",
  brightness: "Brightness",
  red: "Red",
  green: "Green",
  blue: "Blue",
  alpha: "Alpha",
  colorName: (lightness, chroma, hue2) => `${lightness} ${chroma} ${hue2}`,
  transparentColorName: (lightness, chroma, hue2, percentTransparent) => `${lightness} ${chroma} ${hue2}, ${percentTransparent} transparent`,
  "very dark": "very dark",
  dark: "dark",
  light: "light",
  "very light": "very light",
  pale: "pale",
  grayish: "grayish",
  vibrant: "vibrant",
  black: "black",
  white: "white",
  gray: "gray",
  pink: "pink",
  "pink red": "pink red",
  "red orange": "red orange",
  brown: "brown",
  orange: "orange",
  "orange yellow": "orange yellow",
  "brown yellow": "brown yellow",
  yellow: "yellow",
  "yellow green": "yellow green",
  "green cyan": "green cyan",
  cyan: "cyan",
  "cyan blue": "cyan blue",
  "blue purple": "blue purple",
  purple: "purple",
  "purple magenta": "purple magenta",
  magenta: "magenta",
  "magenta pink": "magenta pink"
};
function parseColor(value) {
  const res = RGBColor.parse(value) || HSBColor.parse(value) || HSLColor.parse(value);
  if (res) {
    return res;
  }
  throw new Error(`Invalid color value: ${value}`);
}
function normalizeHue(hue2) {
  if (hue2 === 360) {
    return hue2;
  }
  return (hue2 % 360 + 360) % 360;
}
var ORANGE_LIGHTNESS_THRESHOLD = 0.68;
var YELLOW_GREEN_LIGHTNESS_THRESHOLD = 0.85;
var MAX_DARK_LIGHTNESS = 0.55;
var GRAY_THRESHOLD = 1e-3;
var OKLCH_HUES = [
  [0, "pink"],
  [15, "red"],
  [48, "orange"],
  [94, "yellow"],
  [135, "green"],
  [175, "cyan"],
  [264, "blue"],
  [284, "purple"],
  [320, "magenta"],
  [349, "pink"]
];
var Color = class {
  toHexInt() {
    return this.toFormat("rgb").toHexInt();
  }
  getChannelValue(channel) {
    if (channel in this) {
      return this[channel];
    }
    throw new Error(`Unsupported color channel: ${channel}`);
  }
  withChannelValue(channel, value) {
    if (channel in this) {
      const x = this.clone();
      x[channel] = value;
      return x;
    }
    throw new Error(`Unsupported color channel: ${channel}`);
  }
  getChannelName(channel, translations) {
    return translations[channel];
  }
  getColorSpaceAxes(xyChannels) {
    const { xChannel, yChannel } = xyChannels;
    const xCh = xChannel || this.getColorChannels().find((c) => c !== yChannel);
    const yCh = yChannel || this.getColorChannels().find((c) => c !== xCh);
    const zCh = this.getColorChannels().find((c) => c !== xCh && c !== yCh);
    return { xChannel: xCh, yChannel: yCh, zChannel: zCh };
  }
  getColorName(translations) {
    let [l, c, h] = toOKLCH(this);
    if (l > 0.999) {
      return translations.white;
    }
    if (l < 1e-3) {
      return translations.black;
    }
    let hue2;
    [hue2, l] = this.getOklchHue(l, c, h, translations);
    let lightness = "";
    let chroma = "";
    if (c <= 0.1 && c >= GRAY_THRESHOLD) {
      if (l >= 0.7) {
        chroma = "pale";
      } else {
        chroma = "grayish";
      }
    } else if (c >= 0.15) {
      chroma = "vibrant";
    }
    if (l < 0.3) {
      lightness = "very dark";
    } else if (l < MAX_DARK_LIGHTNESS) {
      lightness = "dark";
    } else if (l < 0.7) ;
    else if (l < 0.85) {
      lightness = "light";
    } else {
      lightness = "very light";
    }
    if (chroma) {
      chroma = translations[chroma];
    }
    if (lightness) {
      lightness = translations[lightness];
    }
    const alpha = this.getChannelValue("alpha");
    if (alpha < 1) {
      const percentTransparent = createNumberFormatter(() => ({
        style: "percent"
      }))().format(1 - alpha);
      return translations.transparentColorName(lightness, chroma, hue2, percentTransparent).replace(/\s+/g, " ").trim();
    }
    return translations.colorName(lightness, chroma, hue2).replace(/\s+/g, " ").trim();
  }
  getOklchHue(l, c, h, translations) {
    if (c < GRAY_THRESHOLD) {
      return [translations.gray, l];
    }
    for (let i = 0; i < OKLCH_HUES.length; i++) {
      let [hue2, hueName] = OKLCH_HUES[i];
      const [nextHue, nextHueName] = OKLCH_HUES[i + 1] || [360, "pink"];
      if (h >= hue2 && h < nextHue) {
        if (hueName === "orange") {
          if (l < ORANGE_LIGHTNESS_THRESHOLD) {
            hueName = "brown";
          } else {
            l = l - ORANGE_LIGHTNESS_THRESHOLD + MAX_DARK_LIGHTNESS;
          }
        }
        if (h > hue2 + (nextHue - hue2) / 2 && hueName !== nextHueName) {
          hueName = `${hueName} ${nextHueName}`;
        } else if (hueName === "yellow" && l < YELLOW_GREEN_LIGHTNESS_THRESHOLD) {
          hueName = "yellow green";
        }
        const name = translations[hueName];
        return [name, l];
      }
    }
    throw new Error("Unexpected hue");
  }
  getHueName(translations) {
    const [l, c, h] = toOKLCH(this);
    const [name] = this.getOklchHue(l, c, h, translations);
    return name;
  }
};
var RGBColor = class _RGBColor extends Color {
  constructor(red, green, blue, alpha) {
    super();
    this.red = red;
    this.green = green;
    this.blue = blue;
    this.alpha = alpha;
  }
  static parse(value) {
    let colors = [];
    if (/^#[\da-f]+$/i.test(value) && [4, 5, 7, 9].includes(value.length)) {
      const values = (value.length < 6 ? value.replace(/[^#]/gi, "$&$&") : value).slice(1).split("");
      while (values.length > 0) {
        colors.push(Number.parseInt(values.splice(0, 2).join(""), 16));
      }
      colors[3] = colors[3] !== void 0 ? colors[3] / 255 : void 0;
    }
    const match = value.match(/^rgba?\((.*)\)$/);
    if (match?.[1]) {
      colors = match[1].replace(
        /(\d+)%$/u,
        (_substring, numberValue) => (Number(numberValue) / 100).toString()
      ).replaceAll(/,|\//gu, " ").replaceAll(/\s{2,}/gu, " ").split(" ").map((value2) => {
        return Number(value2.trim());
      });
      colors = colors.map((num, i) => {
        return clamp(num ?? 0, 0, i < 3 ? 255 : 1);
      });
    }
    if (colors[0] === void 0 || colors[1] === void 0 || colors[2] === void 0) {
      return void 0;
    }
    return colors.length < 3 ? void 0 : new _RGBColor(colors[0], colors[1], colors[2], colors[3] ?? 1);
  }
  toString(format = "css") {
    switch (format) {
      case "hex":
        return `#${(this.red.toString(16).padStart(2, "0") + this.green.toString(16).padStart(2, "0") + this.blue.toString(16).padStart(2, "0")).toUpperCase()}`;
      case "hexa":
        return `#${(this.red.toString(16).padStart(2, "0") + this.green.toString(16).padStart(2, "0") + this.blue.toString(16).padStart(2, "0") + Math.round(this.alpha * 255).toString(16).padStart(2, "0")).toUpperCase()}`;
      case "css":
      case "rgb":
        return `rgb(${this.red}, ${this.green}, ${this.blue}${this.alpha !== 1 && this.alpha !== 100 ? ` / ${this?.alpha}` : ""})`;
      case "rgba":
        return `rgba(${this.red}, ${this.green}, ${this.blue}, ${this.alpha})`;
      default:
        return this.toFormat(format).toString(format);
    }
  }
  toFormat(format) {
    switch (format) {
      case "hex":
      case "hexa":
      case "rgb":
      case "rgba":
        return this;
      case "hsb":
      case "hsba":
        return this.toHSB();
      case "hsl":
      case "hsla":
        return this.toHSL();
      default:
        throw new Error(`Unsupported color conversion: rgb -> ${format}`);
    }
  }
  toHexInt() {
    return this.red << 16 | this.green << 8 | this.blue;
  }
  /**
   * Converts an RGB color value to HSB.
   * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#From_RGB.
   * @returns An HSBColor object.
   */
  toHSB() {
    const red = this.red / 255;
    const green = this.green / 255;
    const blue = this.blue / 255;
    const min2 = Math.min(red, green, blue);
    const brightness = Math.max(red, green, blue);
    const chroma = brightness - min2;
    const saturation2 = brightness === 0 ? 0 : chroma / brightness;
    let hue2 = 0;
    if (chroma !== 0) {
      switch (brightness) {
        case red:
          hue2 = (green - blue) / chroma + (green < blue ? 6 : 0);
          break;
        case green:
          hue2 = (blue - red) / chroma + 2;
          break;
        case blue:
          hue2 = (red - green) / chroma + 4;
          break;
      }
      hue2 /= 6;
    }
    return new HSBColor(
      toFixedNumber(hue2 * 360, 2),
      toFixedNumber(saturation2 * 100, 2),
      toFixedNumber(brightness * 100, 2),
      this.alpha
    );
  }
  /**
   * Converts an RGB color value to HSL.
   * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#From_RGB.
   * @returns An HSLColor object.
   */
  toHSL() {
    const red = this.red / 255;
    const green = this.green / 255;
    const blue = this.blue / 255;
    const min2 = Math.min(red, green, blue);
    const max2 = Math.max(red, green, blue);
    const lightness = (max2 + min2) / 2;
    const chroma = max2 - min2;
    let hue2;
    let saturation2;
    if (chroma === 0) {
      hue2 = saturation2 = 0;
    } else {
      saturation2 = chroma / (lightness < 0.5 ? max2 + min2 : 2 - max2 - min2);
      switch (max2) {
        case red:
          hue2 = (green - blue) / chroma + (green < blue ? 6 : 0);
          break;
        case green:
          hue2 = (blue - red) / chroma + 2;
          break;
        default:
          hue2 = (red - green) / chroma + 4;
          break;
      }
      hue2 /= 6;
    }
    return new HSLColor(
      toFixedNumber(hue2 * 360, 2),
      toFixedNumber(saturation2 * 100, 2),
      toFixedNumber(lightness * 100, 2),
      this.alpha
    );
  }
  clone() {
    return new _RGBColor(this.red, this.green, this.blue, this.alpha);
  }
  getChannelRange(channel) {
    switch (channel) {
      case "red":
      case "green":
      case "blue":
        return { minValue: 0, maxValue: 255, step: 1, pageSize: 17 };
      case "alpha":
        return { minValue: 0, maxValue: 1, step: 0.01, pageSize: 0.1 };
      default:
        throw new Error(`Unknown color channel: ${channel}`);
    }
  }
  getChannelFormatOptions(channel) {
    switch (channel) {
      case "red":
      case "green":
      case "blue":
        return { style: "decimal" };
      case "alpha":
        return { style: "percent", maximumFractionDigits: 2 };
      default:
        throw new Error(`Unknown color channel: ${channel}`);
    }
  }
  formatChannelValue(channel) {
    const options = this.getChannelFormatOptions(channel);
    const value = this.getChannelValue(channel);
    return createNumberFormatter(() => options)().format(value);
  }
  getColorSpace() {
    return "rgb";
  }
  static colorChannels = [
    "red",
    "green",
    "blue"
  ];
  getColorChannels() {
    return _RGBColor.colorChannels;
  }
};
var HSB_REGEX = /hsb\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%)\)|hsba\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d(.\d+)?)\)/;
var HSBColor = class _HSBColor extends Color {
  constructor(hue2, saturation2, brightness, alpha) {
    super();
    this.hue = hue2;
    this.saturation = saturation2;
    this.brightness = brightness;
    this.alpha = alpha;
  }
  static parse(value) {
    let m;
    if (m = value.match(HSB_REGEX)) {
      const [h, s, b, a] = (m[1] ?? m[2]).split(",").map((n) => Number(n.trim().replace("%", "")));
      return new _HSBColor(
        normalizeHue(h),
        clamp(s, 0, 100),
        clamp(b, 0, 100),
        clamp(a ?? 1, 0, 1)
      );
    }
  }
  toString(format = "css") {
    switch (format) {
      case "css":
        return this.toHSL().toString("css");
      case "hex":
        return this.toRGB().toString("hex");
      case "hexa":
        return this.toRGB().toString("hexa");
      case "hsb":
        return `hsb(${this.hue} ${toFixedNumber(this.saturation, 2)}% ${toFixedNumber(this.brightness, 2)}%)`;
      case "hsba":
        return `hsba(${this.hue} ${toFixedNumber(this.saturation, 2)}% ${toFixedNumber(this.brightness, 2)}% ${this.alpha})`;
      default:
        return this.toFormat(format).toString(format);
    }
  }
  toFormat(format) {
    switch (format) {
      case "hsb":
      case "hsba":
        return this;
      case "hsl":
      case "hsla":
        return this.toHSL();
      case "rgb":
      case "rgba":
        return this.toRGB();
      default:
        throw new Error(`Unsupported color conversion: hsb -> ${format}`);
    }
  }
  /**
   * Converts a HSB color to HSL.
   * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#HSV_to_HSL.
   * @returns An HSLColor object.
   */
  toHSL() {
    let saturation2 = this.saturation / 100;
    const brightness = this.brightness / 100;
    const lightness = brightness * (1 - saturation2 / 2);
    saturation2 = lightness === 0 || lightness === 1 ? 0 : (brightness - lightness) / Math.min(lightness, 1 - lightness);
    return new HSLColor(
      toFixedNumber(this.hue, 2),
      toFixedNumber(saturation2 * 100, 2),
      toFixedNumber(lightness * 100, 2),
      this.alpha
    );
  }
  /**
   * Converts a HSV color value to RGB.
   * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#HSV_to_RGB_alternative.
   * @returns An RGBColor object.
   */
  toRGB() {
    const hue2 = this.hue;
    const saturation2 = this.saturation / 100;
    const brightness = this.brightness / 100;
    const fn = (n, k = (n + hue2 / 60) % 6) => brightness - saturation2 * brightness * Math.max(Math.min(k, 4 - k, 1), 0);
    return new RGBColor(
      Math.round(fn(5) * 255),
      Math.round(fn(3) * 255),
      Math.round(fn(1) * 255),
      this.alpha
    );
  }
  clone() {
    return new _HSBColor(this.hue, this.saturation, this.brightness, this.alpha);
  }
  getChannelRange(channel) {
    switch (channel) {
      case "hue":
        return { minValue: 0, maxValue: 360, step: 1, pageSize: 15 };
      case "saturation":
      case "brightness":
        return { minValue: 0, maxValue: 100, step: 1, pageSize: 10 };
      case "alpha":
        return { minValue: 0, maxValue: 1, step: 0.01, pageSize: 0.1 };
      default:
        throw new Error(`Unknown color channel: ${channel}`);
    }
  }
  getChannelFormatOptions(channel) {
    switch (channel) {
      case "hue":
        return { style: "unit", unit: "degree", unitDisplay: "narrow" };
      case "saturation":
      case "brightness":
      case "alpha":
        return { style: "percent", maximumFractionDigits: 2 };
      default:
        throw new Error(`Unknown color channel: ${channel}`);
    }
  }
  formatChannelValue(channel) {
    const options = this.getChannelFormatOptions(channel);
    let value = this.getChannelValue(channel);
    if (channel === "saturation" || channel === "brightness") {
      value /= 100;
    }
    return createNumberFormatter(() => options)().format(value);
  }
  getColorSpace() {
    return "hsb";
  }
  static colorChannels = [
    "hue",
    "saturation",
    "brightness"
  ];
  getColorChannels() {
    return _HSBColor.colorChannels;
  }
};
var HSL_REGEX = /hsl\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%)\)|hsla\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d(.\d+)?)\)/;
var HSLColor = class _HSLColor extends Color {
  constructor(hue2, saturation2, lightness, alpha) {
    super();
    this.hue = hue2;
    this.saturation = saturation2;
    this.lightness = lightness;
    this.alpha = alpha;
  }
  static parse(value) {
    let m;
    if (m = value.match(HSL_REGEX)) {
      const [h, s, l, a] = (m[1] ?? m[2]).split(",").map((n) => Number(n.trim().replace("%", "")));
      return new _HSLColor(
        normalizeHue(h),
        clamp(s, 0, 100),
        clamp(l, 0, 100),
        clamp(a ?? 1, 0, 1)
      );
    }
  }
  toString(format = "css") {
    switch (format) {
      case "hex":
        return this.toRGB().toString("hex");
      case "hexa":
        return this.toRGB().toString("hexa");
      case "hsl":
        return `hsl(${this.hue} ${toFixedNumber(this.saturation, 2)}% ${toFixedNumber(this.lightness, 2)}%${this.alpha !== 1 && this.alpha !== 100 ? ` / ${this.alpha}` : ""})`;
      case "css":
      case "hsla":
        return `hsla(${this.hue} ${toFixedNumber(this.saturation, 2)}% ${toFixedNumber(this.lightness, 2)}% / ${this.alpha})`;
      default:
        return this.toFormat(format).toString(format);
    }
  }
  toFormat(format) {
    switch (format) {
      case "hsl":
      case "hsla":
        return this;
      case "hsb":
      case "hsba":
        return this.toHSB();
      case "rgb":
      case "rgba":
        return this.toRGB();
      default:
        throw new Error(`Unsupported color conversion: hsl -> ${format}`);
    }
  }
  /**
   * Converts a HSL color to HSB.
   * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#HSL_to_HSV.
   * @returns An HSBColor object.
   */
  toHSB() {
    let saturation2 = this.saturation / 100;
    const lightness = this.lightness / 100;
    const brightness = lightness + saturation2 * Math.min(lightness, 1 - lightness);
    saturation2 = brightness === 0 ? 0 : 2 * (1 - lightness / brightness);
    return new HSBColor(
      toFixedNumber(this.hue, 2),
      toFixedNumber(saturation2 * 100, 2),
      toFixedNumber(brightness * 100, 2),
      this.alpha
    );
  }
  /**
   * Converts a HSL color to RGB.
   * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#HSL_to_RGB_alternative.
   * @returns An RGBColor object.
   */
  toRGB() {
    const hue2 = this.hue;
    const saturation2 = this.saturation / 100;
    const lightness = this.lightness / 100;
    const a = saturation2 * Math.min(lightness, 1 - lightness);
    const fn = (n, k = (n + hue2 / 30) % 12) => lightness - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return new RGBColor(
      Math.round(fn(0) * 255),
      Math.round(fn(8) * 255),
      Math.round(fn(4) * 255),
      this.alpha
    );
  }
  clone() {
    return new _HSLColor(this.hue, this.saturation, this.lightness, this.alpha);
  }
  getChannelRange(channel) {
    switch (channel) {
      case "hue":
        return { minValue: 0, maxValue: 360, step: 1, pageSize: 15 };
      case "saturation":
      case "lightness":
        return { minValue: 0, maxValue: 100, step: 1, pageSize: 10 };
      case "alpha":
        return { minValue: 0, maxValue: 1, step: 0.01, pageSize: 0.1 };
      default:
        throw new Error(`Unknown color channel: ${channel}`);
    }
  }
  getChannelFormatOptions(channel) {
    switch (channel) {
      case "hue":
        return { style: "unit", unit: "degree", unitDisplay: "narrow" };
      case "saturation":
      case "lightness":
      case "alpha":
        return { style: "percent", maximumFractionDigits: 2 };
      default:
        throw new Error(`Unknown color channel: ${channel}`);
    }
  }
  formatChannelValue(channel) {
    const options = this.getChannelFormatOptions(channel);
    let value = this.getChannelValue(channel);
    if (channel === "saturation" || channel === "lightness") {
      value /= 100;
    }
    return createNumberFormatter(() => options)().format(value);
  }
  getColorSpace() {
    return "hsl";
  }
  static colorChannels = [
    "hue",
    "saturation",
    "lightness"
  ];
  getColorChannels() {
    return _HSLColor.colorChannels;
  }
};
function toOKLCH(color) {
  const rgb = color.toFormat("rgb");
  let red = rgb.getChannelValue("red") / 255;
  let green = rgb.getChannelValue("green") / 255;
  let blue = rgb.getChannelValue("blue") / 255;
  [red, green, blue] = lin_sRGB(red, green, blue);
  const [x, y, z] = lin_sRGB_to_XYZ(red, green, blue);
  const [l, a, b] = XYZ_to_OKLab(x, y, z);
  return OKLab_to_OKLCH(l, a, b);
}
function OKLab_to_OKLCH(l, a, b) {
  const hue2 = Math.atan2(b, a) * 180 / Math.PI;
  return [
    l,
    Math.sqrt(a ** 2 + b ** 2),
    // Chroma
    hue2 >= 0 ? hue2 : hue2 + 360
    // Hue, in degrees [0 to 360)
  ];
}
function lin_sRGB(r, g, b) {
  return [lin_sRGB_component(r), lin_sRGB_component(g), lin_sRGB_component(b)];
}
function lin_sRGB_component(val) {
  const sign = val < 0 ? -1 : 1;
  const abs = Math.abs(val);
  if (abs <= 0.04045) {
    return val / 12.92;
  }
  return sign * ((abs + 0.055) / 1.055) ** 2.4;
}
function lin_sRGB_to_XYZ(r, g, b) {
  const M = [
    506752 / 1228815,
    87881 / 245763,
    12673 / 70218,
    87098 / 409605,
    175762 / 245763,
    12673 / 175545,
    7918 / 409605,
    87881 / 737289,
    1001167 / 1053270
  ];
  return multiplyMatrix(M, r, g, b);
}
function XYZ_to_OKLab(x, y, z) {
  const XYZtoLMS = [
    0.819022437996703,
    0.3619062600528904,
    -0.1288737815209879,
    0.0329836539323885,
    0.9292868615863434,
    0.0361446663506424,
    0.0481771893596242,
    0.2642395317527308,
    0.6335478284694309
  ];
  const LMStoOKLab = [
    0.210454268309314,
    0.7936177747023054,
    -0.0040720430116193,
    1.9779985324311684,
    -2.42859224204858,
    0.450593709617411,
    0.0259040424655478,
    0.7827717124575296,
    -0.8086757549230774
  ];
  const [a, b, c] = multiplyMatrix(XYZtoLMS, x, y, z);
  return multiplyMatrix(LMStoOKLab, Math.cbrt(a), Math.cbrt(b), Math.cbrt(c));
}
function multiplyMatrix(m, x, y, z) {
  const a = m[0] * x + m[1] * y + m[2] * z;
  const b = m[3] * x + m[4] * y + m[5] * z;
  const c = m[6] * x + m[7] * y + m[8] * z;
  return [a, b, c];
}
function toFixedNumber(value, digits, base = 10) {
  const pow = base ** digits;
  return Math.round(value * pow) / pow;
}
var ColorAreaContext = createContext();
function useColorAreaContext() {
  const context = useContext(ColorAreaContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useColorAreaContext` must be used within a `ColorArea` component");
  }
  return context;
}
function ColorAreaBackground(props) {
  const context = useColorAreaContext();
  const formControlContext = useFormControlContext();
  const [local, others] = splitProps(props, ["style", "onPointerDown", "onPointerMove", "onPointerUp"]);
  const {
    direction
  } = useLocale();
  const [sRect, setRect] = createSignal();
  const getValueFromPointer = (pointerPosition) => {
    const rect = sRect() || context.backgroundRef().getBoundingClientRect();
    const xInput = [0, rect.width];
    const xOutput = [context.state.xMinValue(), context.state.xMaxValue()];
    const yInput = [0, rect.height];
    const yOutput = [context.state.yMinValue(), context.state.yMaxValue()];
    const xValue = linearScale(xInput, xOutput);
    const yValue = linearScale(yInput, yOutput);
    setRect(rect);
    return [xValue(pointerPosition.x - rect.left), yValue(pointerPosition.y - rect.top)];
  };
  let startPosition = {
    x: 0,
    y: 0
  };
  const onPointerDown = (e) => {
    callHandler(e, local.onPointerDown);
    const target = e.target;
    target.setPointerCapture(e.pointerId);
    e.preventDefault();
    const value = getValueFromPointer({
      x: e.clientX,
      y: e.clientY
    });
    startPosition = {
      x: e.clientX,
      y: e.clientY
    };
    context.onDragStart?.(value);
  };
  const onPointerMove = (e) => {
    callHandler(e, local.onPointerMove);
    const target = e.target;
    if (target.hasPointerCapture(e.pointerId)) {
      context.onDrag?.({
        deltaX: e.clientX - startPosition.x,
        deltaY: e.clientY - startPosition.y
      });
      startPosition = {
        x: e.clientX,
        y: e.clientY
      };
    }
  };
  const onPointerUp = (e) => {
    callHandler(e, local.onPointerUp);
    const target = e.target;
    if (target.hasPointerCapture(e.pointerId)) {
      target.releasePointerCapture(e.pointerId);
      setRect(void 0);
      context.onDragEnd?.();
    }
  };
  const backgroundStyles = createMemo(() => {
    const end = direction() === "ltr" ? "right" : "left";
    const zValue = context.state.value().getChannelValue(context.state.channels().zChannel);
    switch (context.state.value().getColorSpace()) {
      case "rgb": {
        const rgb = parseColor("rgb(0, 0, 0)");
        return {
          background: [`linear-gradient(to ${end}, ${rgb.withChannelValue(context.state.channels().xChannel, 0)}, ${rgb.withChannelValue(context.state.channels().xChannel, 255)})`, `linear-gradient(to top, ${rgb.withChannelValue(context.state.channels().yChannel, 0)}, ${rgb.withChannelValue(context.state.channels().yChannel, 255)})`, rgb.withChannelValue(context.state.channels().zChannel, zValue)].join(","),
          "background-blend-mode": "screen"
        };
      }
      case "hsl": {
        const value = parseColor("hsl(0, 100%, 50%)").withChannelValue(context.state.channels().zChannel, zValue);
        const bg = context.state.value().getColorChannels().filter((c) => c !== context.state.channels().zChannel).map((c) => `linear-gradient(to ${c === context.state.channels().xChannel ? end : "top"}, ${hslChannels[c](value)})`).reverse();
        if (context.state.channels().zChannel === "hue") {
          bg.push(value.toString("css"));
        }
        return {
          background: bg.join(", ")
        };
      }
      case "hsb": {
        const value = parseColor("hsb(0, 100%, 100%)").withChannelValue(context.state.channels().zChannel, zValue);
        const bg = context.state.value().getColorChannels().filter((c) => c !== context.state.channels().zChannel).map((c) => `linear-gradient(to ${c === context.state.channels().xChannel ? end : "top"}, ${hsbChannels[c](value)})`).reverse();
        if (context.state.channels().zChannel === "hue") {
          bg.push(value.toString("css"));
        }
        return {
          background: bg.join(", ")
        };
      }
    }
  });
  return createComponent(Polymorphic, mergeProps({
    as: "div",
    ref(r$) {
      const _ref$ = mergeRefs(context.setBackgroundRef, props.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get style() {
      return combineStyle({
        "touch-action": "none",
        "forced-color-adjust": "none",
        ...backgroundStyles()
      }, local.style);
    },
    onPointerDown,
    onPointerMove,
    onPointerUp
  }, () => formControlContext.dataset(), others));
}
var hue = (color) => [0, 60, 120, 180, 240, 300, 360].map((hue2) => color.withChannelValue("hue", hue2).toString("css")).join(", ");
var saturation = (color) => `${color.withChannelValue("saturation", 0)}, transparent`;
var hslChannels = {
  hue,
  saturation,
  lightness: () => "black, transparent, white"
};
var hsbChannels = {
  hue,
  saturation,
  brightness: () => "black, transparent"
};
var _tmpl$131 = /* @__PURE__ */ template(`<input type="range">`);
function ColorAreaHiddenInputBase(props) {
  const formControlContext = useFormControlContext();
  const context = useColorAreaContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("input"),
    orientation: "horizontal"
  }, props);
  const [local, formControlFieldProps, others] = splitProps(mergedProps, ["style", "orientation", "onChange", "onFocus", "onBlur"], FORM_CONTROL_FIELD_PROP_NAMES);
  const {
    fieldProps
  } = createFormControlField(formControlFieldProps);
  const isVertical = () => local.orientation === "vertical";
  const ariaLabel = () => {
    return [fieldProps.ariaLabel(), context.translations().colorPicker].filter(Boolean).join(", ");
  };
  const onChange = (e) => {
    callHandler(e, local.onChange);
    const target = e.target;
    isVertical() ? context.state.setYValue(Number.parseFloat(target.value)) : context.state.setXValue(Number.parseFloat(target.value));
    target.value = String(isVertical() ? context.state.yValue() : context.state.xValue()) ?? "";
  };
  const valueText = createMemo(() => {
    const channel = isVertical() ? context.state.channels().yChannel : context.state.channels().xChannel;
    return `${context.state.value().getChannelName(channel, COLOR_INTL_TRANSLATIONS)} ${context.state.value().formatChannelValue(channel)}, ${context.state.value().getColorName(COLOR_INTL_TRANSLATIONS)}`;
  });
  return (() => {
    const _el$ = _tmpl$131();
    _el$.addEventListener("change", onChange);
    spread(_el$, mergeProps({
      get id() {
        return fieldProps.id();
      },
      get name() {
        return (isVertical() ? context.yName() : context.xName()) || formControlContext.name();
      },
      get tabIndex() {
        return context.state.isDisabled() ? void 0 : -1;
      },
      get min() {
        return memo(() => !!isVertical())() ? context.state.yMinValue() : context.state.xMinValue();
      },
      get max() {
        return memo(() => !!isVertical())() ? context.state.yMaxValue() : context.state.xMaxValue();
      },
      get step() {
        return memo(() => !!isVertical())() ? context.state.yStep() : context.state.xStep();
      },
      get value() {
        return memo(() => !!isVertical())() ? context.state.yValue() : context.state.xValue();
      },
      get required() {
        return formControlContext.isRequired();
      },
      get disabled() {
        return formControlContext.isDisabled();
      },
      get readonly() {
        return formControlContext.isReadOnly();
      },
      get style() {
        return combineStyle({
          ...visuallyHiddenStyles
        }, local.style);
      },
      get ["aria-roledescription"]() {
        return context.translations().twoDimensionalSlider;
      },
      get ["aria-valuetext"]() {
        return valueText();
      },
      get ["aria-orientation"]() {
        return local.orientation;
      },
      get ["aria-label"]() {
        return ariaLabel();
      },
      get ["aria-labelledby"]() {
        return fieldProps.ariaLabelledBy();
      },
      get ["aria-describedby"]() {
        return fieldProps.ariaDescribedBy();
      },
      get ["aria-invalid"]() {
        return formControlContext.validationState() === "invalid" || void 0;
      },
      get ["aria-required"]() {
        return formControlContext.isRequired() || void 0;
      },
      get ["aria-disabled"]() {
        return formControlContext.isDisabled() || void 0;
      },
      get ["aria-readonly"]() {
        return formControlContext.isReadOnly() || void 0;
      },
      get ["data-orientation"]() {
        return local.orientation;
      }
    }, () => formControlContext.dataset(), others), false, false);
    return _el$;
  })();
}
function ColorAreaHiddenInputX(props) {
  return createComponent(ColorAreaHiddenInputBase, props);
}
function ColorAreaHiddenInputY(props) {
  return createComponent(ColorAreaHiddenInputBase, mergeProps({
    orientation: "vertical"
  }, props));
}
var COLOR_AREA_INTL_TRANSLATIONS = {
  colorPicker: "Color picker",
  twoDimensionalSlider: "2D slider"
};
function createColorAreaState(props) {
  const mergedProps = mergeDefaultProps(
    {
      isDisabled: () => false,
      defaultValue: () => parseColor("hsl(0, 100%, 50%)")
    },
    props
  );
  const [value, setValue] = createControllableSignal({
    value: mergedProps.value,
    defaultValue: mergedProps.defaultValue,
    onChange: (value2) => mergedProps.onChange?.(value2)
  });
  const color = createMemo(() => {
    return mergedProps.colorSpace?.() ? value().toFormat(mergedProps.colorSpace()) : value();
  });
  const channels = createMemo(() => {
    return color().getColorSpaceAxes({
      xChannel: mergedProps.xChannel?.(),
      yChannel: mergedProps.yChannel?.()
    });
  });
  const xChannelRange = () => color().getChannelRange(channels().xChannel);
  const yChannelRange = () => color().getChannelRange(channels().yChannel);
  const xStep = () => xChannelRange().step;
  const yStep = () => yChannelRange().step;
  const xPageSize = () => xChannelRange().pageSize;
  const yPageSize = () => yChannelRange().pageSize;
  const xMaxValue = () => xChannelRange().maxValue;
  const xMinValue = () => xChannelRange().minValue;
  const yMaxValue = () => yChannelRange().maxValue;
  const yMinValue = () => yChannelRange().minValue;
  const [isDragging, setIsDragging] = createSignal(false);
  const initialValue = color();
  const resetValue = () => {
    setValue(initialValue);
  };
  const xValue = () => color().getChannelValue(channels().xChannel);
  const yValue = () => color().getChannelValue(channels().yChannel);
  const setXValue = (value2) => {
    if (value2 === xValue())
      return;
    setValue(color().withChannelValue(channels().xChannel, value2));
  };
  const setYValue = (value2) => {
    if (value2 === yValue())
      return;
    setValue(color().withChannelValue(channels().yChannel, value2));
  };
  const incrementX = (stepSize = 1) => {
    setXValue(
      xValue() + stepSize > xMaxValue() ? xMaxValue() : snapValueToStep(
        xValue() + stepSize,
        xMinValue(),
        xMaxValue(),
        xStep()
      )
    );
  };
  const incrementY = (stepSize = 1) => {
    setYValue(
      yValue() + stepSize > yMaxValue() ? yMaxValue() : snapValueToStep(
        yValue() + stepSize,
        yMinValue(),
        yMaxValue(),
        yStep()
      )
    );
  };
  const decrementX = (stepSize = 1) => {
    setXValue(
      snapValueToStep(xValue() - stepSize, xMinValue(), xMaxValue(), xStep())
    );
  };
  const decrementY = (stepSize = 1) => {
    setYValue(
      snapValueToStep(yValue() - stepSize, yMinValue(), yMaxValue(), yStep())
    );
  };
  const getThumbPosition = () => {
    const x = (xValue() - xMinValue()) / (xMaxValue() - xMinValue());
    const y = (yMaxValue() - (yValue() - yMinValue())) / (yMaxValue() - yMinValue());
    return { x, y };
  };
  const getValuePercent = () => {
    const x = (xValue() - xMinValue()) / xMaxValue() - xMinValue();
    const y = (yValue() - yMinValue()) / yMaxValue() - yMinValue();
    return { x, y };
  };
  const updateValue = (value2) => {
    if (mergedProps.isDisabled())
      return;
    const xSnappedValue = snapValueToStep(
      value2.x,
      xMinValue(),
      xMaxValue(),
      xStep()
    );
    const ySnappedValue = snapValueToStep(
      value2.y,
      yMinValue(),
      yMaxValue(),
      yStep()
    );
    if (xSnappedValue === xValue() && ySnappedValue === yValue())
      return;
    setValue(
      color().withChannelValue(channels().xChannel, xSnappedValue).withChannelValue(channels().yChannel, ySnappedValue)
    );
  };
  const setThumbPercent = (value2) => {
    updateValue(getPercentValues(value2.x, value2.y));
  };
  const getRoundedValues = (value2) => {
    const x = Math.round((value2.x - xMinValue()) / xStep()) * xStep() + xMinValue();
    const y = Math.round((value2.y - yMinValue()) / yStep()) * yStep() + yMinValue();
    return { x, y };
  };
  const getPercentValues = (xPercent, yPercent) => {
    const x = xPercent * (xMaxValue() - xMinValue()) + xMinValue();
    const y = yPercent * (yMaxValue() - yMinValue()) + yMinValue();
    const roundedValues = getRoundedValues({ x, y });
    return {
      x: clamp(roundedValues.x, xMinValue(), xMaxValue()),
      y: clamp(roundedValues.y, yMinValue(), yMaxValue())
    };
  };
  const updateDragging = (dragging) => {
    if (mergedProps.isDisabled())
      return;
    const wasDragging = isDragging();
    setIsDragging(dragging);
    if (wasDragging && !isDragging()) {
      mergedProps.onChangeEnd?.(color());
    }
  };
  return {
    value: color,
    xValue,
    yValue,
    xStep,
    yStep,
    xPageSize,
    yPageSize,
    xMaxValue,
    yMaxValue,
    xMinValue,
    yMinValue,
    setValue,
    setXValue,
    setYValue,
    incrementX,
    decrementX,
    incrementY,
    decrementY,
    getThumbPosition,
    isDragging,
    setIsDragging: updateDragging,
    channels,
    resetValue,
    setThumbPercent,
    setThumbValue: updateValue,
    getThumbPercent: getValuePercent,
    isDisabled: mergedProps.isDisabled
  };
}
function ColorAreaRoot(props) {
  let ref;
  const defaultId = `colorarea-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    translations: COLOR_AREA_INTL_TRANSLATIONS,
    disabled: false,
    defaultValue: parseColor("hsl(0, 100%, 50%)")
  }, props);
  const [local, formControlProps, others] = splitProps(mergedProps, ["ref", "value", "defaultValue", "colorSpace", "xChannel", "yChannel", "onChange", "onChangeEnd", "translations", "xName", "yName", "disabled"], FORM_CONTROL_PROP_NAMES);
  const {
    formControlContext
  } = createFormControl(formControlProps);
  const {
    direction
  } = useLocale();
  const [backgroundRef, setBackgroundRef] = createSignal();
  const [thumbRef, setThumbRef] = createSignal();
  const state = createColorAreaState({
    value: () => local.value,
    defaultValue: () => local.defaultValue,
    onChange: local.onChange,
    onChangeEnd: local.onChangeEnd,
    colorSpace: () => local.colorSpace,
    xChannel: () => local.xChannel,
    yChannel: () => local.yChannel,
    isDisabled: () => formControlContext.isDisabled() ?? false
  });
  createFormResetListener(() => ref, () => state.resetValue());
  const isLTR = () => direction() === "ltr";
  let currentPosition = null;
  const onDragStart = (value) => {
    state.setIsDragging(true);
    state.setThumbValue({
      x: value[0],
      y: context.state.yMaxValue() - value[1]
    });
    currentPosition = null;
  };
  const onDrag = ({
    deltaX,
    deltaY
  }) => {
    const {
      width,
      height
    } = backgroundRef().getBoundingClientRect();
    if (currentPosition === null) {
      currentPosition = {
        x: state.getThumbPercent().x * width,
        y: state.getThumbPercent().y * height
      };
    }
    currentPosition.x += deltaX;
    currentPosition.y += -deltaY;
    const xPercent = clamp(currentPosition.x / width, 0, 1);
    const yPercent = clamp(currentPosition.y / height, 0, 1);
    state.setThumbPercent({
      x: xPercent,
      y: yPercent
    });
    local.onChange?.(state.value());
  };
  const onDragEnd = () => {
    state.setIsDragging(false);
    thumbRef()?.focus();
  };
  const getDisplayColor = () => {
    return state.value().withChannelValue("alpha", 1);
  };
  const onHomeKeyDown = (event) => {
    if (!formControlContext.isDisabled()) {
      event.preventDefault();
      event.stopPropagation();
      if (!isLTR()) {
        state.incrementX(state.xPageSize());
      } else {
        state.decrementX(state.xPageSize());
      }
    }
  };
  const onEndKeyDown = (event) => {
    if (!formControlContext.isDisabled()) {
      event.preventDefault();
      event.stopPropagation();
      if (!isLTR()) {
        state.decrementX(state.xPageSize());
      } else {
        state.incrementX(state.xPageSize());
      }
    }
  };
  const onStepKeyDown = (event) => {
    if (!formControlContext.isDisabled()) {
      switch (event.key) {
        case "Left":
        case "ArrowLeft":
          event.preventDefault();
          event.stopPropagation();
          if (!isLTR()) {
            state.incrementX(event.shiftKey ? state.xPageSize() : state.xStep());
          } else {
            state.decrementX(event.shiftKey ? state.xPageSize() : state.xStep());
          }
          break;
        case "Down":
        case "ArrowDown":
          event.preventDefault();
          event.stopPropagation();
          state.decrementY(event.shiftKey ? state.yPageSize() : state.yStep());
          break;
        case "Up":
        case "ArrowUp":
          event.preventDefault();
          event.stopPropagation();
          state.incrementY(event.shiftKey ? state.yPageSize() : state.yStep());
          break;
        case "Right":
        case "ArrowRight":
          event.preventDefault();
          event.stopPropagation();
          if (!isLTR()) {
            state.decrementX(event.shiftKey ? state.xPageSize() : state.xStep());
          } else {
            state.incrementX(event.shiftKey ? state.xPageSize() : state.xStep());
          }
          break;
        case "Home":
          onHomeKeyDown(event);
          break;
        case "End":
          onEndKeyDown(event);
          break;
        case "PageUp":
          event.preventDefault();
          event.stopPropagation();
          state.incrementY(state.yPageSize());
          break;
        case "PageDown":
          event.preventDefault();
          event.stopPropagation();
          state.decrementY(state.yPageSize());
          break;
      }
    }
  };
  const context = {
    state,
    xName: () => local.xName,
    yName: () => local.yName,
    onDragStart,
    onDrag,
    onDragEnd,
    translations: () => local.translations,
    getDisplayColor,
    onStepKeyDown,
    backgroundRef,
    setBackgroundRef,
    thumbRef,
    setThumbRef,
    generateId: createGenerateId(() => access(formControlProps.id))
  };
  return createComponent(FormControlContext.Provider, {
    value: formControlContext,
    get children() {
      return createComponent(ColorAreaContext.Provider, {
        value: context,
        get children() {
          return createComponent(Polymorphic, mergeProps({
            as: "div",
            ref(r$) {
              const _ref$ = mergeRefs((el) => ref = el, local.ref);
              typeof _ref$ === "function" && _ref$(r$);
            },
            role: "group",
            get id() {
              return access(formControlProps.id);
            }
          }, () => formControlContext.dataset(), others));
        }
      });
    }
  });
}
function ColorAreaThumb(props) {
  const context = useColorAreaContext();
  const formControlContext = useFormControlContext();
  const [local, others] = splitProps(props, ["style", "aria-label", "onKeyDown", "onPointerDown", "onPointerMove", "onPointerUp"]);
  const ariaLabel = () => {
    const xChannel = context.state.channels().xChannel;
    const yChannel = context.state.channels().yChannel;
    const xChannelName = `${context.state.value().getChannelName(xChannel, COLOR_INTL_TRANSLATIONS)} ${context.state.value().formatChannelValue(xChannel)}`;
    const yChannelName = `${context.state.value().getChannelName(yChannel, COLOR_INTL_TRANSLATIONS)} ${context.state.value().formatChannelValue(yChannel)}`;
    const colorName = context.state.value().getColorName(COLOR_INTL_TRANSLATIONS);
    return local["aria-label"] ?? [xChannelName, yChannelName, colorName].join(", ");
  };
  const onKeyDown = (e) => {
    callHandler(e, local.onKeyDown);
    context.onStepKeyDown(e);
  };
  let startPosition = {
    x: 0,
    y: 0
  };
  const onPointerDown = (e) => {
    callHandler(e, local.onPointerDown);
    const target = e.currentTarget;
    e.preventDefault();
    e.stopPropagation();
    target.setPointerCapture(e.pointerId);
    target.focus();
    startPosition = {
      x: e.clientX,
      y: e.clientY
    };
    context.onDragStart?.([context.state.xValue(), context.state.yMaxValue() - context.state.yValue()]);
  };
  const onPointerMove = (e) => {
    e.stopPropagation();
    callHandler(e, local.onPointerMove);
    const target = e.currentTarget;
    if (target.hasPointerCapture(e.pointerId)) {
      const delta = {
        deltaX: e.clientX - startPosition.x,
        deltaY: e.clientY - startPosition.y
      };
      context.onDrag?.(delta);
      startPosition = {
        x: e.clientX,
        y: e.clientY
      };
    }
  };
  const onPointerUp = (e) => {
    e.stopPropagation();
    callHandler(e, local.onPointerUp);
    const target = e.currentTarget;
    if (target.hasPointerCapture(e.pointerId)) {
      target.releasePointerCapture(e.pointerId);
      context.onDragEnd?.();
    }
  };
  return createComponent(Polymorphic, mergeProps({
    as: "span",
    ref(r$) {
      const _ref$ = mergeRefs(context.setThumbRef, props.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    role: "presentation",
    get tabIndex() {
      return context.state.isDisabled() ? void 0 : 0;
    },
    get style() {
      return combineStyle({
        position: "absolute",
        left: `${context.state.getThumbPosition().x * 100}%`,
        top: `${context.state.getThumbPosition().y * 100}%`,
        transform: "translate(-50%, -50%)",
        "forced-color-adjust": "none",
        "touch-action": "none",
        "--kb-color-current": context.state.value().toString()
      }, local.style);
    },
    get ["aria-label"]() {
      return ariaLabel();
    },
    onKeyDown,
    onPointerDown,
    onPointerMove,
    onPointerUp
  }, () => formControlContext.dataset(), others));
}
var ColorArea = Object.assign(ColorAreaRoot, {
  Description: FormControlDescription,
  ErrorMessage: FormControlErrorMessage,
  Label: FormControlLabel,
  Background: ColorAreaBackground,
  Thumb: ColorAreaThumb,
  HiddenInputX: ColorAreaHiddenInputX,
  HiddenInputY: ColorAreaHiddenInputY
});
var ColorSliderContext = createContext();
function useColorSliderContext() {
  const context = useContext(ColorSliderContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useColorSliderContext` must be used within a `ColorSlider.Root` component");
  }
  return context;
}
function ColorSliderRoot(props) {
  const defaultId = `colorslider-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    translations: COLOR_INTL_TRANSLATIONS,
    defaultValue: parseColor("hsl(0, 100%, 50%)")
  }, props);
  const [local, others] = splitProps(mergedProps, ["value", "defaultValue", "onChange", "onChangeEnd", "channel", "colorSpace", "getValueLabel", "translations"]);
  const [value, setValue] = createControllableSignal({
    value: () => local.value,
    defaultValue: () => local.defaultValue,
    onChange: (value2) => local.onChange?.(value2)
  });
  const color = createMemo(() => {
    return local.colorSpace ? value().toFormat(local.colorSpace) : value();
  });
  const onChange = (value2) => {
    setValue(color().withChannelValue(local.channel, value2[0]));
  };
  const onChangeEnd = (value2) => {
    local.onChangeEnd?.(color().withChannelValue(local.channel, value2[0]));
  };
  const getValueLabel = createMemo(() => {
    if (local.getValueLabel) {
      return local.getValueLabel(color());
    }
    return color().formatChannelValue(local.channel);
  });
  const getDisplayColor = createMemo(() => {
    switch (local.channel) {
      case "hue":
        return parseColor(`hsl(${color().getChannelValue("hue")}, 100%, 50%)`);
      case "lightness":
      case "brightness":
      case "saturation":
      case "red":
      case "green":
      case "blue":
        return color().withChannelValue("alpha", 1);
      case "alpha": {
        return color();
      }
      default:
        throw new Error(`Unknown color channel: ${local.channel}`);
    }
  });
  const context = {
    value: color,
    channel: () => local.channel,
    getDisplayColor,
    translations: () => local.translations
  };
  return createComponent(ColorSliderContext.Provider, {
    value: context,
    get children() {
      return createComponent(SliderRoot, mergeProps({
        get value() {
          return [color().getChannelValue(local.channel)];
        },
        onChange,
        onChangeEnd,
        getValueLabel
      }, () => color().getChannelRange(local.channel), others));
    }
  });
}
function ColorSliderThumb(props) {
  const context = useColorSliderContext();
  const [local, others] = splitProps(props, ["style"]);
  const valueText = createMemo(() => {
    const formattedValue = context.value()?.formatChannelValue(context.channel());
    if (context.channel() === "hue") {
      return `${formattedValue}, ${context.getDisplayColor().getHueName(context.translations())}`;
    }
    if (context.channel() !== "alpha") {
      return `${formattedValue}, ${context.getDisplayColor().getColorName(context.translations())}`;
    }
    return formattedValue;
  });
  return createComponent(SliderThumb, mergeProps({
    get style() {
      return combineStyle({
        "forced-color-adjust": "none",
        "--kb-color-current": context.value().toString()
      }, local.style);
    },
    get ["aria-valuetext"]() {
      return valueText();
    }
  }, others));
}
function ColorSliderTrack(props) {
  const sliderContext = useSliderContext();
  const context = useColorSliderContext();
  const [local, others] = splitProps(props, ["style"]);
  const {
    direction
  } = useLocale();
  const backgroundStyles = createMemo(() => {
    let to;
    if (sliderContext.state.orientation() === "vertical") {
      to = "top";
    } else if (direction() === "ltr") {
      to = "right";
    } else {
      to = "left";
    }
    switch (context.channel()) {
      case "hue": {
        const stops = [0, 60, 120, 180, 240, 300, 360].map((hue2) => context.getDisplayColor().withChannelValue("hue", hue2).toString("css")).join(", ");
        return `linear-gradient(to ${to}, ${stops})`;
      }
      case "lightness": {
        const min2 = sliderContext.state.getThumbMinValue(0);
        const max2 = sliderContext.state.getThumbMaxValue(0);
        const start = context.getDisplayColor().withChannelValue(context.channel(), min2).toString("css");
        const middle = context.getDisplayColor().withChannelValue(context.channel(), (max2 - min2) / 2).toString("css");
        const end = context.getDisplayColor().withChannelValue(context.channel(), max2).toString("css");
        return `linear-gradient(to ${to}, ${start}, ${middle}, ${end})`;
      }
      case "saturation":
      case "brightness":
      case "red":
      case "green":
      case "blue":
      case "alpha": {
        const start = context.getDisplayColor().withChannelValue(context.channel(), sliderContext.state.getThumbMinValue(0)).toString("css");
        const end = context.getDisplayColor().withChannelValue(context.channel(), sliderContext.state.getThumbMaxValue(0)).toString("css");
        return `linear-gradient(to ${to}, ${start}, ${end})`;
      }
      default:
        throw new Error(`Unknown color channel: ${context.channel()}`);
    }
  });
  return createComponent(SliderTrack, mergeProps({
    get style() {
      return combineStyle({
        "forced-color-adjust": "none",
        background: backgroundStyles()
      }, local.style);
    }
  }, others));
}
var ColorSlider = Object.assign(ColorSliderRoot, {
  Description: FormControlDescription,
  ErrorMessage: FormControlErrorMessage,
  Input: SliderInput,
  Label: FormControlLabel,
  Thumb: ColorSliderThumb,
  Track: ColorSliderTrack,
  ValueLabel: SliderValueLabel
});
function ColorChannelFieldRoot(props) {
  const defaultId = `colorchannelfield-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId
  }, props);
  const [local, others] = splitProps(mergedProps, ["value", "defaultValue", "onChange", "channel", "colorSpace"]);
  const [value, setValue] = createControllableSignal({
    value: () => local.value,
    defaultValue: () => local.defaultValue ?? parseColor("hsl(0, 100%, 50%)"),
    onChange: (value2) => local.onChange?.(value2)
  });
  const color = createMemo(() => local.colorSpace ? value().toFormat(local.colorSpace) : value());
  const range = createMemo(() => color().getChannelRange(local.channel));
  const formatOptions = createMemo(() => color().getChannelFormatOptions(local.channel));
  const multiplier = createMemo(() => formatOptions().style === "percent" && range().maxValue === 100 ? 100 : 1);
  const onRawValueChange = (value2) => {
    if (Number.isNaN(value2)) {
      setValue(color().withChannelValue(local.channel, Number.NaN));
      return;
    }
    const clampedValue = clamp(value2 * multiplier(), range().minValue, range().maxValue);
    const digits = formatOptions().maximumFractionDigits ?? 0;
    const roundedValue = Math.round(clampedValue * 10 ** digits) / 10 ** digits;
    setValue(color().withChannelValue(local.channel, roundedValue));
  };
  return createComponent(NumberFieldRoot, mergeProps({
    get rawValue() {
      return memo(() => !!Number.isNaN(color().getChannelValue(local.channel)))() ? void 0 : color().getChannelValue(local.channel) / multiplier();
    },
    get minValue() {
      return range().minValue / multiplier();
    },
    get maxValue() {
      return range().maxValue / multiplier();
    },
    get step() {
      return range().step / multiplier();
    },
    get formatOptions() {
      return formatOptions();
    },
    onRawValueChange
  }, others));
}
var ColorChannelField = Object.assign(ColorChannelFieldRoot, {
  Description: FormControlDescription,
  ErrorMessage: FormControlErrorMessage,
  HiddenInput: NumberFieldHiddenInput,
  Input: NumberFieldInput,
  IncrementTrigger: NumberFieldIncrementTrigger,
  DecrementTrigger: NumberFieldDecrementTrigger,
  Label: FormControlLabel
});

// src/utilities/colorUtils.ts
function normalizeHex(value) {
  const v = value.trim().replace(/^(#|0x)/, "");
  if (/^[0-9a-fA-F]{6}$/.test(v)) return "#" + v.toLowerCase();
  if (/^[0-9a-fA-F]{8}$/.test(v)) return "#" + v.toLowerCase();
  if (/^[0-9a-fA-F]{3}$/.test(v)) {
    const r = v[0] + v[0];
    const g = v[1] + v[1];
    const b = v[2] + v[2];
    return ("#" + r + g + b).toLowerCase();
  }
  return "";
}
function rgbaToHex(r, g, b, a) {
  const toHex = (n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0");
  const rr = toHex(r);
  const gg = toHex(g);
  const bb = toHex(b);
  return "#" + rr + gg + bb;
}

// src/components/forms/ColorPicker/ColorPicker.tsx
var _tmpl$136 = /* @__PURE__ */ template(`<span class="text-danger-500 ml-0.5"aria-hidden=true>*`);
var _tmpl$233 = /* @__PURE__ */ template(`<span class="text-xs text-ink-500">`);
var _tmpl$329 = /* @__PURE__ */ template(`<div class="flex items-center justify-between gap-2 mb-1.5"><label>`);
var _tmpl$428 = /* @__PURE__ */ template(`<div class="flex flex-wrap gap-1.5"><button type=button>`);
var _tmpl$525 = /* @__PURE__ */ template(`<p class="mt-2 text-sm text-ink-500">`);
var _tmpl$624 = /* @__PURE__ */ template(`<p class="mt-2 text-sm text-danger-600">`);
var _tmpl$721 = /* @__PURE__ */ template(`<div><div class="flex flex-wrap items-center gap-2">`);
var _tmpl$820 = /* @__PURE__ */ template(`<button type=button>`);
var _tmpl$916 = /* @__PURE__ */ template(`<div class="mb-3 flex gap-1 rounded-lg bg-surface-overlay p-1">`);
var _tmpl$09 = /* @__PURE__ */ template(`<div class="flex flex-1 items-center gap-2"><input type=text class="w-full rounded-lg border border-surface-border bg-surface-raised px-2 py-1.5 font-mono text-sm text-ink-900">`);
var _tmpl$137 = /* @__PURE__ */ template(`<div class="flex items-center gap-1">`);
var _tmpl$1013 = /* @__PURE__ */ template(`<div class=mb-4><p class="mb-1.5 text-xs font-medium text-ink-500"></p><div class="flex flex-wrap gap-1.5">`);
var _tmpl$1112 = /* @__PURE__ */ template(`<div class="w-[320px] overflow-hidden rounded-xl border border-surface-border bg-surface-raised p-4 shadow-xl"><div class="mb-3 flex items-center justify-between"><span class="text-sm font-semibold text-ink-900"></span><button type=button class="rounded p-1 text-ink-400 hover:bg-surface-overlay hover:text-ink-600"></button></div><div class=mb-3></div><div class=mb-3></div><div class="mb-4 flex flex-wrap items-center gap-2"></div><div class="flex justify-end gap-2">`);
var _tmpl$1210 = /* @__PURE__ */ template(`<button type=button class="h-7 w-7 shrink-0 rounded-md border border-surface-border shadow-sm transition hover:scale-105 outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var DEFAULT_PRESETS = ["#000000", "#374151", "#6b7280", "#9ca3af", "#d1d5db", "#ffffff", "#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#8b5cf6", "#ec4899"];
function colorToHex(c) {
  const rgb = c.toFormat("rgb");
  const r = Math.round(rgb.getChannelValue("red"));
  const g = Math.round(rgb.getChannelValue("green"));
  const b = Math.round(rgb.getChannelValue("blue"));
  return rgbaToHex(r, g, b);
}
function safeParseColor(hex) {
  const normalized = normalizeHex(hex);
  if (!normalized) return parseColor("#000000");
  try {
    return parseColor(normalized);
  } catch {
    return parseColor("#000000");
  }
}
function ColorPicker(props) {
  const [local, rest] = splitProps(props, ["value", "onValueChange", "presets", "label", "error", "helperText", "bare", "required", "optional", "onErrorClear", "size", "disabled", "class", "lastUsedCount", "allowedFormats", "predefined"]);
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const triggerId = createUniqueId();
  const hasError = () => !!local.error;
  const presets = () => local.presets ?? [...DEFAULT_PRESETS];
  const lastUsedMax = () => local.lastUsedCount ?? 9;
  const [customOpen, setCustomOpen] = createSignal(false);
  const [lastUsed, setLastUsed] = createSignal([]);
  const currentHex = () => {
    const v = local.value?.trim();
    if (!v) return "";
    return normalizeHex(v);
  };
  const addToLastUsed = (hex) => {
    const n = normalizeHex(hex);
    if (!n) return;
    setLastUsed((prev) => {
      const next = [n, ...prev.filter((c) => c !== n)].slice(0, lastUsedMax());
      return next;
    });
  };
  const handlePresetClick = (hex) => {
    const n = normalizeHex(hex);
    if (n) {
      if (local.error && local.onErrorClear) local.onErrorClear();
      local.onValueChange?.(n);
      addToLastUsed(n);
    }
  };
  const handleCustomApply = (hex) => {
    const n = normalizeHex(hex);
    if (!n) return;
    if (local.error && local.onErrorClear) local.onErrorClear();
    local.onValueChange?.(n);
    addToLastUsed(n);
    setCustomOpen(false);
  };
  const presetSet = createMemo(() => new Set(presets().map(normalizeHex).filter(Boolean)));
  const isPreset = (hex) => presetSet().has(normalizeHex(hex));
  return (() => {
    var _el$ = _tmpl$721(), _el$6 = _el$.firstChild;
    spread(_el$, mergeProps({
      get ["class"]() {
        return cn("w-full", local.class);
      }
    }, rest), false, true);
    insert(_el$, createComponent(Show, {
      get when() {
        return memo(() => !!!local.bare)() && local.label;
      },
      get children() {
        var _el$2 = _tmpl$329(), _el$3 = _el$2.firstChild;
        setAttribute(_el$3, "for", triggerId);
        insert(_el$3, () => local.label, null);
        insert(_el$3, createComponent(Show, {
          get when() {
            return local.required;
          },
          get children() {
            return _tmpl$136();
          }
        }), null);
        insert(_el$2, createComponent(Show, {
          get when() {
            return memo(() => !!!local.required)() && local.optional;
          },
          get children() {
            var _el$5 = _tmpl$233();
            insert(_el$5, () => zh() ? "\u9009\u586B" : "optional");
            return _el$5;
          }
        }), null);
        effect(() => className(_el$3, cn("block text-sm font-medium", hasError() ? "text-danger-600" : "text-ink-700")));
        return _el$2;
      }
    }), _el$6);
    insert(_el$6, createComponent(Popover, {
      get open() {
        return customOpen();
      },
      onOpenChange: setCustomOpen,
      get children() {
        return [createComponent(Popover.Trigger, {
          as: "button",
          type: "button",
          id: triggerId,
          get disabled() {
            return local.disabled;
          },
          get ["class"]() {
            return cn("h-10 w-10 shrink-0 rounded-lg border-2 shadow-sm transition outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 disabled:opacity-50 disabled:cursor-pointer", hasError() ? "border-danger-500 hover:border-danger-600" : "border-surface-border hover:border-ink-300");
          },
          get style() {
            return {
              "background-color": currentHex() || "transparent"
            };
          },
          get title() {
            return zh() ? "\u9009\u62E9\u989C\u8272" : "Choose color";
          },
          get ["aria-label"]() {
            return zh() ? "\u9009\u62E9\u989C\u8272" : "Choose color";
          }
        }), createComponent(Popover.Portal, {
          get children() {
            return createComponent(Popover.Content, {
              "class": "z-[200] outline-none",
              get children() {
                return createComponent(ColorPickerCustomPanel, {
                  get value() {
                    return currentHex();
                  },
                  get isOpen() {
                    return customOpen();
                  },
                  onApply: handleCustomApply,
                  onCancel: () => setCustomOpen(false),
                  get lastUsed() {
                    return lastUsed();
                  },
                  onLastUsedClick: (hex) => {
                    handleCustomApply(hex);
                  },
                  get allowedFormats() {
                    return local.allowedFormats ?? ["hex"];
                  },
                  get predefined() {
                    return local.predefined;
                  }
                });
              }
            });
          }
        })];
      }
    }), null);
    insert(_el$6, createComponent(Show, {
      get when() {
        return (local.size ?? "md") !== "sm";
      },
      get children() {
        var _el$7 = _tmpl$428(), _el$8 = _el$7.firstChild;
        insert(_el$7, createComponent(For, {
          get each() {
            return presets();
          },
          children: (hex) => (() => {
            var _el$1 = _tmpl$820();
            _el$1.$$click = () => handlePresetClick(hex);
            setStyleProperty(_el$1, "background-color", hex);
            setAttribute(_el$1, "title", hex);
            effect((_p$) => {
              var _v$5 = cn("h-8 w-8 shrink-0 rounded-full border-2 shadow-sm transition hover:scale-105 outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50", normalizeHex(hex) === currentHex() ? "border-primary-500 ring-2 ring-primary-200" : "border-surface-border hover:border-ink-300"), _v$6 = zh() ? `\u5C06\u989C\u8272\u8BBE\u7F6E\u4E3A ${hex}` : `Set color to ${hex}`, _v$7 = local.disabled;
              _v$5 !== _p$.e && className(_el$1, _p$.e = _v$5);
              _v$6 !== _p$.t && setAttribute(_el$1, "aria-label", _p$.t = _v$6);
              _v$7 !== _p$.a && (_el$1.disabled = _p$.a = _v$7);
              return _p$;
            }, {
              e: void 0,
              t: void 0,
              a: void 0
            });
            return _el$1;
          })()
        }), _el$8);
        _el$8.$$click = () => setCustomOpen(true);
        insert(_el$8, () => icons.pipette({
          class: "h-4 w-4",
          "aria-hidden": "true"
        }));
        effect((_p$) => {
          var _v$ = cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-surface-border bg-surface-base text-ink-500 transition hover:border-primary-400 hover:bg-primary-50 hover:text-primary-600 outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50", !isPreset(currentHex()) && currentHex() ? "border-primary-400 bg-primary-50 text-primary-600" : ""), _v$2 = zh() ? "\u81EA\u5B9A\u4E49\u989C\u8272" : "Custom color", _v$3 = zh() ? "\u81EA\u5B9A\u4E49\u989C\u8272" : "Custom color", _v$4 = local.disabled;
          _v$ !== _p$.e && className(_el$8, _p$.e = _v$);
          _v$2 !== _p$.t && setAttribute(_el$8, "title", _p$.t = _v$2);
          _v$3 !== _p$.a && setAttribute(_el$8, "aria-label", _p$.a = _v$3);
          _v$4 !== _p$.o && (_el$8.disabled = _p$.o = _v$4);
          return _p$;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0
        });
        return _el$7;
      }
    }), null);
    insert(_el$, createComponent(Show, {
      get when() {
        return memo(() => !!(!local.bare && local.helperText))() && !hasError();
      },
      get children() {
        var _el$9 = _tmpl$525();
        insert(_el$9, () => local.helperText);
        return _el$9;
      }
    }), null);
    insert(_el$, createComponent(Show, {
      get when() {
        return memo(() => !!!local.bare)() && hasError();
      },
      get children() {
        var _el$0 = _tmpl$624();
        insert(_el$0, () => local.error);
        return _el$0;
      }
    }), null);
    return _el$;
  })();
}
function isValidHex(v) {
  const hex = v.trim().replace(/^#/, "");
  return /^[0-9a-fA-F]{3}$/.test(hex) || /^[0-9a-fA-F]{6}$/.test(hex) || /^[0-9a-fA-F]{8}$/.test(hex);
}
function ColorPickerCustomPanel(props) {
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const formats = () => props.allowedFormats;
  const defaultFormat = () => formats().includes("hex") ? "hex" : formats()[0] ?? "hex";
  const [format, setFormat] = createSignal(defaultFormat());
  const thumbBaseClass = "absolute rounded-full border-2 border-white shadow touch-none";
  createEffect(() => {
    if (!props.allowedFormats.includes(format())) setFormat(defaultFormat());
  });
  const initialColor = () => {
    const v = props.value;
    if (v && isValidHex(v)) return safeParseColor(normalizeHex(v));
    return parseColor("#000000");
  };
  const [color, setColor] = createSignal(initialColor());
  const [hexText, setHexText] = createSignal(colorToHex(initialColor()));
  createEffect(on(() => props.isOpen ?? false, (open, wasOpen) => {
    if (open && !wasOpen && props.value && isValidHex(props.value)) {
      const c = safeParseColor(normalizeHex(props.value));
      setColor(c);
      setHexText(colorToHex(c));
    }
  }, {
    defer: true
  }));
  const hex = () => colorToHex(color());
  createEffect(on(hex, setHexText));
  const formatTabs = [{
    id: "hex",
    label: "Hex"
  }, {
    id: "rgb",
    label: "RGB"
  }, {
    id: "hsl",
    label: "HSL"
  }, {
    id: "hsb",
    label: "HSB"
  }];
  const visibleFormatTabs = () => formatTabs.filter((tab) => props.allowedFormats.includes(tab.id));
  const showFormatTabs = () => visibleFormatTabs().length > 1;
  return (() => {
    var _el$10 = _tmpl$1112(), _el$11 = _el$10.firstChild, _el$12 = _el$11.firstChild, _el$13 = _el$12.nextSibling, _el$14 = _el$11.nextSibling, _el$15 = _el$14.nextSibling, _el$17 = _el$15.nextSibling, _el$35 = _el$17.nextSibling;
    insert(_el$12, () => zh() ? "\u989C\u8272\u9009\u62E9\u5668" : "Color Picker");
    addEventListener(_el$13, "click", props.onCancel, true);
    insert(_el$13, () => icons.close({
      class: "h-4 w-4",
      "aria-hidden": "true"
    }));
    insert(_el$14, createComponent(ColorArea, {
      get value() {
        return color();
      },
      onChange: setColor,
      colorSpace: "hsb",
      xChannel: "saturation",
      yChannel: "brightness",
      "class": "relative block w-full",
      get children() {
        return [createComponent(ColorArea.Background, {
          "class": "relative block h-32 w-full rounded-lg border border-surface-border cursor-crosshair touch-none"
        }), createComponent(ColorArea.Thumb, {
          get ["class"]() {
            return cn("pointer-events-none h-4 w-4 shadow-md [transform:translate(-50%,-50%)]", thumbBaseClass);
          },
          get children() {
            return [createComponent(ColorArea.HiddenInputX, {}), createComponent(ColorArea.HiddenInputY, {})];
          }
        })];
      }
    }));
    insert(_el$15, createComponent(ColorSlider, {
      channel: "hue",
      get value() {
        return color();
      },
      onChange: setColor,
      colorSpace: "hsb",
      get children() {
        return createComponent(ColorSlider.Track, {
          "class": "relative block h-6 w-full rounded-full border border-surface-border cursor-pointer touch-none",
          get children() {
            return createComponent(ColorSlider.Thumb, {
              get ["class"]() {
                return cn("h-6 w-6", thumbBaseClass);
              },
              style: {
                top: "calc(50%)",
                transform: "translate(-50%, -50%)"
              },
              get children() {
                return createComponent(ColorSlider.Input, {
                  "class": "sr-only"
                });
              }
            });
          }
        });
      }
    }));
    insert(_el$10, createComponent(Show, {
      get when() {
        return showFormatTabs();
      },
      get children() {
        var _el$16 = _tmpl$916();
        insert(_el$16, createComponent(For, {
          get each() {
            return visibleFormatTabs();
          },
          children: (tab) => (() => {
            var _el$36 = _tmpl$820();
            _el$36.$$click = () => setFormat(tab.id);
            insert(_el$36, () => tab.label);
            effect(() => className(_el$36, cn("flex-1 rounded-md px-2 py-1.5 text-xs font-medium transition", format() === tab.id ? "bg-surface-raised text-ink-900 shadow-sm" : "text-ink-600 hover:text-ink-900")));
            return _el$36;
          })()
        }));
        return _el$16;
      }
    }), _el$17);
    insert(_el$17, createComponent(Show, {
      get when() {
        return format() === "hex";
      },
      get children() {
        var _el$18 = _tmpl$09(), _el$19 = _el$18.firstChild;
        insert(_el$18, () => icons.pipette({
          class: "h-4 w-4 shrink-0 text-ink-400",
          "aria-hidden": "true"
        }), _el$19);
        _el$19.$$input = (e) => {
          const v = e.target.value;
          setHexText(v);
          if (isValidHex(v)) setColor(safeParseColor(v));
        };
        effect(() => setAttribute(_el$19, "aria-label", zh() ? "\u5341\u516D\u8FDB\u5236\u989C\u8272\u503C" : "Hex color value"));
        effect(() => _el$19.value = hexText());
        return _el$18;
      }
    }), null);
    insert(_el$17, createComponent(Show, {
      get when() {
        return format() === "hsl";
      },
      get children() {
        return [createComponent(ColorChannelField, {
          get value() {
            return color();
          },
          onChange: setColor,
          channel: "hue",
          colorSpace: "hsl",
          get children() {
            var _el$20 = _tmpl$137();
            insert(_el$20, createComponent(ColorChannelField.Label, {
              "class": "sr-only",
              children: "H"
            }), null);
            insert(_el$20, createComponent(ColorChannelField.Input, {
              "class": "w-14 rounded border border-surface-border bg-surface-raised px-1.5 py-1 text-sm text-ink-900"
            }), null);
            return _el$20;
          }
        }), createComponent(ColorChannelField, {
          get value() {
            return color();
          },
          onChange: setColor,
          channel: "saturation",
          colorSpace: "hsl",
          get children() {
            var _el$21 = _tmpl$137();
            insert(_el$21, createComponent(ColorChannelField.Label, {
              "class": "sr-only",
              children: "S"
            }), null);
            insert(_el$21, createComponent(ColorChannelField.Input, {
              "class": "w-14 rounded border border-surface-border bg-surface-raised px-1.5 py-1 text-sm text-ink-900"
            }), null);
            return _el$21;
          }
        }), createComponent(ColorChannelField, {
          get value() {
            return color();
          },
          onChange: setColor,
          channel: "lightness",
          colorSpace: "hsl",
          get children() {
            var _el$22 = _tmpl$137();
            insert(_el$22, createComponent(ColorChannelField.Label, {
              "class": "sr-only",
              children: "L"
            }), null);
            insert(_el$22, createComponent(ColorChannelField.Input, {
              "class": "w-14 rounded border border-surface-border bg-surface-raised px-1.5 py-1 text-sm text-ink-900"
            }), null);
            return _el$22;
          }
        })];
      }
    }), null);
    insert(_el$17, createComponent(Show, {
      get when() {
        return format() === "rgb";
      },
      get children() {
        return [createComponent(ColorChannelField, {
          get value() {
            return color();
          },
          onChange: setColor,
          channel: "red",
          colorSpace: "rgb",
          get children() {
            var _el$23 = _tmpl$137();
            insert(_el$23, createComponent(ColorChannelField.Label, {
              "class": "sr-only",
              children: "R"
            }), null);
            insert(_el$23, createComponent(ColorChannelField.Input, {
              "class": "w-14 rounded border border-surface-border bg-surface-raised px-1.5 py-1 text-sm text-ink-900"
            }), null);
            return _el$23;
          }
        }), createComponent(ColorChannelField, {
          get value() {
            return color();
          },
          onChange: setColor,
          channel: "green",
          colorSpace: "rgb",
          get children() {
            var _el$24 = _tmpl$137();
            insert(_el$24, createComponent(ColorChannelField.Label, {
              "class": "sr-only",
              children: "G"
            }), null);
            insert(_el$24, createComponent(ColorChannelField.Input, {
              "class": "w-14 rounded border border-surface-border bg-surface-raised px-1.5 py-1 text-sm text-ink-900"
            }), null);
            return _el$24;
          }
        }), createComponent(ColorChannelField, {
          get value() {
            return color();
          },
          onChange: setColor,
          channel: "blue",
          colorSpace: "rgb",
          get children() {
            var _el$25 = _tmpl$137();
            insert(_el$25, createComponent(ColorChannelField.Label, {
              "class": "sr-only",
              children: "B"
            }), null);
            insert(_el$25, createComponent(ColorChannelField.Input, {
              "class": "w-14 rounded border border-surface-border bg-surface-raised px-1.5 py-1 text-sm text-ink-900"
            }), null);
            return _el$25;
          }
        })];
      }
    }), null);
    insert(_el$17, createComponent(Show, {
      get when() {
        return format() === "hsb";
      },
      get children() {
        return [createComponent(ColorChannelField, {
          get value() {
            return color();
          },
          onChange: setColor,
          channel: "hue",
          colorSpace: "hsb",
          get children() {
            var _el$26 = _tmpl$137();
            insert(_el$26, createComponent(ColorChannelField.Label, {
              "class": "sr-only",
              children: "H"
            }), null);
            insert(_el$26, createComponent(ColorChannelField.Input, {
              "class": "w-14 rounded border border-surface-border bg-surface-raised px-1.5 py-1 text-sm text-ink-900"
            }), null);
            return _el$26;
          }
        }), createComponent(ColorChannelField, {
          get value() {
            return color();
          },
          onChange: setColor,
          channel: "saturation",
          colorSpace: "hsb",
          get children() {
            var _el$27 = _tmpl$137();
            insert(_el$27, createComponent(ColorChannelField.Label, {
              "class": "sr-only",
              children: "S"
            }), null);
            insert(_el$27, createComponent(ColorChannelField.Input, {
              "class": "w-14 rounded border border-surface-border bg-surface-raised px-1.5 py-1 text-sm text-ink-900"
            }), null);
            return _el$27;
          }
        }), createComponent(ColorChannelField, {
          get value() {
            return color();
          },
          onChange: setColor,
          channel: "brightness",
          colorSpace: "hsb",
          get children() {
            var _el$28 = _tmpl$137();
            insert(_el$28, createComponent(ColorChannelField.Label, {
              "class": "sr-only",
              children: "B"
            }), null);
            insert(_el$28, createComponent(ColorChannelField.Input, {
              "class": "w-14 rounded border border-surface-border bg-surface-raised px-1.5 py-1 text-sm text-ink-900"
            }), null);
            return _el$28;
          }
        })];
      }
    }), null);
    insert(_el$10, createComponent(Show, {
      get when() {
        return props.lastUsed.length > 0;
      },
      get children() {
        var _el$29 = _tmpl$1013(), _el$30 = _el$29.firstChild, _el$31 = _el$30.nextSibling;
        insert(_el$30, () => zh() ? "\u6700\u8FD1\u4F7F\u7528" : "Last used");
        insert(_el$31, createComponent(For, {
          get each() {
            return props.lastUsed;
          },
          children: (hex2) => (() => {
            var _el$37 = _tmpl$1210();
            _el$37.$$click = () => props.onLastUsedClick(hex2);
            setStyleProperty(_el$37, "background-color", hex2);
            setAttribute(_el$37, "title", hex2);
            effect(() => setAttribute(_el$37, "aria-label", zh() ? `\u5C06\u989C\u8272\u8BBE\u7F6E\u4E3A ${hex2}` : `Set color to ${hex2}`));
            return _el$37;
          })()
        }));
        return _el$29;
      }
    }), _el$35);
    insert(_el$10, createComponent(Show, {
      get when() {
        return memo(() => !!props.predefined)() && props.predefined.length > 0;
      },
      get children() {
        var _el$32 = _tmpl$1013(), _el$33 = _el$32.firstChild, _el$34 = _el$33.nextSibling;
        insert(_el$33, () => zh() ? "\u9884\u8BBE" : "Presets");
        insert(_el$34, createComponent(For, {
          get each() {
            return props.predefined;
          },
          children: (hex2) => (() => {
            var _el$38 = _tmpl$1210();
            _el$38.$$click = () => {
              const n = normalizeHex(hex2);
              if (n) props.onApply(n);
            };
            setStyleProperty(_el$38, "background-color", hex2);
            setAttribute(_el$38, "title", hex2);
            effect(() => setAttribute(_el$38, "aria-label", zh() ? `\u5C06\u989C\u8272\u8BBE\u7F6E\u4E3A ${hex2}` : `Set color to ${hex2}`));
            return _el$38;
          })()
        }));
        return _el$32;
      }
    }), _el$35);
    insert(_el$35, createComponent(Button2, {
      variant: "outlined",
      size: "sm",
      get onClick() {
        return props.onCancel;
      },
      get children() {
        return zh() ? "\u53D6\u6D88" : "Cancel";
      }
    }), null);
    insert(_el$35, createComponent(Button2, {
      variant: "primary",
      size: "sm",
      onClick: () => props.onApply(hex()),
      get ["aria-label"]() {
        return zh() ? "\u5E94\u7528\u6240\u9009\u989C\u8272" : "Apply selected color";
      },
      get children() {
        return zh() ? "\u5E94\u7528" : "Apply";
      }
    }), null);
    effect(() => setAttribute(_el$13, "aria-label", zh() ? "\u5173\u95ED" : "Close"));
    return _el$10;
  })();
}
delegateEvents(["click", "input"]);
var _tmpl$138 = /* @__PURE__ */ template(`<div><div class="flex items-end gap-2">`);
var FieldPicker = (props) => {
  const [local] = splitProps(props, ["label", "options", "value", "onValueChange", "onAdd", "addLabel", "addIcon", "addDisabled", "placeholder", "class"]);
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  return (() => {
    var _el$ = _tmpl$138(), _el$2 = _el$.firstChild;
    insert(_el$2, createComponent(Autocomplete, {
      get label() {
        return local.label;
      },
      get value() {
        return local.value;
      },
      get onValueChange() {
        return local.onValueChange;
      },
      get options() {
        return local.options;
      },
      get placeholder() {
        return local.placeholder || (zh() ? "\u641C\u7D22\u5B57\u6BB5..." : "Search fields...");
      },
      "class": "flex-1 min-w-0"
    }), null);
    insert(_el$2, createComponent(Button2, {
      type: "button",
      variant: "outlined",
      size: "md",
      get startIcon() {
        return local.addIcon;
      },
      "class": "shrink-0 h-10",
      get disabled() {
        return local.addDisabled;
      },
      get onClick() {
        return local.onAdd;
      },
      get children() {
        return local.addLabel || (zh() ? "\u6DFB\u52A0" : "Add");
      }
    }), null);
    effect(() => className(_el$, cn("space-y-2", local.class)));
    return _el$;
  })();
};
var _tmpl$139 = /* @__PURE__ */ template(`<div class="flex items-center gap-2 rounded-lg border border-surface-border bg-surface-raised px-4 py-3 text-sm shadow-lg select-none text-ink-700"style=position:fixed;top:0;left:0;pointer-events:none;z-index:50;will-change:transform><span>`);
var _tmpl$234 = /* @__PURE__ */ template(`<div role=list data-sortable-container>`);
var _tmpl$330 = /* @__PURE__ */ template(`<div role=listitem class="flex items-center justify-between rounded-lg border border-surface-border bg-surface-raised px-4 py-3 text-sm select-none"><div class="flex items-center gap-2 text-ink-700"><button type=button></button><span></span></div><div class="flex shrink-0 items-center gap-1">`);
function ReorderableListDragOverlay(props) {
  const icons = useIcons();
  let el;
  const onMove = (e) => {
    if (!el) return;
    el.style.transform = `translate(${e.clientX - 16}px, ${e.clientY - 16}px)`;
  };
  const cleanup = () => document.removeEventListener("pointermove", onMove);
  document.addEventListener("pointermove", onMove);
  document.addEventListener("pointerup", cleanup, {
    once: true
  });
  document.addEventListener("pointercancel", cleanup, {
    once: true
  });
  onCleanup(cleanup);
  return (() => {
    var _el$ = _tmpl$139(), _el$2 = _el$.firstChild;
    var _ref$ = el;
    typeof _ref$ === "function" ? use(_ref$, _el$) : el = _el$;
    insert(_el$, () => icons.dragHandle({
      class: "h-4 w-4 text-ink-400",
      "aria-hidden": "true"
    }), _el$2);
    insert(_el$2, () => props.item.label);
    effect((_p$) => {
      var _v$ = `translate(${props.startX - 16}px, ${props.startY - 16}px)`, _v$2 = props.width != null ? `${props.width}px` : void 0, _v$3 = props.height != null ? `${props.height}px` : void 0;
      _v$ !== _p$.e && setStyleProperty(_el$, "transform", _p$.e = _v$);
      _v$2 !== _p$.t && setStyleProperty(_el$, "width", _p$.t = _v$2);
      _v$3 !== _p$.a && setStyleProperty(_el$, "height", _p$.a = _v$3);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    });
    return _el$;
  })();
}
function ReorderableList(props) {
  const [local, others] = splitProps(props, ["items", "onReorder", "onRemove", "showMoveButtons", "class"]);
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const drag = createSortableDrag({
    items: () => local.items,
    onReorder: local.onReorder
  });
  const showMoveButtons = () => local.showMoveButtons === true;
  const move = (id, direction) => {
    const ids = local.items.map((i) => i.id);
    const index = ids.indexOf(id);
    const nextIndex = direction === "up" ? index - 1 : index + 1;
    if (index === -1 || nextIndex < 0 || nextIndex >= ids.length) return;
    const next = [...ids];
    const [moved] = next.splice(index, 1);
    next.splice(nextIndex, 0, moved);
    local.onReorder(next);
  };
  let pointerX = 0;
  let pointerY = 0;
  let overlayW = 0;
  let overlayH = 0;
  return (() => {
    var _el$3 = _tmpl$234();
    spread(_el$3, mergeProps({
      get ["class"]() {
        return cn("space-y-2 w-full", local.class);
      }
    }, others), false, true);
    insert(_el$3, createComponent(For, {
      get each() {
        return local.items;
      },
      children: (item, index) => {
        const isActive2 = () => drag.activeId() === item.id;
        const transform = () => drag.getTransform(item.id);
        const canMoveUp = () => index() > 0;
        const canMoveDown = () => index() < local.items.length - 1;
        return (() => {
          var _el$4 = _tmpl$330(), _el$5 = _el$4.firstChild, _el$6 = _el$5.firstChild, _el$7 = _el$6.nextSibling, _el$8 = _el$5.nextSibling;
          _el$6.$$pointerdown = (e) => {
            pointerX = e.clientX;
            pointerY = e.clientY;
            const row = e.currentTarget.closest("[data-sortable-id]");
            if (row) {
              const r = row.getBoundingClientRect();
              overlayW = r.width;
              overlayH = r.height;
            }
            drag.handlePointerDown(item.id, e);
          };
          _el$6.$$keydown = (e) => {
            if (e.key === "ArrowUp") {
              e.preventDefault();
              move(item.id, "up");
            } else if (e.key === "ArrowDown") {
              e.preventDefault();
              move(item.id, "down");
            }
          };
          insert(_el$6, () => icons.dragHandle({
            class: "h-4 w-4",
            "aria-hidden": "true"
          }));
          insert(_el$7, () => item.label);
          insert(_el$8, createComponent(Show, {
            get when() {
              return showMoveButtons();
            },
            get children() {
              return [createComponent(Button2, {
                iconOnly: true,
                variant: "ghost",
                size: "xs",
                get icon() {
                  return icons.chevronUp({
                    class: "h-4 w-4",
                    "aria-hidden": "true"
                  });
                },
                get label() {
                  return memo(() => !!zh())() ? `\u4E0A\u79FB ${item.label}` : `Move ${item.label} up`;
                },
                get disabled() {
                  return !canMoveUp();
                },
                onClick: () => move(item.id, "up")
              }), createComponent(Button2, {
                iconOnly: true,
                variant: "ghost",
                size: "xs",
                get icon() {
                  return icons.chevronDown({
                    class: "h-4 w-4",
                    "aria-hidden": "true"
                  });
                },
                get label() {
                  return memo(() => !!zh())() ? `\u4E0B\u79FB ${item.label}` : `Move ${item.label} down`;
                },
                get disabled() {
                  return !canMoveDown();
                },
                onClick: () => move(item.id, "down")
              })];
            }
          }), null);
          insert(_el$8, createComponent(Show, {
            get when() {
              return local.onRemove;
            },
            get children() {
              return createComponent(Button2, {
                iconOnly: true,
                variant: "ghost",
                size: "xs",
                get icon() {
                  return icons.close({
                    class: "h-4 w-4",
                    "aria-hidden": "true"
                  });
                },
                get label() {
                  return memo(() => !!zh())() ? `\u79FB\u9664 ${item.label}` : `Remove ${item.label}`;
                },
                onClick: () => local.onRemove?.(item.id)
              });
            }
          }), null);
          effect((_p$) => {
            var _v$4 = item.id, _v$5 = transform() || void 0, _v$6 = drag.isDragging() && !isActive2() ? "transform 200ms ease" : void 0, _v$7 = isActive2() && drag.isDragging() ? "0" : void 0, _v$8 = isActive2() && drag.isDragging() ? "none" : void 0, _v$9 = cn("inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-ink-400 hover:bg-surface-overlay touch-none", drag.isDragging() ? "cursor-grabbing" : "cursor-grab"), _v$0 = zh() ? `\u62D6\u52A8\u6392\u5E8F ${item.label}` : `Drag to reorder ${item.label}`;
            _v$4 !== _p$.e && setAttribute(_el$4, "data-sortable-id", _p$.e = _v$4);
            _v$5 !== _p$.t && setStyleProperty(_el$4, "transform", _p$.t = _v$5);
            _v$6 !== _p$.a && setStyleProperty(_el$4, "transition", _p$.a = _v$6);
            _v$7 !== _p$.o && setStyleProperty(_el$4, "opacity", _p$.o = _v$7);
            _v$8 !== _p$.i && setStyleProperty(_el$4, "pointer-events", _p$.i = _v$8);
            _v$9 !== _p$.n && className(_el$6, _p$.n = _v$9);
            _v$0 !== _p$.s && setAttribute(_el$6, "aria-label", _p$.s = _v$0);
            return _p$;
          }, {
            e: void 0,
            t: void 0,
            a: void 0,
            o: void 0,
            i: void 0,
            n: void 0,
            s: void 0
          });
          return _el$4;
        })();
      }
    }), null);
    insert(_el$3, createComponent(Show, {
      get when() {
        return drag.activeId();
      },
      children: (activeId) => {
        const item = () => local.items.find((i) => i.id === activeId());
        return createComponent(Show, {
          get when() {
            return item();
          },
          children: (resolved) => createComponent(ReorderableListDragOverlay, {
            get item() {
              return resolved();
            },
            startX: pointerX,
            startY: pointerY,
            width: overlayW,
            height: overlayH
          })
        });
      }
    }), null);
    return _el$3;
  })();
}
delegateEvents(["keydown", "pointerdown"]);

// src/components/forms/relativeDateDefault.ts
var RELATIVE_REGEX = /^today([+-])(\d+)$/;
function parseRelativeDateDefault(stored) {
  const m = stored.trim().match(RELATIVE_REGEX);
  if (m) return { sign: m[1], days: Math.max(0, parseInt(m[2], 10)) };
  return { sign: "+", days: 0 };
}
function formatRelativeDateDefault(sign, days) {
  const d = Math.max(0, Math.floor(days));
  return `today${d === 0 ? "+" : sign}${d}`;
}

// src/components/forms/RelativeDateDefaultInput.tsx
var _tmpl$140 = /* @__PURE__ */ template(`<span class="shrink-0 text-sm font-medium text-ink-700">`);
var _tmpl$235 = /* @__PURE__ */ template(`<span class="shrink-0 text-sm text-ink-500">`);
var SIGN_OPTIONS = [{
  value: "+",
  label: "+"
}, {
  value: "-",
  label: "-"
}];
function RelativeDateDefaultInput(props) {
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const parsed = createMemo(() => parseRelativeDateDefault(props.value));
  const sign = () => parsed().sign;
  const days = () => parsed().days;
  const setSign = (s) => {
    props.onValueChange(formatRelativeDateDefault(s || "+", days()));
  };
  const setDaysFromInput = (v) => {
    const n = v === "" ? 0 : Math.max(0, parseInt(v, 10) || 0);
    props.onValueChange(formatRelativeDateDefault(sign(), n));
  };
  const daysStr = () => String(days());
  return createComponent(Inline, {
    get ["class"]() {
      return cn("flex-nowrap", props.class);
    },
    get children() {
      return [(() => {
        var _el$ = _tmpl$140();
        insert(_el$, () => props.prefixLabel ?? (zh() ? "\u4ECA\u5929" : "Today"));
        return _el$;
      })(), createComponent(Select2, {
        get value() {
          return sign();
        },
        onValueChange: setSign,
        get options() {
          return [...SIGN_OPTIONS];
        },
        "class": "w-36 min-w-0 rounded-lg"
      }), createComponent(Input, {
        bare: true,
        type: "number",
        min: 0,
        step: 1,
        get value() {
          return daysStr();
        },
        onValueChange: setDaysFromInput,
        placeholder: "0",
        "class": "w-24 rounded-lg pr-2"
      }), (() => {
        var _el$2 = _tmpl$235();
        insert(_el$2, () => props.suffixLabel ?? (zh() ? "\u5929" : "day(s)"));
        return _el$2;
      })()];
    }
  });
}

// src/components/actions/DarkModeToggle.tsx
function DarkModeToggle(props) {
  const [scheme, setScheme] = createSignal("light");
  const icons = useIcons();
  const dark = () => scheme() === "dark";
  const key = () => props.storageKey ?? "torch-theme";
  const el = () => props.target?.() ?? document.documentElement;
  let clearSuppressTimeout;
  onCleanup(() => {
    if (clearSuppressTimeout !== void 0) {
      window.clearTimeout(clearSuppressTimeout);
      document.body.removeAttribute("data-switching-theme");
    }
  });
  createEffect(() => {
    if (props.value !== void 0) {
      setScheme(props.value);
      const target = props.target?.() ?? document.documentElement;
      if (target) target.classList.toggle("dark", props.value === "dark");
    }
  });
  onMount(() => {
    if (props.value !== void 0) {
      setScheme(props.value);
      el().classList.toggle("dark", props.value === "dark");
      return;
    }
    const k = key();
    const stored = k !== false ? localStorage.getItem(k) : null;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const initial = stored ? stored === "dark" ? "dark" : "light" : mq.matches ? "dark" : "light";
    setScheme(initial);
    el().classList.toggle("dark", initial === "dark");
    const handleChange = (e) => {
      const currentStored = key() !== false ? localStorage.getItem(key()) : null;
      if (!currentStored && props.value === void 0) {
        setScheme(e.matches ? "dark" : "light");
        el().classList.toggle("dark", e.matches);
      }
    };
    mq.addEventListener("change", handleChange);
    onCleanup(() => mq.removeEventListener("change", handleChange));
    const handleExternalScheme = (e) => {
      if (props.value !== void 0) return;
      const next = e.detail;
      setScheme(next);
    };
    window.addEventListener("torch:scheme", handleExternalScheme);
    onCleanup(() => window.removeEventListener("torch:scheme", handleExternalScheme));
  });
  function applyScheme(next) {
    const suppress = props.suppressTransitions !== false;
    if (suppress) {
      document.body.setAttribute("data-switching-theme", "");
      if (clearSuppressTimeout !== void 0) window.clearTimeout(clearSuppressTimeout);
      clearSuppressTimeout = window.setTimeout(() => {
        document.body.removeAttribute("data-switching-theme");
        clearSuppressTimeout = void 0;
      }, 100);
    }
    if (props.value === void 0) {
      setScheme(next);
      el().classList.toggle("dark", next === "dark");
      const k = key();
      if (k !== false) localStorage.setItem(k, next);
    }
    props.onValueChange?.(next);
    window.dispatchEvent(new CustomEvent("torch:scheme", {
      detail: next
    }));
  }
  function toggle() {
    applyScheme(dark() ? "light" : "dark");
  }
  const variant = () => props.variant ?? "icon";
  return createComponent(Show, {
    get when() {
      return variant() === "switch";
    },
    get fallback() {
      return createComponent(Button2, {
        variant: "ghost",
        size: "sm",
        iconOnly: true,
        get icon() {
          return memo(() => !!dark())() ? icons.sun({
            class: "h-4 w-4",
            "aria-hidden": "true"
          }) : icons.moon({
            class: "h-4 w-4",
            "aria-hidden": "true"
          });
        },
        get label() {
          return dark() ? "Switch to Light mode" : "Switch to Dark mode";
        },
        get ["aria-pressed"]() {
          return dark() ? "true" : "false";
        },
        onClick: toggle,
        get ["class"]() {
          return props.class;
        }
      });
    },
    get children() {
      return createComponent(Switch3, {
        "data-theme-toggle": "",
        fullWidth: false,
        "class": "flex h-9 w-auto items-center",
        get controlClass() {
          return cn(props.class, "data-[checked]:border-surface-border");
        },
        variant: "icon",
        trackColor: "var(--surface-dim)",
        trackCheckedColor: "var(--surface-dim)",
        get checked() {
          return dark();
        },
        onValueChange: (checked) => applyScheme(checked ? "dark" : "light"),
        get ["aria-label"]() {
          return dark() ? "Switch to Light mode" : "Switch to Dark mode";
        },
        get thumbOffIcon() {
          return icons.sun({
            class: "h-2.5 w-2.5 text-ink-700",
            "aria-hidden": "true"
          });
        },
        get thumbOnIcon() {
          return icons.moon({
            class: "h-2.5 w-2.5 text-ink-700",
            "aria-hidden": "true"
          });
        }
      });
    }
  });
}

// src/components/feedback/AlertDialog.tsx
var _tmpl$141 = /* @__PURE__ */ template(`<div><div class="mt-6 flex justify-end gap-3">`);
var _tmpl$236 = /* @__PURE__ */ template(`<div class="fixed left-1/2 top-1/2 z-[101] w-full max-w-md -translate-x-1/2 -translate-y-1/2 p-4">`);
var DEFAULT_DURATION_MS2 = 200;
var EXIT_DURATION_MS = Math.round(DEFAULT_DURATION_MS2 * 0.8);
var alertDialogStyles = `
@keyframes torchui-alert-overlay-fade-in {
	from { opacity: 0; }
	to { opacity: 1; }
}
@keyframes torchui-alert-overlay-fade-out {
	from { opacity: 1; }
	to { opacity: 0; }
}
@keyframes torchui-alert-panel-scale-in {
	from { opacity: 0; transform: scale(0.96); }
	to { opacity: 1; transform: scale(1); }
}
@keyframes torchui-alert-panel-scale-out {
	from { opacity: 1; transform: scale(1); }
	to { opacity: 0; transform: scale(0.96); }
}
.torchui-alert-dialog-overlay {
	animation: torchui-alert-overlay-fade-out ${EXIT_DURATION_MS}ms ease-in forwards;
}
.torchui-alert-dialog-overlay[data-expanded] {
	animation: torchui-alert-overlay-fade-in ${DEFAULT_DURATION_MS2}ms ease-out forwards;
}
.torchui-alert-dialog-content {
	animation: torchui-alert-panel-scale-out ${EXIT_DURATION_MS}ms ease-in forwards;
}
.torchui-alert-dialog-content[data-expanded] {
	animation: torchui-alert-panel-scale-in ${DEFAULT_DURATION_MS2}ms ease-out forwards;
}
`;
var STYLE_ID2 = "torchui-alert-dialog-styles";
function ensureAlertStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById(STYLE_ID2)) return;
  const style3 = document.createElement("style");
  style3.id = STYLE_ID2;
  style3.textContent = alertDialogStyles;
  document.head.appendChild(style3);
}
function AlertDialog2(props) {
  const [local] = splitProps(props, ["open", "onOpenChange", "onCancel", "title", "description", "confirmLabel", "cancelLabel", "onConfirm", "destructive", "class", "overlayClass"]);
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  onMount(ensureAlertStyles);
  const [pending, setPending] = createSignal(false);
  let closingFromConfirm = false;
  const handleOpenChange = (isOpen) => {
    if (!isOpen) {
      if (!closingFromConfirm) local.onCancel?.();
      closingFromConfirm = false;
    }
    local.onOpenChange?.(isOpen);
  };
  const handleConfirm = async () => {
    if (pending()) return;
    setPending(true);
    try {
      await local.onConfirm?.();
      closingFromConfirm = true;
      handleOpenChange(false);
    } catch {
    } finally {
      setPending(false);
    }
  };
  return createComponent(AlertDialog, {
    get open() {
      return local.open;
    },
    onOpenChange: handleOpenChange,
    get children() {
      return createComponent(AlertDialog.Portal, {
        get children() {
          return [createComponent(AlertDialog.Overlay, {
            get ["class"]() {
              return cn("torchui-alert-dialog-overlay fixed inset-0 z-[100]", "bg-black/30 dark:bg-black/50 backdrop-blur-md dark:backdrop-blur-sm", local.overlayClass);
            }
          }), (() => {
            var _el$ = _tmpl$236();
            insert(_el$, createComponent(AlertDialog.Content, {
              "class": "torchui-alert-dialog-content block w-full",
              onInteractOutside: (e) => e.preventDefault(),
              get children() {
                var _el$2 = _tmpl$141(), _el$3 = _el$2.firstChild;
                insert(_el$2, createComponent(AlertDialog.Title, {
                  "class": "text-lg font-semibold text-ink-900",
                  get children() {
                    return local.title;
                  }
                }), _el$3);
                insert(_el$2, createComponent(Show, {
                  get when() {
                    return local.description;
                  },
                  get children() {
                    return createComponent(AlertDialog.Description, {
                      "class": "mt-2 text-sm text-ink-500",
                      get children() {
                        return local.description;
                      }
                    });
                  }
                }), _el$3);
                insert(_el$3, createComponent(AlertDialog.CloseButton, {
                  as: Button2,
                  variant: "outlined",
                  size: "sm",
                  get children() {
                    return local.cancelLabel ?? (zh() ? "\u53D6\u6D88" : "Cancel");
                  }
                }), null);
                insert(_el$3, createComponent(Button2, {
                  get variant() {
                    return local.destructive ? "danger" : "primary";
                  },
                  size: "sm",
                  get disabled() {
                    return pending();
                  },
                  onClick: handleConfirm,
                  get children() {
                    return local.confirmLabel ?? (zh() ? "\u786E\u8BA4" : "Confirm");
                  }
                }), null);
                effect(() => className(_el$2, cn("torchui-alert-dialog-content-panel rounded-2xl border border-surface-border bg-surface-raised p-6 shadow-xl dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,.5)]", local.class)));
                return _el$2;
              }
            }));
            return _el$;
          })()];
        }
      });
    }
  });
}
var _tmpl$145 = /* @__PURE__ */ template(`<span>`);
var _tmpl$237 = /* @__PURE__ */ template(`<span class="shrink-0 whitespace-nowrap text-sm font-medium text-ink-500">`);
var weightClasses = {
  thin: "border-t",
  medium: "border-t-2",
  thick: "border-t-4"
};
var styleClasses = {
  solid: "border-solid",
  dotted: "border-dotted",
  dashed: "border-dashed"
};
var lineBase = "min-h-0 flex-1 shrink-0 border-surface-border";
function Divider(props) {
  const [local, others] = splitProps(props, ["label", "lineStyle", "weight", "class"]);
  const lineStyle = () => local.lineStyle ?? "solid";
  const weight = () => local.weight ?? "thin";
  const lineClass = () => cn(lineBase, weightClasses[weight()], styleClasses[lineStyle()]);
  return createComponent(Separator, mergeProps({
    as: "div",
    orientation: "horizontal",
    get ["class"]() {
      return cn("w-full my-6", local.label ? "flex items-center gap-4" : "", local.class);
    }
  }, others, {
    get children() {
      return memo(() => !!local.label)() ? [(() => {
        var _el$ = _tmpl$145();
        effect(() => className(_el$, lineClass()));
        return _el$;
      })(), (() => {
        var _el$2 = _tmpl$237();
        insert(_el$2, () => local.label);
        return _el$2;
      })(), (() => {
        var _el$3 = _tmpl$145();
        effect(() => className(_el$3, lineClass()));
        return _el$3;
      })()] : (() => {
        var _el$4 = _tmpl$145();
        effect(() => className(_el$4, cn(lineClass(), "block w-full")));
        return _el$4;
      })();
    }
  }));
}
var _tmpl$146 = /* @__PURE__ */ template(`<div class="flex items-center justify-end gap-3">`);
var _tmpl$238 = /* @__PURE__ */ template(`<span>`);
var _tmpl$331 = /* @__PURE__ */ template(`<div>`);
var _tmpl$429 = /* @__PURE__ */ template(`<div class=flex-1>`);
var _tmpl$526 = /* @__PURE__ */ template(`<div class="flex shrink-0 items-center border-b border-surface-border px-6 py-4">`);
var _tmpl$625 = /* @__PURE__ */ template(`<div><div>`);
var _tmpl$722 = /* @__PURE__ */ template(`<div class="flex shrink-0 items-center justify-end gap-3 border-t border-surface-border px-6 py-4">`);
var sizeWidthClasses = {
  xs: "w-[320px]",
  sm: "w-[440px]",
  md: "w-[560px]",
  lg: "w-[680px]",
  xl: "w-[800px]",
  "2xl": "w-[960px]",
  full: "w-full"
};
var sizeHeightClasses = {
  xs: "h-[320px]",
  sm: "h-[440px]",
  md: "h-[560px]",
  lg: "h-[680px]",
  xl: "h-[800px]",
  "2xl": "h-[960px]",
  full: "h-full"
};
var insetClassesBySide = {
  end: {
    "0": "right-0 top-0 bottom-0",
    "2": "top-2 right-2 bottom-2",
    "4": "top-4 right-4 bottom-4",
    "6": "top-6 right-6 bottom-6"
  },
  start: {
    "0": "left-0 top-0 bottom-0",
    "2": "top-2 left-2 bottom-2",
    "4": "top-4 left-4 bottom-4",
    "6": "top-6 left-6 bottom-6"
  },
  top: {
    "0": "left-0 right-0 top-0",
    "2": "left-2 right-2 top-2",
    "4": "left-4 right-4 top-4",
    "6": "left-6 right-6 top-6"
  },
  bottom: {
    "0": "left-0 right-0 bottom-0",
    "2": "left-2 right-2 bottom-2",
    "4": "left-4 right-4 bottom-4",
    "6": "left-6 right-6 bottom-6"
  }
};
var decorationBySide = {
  start: "rounded-r-lg border-r",
  end: "rounded-l-lg border-l",
  top: "rounded-b-lg border-b",
  bottom: "rounded-t-lg border-t"
};
var drawerStyles = `

@keyframes torchui-drawer-fade-in {

	from { opacity: 0; }

	to { opacity: 1; }

}

@keyframes torchui-drawer-fade-out {

	from { opacity: 1; }

	to { opacity: 0; }

}

@keyframes torchui-drawer-slide-in-end {

	from { transform: translateX(100%); }

	to { transform: translateX(0); }

}

@keyframes torchui-drawer-slide-in-start {

	from { transform: translateX(-100%); }

	to { transform: translateX(0); }

}

@keyframes torchui-drawer-slide-in-top {

	from { transform: translateY(-100%); }

	to { transform: translateY(0); }

}

@keyframes torchui-drawer-slide-in-bottom {

	from { transform: translateY(100%); }

	to { transform: translateY(0); }

}

@keyframes torchui-drawer-slide-out-end {

	from { transform: translateX(0); }

	to { transform: translateX(100%); }

}

@keyframes torchui-drawer-slide-out-start {

	from { transform: translateX(0); }

	to { transform: translateX(-100%); }

}

@keyframes torchui-drawer-slide-out-top {

	from { transform: translateY(0); }

	to { transform: translateY(-100%); }

}

@keyframes torchui-drawer-slide-out-bottom {

	from { transform: translateY(0); }

	to { transform: translateY(100%); }

}

.torchui-drawer-overlay {

	opacity: 0;

	animation: torchui-drawer-fade-out 0.2s ease-in forwards;

}

.torchui-drawer-overlay[data-expanded] {

	opacity: 1;

	animation: torchui-drawer-fade-in 0.25s ease-out forwards;

}

.torchui-drawer-panel[data-side="end"] {

	transform: translateX(100%);

	animation: torchui-drawer-slide-out-end 0.2s ease-in forwards;

}

.torchui-drawer-panel[data-side="end"][data-expanded] {

	transform: translateX(0);

	animation: torchui-drawer-slide-in-end 0.25s ease-out forwards;

}

.torchui-drawer-panel[data-side="start"] {

	transform: translateX(-100%);

	animation: torchui-drawer-slide-out-start 0.2s ease-in forwards;

}

.torchui-drawer-panel[data-side="start"][data-expanded] {

	transform: translateX(0);

	animation: torchui-drawer-slide-in-start 0.25s ease-out forwards;

}

.torchui-drawer-panel[data-side="top"] {

	transform: translateY(-100%);

	animation: torchui-drawer-slide-out-top 0.2s ease-in forwards;

}

.torchui-drawer-panel[data-side="top"][data-expanded] {

	transform: translateY(0);

	animation: torchui-drawer-slide-in-top 0.25s ease-out forwards;

}

.torchui-drawer-panel[data-side="bottom"] {

	transform: translateY(100%);

	animation: torchui-drawer-slide-out-bottom 0.2s ease-in forwards;

}

.torchui-drawer-panel[data-side="bottom"][data-expanded] {

	transform: translateY(0);

	animation: torchui-drawer-slide-in-bottom 0.25s ease-out forwards;

}

`;
var STYLE_ID3 = "torchui-drawer-styles";
function ensureDrawerStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById(STYLE_ID3)) return;
  const style3 = document.createElement("style");
  style3.id = STYLE_ID3;
  style3.textContent = drawerStyles;
  document.head.appendChild(style3);
}
function Drawer(props) {
  const icons = useIcons();
  const [local, others] = splitProps(props, ["open", "onClose", "onOpenChange", "size", "side", "overlay", "closeOnOverlayClick", "overlayClass", "overlayDim", "overlayBlur", "showCloseButton", "onCancel", "onSave", "cancelLabel", "saveLabel", "actionsPosition", "lockScroll", "offset", "onCloseComplete", "animationExitDuration", "noPadding", "contentClass", "title", "class", "children"]);
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  onMount(ensureDrawerStyles);
  const side = () => local.side ?? "end";
  const isHorizontal = () => side() === "start" || side() === "end";
  const sizeClass = () => isHorizontal() ? sizeWidthClasses[effectiveSize()] : sizeHeightClasses[effectiveSize()];
  const showOverlay = () => local.overlay !== false;
  const closeOnOverlay = () => local.closeOnOverlayClick !== false;
  const hasFooter = () => local.onSave != null || local.onCancel != null;
  const actionsPosition = () => local.actionsPosition ?? "bottom";
  let closeReason = null;
  const handleOpenChange = (isOpen) => {
    local.onOpenChange?.(isOpen);
    if (!isOpen) {
      if (closeReason === "cancel") local.onCancel?.();
      closeReason = null;
      local.onClose?.();
    }
  };
  const setCancelReason = () => {
    closeReason = "cancel";
  };
  const setCloseReason = () => {
    closeReason = "close";
  };
  const canClose = () => local.onOpenChange != null || local.onClose != null;
  const [effectiveSize, setEffectiveSize] = createSignal(local.size ?? "md");
  createEffect(on(() => [local.open, local.size], ([open, size3]) => {
    if (open) setEffectiveSize(size3 ?? "md");
  }));
  const exitDurationMs = () => local.animationExitDuration ?? 200;
  createEffect(on(() => local.open, (isOpen, wasOpen) => {
    if (wasOpen === true && !isOpen) {
      const t = setTimeout(() => local.onCloseComplete?.(), exitDurationMs());
      onCleanup(() => clearTimeout(t));
    }
  }));
  const currentSize = () => effectiveSize();
  const isFull = () => currentSize() === "full";
  const offset3 = () => local.offset ?? "0";
  const hasInsetOffset = () => !isFull() && offset3() !== "0";
  const panelInsetClasses = () => insetClassesBySide[side()][offset3()];
  const panelDecorationClasses = () => hasInsetOffset() ? "rounded-lg" : decorationBySide[side()];
  const panelSizeStretch = () => hasInsetOffset() ? "" : isHorizontal() ? "h-full" : "w-full";
  const actionsBlock = () => (() => {
    var _el$ = _tmpl$146();
    insert(_el$, createComponent(Show, {
      get when() {
        return local.onCancel != null;
      },
      get fallback() {
        return _tmpl$238();
      },
      get children() {
        return createComponent(Dialog.CloseButton, {
          as: Button2,
          variant: "ghost",
          size: "sm",
          onClick: setCancelReason,
          get children() {
            return local.cancelLabel ?? (zh() ? "\u53D6\u6D88" : "Cancel");
          }
        });
      }
    }), null);
    insert(_el$, createComponent(Show, {
      get when() {
        return local.onSave;
      },
      get children() {
        return createComponent(Button2, {
          variant: "primary",
          size: "sm",
          "class": "rounded-lg",
          get onClick() {
            return local.onSave;
          },
          get children() {
            return local.saveLabel ?? "Save";
          }
        });
      }
    }), null);
    return _el$;
  })();
  return createComponent(Dialog, {
    get open() {
      return local.open;
    },
    onOpenChange: handleOpenChange,
    modal: true,
    get preventScroll() {
      return local.lockScroll !== false;
    },
    get children() {
      return createComponent(Dialog.Portal, {
        get children() {
          return [createComponent(Show, {
            get when() {
              return showOverlay();
            },
            get children() {
              return createComponent(Dialog.Overlay, {
                get ["class"]() {
                  return cn("torchui-drawer-overlay fixed inset-0 z-[60] min-h-screen", local.overlayDim !== false && "bg-black/30 dark:bg-black/60", local.overlayBlur !== false && "backdrop-blur-md dark:backdrop-blur-md", local.overlayClass);
                },
                onPointerDown: () => {
                  if (closeOnOverlay()) setCancelReason();
                }
              });
            }
          }), createComponent(Dialog.Content, mergeProps({
            as: "aside",
            get ["class"]() {
              return cn("torchui-drawer-panel fixed z-[70] flex flex-col bg-surface-raised text-ink-900 shadow-[0_20px_50px_-12px_rgba(0,0,0,.15)]", "border border-surface-border dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,.5)]", panelInsetClasses(), panelDecorationClasses(), sizeClass(), panelSizeStretch(), local.class);
            },
            get ["data-side"]() {
              return side();
            },
            onInteractOutside: (e) => {
              if (!closeOnOverlay()) {
                e.preventDefault();
                return;
              }
              setCancelReason();
            }
          }, others, {
            get children() {
              return [createComponent(Show, {
                get when() {
                  return actionsPosition() === "top-end" || actionsPosition() === "top-start";
                },
                get children() {
                  var _el$3 = _tmpl$331();
                  insert(_el$3, createComponent(Show, {
                    get when() {
                      return local.onCancel != null;
                    },
                    get children() {
                      return createComponent(Dialog.CloseButton, {
                        as: Button2,
                        variant: "ghost",
                        size: "sm",
                        onClick: setCancelReason,
                        get children() {
                          return local.cancelLabel ?? (zh() ? "\u53D6\u6D88" : "Cancel");
                        }
                      });
                    }
                  }), null);
                  insert(_el$3, createComponent(Show, {
                    get when() {
                      return local.onSave;
                    },
                    get children() {
                      return createComponent(Button2, {
                        variant: "primary",
                        size: "sm",
                        "class": "rounded-lg",
                        get onClick() {
                          return local.onSave;
                        },
                        get children() {
                          return local.saveLabel ?? "Save";
                        }
                      });
                    }
                  }), null);
                  insert(_el$3, createComponent(Show, {
                    get when() {
                      return memo(() => !!canClose())() && local.showCloseButton !== false;
                    },
                    get children() {
                      return createComponent(Dialog.CloseButton, {
                        get ["aria-label"]() {
                          return zh() ? "\u5173\u95ED" : "Close";
                        },
                        "class": "flex h-9 w-9 items-center justify-center rounded-full bg-surface-overlay text-ink-500 hover:bg-surface-dim hover:text-ink-700",
                        onClick: setCloseReason,
                        get children() {
                          return icons.close({
                            class: "h-5 w-5",
                            "aria-hidden": "true"
                          });
                        }
                      });
                    }
                  }), null);
                  effect(() => className(_el$3, cn("flex shrink-0 items-center gap-2 border-b border-surface-border px-6 py-4", actionsPosition() === "top-start" ? "justify-start" : "justify-end")));
                  return _el$3;
                }
              }), createComponent(Show, {
                get when() {
                  return memo(() => actionsPosition() === "bottom")() && (local.title || canClose() && local.showCloseButton !== false);
                },
                get children() {
                  var _el$4 = _tmpl$526();
                  insert(_el$4, createComponent(Show, {
                    get when() {
                      return local.title;
                    },
                    get children() {
                      return createComponent(Dialog.Title, {
                        "class": "flex-1 text-lg font-semibold text-ink-900",
                        get children() {
                          return local.title;
                        }
                      });
                    }
                  }), null);
                  insert(_el$4, createComponent(Show, {
                    get when() {
                      return !local.title;
                    },
                    get children() {
                      return _tmpl$429();
                    }
                  }), null);
                  insert(_el$4, createComponent(Show, {
                    get when() {
                      return memo(() => !!canClose())() && local.showCloseButton !== false;
                    },
                    get children() {
                      return createComponent(Dialog.CloseButton, {
                        get ["aria-label"]() {
                          return zh() ? "\u5173\u95ED" : "Close";
                        },
                        "class": "flex h-8 w-8 items-center justify-center rounded-full text-ink-500 hover:bg-surface-dim hover:text-ink-700",
                        onClick: setCloseReason,
                        get children() {
                          return icons.close({
                            class: "h-4 w-4",
                            "aria-hidden": "true"
                          });
                        }
                      });
                    }
                  }), null);
                  return _el$4;
                }
              }), (() => {
                var _el$6 = _tmpl$625(), _el$7 = _el$6.firstChild;
                insert(_el$7, () => local.children);
                effect((_p$) => {
                  var _v$ = cn("relative flex min-h-0 flex-1 flex-col", !local.noPadding && "p-6"), _v$2 = cn("flex min-h-0 flex-1 flex-col overflow-y-auto p-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden", hasFooter() && actionsPosition() === "bottom" && "min-h-0", local.contentClass);
                  _v$ !== _p$.e && className(_el$6, _p$.e = _v$);
                  _v$2 !== _p$.t && className(_el$7, _p$.t = _v$2);
                  return _p$;
                }, {
                  e: void 0,
                  t: void 0
                });
                return _el$6;
              })(), createComponent(Show, {
                get when() {
                  return memo(() => actionsPosition() === "bottom")() && hasFooter();
                },
                get children() {
                  var _el$8 = _tmpl$722();
                  insert(_el$8, actionsBlock);
                  return _el$8;
                }
              })];
            }
          }))];
        }
      });
    }
  });
}
var _tmpl$147 = /* @__PURE__ */ template(`<div><div class="mb-1 flex items-center gap-3"><h2 class="font-semibold tracking-tight text-xl text-ink-900">`);
var _tmpl$239 = /* @__PURE__ */ template(`<span class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-500/15 text-sm font-semibold text-primary-600"aria-hidden=true>`);
var _tmpl$332 = /* @__PURE__ */ template(`<p class="mb-6 text-[0.9375rem] text-ink-500">`);
var WizardStep = (props) => {
  return (() => {
    var _el$ = _tmpl$147(), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild;
    insert(_el$2, (() => {
      var _c$ = memo(() => props.stepNumber != null);
      return () => _c$() && (() => {
        var _el$4 = _tmpl$239();
        insert(_el$4, () => props.stepNumber);
        return _el$4;
      })();
    })(), _el$3);
    insert(_el$3, () => props.title);
    insert(_el$, (() => {
      var _c$2 = memo(() => !!props.description);
      return () => _c$2() && (() => {
        var _el$5 = _tmpl$332();
        insert(_el$5, () => props.description);
        return _el$5;
      })();
    })(), null);
    insert(_el$, () => props.children, null);
    effect(() => className(_el$, props.class));
    return _el$;
  })();
};
var _tmpl$148 = /* @__PURE__ */ template(`<div><div></div><div>`);
var sidebarWidths = {
  sm: "w-36",
  md: "w-48",
  lg: "w-64"
};
var gaps = {
  sm: "gap-4",
  md: "gap-8",
  lg: "gap-12",
  xl: "gap-16"
};
function VerticalWizard(props) {
  const [local] = splitProps(props, ["step", "stepLabels", "variant", "sidebarWidth", "gap", "class", "sidebarClass", "contentClass", "children"]);
  return (() => {
    var _el$ = _tmpl$148(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;
    insert(_el$2, createComponent(WizardStepper, {
      get step() {
        return local.step;
      },
      get totalSteps() {
        return local.stepLabels.length;
      },
      get stepLabels() {
        return local.stepLabels;
      },
      orientation: "vertical",
      get variant() {
        return local.variant;
      }
    }));
    insert(_el$3, () => local.children);
    effect((_p$) => {
      var _v$ = cn("flex", gaps[local.gap ?? "md"], local.class), _v$2 = cn("shrink-0", sidebarWidths[local.sidebarWidth ?? "md"], local.sidebarClass), _v$3 = cn("min-w-0 flex-1", local.contentClass);
      _v$ !== _p$.e && className(_el$, _p$.e = _v$);
      _v$2 !== _p$.t && className(_el$2, _p$.t = _v$2);
      _v$3 !== _p$.a && className(_el$3, _p$.a = _v$3);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    });
    return _el$;
  })();
}

// src/components/layout/WizardStepper.tsx
var _tmpl$149 = /* @__PURE__ */ template(`<span>`);
var _tmpl$240 = /* @__PURE__ */ template(`<nav><ol>`);
var _tmpl$333 = /* @__PURE__ */ template(`<li class=flex><div></div><div><span>`);
var _tmpl$430 = /* @__PURE__ */ template(`<span aria-hidden=true>`);
var _tmpl$527 = /* @__PURE__ */ template(`<li><div><span>`);
var _tmpl$626 = /* @__PURE__ */ template(`<li class="flex shrink-0 items-center text-ink-300"aria-hidden=true>`);
function WizardStepper(props) {
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const orientation = () => props.orientation ?? "horizontal";
  const currentStep = () => props.step;
  const variant = () => props.variant ?? "default";
  const isCompact = () => variant() === "compact";
  const isChevrons = () => variant() === "chevrons";
  const circleContent = (stepNum, isActive2, isCompleted) => (() => {
    var _el$ = _tmpl$149();
    insert(_el$, isCompleted ? createComponent(icons.check, {
      get width() {
        return isCompact() ? 12 : 16;
      },
      get height() {
        return isCompact() ? 12 : 16;
      },
      "stroke-width": 2.5
    }) : stepNum);
    effect(() => className(_el$, cn("flex shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors", isCompact() ? "h-6 w-6 text-xs" : "h-8 w-8", isCompleted && "bg-primary-500 text-white", isActive2 && "bg-primary-500 text-white ring-4 ring-primary-500/20 dark:ring-primary-500/30", isCompact() && isActive2 && "ring-2", !isActive2 && !isCompleted && "bg-ink-200 text-ink-500")));
    return _el$;
  })();
  return (() => {
    var _el$2 = _tmpl$240(), _el$3 = _el$2.firstChild;
    insert(_el$3, () => props.stepLabels.map((label, index) => {
      const stepNum = index + 1;
      const isActive2 = currentStep() === stepNum;
      const isCompleted = currentStep() > stepNum;
      const isLast = index === props.stepLabels.length - 1;
      if (orientation() === "vertical") {
        return (() => {
          var _el$4 = _tmpl$333(), _el$5 = _el$4.firstChild, _el$6 = _el$5.nextSibling, _el$7 = _el$6.firstChild;
          setAttribute(_el$4, "aria-current", isActive2 ? "step" : void 0);
          insert(_el$5, () => circleContent(stepNum, isActive2, isCompleted), null);
          insert(_el$5, !isLast && (() => {
            var _el$8 = _tmpl$430();
            effect(() => className(_el$8, cn("w-0.5 flex-1 rounded transition-colors", isCompact() ? "my-1" : "my-1.5", isCompleted ? "bg-primary-500" : "bg-surface-dim")));
            return _el$8;
          })(), null);
          insert(_el$7, label);
          effect((_p$) => {
            var _v$4 = cn("flex flex-col items-center shrink-0", isCompact() ? "w-6" : "w-8"), _v$5 = cn("flex items-center", isCompact() ? "pl-2.5" : "pl-3", isLast ? "pb-0" : isCompact() ? "pb-3" : "pb-4"), _v$6 = cn("font-medium text-sm", isActive2 && "text-ink-900", isCompleted && "text-ink-600", !isActive2 && !isCompleted && "text-ink-400");
            _v$4 !== _p$.e && className(_el$5, _p$.e = _v$4);
            _v$5 !== _p$.t && className(_el$6, _p$.t = _v$5);
            _v$6 !== _p$.a && className(_el$7, _p$.a = _v$6);
            return _p$;
          }, {
            e: void 0,
            t: void 0,
            a: void 0
          });
          return _el$4;
        })();
      }
      return [memo(() => memo(() => !!(index > 0 && isChevrons()))() && (() => {
        var _el$10 = _tmpl$626();
        insert(_el$10, createComponent(icons.chevronRight, {
          get width() {
            return isCompact() ? 16 : 20;
          },
          get height() {
            return isCompact() ? 16 : 20;
          }
        }));
        return _el$10;
      })()), (() => {
        var _el$9 = _tmpl$527(), _el$0 = _el$9.firstChild, _el$1 = _el$0.firstChild;
        setAttribute(_el$9, "aria-current", isActive2 ? "step" : void 0);
        insert(_el$9, (() => {
          var _c$ = memo(() => !!(index > 0 && !isChevrons()));
          return () => _c$() && (() => {
            var _el$11 = _tmpl$430();
            effect(() => className(_el$11, cn("h-0.5 min-w-[1rem] flex-1 shrink rounded transition-colors", isCompact() ? "ml-2 mr-2 sm:ml-2.5 sm:mr-2.5" : "ml-3 mr-3 sm:ml-4 sm:mr-4", isCompleted ? "bg-primary-500" : "bg-surface-dim")));
            return _el$11;
          })();
        })(), _el$0);
        insert(_el$0, () => circleContent(stepNum, isActive2, isCompleted), _el$1);
        insert(_el$1, label);
        effect((_p$) => {
          var _v$7 = cn("flex items-center", isChevrons() ? "min-w-0 flex-1 basis-0 justify-center" : "min-w-0 flex-1 first:min-w-0 first:flex-initial"), _v$8 = cn("flex shrink-0 items-center gap-3", isCompact() && "gap-2"), _v$9 = cn("font-medium", isCompact() ? "text-sm" : "text-xs sm:text-sm", isActive2 && "text-ink-900", isCompleted && "text-ink-600", !isActive2 && !isCompleted && "text-ink-400");
          _v$7 !== _p$.e && className(_el$9, _p$.e = _v$7);
          _v$8 !== _p$.t && className(_el$0, _p$.t = _v$8);
          _v$9 !== _p$.a && className(_el$1, _p$.a = _v$9);
          return _p$;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        });
        return _el$9;
      })()];
    }));
    effect((_p$) => {
      var _v$ = cn("wizard-stepper", props.class), _v$2 = zh() ? "\u8FDB\u5EA6" : "Progress", _v$3 = cn("m-0 flex list-none items-center p-0", orientation() === "vertical" && "flex-col items-stretch gap-0");
      _v$ !== _p$.e && className(_el$2, _p$.e = _v$);
      _v$2 !== _p$.t && setAttribute(_el$2, "aria-label", _p$.t = _v$2);
      _v$3 !== _p$.a && className(_el$3, _p$.a = _v$3);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    });
    return _el$2;
  })();
}
var Wizard = {
  Stepper: WizardStepper,
  Step: WizardStep,
  Vertical: VerticalWizard
};
var _tmpl$150 = /* @__PURE__ */ template(`<p> `);
var _tmpl$241 = /* @__PURE__ */ template(`<button type=button>`);
var defaultActionClass = "cursor-pointer font-medium text-primary-500 hover:underline rounded outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50";
function PromptWithAction(props) {
  const actionClass = () => cn(defaultActionClass, props.actionClass);
  return (() => {
    var _el$ = _tmpl$150(), _el$2 = _el$.firstChild;
    insert(_el$, () => props.prompt, _el$2);
    insert(_el$, (() => {
      var _c$ = memo(() => props.href != null);
      return () => _c$() ? createComponent(Link, {
        get href() {
          return props.href;
        },
        get ["class"]() {
          return actionClass();
        },
        get children() {
          return props.actionLabel;
        }
      }) : (() => {
        var _el$3 = _tmpl$241();
        addEventListener(_el$3, "click", props.onClick, true);
        insert(_el$3, () => props.actionLabel);
        effect(() => className(_el$3, actionClass()));
        return _el$3;
      })();
    })(), null);
    effect(() => className(_el$, cn("mb-7 text-[0.9375rem] text-ink-500", props.class)));
    return _el$;
  })();
}
delegateEvents(["click"]);
var _tmpl$151 = /* @__PURE__ */ template(`<section>`);
var _tmpl$242 = /* @__PURE__ */ template(`<h2>`);
var _tmpl$334 = /* @__PURE__ */ template(`<div>`);
var _tmpl$431 = /* @__PURE__ */ template(`<p>`);
function Section(props) {
  const [local, others] = splitProps(props, ["title", "description", "descriptionContent", "id", "class", "titleClass", "descriptionClass", "children", "ref"]);
  return (() => {
    var _el$ = _tmpl$151();
    var _ref$ = local.ref;
    typeof _ref$ === "function" ? use(_ref$, _el$) : local.ref = _el$;
    spread(_el$, mergeProps({
      get id() {
        return local.id;
      },
      get ["class"]() {
        return cn(local.class);
      }
    }, others), false, true);
    insert(_el$, (() => {
      var _c$ = memo(() => !!(local.title != null && local.title !== ""));
      return () => _c$() && (() => {
        var _el$2 = _tmpl$242();
        insert(_el$2, () => local.title);
        effect(() => className(_el$2, cn("mb-2 text-lg font-semibold text-ink-900", local.titleClass)));
        return _el$2;
      })();
    })(), null);
    insert(_el$, (() => {
      var _c$2 = memo(() => local.descriptionContent != null);
      return () => _c$2() ? (() => {
        var _el$3 = _tmpl$334();
        insert(_el$3, () => local.descriptionContent);
        effect(() => className(_el$3, cn("mb-4 text-sm text-ink-500", local.descriptionClass)));
        return _el$3;
      })() : memo(() => !!(local.description != null && local.description !== ""))() ? (() => {
        var _el$4 = _tmpl$431();
        insert(_el$4, () => local.description);
        effect(() => className(_el$4, cn("mb-4 text-sm text-ink-500", local.descriptionClass)));
        return _el$4;
      })() : null;
    })(), null);
    insert(_el$, () => local.children, null);
    return _el$;
  })();
}
var _tmpl$155 = /* @__PURE__ */ template(`<div>`);
function Inline(props) {
  const [local, others] = splitProps(props, ["class", "children"]);
  return (() => {
    var _el$ = _tmpl$155();
    spread(_el$, mergeProps({
      get ["class"]() {
        return cn("flex items-center gap-2", local.class);
      }
    }, others), false, true);
    insert(_el$, () => local.children);
    return _el$;
  })();
}
var _tmpl$156 = /* @__PURE__ */ template(`<form>`);
var _tmpl$243 = /* @__PURE__ */ template(`<p class=font-medium>Please fix the following:`);
var _tmpl$335 = /* @__PURE__ */ template(`<ul class="mt-1 list-inside list-disc">`);
var _tmpl$432 = /* @__PURE__ */ template(`<li>`);
function Form(props) {
  const [local, rest] = splitProps(props, ["class", "children", "errorSummary", "size"]);
  return createComponent(ComponentSizeProvider, {
    get size() {
      return local.size;
    },
    get children() {
      var _el$ = _tmpl$156();
      spread(_el$, mergeProps({
        get ["data-torchui-form-size"]() {
          return local.size;
        },
        get ["class"]() {
          return cn("flex flex-col gap-6", local.class);
        }
      }, rest), false, true);
      insert(_el$, createComponent(Show, {
        get when() {
          return memo(() => !!local.errorSummary)() && (Array.isArray(local.errorSummary) ? local.errorSummary.length > 0 : true);
        },
        get children() {
          return memo(() => memo(() => !!Array.isArray(local.errorSummary))() ? createComponent(Alert, {
            status: "error",
            "class": "mb-0",
            get children() {
              return [_tmpl$243(), (() => {
                var _el$3 = _tmpl$335();
                insert(_el$3, createComponent(For, {
                  get each() {
                    return local.errorSummary;
                  },
                  children: (msg) => (() => {
                    var _el$4 = _tmpl$432();
                    insert(_el$4, msg);
                    return _el$4;
                  })()
                }));
                return _el$3;
              })()];
            }
          }) : local.errorSummary);
        }
      }), null);
      insert(_el$, () => local.children, null);
      return _el$;
    }
  });
}
var _tmpl$157 = /* @__PURE__ */ template(`<blockquote><div><div><div class="[&amp;>p]:mb-2 [&amp;>p:last-child]:mb-0">`);
var _tmpl$244 = /* @__PURE__ */ template(`<div class=shrink-0 aria-hidden=true>`);
var _tmpl$336 = /* @__PURE__ */ template(`<div class="mb-2 text-primary-500 [&amp;>svg]:h-8 [&amp;>svg]:w-8"aria-hidden=true>`);
var _tmpl$433 = /* @__PURE__ */ template(`<footer class="mt-2 text-sm text-ink-500">`);
var justifyClass = {
  start: "text-start",
  center: "text-center",
  end: "text-end"
};
function BlockQuote(props) {
  const justify = () => props.justify ?? "start";
  const alignClass = () => justifyClass[justify()];
  const hasCitation = () => props.citation != null && (typeof props.citation !== "string" || props.citation.trim() !== "");
  return (() => {
    var _el$ = _tmpl$157(), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.firstChild;
    insert(_el$2, (() => {
      var _c$ = memo(() => !!props.avatar);
      return () => _c$() && (() => {
        var _el$5 = _tmpl$244();
        insert(_el$5, () => props.avatar);
        return _el$5;
      })();
    })(), _el$3);
    insert(_el$3, (() => {
      var _c$2 = memo(() => !!props.icon);
      return () => _c$2() && (() => {
        var _el$6 = _tmpl$336();
        insert(_el$6, () => props.icon);
        return _el$6;
      })();
    })(), _el$4);
    insert(_el$4, () => props.children);
    insert(_el$3, (() => {
      var _c$3 = memo(() => !!hasCitation());
      return () => _c$3() && (() => {
        var _el$7 = _tmpl$433();
        insert(_el$7, () => props.citation);
        return _el$7;
      })();
    })(), null);
    effect((_p$) => {
      var _v$ = props.cite, _v$2 = cn("text-ink-700", !props.noBorder && "border-l-4 border-primary-500 pl-4", props.class), _v$3 = cn("flex gap-3", props.avatar && "items-start"), _v$4 = cn("min-w-0 flex-1", alignClass());
      _v$ !== _p$.e && setAttribute(_el$, "cite", _p$.e = _v$);
      _v$2 !== _p$.t && className(_el$, _p$.t = _v$2);
      _v$3 !== _p$.a && className(_el$2, _p$.a = _v$3);
      _v$4 !== _p$.o && className(_el$3, _p$.o = _v$4);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0
    });
    return _el$;
  })();
}
var _tmpl$158 = /* @__PURE__ */ template(`<div>`);
var _tmpl$245 = /* @__PURE__ */ template(`<p>`);
function PageHeading(props) {
  const descClass = () => cn("text-[0.9375rem] text-ink-500", props.descriptionClass ?? "mt-3");
  const level = () => props.level ?? 1;
  const headingTag = () => props.as ?? (level() === 2 ? "h2" : "h1");
  return (() => {
    var _el$ = _tmpl$158();
    insert(_el$, createComponent(Dynamic, {
      get component() {
        return headingTag();
      },
      get ["class"]() {
        return cn("font-bold tracking-tight text-ink-900", level() === 2 ? "text-xl" : "text-2xl", props.titleClass);
      },
      get children() {
        return props.title;
      }
    }), null);
    insert(_el$, (() => {
      var _c$ = memo(() => props.descriptionContent != null);
      return () => _c$() ? (() => {
        var _el$2 = _tmpl$245();
        insert(_el$2, () => props.descriptionContent);
        effect(() => className(_el$2, descClass()));
        return _el$2;
      })() : memo(() => !!(props.description != null && props.description !== ""))() ? (() => {
        var _el$3 = _tmpl$245();
        insert(_el$3, () => props.description);
        effect(() => className(_el$3, descClass()));
        return _el$3;
      })() : null;
    })(), null);
    effect(() => className(_el$, cn(props.class)));
    return _el$;
  })();
}
var _tmpl$159 = /* @__PURE__ */ template(`<div aria-hidden=true>`);
var _tmpl$246 = /* @__PURE__ */ template(`<div aria-hidden=true><div class=invisible></div><div>`);
var STANDALONE_CLASS = "inline-block bg-ink-200 animate-pulse";
var ROUND_CLASS = {
  full: "rounded-full",
  lg: "rounded-lg",
  md: "rounded-md",
  sm: "rounded-sm",
  none: "rounded-none"
};
function Skeleton(props) {
  const [local] = splitProps(props, ["class", "round", "block", "loaded", "children"]);
  const roundClass = local.round ? ROUND_CLASS[local.round] : "rounded";
  if (local.children == null) {
    return (() => {
      var _el$ = _tmpl$159();
      effect(() => className(_el$, cn(STANDALONE_CLASS, roundClass, local.class)));
      return _el$;
    })();
  }
  return createComponent(Show, {
    get when() {
      return !local.loaded;
    },
    get fallback() {
      return memo(() => local.children);
    },
    get children() {
      var _el$2 = _tmpl$246(), _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling;
      insert(_el$3, () => local.children);
      effect((_p$) => {
        var _v$ = cn("relative", local.block ? "block" : "inline-block", roundClass, local.class), _v$2 = cn("absolute inset-0", roundClass, STANDALONE_CLASS);
        _v$ !== _p$.e && className(_el$2, _p$.e = _v$);
        _v$2 !== _p$.t && className(_el$4, _p$.t = _v$2);
        return _p$;
      }, {
        e: void 0,
        t: void 0
      });
      return _el$2;
    }
  });
}

// src/components/data-display/avatar-utils.ts
var shapeClasses = {
  circle: "rounded-full",
  rounded: "rounded-lg",
  square: "rounded-none"
};
var avatarSizeClasses = {
  sm: "h-8 w-8 text-sm",
  md: "h-10 w-10 text-sm",
  // intentionally text-sm at md — initials read clearly at this size
  lg: "h-12 w-12 text-base"
};
var neutralColorClass = "bg-ink-200 text-ink-600";
function getInitials(name) {
  const trimmed = name.trim();
  if (!trimmed) return "?";
  const parts = trimmed.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  const first = parts[0].charAt(0);
  const last = parts[parts.length - 1].charAt(0);
  return (first + last).toUpperCase();
}

// src/components/data-display/Avatar.tsx
var _tmpl$160 = /* @__PURE__ */ template(`<img alt>`);
var _tmpl$247 = /* @__PURE__ */ template(`<span><span>`);
var _tmpl$337 = /* @__PURE__ */ template(`<span aria-hidden=true>`);
var _tmpl$434 = /* @__PURE__ */ template(`<span>`);
var colorClasses = {
  neutral: neutralColorClass,
  primary: "bg-primary-100 text-primary-700",
  success: "bg-success-100 text-success-700",
  warning: "bg-warning-100 text-warning-700",
  danger: "bg-danger-100 text-danger-700",
  info: "bg-info-100 text-info-700"
};
var badgePlacementClasses = {
  "bottom-right": "bottom-0 right-0",
  "bottom-left": "bottom-0 left-0",
  "top-right": "top-0 right-0",
  "top-left": "top-0 left-0"
};
var SIZE_IDX = {
  sm: 0,
  md: 1,
  lg: 2
};
var BADGE_SIGNS = {
  "bottom-right": [1, 1],
  "bottom-left": [-1, 1],
  "top-right": [1, -1],
  "top-left": [-1, -1]
};
function badgeTransform(placement, avatarSize, badgeSize, kind) {
  const base = kind === "content" ? 20 : 5;
  const offset3 = (SIZE_IDX[badgeSize] - SIZE_IDX[avatarSize]) * 10 + base;
  const [xSign, ySign] = BADGE_SIGNS[placement];
  return `translate(${offset3 * xSign}%, ${offset3 * ySign}%)`;
}
function Avatar(props) {
  const [local, others] = splitProps(props, ["name", "imageUrl", "size", "shape", "ring", "color", "badge", "badgeSize", "badgeKind", "badgePlacement", "badgeInteractive", "decorative", "class", "style"]);
  const size3 = () => local.size ?? "md";
  const badgeSize = () => local.badgeSize ?? size3();
  const badgeKind = () => local.badgeKind ?? "dot";
  const shape = () => local.shape ?? "circle";
  const color = () => local.color ?? "neutral";
  const badgePlacement = () => local.badgePlacement ?? "bottom-right";
  const sizeClass = () => avatarSizeClasses[size3()];
  const ringClass = createMemo(() => {
    const r = local.ring;
    if (!r) return "";
    const ringColor = r === true ? "ring-surface-base" : r.color ?? "ring-surface-base";
    const useOffset = r === true || typeof r === "object" && r.offset !== false;
    return cn("ring-2", useOffset && "ring-offset-2 ring-offset-surface-base", ringColor);
  });
  const initials = () => getInitials(local.name);
  const hasBadge = () => local.badge != null;
  const badgeIsInteractive = () => !local.decorative && local.badgeInteractive === true;
  const badgeTransformStyle = createMemo(() => ({
    transform: badgeTransform(badgePlacement(), size3(), badgeSize(), badgeKind())
  }));
  const [imageError, setImageError] = createSignal(false);
  const [imageLoaded, setImageLoaded] = createSignal(false);
  const [imageStartedLoading, setImageStartedLoading] = createSignal(false);
  createEffect(on(() => local.imageUrl, () => {
    setImageError(false);
    setImageLoaded(false);
    setImageStartedLoading(false);
  }));
  return (() => {
    var _el$ = _tmpl$247(), _el$2 = _el$.firstChild;
    spread(_el$, mergeProps(others, {
      get role() {
        return local.decorative ? void 0 : "img";
      },
      get ["aria-label"]() {
        return memo(() => !!local.decorative)() ? void 0 : local.name;
      },
      get ["aria-hidden"]() {
        return local.decorative ? "true" : void 0;
      },
      get ["class"]() {
        return cn("inline-flex shrink-0", hasBadge() && "relative overflow-visible", local.class);
      },
      get style() {
        return local.style;
      }
    }), false, true);
    insert(_el$2, createComponent(Show, {
      get when() {
        return memo(() => !!local.imageUrl)() && !imageError();
      },
      get fallback() {
        return (() => {
          var _el$4 = _tmpl$337();
          insert(_el$4, initials);
          return _el$4;
        })();
      },
      get children() {
        return [(() => {
          var _el$3 = _tmpl$160();
          _el$3.addEventListener("loadstart", () => setImageStartedLoading(true));
          _el$3.addEventListener("load", () => setImageLoaded(true));
          _el$3.addEventListener("error", () => setImageError(true));
          effect((_p$) => {
            var _v$ = local.imageUrl, _v$2 = cn("h-full w-full object-cover", !imageLoaded() && "opacity-0");
            _v$ !== _p$.e && setAttribute(_el$3, "src", _p$.e = _v$);
            _v$2 !== _p$.t && className(_el$3, _p$.t = _v$2);
            return _p$;
          }, {
            e: void 0,
            t: void 0
          });
          return _el$3;
        })(), memo(() => memo(() => !!(imageStartedLoading() && !imageLoaded()))() && createComponent(Skeleton, {
          "class": "absolute inset-0",
          get round() {
            return memo(() => shape() === "circle")() ? "full" : shape() === "square" ? "none" : "lg";
          }
        }))];
      }
    }));
    insert(_el$, (() => {
      var _c$ = memo(() => !!hasBadge());
      return () => _c$() && (() => {
        var _el$5 = _tmpl$434();
        insert(_el$5, () => local.badge);
        effect((_p$) => {
          var _v$5 = cn("absolute z-10 flex", !badgeIsInteractive() && "pointer-events-none", badgePlacementClasses[badgePlacement()]), _v$6 = badgeTransformStyle();
          _v$5 !== _p$.e && className(_el$5, _p$.e = _v$5);
          _p$.t = style(_el$5, _v$6, _p$.t);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        return _el$5;
      })();
    })(), null);
    effect((_p$) => {
      var _v$3 = cn("relative inline-flex items-center justify-center overflow-hidden font-medium", colorClasses[color()], shapeClasses[shape()], sizeClass(), ringClass()), _v$4 = local.decorative ? void 0 : local.name;
      _v$3 !== _p$.e && className(_el$2, _p$.e = _v$3);
      _v$4 !== _p$.t && setAttribute(_el$2, "title", _p$.t = _v$4);
      return _p$;
    }, {
      e: void 0,
      t: void 0
    });
    return _el$;
  })();
}

// src/components/layout/Card.tsx
var _tmpl$161 = /* @__PURE__ */ template(`<div>`);
var _tmpl$248 = /* @__PURE__ */ template(`<div><img>`);
var _tmpl$338 = /* @__PURE__ */ template(`<span class="font-medium text-ink-900">`);
var cardBase = "rounded-xl border border-surface-border bg-surface-raised";
var variantClasses = {
  default: "shadow-sm",
  flat: "shadow-none"
};
function CardRoot(props) {
  const [local, others] = splitProps(props, ["children", "horizontal", "variant", "class", "ref"]);
  const variant = () => local.variant ?? "default";
  return (() => {
    var _el$ = _tmpl$161();
    var _ref$ = local.ref;
    typeof _ref$ === "function" ? use(_ref$, _el$) : local.ref = _el$;
    spread(_el$, mergeProps({
      get ["class"]() {
        return cn(cardBase, variantClasses[variant()], local.horizontal ? "flex flex-row overflow-hidden" : "flex flex-col", local.class);
      }
    }, others), false, true);
    insert(_el$, () => local.children);
    return _el$;
  })();
}
function CardHeader(props) {
  const headingTag = () => props.as ?? "h3";
  return (() => {
    var _el$2 = _tmpl$161();
    insert(_el$2, createComponent(Dynamic, {
      get component() {
        return headingTag();
      },
      "class": "text-base font-semibold text-ink-900",
      get children() {
        return props.title;
      }
    }), null);
    insert(_el$2, () => props.action, null);
    effect(() => className(_el$2, cn("flex shrink-0 items-center justify-between gap-3 border-b border-surface-border px-6 py-4", props.class)));
    return _el$2;
  })();
}
function CardImage(props) {
  return (() => {
    var _el$3 = _tmpl$248(), _el$4 = _el$3.firstChild;
    effect((_p$) => {
      var _v$ = cn("shrink-0 overflow-hidden", props.horizontal ? "w-36 self-stretch" : "w-full rounded-t-xl", props.class), _v$2 = props.src, _v$3 = props.alt, _v$4 = cn("object-cover", props.horizontal ? "h-full min-h-0 w-full" : "h-auto w-full", props.imgClass);
      _v$ !== _p$.e && className(_el$3, _p$.e = _v$);
      _v$2 !== _p$.t && setAttribute(_el$4, "src", _p$.t = _v$2);
      _v$3 !== _p$.a && setAttribute(_el$4, "alt", _p$.a = _v$3);
      _v$4 !== _p$.o && className(_el$4, _p$.o = _v$4);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0
    });
    return _el$3;
  })();
}
function CardAvatarTitle(props) {
  return (() => {
    var _el$5 = _tmpl$161();
    insert(_el$5, createComponent(Skeleton, {
      round: "full",
      get loaded() {
        return !props.loading;
      },
      get children() {
        return createComponent(Avatar, {
          get name() {
            return props.name;
          },
          get imageUrl() {
            return props.imageUrl;
          },
          get size() {
            return props.avatarSize ?? "md";
          }
        });
      }
    }), null);
    insert(_el$5, createComponent(Skeleton, {
      get loaded() {
        return !props.loading;
      },
      block: true,
      get children() {
        var _el$6 = _tmpl$338();
        insert(_el$6, () => props.name);
        return _el$6;
      }
    }), null);
    effect(() => className(_el$5, cn("flex shrink-0 items-center gap-3 px-6 pt-4 pb-0", props.class)));
    return _el$5;
  })();
}
var CardContent = (props) => {
  return (() => {
    var _el$7 = _tmpl$161();
    insert(_el$7, () => props.children);
    effect(() => className(_el$7, cn("flex min-w-0 flex-1 flex-col", props.class)));
    return _el$7;
  })();
};
var CardBody = (props) => {
  return (() => {
    var _el$8 = _tmpl$161();
    insert(_el$8, () => props.children);
    effect(() => className(_el$8, cn("flex-1 p-6 sm:p-8", props.class)));
    return _el$8;
  })();
};
var Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Image: CardImage,
  AvatarTitle: CardAvatarTitle,
  Content: CardContent,
  Body: CardBody
});
var _tmpl$165 = /* @__PURE__ */ template(`<div>`);
var sizeClasses3 = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  "2xl": "max-w-[90rem]",
  full: "max-w-full"
};
var alignClasses = {
  start: "ms-0 me-auto",
  center: "mx-auto",
  end: "ms-auto me-0"
};
var Container = (props) => {
  const size3 = () => props.size ?? "md";
  const fluid = () => props.fluid === true;
  const align = () => props.align ?? "center";
  return (() => {
    var _el$ = _tmpl$165();
    insert(_el$, () => props.children);
    effect(() => className(_el$, cn("w-full px-4 sm:px-6 lg:px-8", !fluid() && alignClasses[align()], !fluid() && size3() !== "full" && sizeClasses3[size3()], props.class)));
    return _el$;
  })();
};
var _tmpl$166 = /* @__PURE__ */ template(`<div>`);
var colsClasses = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6"
};
var gapClasses = {
  none: "gap-0",
  sm: "gap-2",
  md: "gap-4",
  lg: "gap-6",
  xl: "gap-8"
};
var Grid = (props) => {
  const cols = () => props.cols ?? 1;
  const gap = () => props.gap ?? "md";
  return (() => {
    var _el$ = _tmpl$166();
    insert(_el$, () => props.children);
    effect(() => className(_el$, cn("grid", colsClasses[cols()], gapClasses[gap()], props.class)));
    return _el$;
  })();
};
var _tmpl$167 = /* @__PURE__ */ template(`<div>`);
function FormActions(props) {
  const isSubmit = props.primaryType !== "button";
  return (() => {
    var _el$ = _tmpl$167();
    insert(_el$, createComponent(Button2, {
      type: "button",
      variant: "ghost",
      get onClick() {
        return props.onBack;
      },
      "class": "rounded-lg",
      get children() {
        return props.backLabel;
      }
    }), null);
    insert(_el$, createComponent(Button2, {
      type: isSubmit ? "submit" : "button",
      variant: "primary",
      get loading() {
        return props.loading ?? false;
      },
      get disabled() {
        return props.disabled ?? false;
      },
      get onClick() {
        return isSubmit ? void 0 : props.primaryType === "button" ? props.onPrimary : void 0;
      },
      "class": "rounded-lg py-2.5 font-semibold",
      get children() {
        return props.primaryLabel;
      }
    }), null);
    effect(() => className(_el$, cn("flex gap-3 pt-2", props.class)));
    return _el$;
  })();
}
var _tmpl$168 = /* @__PURE__ */ template(`<div><div>`);
var _tmpl$249 = /* @__PURE__ */ template(`<div>`);
function TablePanel(props) {
  const [local, others] = splitProps(props, ["header", "headerClass", "bodyClass", "class", "children"]);
  return (() => {
    var _el$ = _tmpl$168(), _el$2 = _el$.firstChild;
    spread(_el$, mergeProps({
      get ["class"]() {
        return cn("rounded-2xl border border-surface-border bg-surface-raised shadow-sm", local.class);
      }
    }, others), false, true);
    insert(_el$, (() => {
      var _c$ = memo(() => !!local.header);
      return () => _c$() && (() => {
        var _el$3 = _tmpl$249();
        insert(_el$3, () => local.header);
        effect(() => className(_el$3, cn("rounded-t-2xl border-b border-surface-border p-4", local.headerClass)));
        return _el$3;
      })();
    })(), _el$2);
    insert(_el$2, () => local.children);
    effect(() => className(_el$2, cn("p-4", local.bodyClass)));
    return _el$;
  })();
}
var collapsible_exports = {};
__export(collapsible_exports, {
  Collapsible: () => Collapsible,
  Content: () => CollapsibleContent,
  Root: () => CollapsibleRoot,
  Trigger: () => CollapsibleTrigger,
  useCollapsibleContext: () => useCollapsibleContext
});
var CollapsibleContext = createContext();
function useCollapsibleContext() {
  const context = useContext(CollapsibleContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useCollapsibleContext` must be used within a `Collapsible.Root` component");
  }
  return context;
}
function CollapsibleContent(props) {
  const [ref, setRef] = createSignal();
  const context = useCollapsibleContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("content")
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "id", "style"]);
  const {
    present
  } = index_default2({
    show: context.shouldMount,
    element: () => ref() ?? null
  });
  const [height, setHeight] = createSignal(0);
  const [width, setWidth] = createSignal(0);
  const isOpen = () => context.isOpen() || present();
  let isMountAnimationPrevented = isOpen();
  onMount(() => {
    const raf = requestAnimationFrame(() => {
      isMountAnimationPrevented = false;
    });
    onCleanup(() => {
      cancelAnimationFrame(raf);
    });
  });
  createEffect(on(
    /**
     * depends on `present` because it will be `false` on
     * animation end (so when close finishes). This allows us to
     * retrieve the dimensions *before* closing.
     */
    present,
    () => {
      if (!ref()) {
        return;
      }
      ref().style.transitionDuration = "0s";
      ref().style.animationName = "none";
      const rect = ref().getBoundingClientRect();
      setHeight(rect.height);
      setWidth(rect.width);
      if (!isMountAnimationPrevented) {
        ref().style.transitionDuration = "";
        ref().style.animationName = "";
      }
    }
  ));
  createEffect(on(context.isOpen, (open) => {
    if (!open && ref()) {
      ref().style.transitionDuration = "";
      ref().style.animationName = "";
    }
  }, {
    defer: true
  }));
  createEffect(() => onCleanup(context.registerContentId(local.id)));
  return createComponent(Show, {
    get when() {
      return present();
    },
    get children() {
      return createComponent(Polymorphic, mergeProps({
        as: "div",
        ref(r$) {
          const _ref$ = mergeRefs(setRef, local.ref);
          typeof _ref$ === "function" && _ref$(r$);
        },
        get id() {
          return local.id;
        },
        get style() {
          return combineStyle({
            "--kb-collapsible-content-height": height() ? `${height()}px` : void 0,
            "--kb-collapsible-content-width": width() ? `${width()}px` : void 0
          }, local.style);
        }
      }, () => context.dataset(), others));
    }
  });
}
function CollapsibleRoot(props) {
  const defaultId = `collapsible-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId
  }, props);
  const [local, others] = splitProps(mergedProps, ["open", "defaultOpen", "onOpenChange", "disabled", "forceMount"]);
  const [contentId, setContentId] = createSignal();
  const disclosureState = createDisclosureState({
    open: () => local.open,
    defaultOpen: () => local.defaultOpen,
    onOpenChange: (isOpen) => local.onOpenChange?.(isOpen)
  });
  const dataset = createMemo(() => ({
    "data-expanded": disclosureState.isOpen() ? "" : void 0,
    "data-closed": !disclosureState.isOpen() ? "" : void 0,
    "data-disabled": local.disabled ? "" : void 0
  }));
  const context = {
    dataset,
    isOpen: disclosureState.isOpen,
    disabled: () => local.disabled ?? false,
    shouldMount: () => local.forceMount || disclosureState.isOpen(),
    contentId,
    toggle: disclosureState.toggle,
    generateId: createGenerateId(() => others.id),
    registerContentId: createRegisterId(setContentId)
  };
  return createComponent(CollapsibleContext.Provider, {
    value: context,
    get children() {
      return createComponent(Polymorphic, mergeProps({
        as: "div"
      }, dataset, others));
    }
  });
}
function CollapsibleTrigger(props) {
  const context = useCollapsibleContext();
  const [local, others] = splitProps(props, ["onClick"]);
  const onClick = (e) => {
    callHandler(e, local.onClick);
    context.toggle();
  };
  return createComponent(ButtonRoot, mergeProps({
    get ["aria-expanded"]() {
      return context.isOpen();
    },
    get ["aria-controls"]() {
      return memo(() => !!context.isOpen())() ? context.contentId() : void 0;
    },
    get disabled() {
      return context.disabled();
    },
    onClick
  }, () => context.dataset(), others));
}
var Collapsible = Object.assign(CollapsibleRoot, {
  Content: CollapsibleContent,
  Trigger: CollapsibleTrigger
});

// src/components/layout/Collapsible.tsx
var CollapsibleRoot2 = Collapsible;
var CollapsibleTrigger2 = Collapsible.Trigger;
var CollapsibleContent2 = Collapsible.Content;
var _KbCollapsibleContent = Collapsible.Content;
var _KbCollapsibleTrigger = Collapsible.Trigger;
var COLLAPSIBLE_STYLE_ID = "torchui-collapsible-styles";
var collapsibleStyles = `
.collapsible-content[data-expanded] {
	animation: torchui-collapsible-down 200ms ease-out;
}
.collapsible-content[data-closed] {
	animation: torchui-collapsible-up 200ms ease-out;
}
@keyframes torchui-collapsible-down {
	from { height: 0; opacity: 0; }
	to { height: var(--kb-collapsible-content-height); opacity: 1; }
}
@keyframes torchui-collapsible-up {
	from { height: var(--kb-collapsible-content-height); opacity: 1; }
	to { height: 0; opacity: 0; }
}
`;
function ensureCollapsibleStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById(COLLAPSIBLE_STYLE_ID)) return;
  const style3 = document.createElement("style");
  style3.id = COLLAPSIBLE_STYLE_ID;
  style3.textContent = collapsibleStyles;
  document.head.appendChild(style3);
}
function CollapsibleContentStyled(props) {
  const [local, others] = splitProps(props, ["variant", "class", "children"]);
  onMount(ensureCollapsibleStyles);
  const variant = () => local.variant ?? "default";
  return createComponent(_KbCollapsibleContent, mergeProps({
    get ["class"]() {
      return cn("collapsible-content overflow-hidden", variant() === "default" && ["data-[expanded]:border data-[expanded]:border-surface-border data-[expanded]:border-t-0", "data-[expanded]:rounded-b-lg data-[expanded]:bg-surface-raised"], local.class);
    }
  }, others, {
    get children() {
      return local.children;
    }
  }));
}
function CollapsibleTriggerStyled(props) {
  const [local, others] = splitProps(props, ["variant", "class", "children"]);
  const variant = () => local.variant ?? "default";
  const icons = useIcons();
  return createComponent(_KbCollapsibleTrigger, mergeProps({
    get ["class"]() {
      return cn("flex w-full items-center justify-between gap-2 text-left", variant() === "default" ? ["rounded-lg border border-surface-border bg-surface-base px-4 py-3 text-sm font-medium text-ink-800", "hover:bg-surface-overlay", "data-[expanded]:rounded-b-none data-[expanded]:bg-surface-overlay"] : ["rounded-lg px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-500", "hover:bg-transparent hover:text-ink-700", "data-[expanded]:text-ink-700"], "data-[expanded]:[&>svg]:rotate-180", variant() === "default" ? "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500" : "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 focus-visible:ring-inset", local.class);
    }
  }, others, {
    get children() {
      return [memo(() => local.children), memo(() => icons.chevronDown({
        class: "h-4 w-4 shrink-0 transition-transform duration-200",
        "aria-hidden": "true"
      }))];
    }
  }));
}
var Collapsible2 = Object.assign(CollapsibleRoot2, {
  Trigger: CollapsibleTriggerStyled,
  Content: CollapsibleContentStyled
});
function PopoverRoot2(props) {
  const [local, others] = splitProps(props, ["align", "side", "placement"]);
  const side = () => local.side ?? "bottom";
  const align = () => local.align ?? "center";
  const placement = () => {
    if (local.placement) return local.placement;
    const s = side();
    const a = align();
    return a === "center" ? s : `${s}-${a}`;
  };
  return createComponent(Popover, mergeProps(others, {
    get placement() {
      return placement();
    }
  }));
}
var PopoverTrigger2 = Popover.Trigger;
var PopoverAnchor2 = Popover.Anchor;
var PopoverPortal2 = Popover.Portal;
var PopoverContentPrimitive = Popover.Content;
var PopoverArrow = Popover.Arrow;
var PopoverCloseButton2 = Popover.CloseButton;
function PopoverContent2(props) {
  const [local, others] = splitProps(props, ["class", "children"]);
  return createComponent(Popover.Portal, {
    get children() {
      return createComponent(Popover.Content, mergeProps({
        get ["class"]() {
          return cn("z-[80] min-w-[180px] rounded-lg border border-surface-border bg-surface-raised p-2 shadow-lg", local.class);
        }
      }, others, {
        get children() {
          return local.children;
        }
      }));
    }
  });
}
var Popover2 = Object.assign(PopoverRoot2, {
  Trigger: PopoverTrigger2,
  Content: PopoverContent2,
  CloseButton: PopoverCloseButton2
});

// src/components/layout/CodeBlock.tsx
var _tmpl$169 = /* @__PURE__ */ template(`<span class="shrink-0 flex items-center [&amp;>svg]:size-4 [&amp;>img]:size-4"aria-hidden=true>`);
var _tmpl$250 = /* @__PURE__ */ template(`<span>`);
var _tmpl$339 = /* @__PURE__ */ template(`<span class="shrink-0 flex items-center pl-2 [&amp;>svg]:size-3.5 [&amp;>img]:size-3.5 text-inherit"aria-hidden=true>`);
var _tmpl$435 = /* @__PURE__ */ template(`<span class="min-w-0 flex-1 truncate text-left py-1 pr-1 pl-1.5">`);
var _tmpl$528 = /* @__PURE__ */ template(`<div class="flex flex-col"role=menu>`);
var _tmpl$627 = /* @__PURE__ */ template(`<button type=button>`);
var _tmpl$723 = /* @__PURE__ */ template(`<div><div class="min-w-0 flex-1 flex items-center gap-2 truncate"></div><div class="flex shrink-0 items-center gap-2">`);
var _tmpl$821 = /* @__PURE__ */ template(`<div>`);
var _tmpl$917 = /* @__PURE__ */ template(`<div class="flex min-w-0"><div aria-hidden=true></div><code>`);
var _tmpl$010 = /* @__PURE__ */ template(`<pre data-torchui=code-block>`);
var _tmpl$170 = /* @__PURE__ */ template(`<span class="shrink-0 flex items-center [&amp;>svg]:size-3.5 [&amp;>img]:size-3.5 text-inherit"aria-hidden=true>`);
var _tmpl$1014 = /* @__PURE__ */ template(`<span class="w-3.5 shrink-0"aria-hidden=true>`);
var _tmpl$1113 = /* @__PURE__ */ template(`<button type=button role=menuitemradio><span class="min-w-0 truncate">`);
var _tmpl$1211 = /* @__PURE__ */ template(`<code>`);
var _tmpl$1310 = /* @__PURE__ */ template(`<div data-torchui=code-block-container>`);
function getHeaderTitle(props) {
  if (props.filename != null && props.filename !== "") return props.filename;
  if (props.label != null && props.label !== "") return props.label;
  return void 0;
}
var CODE_BLOCK_PROP_KEYS = ["content", "alternateContent", "language", "languages", "filename", "label", "headerIcon", "showLineNumbers", "highlightLines", "dark", "primary", "minHeight", "collapsible", "defaultCodeOpen", "embedded", "collapsibleLabelShow", "collapsibleLabelHide", "highlighter", "class", "preProps", "ref"];
function CodeBlock(props) {
  const [local, others] = splitProps(props, [...CODE_BLOCK_PROP_KEYS]);
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const primary = () => local.primary === true;
  const themeAuto = () => !primary() && local.dark !== true;
  const dark = () => local.dark === true;
  const minHeight = () => local.minHeight ?? "min-h-0";
  const showLineNumbers = () => local.showLineNumbers === true;
  const highlightLines = () => local.highlightLines ?? [];
  const [selectedIndex, setSelectedIndex] = createSignal(0);
  const [languageOpen, setLanguageOpen] = createSignal(false);
  const [showAlternate, setShowAlternate] = createSignal(true);
  const [codeOpen, setCodeOpen] = createSignal(local.defaultCodeOpen ?? false);
  const collapsible = () => local.collapsible === true;
  const embedded = () => local.embedded === true;
  const triggerClass = () => cn("flex w-full items-center justify-center gap-2 py-2.5 text-sm font-medium", codeOpen() ? "rounded-none border-t border-surface-border" : "rounded-b-xl", "text-ink-600 hover:text-ink-900", "bg-surface-overlay hover:bg-surface-dim", "outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500");
  const currentContent = () => {
    const langs = local.languages;
    if (langs && langs.length > 0) {
      const idx = selectedIndex();
      return langs[idx]?.content ?? langs[0].content;
    }
    return local.content ?? "";
  };
  const effectiveContent = () => {
    if (local.alternateContent != null && showAlternate()) return local.alternateContent;
    return currentContent();
  };
  const currentLanguage = () => {
    const langs = local.languages;
    if (langs && langs.length > 0) {
      const idx = selectedIndex();
      const item = langs[idx] ?? langs[0];
      return item?.language ?? item?.id ?? "text";
    }
    return local.language ?? "text";
  };
  const selectedLanguageItem = () => {
    const langs = local.languages ?? [];
    const idx = selectedIndex();
    return langs[idx] ?? langs[0];
  };
  const hasHeader = () => {
    const title = getHeaderTitle(local);
    const hasLangs = local.languages && local.languages.length > 1;
    const hasAlternate = local.alternateContent != null && local.alternateContent.trim() !== "";
    return !!(title || hasLangs || hasAlternate);
  };
  const lines = () => {
    const text = effectiveContent();
    return text.split(/\r?\n/);
  };
  const containerClass = () => {
    const base = primary() ? "bg-primary-600" : dark() ? "" : "bg-surface-raised";
    if (embedded()) return base;
    return cn(base, primary() ? "border border-primary-600/80" : "border border-surface-border");
  };
  const containerStyle = () => dark() && !primary() ? {
    "background-color": "color-mix(in oklch, white 6%, #020b13)"
  } : void 0;
  const headerBorderClass = () => primary() ? "border-primary-500/60" : "border-surface-border";
  const headerTextClass = () => primary() ? "text-white/90" : "text-ink-500";
  const copyButtonClass = () => primary() ? "!border-0 !bg-transparent !shadow-none text-white/70 hover:!bg-white/15 hover:text-white focus-visible:ring-white/50" : "!border-0 !bg-transparent !shadow-none text-ink-500 hover:!bg-surface-overlay hover:text-ink-700";
  const lineNumClass = () => primary() ? "text-white/40" : "text-ink-400";
  const [codeEl, setCodeEl] = createSignal(null);
  createEffect(() => {
    const el = codeEl();
    if (!el) return;
    let cancelled = false;
    const content = effectiveContent();
    const _lang = currentLanguage();
    const h = local.highlighter;
    el.textContent = content;
    if (h) {
      Promise.resolve(h(content, _lang)).then((html) => {
        if (cancelled) return;
        el.innerHTML = html;
      }).catch((err) => {
      });
    }
    onCleanup(() => {
      cancelled = true;
    });
  });
  const themeClass = () => primary() ? "code-block-primary" : dark() ? "code-block-dark" : "code-block";
  const codeContent = [createComponent(Show, {
    get when() {
      return hasHeader();
    },
    get children() {
      var _el$ = _tmpl$723(), _el$2 = _el$.firstChild, _el$5 = _el$2.nextSibling;
      insert(_el$2, createComponent(Show, {
        get when() {
          return local.headerIcon;
        },
        get children() {
          var _el$3 = _tmpl$169();
          insert(_el$3, () => local.headerIcon);
          return _el$3;
        }
      }), null);
      insert(_el$2, createComponent(Show, {
        get when() {
          return getHeaderTitle(local);
        },
        get children() {
          var _el$4 = _tmpl$250();
          insert(_el$4, () => getHeaderTitle(local));
          effect(() => className(_el$4, cn("text-xs font-medium truncate", headerTextClass())));
          return _el$4;
        }
      }), null);
      insert(_el$5, createComponent(Show, {
        get when() {
          return memo(() => !!local.languages)() && local.languages.length > 1;
        },
        get children() {
          return createComponent(PopoverRoot2, {
            get open() {
              return languageOpen();
            },
            onOpenChange: setLanguageOpen,
            align: "end",
            get children() {
              return [createComponent(PopoverTrigger2, {
                as: "button",
                type: "button",
                get ["aria-label"]() {
                  return zh() ? "\u8BED\u8A00" : "Language";
                },
                get ["class"]() {
                  return cn("h-7 min-w-0 flex items-center gap-1.5 rounded border text-xs font-medium overflow-hidden cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500", primary() ? "bg-white/10 border-white/30 text-white hover:bg-white/15" : themeAuto() ? "bg-surface-raised border-surface-border text-ink-700 hover:bg-surface-overlay" : dark() ? "bg-surface-overlay border-surface-border text-ink-300 hover:bg-surface-dim" : "bg-surface-overlay border-surface-border text-ink-700 hover:bg-surface-dim");
                },
                get children() {
                  return [createComponent(Show, {
                    get when() {
                      return selectedLanguageItem()?.icon;
                    },
                    get children() {
                      var _el$6 = _tmpl$339();
                      insert(_el$6, () => typeof selectedLanguageItem().icon === "function" ? selectedLanguageItem().icon() : selectedLanguageItem().icon);
                      return _el$6;
                    }
                  }), (() => {
                    var _el$7 = _tmpl$435();
                    insert(_el$7, () => selectedLanguageItem()?.label ?? "");
                    return _el$7;
                  })(), memo(() => icons.chevronDown({
                    class: "h-3.5 w-3.5 shrink-0 mr-1.5 opacity-70",
                    "aria-hidden": "true"
                  }))];
                }
              }), createComponent(PopoverContent2, {
                get ["class"]() {
                  return cn("min-w-0 p-1 max-h-60 overflow-auto", primary() ? "bg-ink-900 border-white/20" : "bg-surface-raised border-surface-border");
                },
                get children() {
                  var _el$8 = _tmpl$528();
                  insert(_el$8, createComponent(For, {
                    get each() {
                      return local.languages ?? [];
                    },
                    children: (item, idx) => (() => {
                      var _el$13 = _tmpl$1113(), _el$16 = _el$13.firstChild;
                      _el$13.$$click = () => {
                        setSelectedIndex(idx());
                        setLanguageOpen(false);
                      };
                      insert(_el$13, createComponent(Show, {
                        get when() {
                          return memo(() => !!item.icon)() && (typeof item.icon === "function" || selectedIndex() !== idx());
                        },
                        get children() {
                          var _el$14 = _tmpl$170();
                          insert(_el$14, (() => {
                            var _c$2 = memo(() => typeof item.icon === "function");
                            return () => _c$2() ? item.icon() : item.icon;
                          })());
                          return _el$14;
                        }
                      }), _el$16);
                      insert(_el$13, createComponent(Show, {
                        get when() {
                          return memo(() => !!(item.icon && typeof item.icon !== "function"))() && selectedIndex() === idx();
                        },
                        get children() {
                          return _tmpl$1014();
                        }
                      }), _el$16);
                      insert(_el$16, () => item.label);
                      effect((_p$) => {
                        var _v$5 = selectedIndex() === idx(), _v$6 = cn("w-full flex items-center gap-2 rounded px-2 py-1.5 text-left text-xs font-medium transition-colors", primary() ? "text-ink-200 hover:bg-white/10 hover:text-white" : themeAuto() ? "text-ink-700 hover:bg-surface-overlay" : dark() ? "text-ink-300 hover:bg-surface-overlay" : "text-ink-700 hover:bg-surface-overlay", selectedIndex() === idx() && "bg-primary-500/20 text-primary-600");
                        _v$5 !== _p$.e && setAttribute(_el$13, "aria-checked", _p$.e = _v$5);
                        _v$6 !== _p$.t && className(_el$13, _p$.t = _v$6);
                        return _p$;
                      }, {
                        e: void 0,
                        t: void 0
                      });
                      return _el$13;
                    })()
                  }));
                  effect(() => setAttribute(_el$8, "aria-label", zh() ? "\u8BED\u8A00" : "Language"));
                  return _el$8;
                }
              })];
            }
          });
        }
      }), null);
      insert(_el$5, createComponent(Show, {
        get when() {
          return memo(() => local.alternateContent != null)() && local.alternateContent.trim() !== "";
        },
        get children() {
          var _el$9 = _tmpl$627();
          _el$9.$$click = () => setShowAlternate((p) => !p);
          insert(_el$9, (() => {
            var _c$ = memo(() => !!showAlternate());
            return () => _c$() ? zh() ? "\u5B8C\u6574\u4EE3\u7801" : "Full code" : zh() ? "\u4EC5\u7EC4\u4EF6" : "Component only";
          })());
          effect((_p$) => {
            var _v$ = showAlternate(), _v$2 = cn("flex items-center gap-1.5 shrink-0 px-2 py-1 text-xs font-medium rounded transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500", primary() ? "text-white/80 hover:bg-white/15 hover:text-white" : themeAuto() ? "text-ink-600 hover:bg-surface-overlay hover:text-ink-900" : dark() ? "text-ink-400 hover:bg-surface-overlay hover:text-ink-100" : "text-ink-600 hover:bg-surface-overlay hover:text-ink-900");
            _v$ !== _p$.e && setAttribute(_el$9, "aria-pressed", _p$.e = _v$);
            _v$2 !== _p$.t && className(_el$9, _p$.t = _v$2);
            return _p$;
          }, {
            e: void 0,
            t: void 0
          });
          return _el$9;
        }
      }), null);
      insert(_el$5, createComponent(Copy, {
        get text() {
          return effectiveContent();
        },
        display: "icon-only",
        variant: "ghost",
        size: "sm",
        get ["class"]() {
          return copyButtonClass();
        }
      }), null);
      effect(() => className(_el$, cn("flex items-center justify-between gap-2 px-3 py-2 border-b", headerBorderClass())));
      return _el$;
    }
  }), createComponent(Show, {
    get when() {
      return !hasHeader();
    },
    get children() {
      var _el$0 = _tmpl$821();
      insert(_el$0, createComponent(Copy, {
        get text() {
          return effectiveContent();
        },
        display: "icon-only",
        variant: "ghost",
        size: "sm",
        get ["class"]() {
          return copyButtonClass();
        }
      }));
      effect(() => className(_el$0, cn("absolute right-4 z-10 opacity-80 transition-opacity hover:opacity-100 focus-within:opacity-100", collapsible() ? "top-14" : "top-1/2 -translate-y-1/2")));
      return _el$0;
    }
  }), (() => {
    var _el$1 = _tmpl$010();
    spread(_el$1, mergeProps({
      get ["class"]() {
        return cn(
          "w-full py-3 px-4 text-sm font-mono whitespace-pre overflow-x-auto overflow-y-auto outline-none",
          minHeight(),
          themeClass(),
          /* No text-* on pre: let Prism theme (or token CSS) color tokens; otherwise inherited color overrides .token */
          showLineNumbers() && "pl-0",
          local.preProps?.class
        );
      }
    }, () => local.preProps ? (() => {
      const {
        class: _,
        ...rest
      } = local.preProps;
      return rest;
    })() : {}), false, true);
    insert(_el$1, createComponent(Show, {
      get when() {
        return showLineNumbers();
      },
      get fallback() {
        return (() => {
          var _el$17 = _tmpl$1211();
          use(setCodeEl, _el$17);
          effect(() => className(_el$17, cn("block leading-5", `language-${currentLanguage()}`)));
          return _el$17;
        })();
      },
      get children() {
        var _el$10 = _tmpl$917(), _el$11 = _el$10.firstChild, _el$12 = _el$11.nextSibling;
        insert(_el$11, createComponent(For, {
          get each() {
            return lines();
          },
          children: (_, i) => {
            const num = i() + 1;
            const isHighlighted = () => highlightLines().includes(num);
            return (() => {
              var _el$18 = _tmpl$821();
              insert(_el$18, num);
              effect(() => className(_el$18, cn("leading-5", isHighlighted() && (primary() ? "bg-white/20 -mx-1 px-1 rounded" : "bg-surface-dim -mx-1 px-1 rounded"))));
              return _el$18;
            })();
          }
        }));
        use(setCodeEl, _el$12);
        effect((_p$) => {
          var _v$3 = cn("select-none py-3 pr-3 pl-0 w-8 shrink-0 text-right text-xs font-mono tabular-nums", lineNumClass()), _v$4 = cn("block flex-1 min-w-0 py-4 pr-4 pl-4 leading-6", `language-${currentLanguage()}`);
          _v$3 !== _p$.e && className(_el$11, _p$.e = _v$3);
          _v$4 !== _p$.t && className(_el$12, _p$.t = _v$4);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        return _el$10;
      }
    }));
    return _el$1;
  })()];
  return (() => {
    var _el$19 = _tmpl$1310();
    var _ref$ = local.ref;
    typeof _ref$ === "function" ? use(_ref$, _el$19) : local.ref = _el$19;
    spread(_el$19, mergeProps({
      get ["class"]() {
        return cn(embedded() ? "overflow-hidden relative" : "rounded-lg overflow-hidden relative mt-4", !hasHeader() && !collapsible() && "group", themeClass(), containerClass(), local.class);
      },
      get style() {
        return containerStyle();
      }
    }, others), false, true);
    insert(_el$19, createComponent(Show, {
      get when() {
        return collapsible();
      },
      fallback: codeContent,
      get children() {
        return createComponent(CollapsibleRoot2, {
          get open() {
            return codeOpen();
          },
          onOpenChange: setCodeOpen,
          get children() {
            return [createComponent(CollapsibleTrigger2, {
              get ["class"]() {
                return triggerClass();
              },
              get children() {
                return memo(() => !!codeOpen())() ? [memo(() => icons.chevronUp({
                  class: "h-4 w-4",
                  "aria-hidden": "true"
                })), memo(() => local.collapsibleLabelHide ?? (zh() ? "\u9690\u85CF\u4EE3\u7801" : "Hide code"))] : [memo(() => icons.chevronDown({
                  class: "h-4 w-4",
                  "aria-hidden": "true"
                })), memo(() => local.collapsibleLabelShow ?? (zh() ? "\u663E\u793A\u4EE3\u7801" : "Show code"))];
              }
            }), createComponent(CollapsibleContentStyled, {
              variant: "minimal",
              children: codeContent
            })];
          }
        });
      }
    }));
    return _el$19;
  })();
}
delegateEvents(["click"]);
var accordion_exports = {};
__export(accordion_exports, {
  Accordion: () => Accordion,
  Content: () => AccordionContent,
  Header: () => AccordionHeader,
  Item: () => AccordionItem,
  Root: () => AccordionRoot,
  Trigger: () => AccordionTrigger,
  useAccordionContext: () => useAccordionContext
});
var AccordionItemContext = createContext();
function useAccordionItemContext() {
  const context = useContext(AccordionItemContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useAccordionItemContext` must be used within a `Accordion.Item` component");
  }
  return context;
}
function AccordionContent(props) {
  const itemContext = useAccordionItemContext();
  const defaultId = itemContext.generateId("content");
  const mergedProps = mergeDefaultProps({
    id: defaultId
  }, props);
  const [local, others] = splitProps(mergedProps, ["id", "style"]);
  createEffect(() => onCleanup(itemContext.registerContentId(local.id)));
  return createComponent(CollapsibleContent, mergeProps({
    role: "region",
    get ["aria-labelledby"]() {
      return itemContext.triggerId();
    },
    get style() {
      return combineStyle({
        "--kb-accordion-content-height": "var(--kb-collapsible-content-height)",
        "--kb-accordion-content-width": "var(--kb-collapsible-content-width)"
      }, local.style);
    }
  }, others));
}
function AccordionHeader(props) {
  const context = useCollapsibleContext();
  return createComponent(Polymorphic, mergeProps({
    as: "h3"
  }, () => context.dataset(), props));
}
var AccordionContext = createContext();
function useAccordionContext() {
  const context = useContext(AccordionContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useAccordionContext` must be used within a `Accordion.Root` component");
  }
  return context;
}
function AccordionItem(props) {
  const accordionContext = useAccordionContext();
  const defaultId = `${accordionContext.generateId("item")}-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId
  }, props);
  const [local, others] = splitProps(mergedProps, ["value", "disabled"]);
  const [triggerId, setTriggerId] = createSignal();
  const [contentId, setContentId] = createSignal();
  const selectionManager = () => accordionContext.listState().selectionManager();
  const isExpanded = () => {
    return selectionManager().isSelected(local.value);
  };
  const context = {
    value: () => local.value,
    triggerId,
    contentId,
    generateId: createGenerateId(() => others.id),
    registerTriggerId: createRegisterId(setTriggerId),
    registerContentId: createRegisterId(setContentId)
  };
  return createComponent(AccordionItemContext.Provider, {
    value: context,
    get children() {
      return createComponent(CollapsibleRoot, mergeProps({
        get open() {
          return isExpanded();
        },
        get disabled() {
          return local.disabled;
        }
      }, others));
    }
  });
}
function AccordionRoot(props) {
  let ref;
  const defaultId = `accordion-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    multiple: false,
    collapsible: false,
    shouldFocusWrap: true
  }, props);
  const [local, others] = splitProps(mergedProps, [
    "id",
    "ref",
    "value",
    "defaultValue",
    "onChange",
    "multiple",
    "collapsible",
    "shouldFocusWrap",
    "onKeyDown",
    "onMouseDown",
    "onFocusIn",
    // TODO: remove next breaking
    "onFocusOut"
  ]);
  const [items, setItems] = createSignal([]);
  const {
    DomCollectionProvider
  } = createDomCollection({
    items,
    onItemsChange: setItems
  });
  const listState = createListState({
    selectedKeys: () => local.value,
    defaultSelectedKeys: () => local.defaultValue,
    onSelectionChange: (value) => local.onChange?.(Array.from(value)),
    disallowEmptySelection: () => !local.multiple && !local.collapsible,
    selectionMode: () => local.multiple ? "multiple" : "single",
    dataSource: items
  });
  listState.selectionManager().setFocusedKey("item-1");
  const selectableList = createSelectableList({
    selectionManager: () => listState.selectionManager(),
    collection: () => listState.collection(),
    disallowEmptySelection: () => listState.selectionManager().disallowEmptySelection(),
    shouldFocusWrap: () => local.shouldFocusWrap,
    disallowTypeAhead: true,
    allowsTabNavigation: true
  }, () => ref);
  const context = {
    listState: () => listState,
    generateId: createGenerateId(() => local.id)
  };
  return createComponent(DomCollectionProvider, {
    get children() {
      return createComponent(AccordionContext.Provider, {
        value: context,
        get children() {
          return createComponent(Polymorphic, mergeProps({
            as: "div",
            get id() {
              return local.id;
            },
            ref(r$) {
              const _ref$ = mergeRefs((el) => ref = el, local.ref);
              typeof _ref$ === "function" && _ref$(r$);
            },
            get onKeyDown() {
              return composeEventHandlers([local.onKeyDown, selectableList.onKeyDown]);
            },
            get onMouseDown() {
              return composeEventHandlers([local.onMouseDown, selectableList.onMouseDown]);
            },
            get onFocusIn() {
              return composeEventHandlers([
                local.onFocusIn
                // TODO: remove next breaking
              ]);
            },
            get onFocusOut() {
              return composeEventHandlers([local.onFocusOut, selectableList.onFocusOut]);
            }
          }, others));
        }
      });
    }
  });
}
function AccordionTrigger(props) {
  let ref;
  const accordionContext = useAccordionContext();
  const itemContext = useAccordionItemContext();
  const collapsibleContext = useCollapsibleContext();
  const defaultId = itemContext.generateId("trigger");
  const mergedProps = mergeDefaultProps({
    id: defaultId
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "onPointerDown", "onPointerUp", "onClick", "onKeyDown", "onMouseDown", "onFocus"]);
  createDomCollectionItem({
    getItem: () => ({
      ref: () => ref,
      type: "item",
      key: itemContext.value(),
      textValue: "",
      // not applicable here
      disabled: collapsibleContext.disabled()
    })
  });
  const selectableItem = createSelectableItem({
    key: () => itemContext.value(),
    selectionManager: () => accordionContext.listState().selectionManager(),
    disabled: () => collapsibleContext.disabled(),
    shouldSelectOnPressUp: true
  }, () => ref);
  const onKeyDown = (e) => {
    if (["Enter", " "].includes(e.key)) {
      e.preventDefault();
    }
    callHandler(e, local.onKeyDown);
    callHandler(e, selectableItem.onKeyDown);
  };
  createEffect(() => onCleanup(itemContext.registerTriggerId(others.id)));
  return createComponent(CollapsibleTrigger, mergeProps({
    ref(r$) {
      const _ref$ = mergeRefs((el) => ref = el, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get ["data-key"]() {
      return selectableItem.dataKey();
    },
    get onPointerDown() {
      return composeEventHandlers([local.onPointerDown, selectableItem.onPointerDown]);
    },
    get onPointerUp() {
      return composeEventHandlers([local.onPointerUp, selectableItem.onPointerUp]);
    },
    get onClick() {
      return composeEventHandlers([local.onClick, selectableItem.onClick]);
    },
    onKeyDown,
    get onMouseDown() {
      return composeEventHandlers([local.onMouseDown, selectableItem.onMouseDown]);
    },
    get onFocus() {
      return composeEventHandlers([local.onFocus, selectableItem.onFocus]);
    }
  }, others));
}
var Accordion = Object.assign(AccordionRoot, {
  Content: AccordionContent,
  Header: AccordionHeader,
  Item: AccordionItem,
  Trigger: AccordionTrigger
});

// src/components/layout/Accordion.tsx
var _tmpl$171 = /* @__PURE__ */ template(`<div class="px-4 py-3 text-sm text-ink-700">`);
var AccordionRoot2 = Accordion;
var AccordionItem2 = Accordion.Item;
var AccordionHeader2 = Accordion.Header;
var AccordionTrigger2 = Accordion.Trigger;
var AccordionContent2 = Accordion.Content;
var accordionContentStyles = `
.accordion-content[data-expanded] {
	animation: torchui-accordion-down 200ms ease-out;
}
.accordion-content[data-closed] {
	animation: torchui-accordion-up 200ms ease-out;
}
@keyframes torchui-accordion-down {
	from { height: 0; opacity: 0; }
	to { height: var(--kb-accordion-content-height); opacity: 1; }
}
@keyframes torchui-accordion-up {
	from { height: var(--kb-accordion-content-height); opacity: 1; }
	to { height: 0; opacity: 0; }
}
`;
var ACCORDION_STYLE_ID = "torchui-accordion-styles";
function ensureAccordionStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById(ACCORDION_STYLE_ID)) return;
  const style3 = document.createElement("style");
  style3.id = ACCORDION_STYLE_ID;
  style3.textContent = accordionContentStyles;
  document.head.appendChild(style3);
}
function AccordionContentStyled(props) {
  const [local, others] = splitProps(props, ["class", "children"]);
  onMount(ensureAccordionStyles);
  return createComponent(Accordion.Content, mergeProps({
    get ["class"]() {
      return cn("accordion-content overflow-hidden border-t border-surface-border bg-surface-base/50", local.class);
    }
  }, others, {
    get children() {
      var _el$ = _tmpl$171();
      insert(_el$, () => local.children);
      return _el$;
    }
  }));
}
function AccordionTriggerStyled(props) {
  const [local, others] = splitProps(props, ["class", "children"]);
  const icons = useIcons();
  return createComponent(Accordion.Header, {
    as: "h3",
    "class": "flex",
    get children() {
      return createComponent(Accordion.Trigger, mergeProps({
        get ["class"]() {
          return cn("flex flex-1 items-center justify-between gap-2 px-4 py-3 text-left text-sm font-medium text-ink-800", "hover:bg-surface-dim", "data-[expanded]:bg-surface-dim", "data-[expanded]:[&>svg]:rotate-180", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500", "data-[disabled]:pointer-events-none data-[disabled]:opacity-50", local.class);
        }
      }, others, {
        get children() {
          return [memo(() => local.children), memo(() => icons.chevronDown({
            class: "h-4 w-4 shrink-0 transition-transform duration-200",
            "aria-hidden": "true"
          }))];
        }
      }));
    }
  });
}
function AccordionItemStyled(props) {
  const [local, others] = splitProps(props, ["class", "children"]);
  return createComponent(Accordion.Item, mergeProps({
    get ["class"]() {
      return cn("w-full overflow-hidden border border-surface-border first:rounded-t-lg last:rounded-b-lg [&:not(:first-child)]:-mt-px", "data-[disabled]:opacity-60 data-[disabled]:cursor-not-allowed", local.class);
    }
  }, others, {
    get children() {
      return local.children;
    }
  }));
}
var tooltip_exports = {};
__export(tooltip_exports, {
  Arrow: () => PopperArrow,
  Content: () => TooltipContent,
  Portal: () => TooltipPortal,
  Root: () => TooltipRoot,
  Tooltip: () => Tooltip,
  Trigger: () => TooltipTrigger,
  useTooltipContext: () => useTooltipContext
});
var TooltipContext = createContext();
function useTooltipContext() {
  const context = useContext(TooltipContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useTooltipContext` must be used within a `Tooltip` component");
  }
  return context;
}
function TooltipContent(props) {
  const context = useTooltipContext();
  const mergedProps = mergeDefaultProps({
    id: context.generateId("content")
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "style"]);
  createEffect(() => onCleanup(context.registerContentId(others.id)));
  return createComponent(Show, {
    get when() {
      return context.contentPresent();
    },
    get children() {
      return createComponent(Popper.Positioner, {
        get children() {
          return createComponent(DismissableLayer, mergeProps({
            ref(r$) {
              const _ref$ = mergeRefs((el) => {
                context.setContentRef(el);
              }, local.ref);
              typeof _ref$ === "function" && _ref$(r$);
            },
            role: "tooltip",
            disableOutsidePointerEvents: false,
            get style() {
              return combineStyle({
                "--kb-tooltip-content-transform-origin": "var(--kb-popper-content-transform-origin)",
                position: "relative"
              }, local.style);
            },
            onFocusOutside: (e) => e.preventDefault(),
            onDismiss: () => context.hideTooltip(true)
          }, () => context.dataset(), others));
        }
      });
    }
  });
}
function TooltipPortal(props) {
  const context = useTooltipContext();
  return createComponent(Show, {
    get when() {
      return context.contentPresent();
    },
    get children() {
      return createComponent(Portal, props);
    }
  });
}
function getTooltipSafeArea(placement, anchorEl, floatingEl) {
  const basePlacement = placement.split("-")[0];
  const anchorRect = anchorEl.getBoundingClientRect();
  const floatingRect = floatingEl.getBoundingClientRect();
  const polygon = [];
  const anchorCenterX = anchorRect.left + anchorRect.width / 2;
  const anchorCenterY = anchorRect.top + anchorRect.height / 2;
  switch (basePlacement) {
    case "top":
      polygon.push([anchorRect.left, anchorCenterY]);
      polygon.push([floatingRect.left, floatingRect.bottom]);
      polygon.push([floatingRect.left, floatingRect.top]);
      polygon.push([floatingRect.right, floatingRect.top]);
      polygon.push([floatingRect.right, floatingRect.bottom]);
      polygon.push([anchorRect.right, anchorCenterY]);
      break;
    case "right":
      polygon.push([anchorCenterX, anchorRect.top]);
      polygon.push([floatingRect.left, floatingRect.top]);
      polygon.push([floatingRect.right, floatingRect.top]);
      polygon.push([floatingRect.right, floatingRect.bottom]);
      polygon.push([floatingRect.left, floatingRect.bottom]);
      polygon.push([anchorCenterX, anchorRect.bottom]);
      break;
    case "bottom":
      polygon.push([anchorRect.left, anchorCenterY]);
      polygon.push([floatingRect.left, floatingRect.top]);
      polygon.push([floatingRect.left, floatingRect.bottom]);
      polygon.push([floatingRect.right, floatingRect.bottom]);
      polygon.push([floatingRect.right, floatingRect.top]);
      polygon.push([anchorRect.right, anchorCenterY]);
      break;
    case "left":
      polygon.push([anchorCenterX, anchorRect.top]);
      polygon.push([floatingRect.right, floatingRect.top]);
      polygon.push([floatingRect.left, floatingRect.top]);
      polygon.push([floatingRect.left, floatingRect.bottom]);
      polygon.push([floatingRect.right, floatingRect.bottom]);
      polygon.push([anchorCenterX, anchorRect.bottom]);
      break;
  }
  return polygon;
}
var tooltips = {};
var tooltipsCounter = 0;
var globalWarmedUp = false;
var globalWarmUpTimeout;
var globalCoolDownTimeout;
var globalSkipDelayTimeout;
function TooltipRoot(props) {
  const defaultId = `tooltip-${createUniqueId()}`;
  const tooltipId = `${++tooltipsCounter}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    openDelay: 700,
    closeDelay: 300,
    skipDelayDuration: 300
  }, props);
  const [local, others] = splitProps(mergedProps, ["id", "open", "defaultOpen", "onOpenChange", "disabled", "triggerOnFocusOnly", "openDelay", "closeDelay", "skipDelayDuration", "ignoreSafeArea", "forceMount", "onCurrentPlacementChange"]);
  let closeTimeoutId;
  const [contentId, setContentId] = createSignal();
  const [triggerRef, setTriggerRef] = createSignal();
  const [contentRef, setContentRef] = createSignal();
  const [currentPlacement, setCurrentPlacement] = createSignal(others.placement);
  const disclosureState = createDisclosureState({
    open: () => local.open,
    defaultOpen: () => local.defaultOpen,
    onOpenChange: (isOpen) => local.onOpenChange?.(isOpen)
  });
  const {
    present: contentPresent
  } = index_default2({
    show: () => local.forceMount || disclosureState.isOpen(),
    element: () => contentRef() ?? null
  });
  const ensureTooltipEntry = () => {
    tooltips[tooltipId] = hideTooltip;
  };
  const closeOpenTooltips = () => {
    for (const hideTooltipId in tooltips) {
      if (hideTooltipId !== tooltipId) {
        tooltips[hideTooltipId](true);
        delete tooltips[hideTooltipId];
      }
    }
  };
  const hideTooltip = (immediate = false) => {
    if (isServer) {
      return;
    }
    if (immediate || local.closeDelay && local.closeDelay <= 0) {
      window.clearTimeout(closeTimeoutId);
      closeTimeoutId = void 0;
      disclosureState.close();
    } else if (!closeTimeoutId) {
      closeTimeoutId = window.setTimeout(() => {
        closeTimeoutId = void 0;
        disclosureState.close();
      }, local.closeDelay);
    }
    window.clearTimeout(globalWarmUpTimeout);
    globalWarmUpTimeout = void 0;
    if (local.skipDelayDuration && local.skipDelayDuration >= 0) {
      globalSkipDelayTimeout = window.setTimeout(() => {
        window.clearTimeout(globalSkipDelayTimeout);
        globalSkipDelayTimeout = void 0;
      }, local.skipDelayDuration);
    }
    if (globalWarmedUp) {
      window.clearTimeout(globalCoolDownTimeout);
      globalCoolDownTimeout = window.setTimeout(() => {
        delete tooltips[tooltipId];
        globalCoolDownTimeout = void 0;
        globalWarmedUp = false;
      }, local.closeDelay);
    }
  };
  const showTooltip = () => {
    if (isServer) {
      return;
    }
    clearTimeout(closeTimeoutId);
    closeTimeoutId = void 0;
    closeOpenTooltips();
    ensureTooltipEntry();
    globalWarmedUp = true;
    disclosureState.open();
    window.clearTimeout(globalWarmUpTimeout);
    globalWarmUpTimeout = void 0;
    window.clearTimeout(globalCoolDownTimeout);
    globalCoolDownTimeout = void 0;
    window.clearTimeout(globalSkipDelayTimeout);
    globalSkipDelayTimeout = void 0;
  };
  const warmupTooltip = () => {
    if (isServer) {
      return;
    }
    closeOpenTooltips();
    ensureTooltipEntry();
    if (!disclosureState.isOpen() && !globalWarmUpTimeout && !globalWarmedUp) {
      globalWarmUpTimeout = window.setTimeout(() => {
        globalWarmUpTimeout = void 0;
        globalWarmedUp = true;
        showTooltip();
      }, local.openDelay);
    } else if (!disclosureState.isOpen()) {
      showTooltip();
    }
  };
  const openTooltip = (immediate = false) => {
    if (isServer) {
      return;
    }
    if (!immediate && local.openDelay && local.openDelay > 0 && !closeTimeoutId && !globalSkipDelayTimeout) {
      warmupTooltip();
    } else {
      showTooltip();
    }
  };
  const cancelOpening = () => {
    if (isServer) {
      return;
    }
    window.clearTimeout(globalWarmUpTimeout);
    globalWarmUpTimeout = void 0;
    globalWarmedUp = false;
  };
  const cancelClosing = () => {
    if (isServer) {
      return;
    }
    window.clearTimeout(closeTimeoutId);
    closeTimeoutId = void 0;
  };
  const isTargetOnTooltip = (target) => {
    return contains(triggerRef(), target) || contains(contentRef(), target);
  };
  const getPolygonSafeArea = (placement) => {
    const triggerEl = triggerRef();
    const contentEl = contentRef();
    if (!triggerEl || !contentEl) {
      return;
    }
    return getTooltipSafeArea(placement, triggerEl, contentEl);
  };
  const onHoverOutside = (event) => {
    const target = event.target;
    if (isTargetOnTooltip(target)) {
      cancelClosing();
      return;
    }
    if (!local.ignoreSafeArea) {
      const polygon = getPolygonSafeArea(currentPlacement());
      if (polygon && isPointInPolygon(getEventPoint(event), polygon)) {
        cancelClosing();
        return;
      }
    }
    if (closeTimeoutId) {
      return;
    }
    hideTooltip();
  };
  createEffect(() => {
    if (isServer) {
      return;
    }
    if (!disclosureState.isOpen()) {
      return;
    }
    const doc = getDocument();
    doc.addEventListener("pointermove", onHoverOutside, true);
    onCleanup(() => {
      doc.removeEventListener("pointermove", onHoverOutside, true);
    });
  });
  createEffect(() => {
    const trigger = triggerRef();
    if (!trigger || !disclosureState.isOpen()) {
      return;
    }
    const handleScroll = (event) => {
      const target = event.target;
      if (contains(target, trigger)) {
        hideTooltip(true);
      }
    };
    const win = getWindow();
    win.addEventListener("scroll", handleScroll, {
      capture: true
    });
    onCleanup(() => {
      win.removeEventListener("scroll", handleScroll, {
        capture: true
      });
    });
  });
  onCleanup(() => {
    clearTimeout(closeTimeoutId);
    const tooltip = tooltips[tooltipId];
    if (tooltip) {
      delete tooltips[tooltipId];
    }
  });
  const dataset = createMemo(() => ({
    "data-expanded": disclosureState.isOpen() ? "" : void 0,
    "data-closed": !disclosureState.isOpen() ? "" : void 0
  }));
  const context = {
    dataset,
    isOpen: disclosureState.isOpen,
    isDisabled: () => local.disabled ?? false,
    triggerOnFocusOnly: () => local.triggerOnFocusOnly ?? false,
    contentId,
    contentPresent,
    openTooltip,
    hideTooltip,
    cancelOpening,
    generateId: createGenerateId(() => mergedProps.id),
    registerContentId: createRegisterId(setContentId),
    isTargetOnTooltip,
    setTriggerRef,
    setContentRef
  };
  return createComponent(TooltipContext.Provider, {
    value: context,
    get children() {
      return createComponent(Popper, mergeProps({
        anchorRef: triggerRef,
        contentRef,
        onCurrentPlacementChange: (value) => {
          setCurrentPlacement(value);
          local.onCurrentPlacementChange?.(value);
        }
      }, others));
    }
  });
}
function TooltipTrigger(props) {
  let ref;
  const context = useTooltipContext();
  const [local, others] = splitProps(props, ["ref", "onPointerEnter", "onPointerLeave", "onPointerDown", "onClick", "onFocus", "onBlur"]);
  let isPointerDown = false;
  let isHovered = false;
  let isFocused = false;
  const handlePointerUp = () => {
    isPointerDown = false;
  };
  const handleShow = () => {
    if (!context.isOpen() && (isHovered || isFocused)) {
      context.openTooltip(isFocused);
    }
  };
  const handleHide = (immediate) => {
    if (context.isOpen() && !isHovered && !isFocused) {
      context.hideTooltip(immediate);
    }
  };
  const onPointerEnter = (e) => {
    callHandler(e, local.onPointerEnter);
    if (e.pointerType === "touch" || context.triggerOnFocusOnly() || context.isDisabled() || e.defaultPrevented) {
      return;
    }
    isHovered = true;
    handleShow();
  };
  const onPointerLeave = (e) => {
    callHandler(e, local.onPointerLeave);
    if (e.pointerType === "touch") {
      return;
    }
    isHovered = false;
    isFocused = false;
    if (context.isOpen()) {
      handleHide();
    } else {
      context.cancelOpening();
    }
  };
  const onPointerDown = (e) => {
    callHandler(e, local.onPointerDown);
    isPointerDown = true;
    getDocument(ref).addEventListener("pointerup", handlePointerUp, {
      once: true
    });
  };
  const onClick = (e) => {
    callHandler(e, local.onClick);
    isHovered = false;
    isFocused = false;
    handleHide(true);
  };
  const onFocus = (e) => {
    callHandler(e, local.onFocus);
    if (context.isDisabled() || e.defaultPrevented || isPointerDown) {
      return;
    }
    isFocused = true;
    handleShow();
  };
  const onBlur = (e) => {
    callHandler(e, local.onBlur);
    const relatedTarget = e.relatedTarget;
    if (context.isTargetOnTooltip(relatedTarget)) {
      return;
    }
    isHovered = false;
    isFocused = false;
    handleHide(true);
  };
  onCleanup(() => {
    if (isServer) {
      return;
    }
    getDocument(ref).removeEventListener("pointerup", handlePointerUp);
  });
  return createComponent(Polymorphic, mergeProps({
    as: "button",
    ref(r$) {
      const _ref$ = mergeRefs((el) => {
        context.setTriggerRef(el);
        ref = el;
      }, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get ["aria-describedby"]() {
      return memo(() => !!context.isOpen())() ? context.contentId() : void 0;
    },
    onPointerEnter,
    onPointerLeave,
    onPointerDown,
    onClick,
    onFocus,
    onBlur,
    type: "button"
  }, () => context.dataset(), others));
}
var Tooltip = Object.assign(TooltipRoot, {
  Arrow: PopperArrow,
  Content: TooltipContent,
  Portal: TooltipPortal,
  Trigger: TooltipTrigger
});

// src/components/overlays/Tooltip.tsx
var TooltipRoot2 = Tooltip;
var TooltipTrigger2 = Tooltip.Trigger;
var TooltipPortal2 = Tooltip.Portal;
var TooltipContentPrimitive = Tooltip.Content;
var TooltipArrow = Tooltip.Arrow;
var _KbContent = Tooltip.Content;
function TooltipContent2(props) {
  const [local, others] = splitProps(props, ["class", "children"]);
  return createComponent(Tooltip.Portal, {
    get children() {
      return createComponent(_KbContent, mergeProps({
        get ["class"]() {
          return cn("z-[80] max-w-xs rounded-md border border-surface-border bg-surface-raised px-3 py-2 text-sm text-ink-900 shadow-md", local.class);
        }
      }, others, {
        get children() {
          return local.children;
        }
      }));
    }
  });
}
var Tooltip2 = Object.assign(TooltipRoot2, {
  Trigger: TooltipTrigger2,
  Content: TooltipContent2
});

export { AccordionContent2 as AccordionContent, AccordionContentStyled, AccordionHeader2 as AccordionHeader, AccordionItem2 as AccordionItem, AccordionItemStyled, AccordionRoot2 as AccordionRoot, AccordionTrigger2 as AccordionTrigger, AccordionTriggerStyled, Alert, AlertDialog2 as AlertDialog, Autocomplete, Avatar, BlockQuote, Button2 as Button, ButtonGroup, COLOR_INTL_TRANSLATIONS, Card, Checkbox2 as Checkbox, CodeBlock, CodeInput, Collapsible2 as Collapsible, CollapsibleContent2 as CollapsibleContent, CollapsibleContentStyled, CollapsibleRoot2 as CollapsibleRoot, CollapsibleTrigger2 as CollapsibleTrigger, CollapsibleTriggerStyled, ColorPicker, ComponentSizeProvider, Container, Copy, DarkModeToggle, DatePicker, DateRangePicker, Dialog, Dialog2, DismissableLayer, Divider, Drawer, DropdownMenu, FieldPicker, FileUpload, FilterBuilder, Form, FormActions, Grid, I18nProvider, IconsProvider, Inline, Input, Link, LocaleProvider, MenuCheckboxItem, MenuContent, MenuGroup, MenuGroupLabel, MenuIcon, MenuItem, MenuItemDescription, MenuItemIndicator, MenuItemLabel, MenuPortal, MenuRadioGroup, MenuRadioItem, MenuRoot, MenuSub, MenuSubContent, MenuSubTrigger, MenuTrigger, MenubarContext, MultiSelect, NavigationMenuContext, NumberField2 as NumberField, PageHeading, Polymorphic, Popover2 as Popover, PopoverAnchor2 as PopoverAnchor, PopoverArrow, PopoverCloseButton2 as PopoverCloseButton, PopoverContent2 as PopoverContent, PopoverContentPrimitive, PopoverPortal2 as PopoverPortal, PopoverRoot2 as PopoverRoot, PopoverTrigger2 as PopoverTrigger, Popper, PopperArrow, Progress2 as Progress, PromptWithAction, RadioGroup2 as RadioGroup, RelativeDateDefaultInput, ReorderableList, Section, Select2 as Select, SeparatorRoot, Skeleton, Slider2 as Slider, Switch3 as Switch, TablePanel, TabsKeyboardDelegate, TextArea, TimePicker, Tooltip2 as Tooltip, TooltipArrow, TooltipContent2 as TooltipContent, TooltipContentPrimitive, TooltipPortal2 as TooltipPortal, TooltipRoot2 as TooltipRoot, TooltipTrigger2 as TooltipTrigger, VerticalWizard, Wizard, WizardStep, WizardStepper, __export, access, asArray, avatarSizeClasses, callHandler, combineStyle, composeEventHandlers, contains, createControllableSignal, createDisclosureState, createDomCollection, createDomCollectionItem, createGenerateId, createGlobalListeners, createInteractOutside, createListState, createSelectableCollection, createSelectableItem, createSortableDrag, createTagName, defaultIcons, filterGroupToExpression, filterNonNullable, focusWithoutScrolling, getEventPoint, getFocusableTreeWalker, handleDiffArray, index_default2 as index_default, inputSizeConfig, isPointInPolygon, isWebKit, mergeDefaultProps, mergeRefs, mergeRefs3 as mergeRefs2, neutralColorClass, newGroup, newRule, noop, normalizeHex, parseColor, resolveLocale, shapeClasses, useComponentSize, useCopyToClipboard, useIcons, useLocale, useLocaleConfig, useMenuContext, useMenuRootContext, useMenubarContext, useNavigationMenuContext, useOptionalMenuContext };
