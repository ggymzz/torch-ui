import { LinkRoot } from './I4WOG4Z7.js';
import { __export, MenuSubTrigger, MenuSubContent, MenuSub, SeparatorRoot, MenuRadioItem, MenuRadioGroup, MenuPortal, MenuItemLabel, MenuItemIndicator, MenuItemDescription, MenuItem, MenuIcon, MenuGroupLabel, MenuGroup, MenuCheckboxItem, PopperArrow, useMenuRootContext, MenuContent, useLocale, mergeDefaultProps, createDisclosureState, MenuRoot, useMenuContext, Polymorphic, combineStyle, mergeRefs, Popper, DismissableLayer, index_default, createGlobalListeners, callHandler, contains, isPointInPolygon, getEventPoint, useIcons, useLocaleConfig, Dialog, resolveLocale } from './XL6HKB6V.js';
import { cn } from './BP5LULVE.js';
import { createComponent, mergeProps, Portal, delegateEvents, isServer, effect, className, insert, memo, template, use, setAttribute } from 'solid-js/web';
import { splitProps, createContext, createUniqueId, createSignal, onCleanup, useContext, Show, createEffect, createMemo, on, onMount, For, Index } from 'solid-js';

var context_menu_exports = {};
__export(context_menu_exports, {
  Arrow: () => PopperArrow,
  CheckboxItem: () => MenuCheckboxItem,
  Content: () => ContextMenuContent,
  ContextMenu: () => ContextMenu,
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
  Root: () => ContextMenuRoot,
  Separator: () => SeparatorRoot,
  Sub: () => MenuSub,
  SubContent: () => MenuSubContent,
  SubTrigger: () => MenuSubTrigger,
  Trigger: () => ContextMenuTrigger,
  useContextMenuContext: () => useContextMenuContext
});
function ContextMenuContent(props) {
  const rootContext = useMenuRootContext();
  const [local, others] = splitProps(props, ["onCloseAutoFocus", "onInteractOutside"]);
  let hasInteractedOutside = false;
  const onCloseAutoFocus = (e) => {
    local.onCloseAutoFocus?.(e);
    if (!e.defaultPrevented && hasInteractedOutside) {
      e.preventDefault();
    }
    hasInteractedOutside = false;
  };
  const onInteractOutside = (e) => {
    local.onInteractOutside?.(e);
    if (!e.defaultPrevented && !rootContext.isModal()) {
      hasInteractedOutside = true;
    }
  };
  return createComponent(MenuContent, mergeProps({
    onCloseAutoFocus,
    onInteractOutside
  }, others));
}
var ContextMenuContext = createContext();
function useOptionalContextMenuContext() {
  return useContext(ContextMenuContext);
}
function useContextMenuContext() {
  const context = useOptionalContextMenuContext();
  if (context === void 0) {
    throw new Error("[kobalte]: `useContextMenuContext` must be used within a `ContextMenu` component");
  }
  return context;
}
function ContextMenuRoot(props) {
  const defaultId = `contextmenu-${createUniqueId()}`;
  const {
    direction
  } = useLocale();
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    placement: direction() === "rtl" ? "left-start" : "right-start",
    gutter: 2,
    shift: 2
  }, props);
  const [local, others] = splitProps(mergedProps, ["onOpenChange"]);
  const [anchorRect, setAnchorRect] = createSignal({
    x: 0,
    y: 0
  });
  const disclosureState = createDisclosureState({
    defaultOpen: false,
    onOpenChange: (isOpen) => local.onOpenChange?.(isOpen)
  });
  const context = {
    setAnchorRect
  };
  return createComponent(ContextMenuContext.Provider, {
    value: context,
    get children() {
      return createComponent(MenuRoot, mergeProps({
        get open() {
          return disclosureState.isOpen();
        },
        get onOpenChange() {
          return disclosureState.setIsOpen;
        },
        getAnchorRect: anchorRect
      }, others));
    }
  });
}
function ContextMenuTrigger(props) {
  const rootContext = useMenuRootContext();
  const menuContext = useMenuContext();
  const context = useContextMenuContext();
  const mergedProps = mergeDefaultProps({
    id: rootContext.generateId("trigger")
  }, props);
  const [local, others] = splitProps(mergedProps, ["ref", "style", "disabled", "onContextMenu", "onPointerDown", "onPointerMove", "onPointerCancel", "onPointerUp"]);
  let longPressTimoutId = 0;
  const clearLongPressTimeout = () => {
    if (isServer) {
      return;
    }
    window.clearTimeout(longPressTimoutId);
  };
  onCleanup(() => {
    clearLongPressTimeout();
  });
  const onContextMenu = (e) => {
    callHandler(e, local.onContextMenu);
    if (local.disabled) {
      return;
    }
    if (e.defaultPrevented) {
      return;
    }
    clearLongPressTimeout();
    e.preventDefault();
    e.stopPropagation();
    context.setAnchorRect({
      x: e.clientX,
      y: e.clientY
    });
    if (menuContext.isOpen()) {
      menuContext.focusContent();
    } else {
      menuContext.open(true);
    }
  };
  const isTouchOrPen = (e) => e.pointerType === "touch" || e.pointerType === "pen";
  const onPointerDown = (e) => {
    callHandler(e, local.onPointerDown);
    if (!local.disabled && isTouchOrPen(e)) {
      clearLongPressTimeout();
      context.setAnchorRect({
        x: e.clientX,
        y: e.clientY
      });
      longPressTimoutId = window.setTimeout(() => menuContext.open(false), 700);
    }
  };
  const onPointerMove = (e) => {
    callHandler(e, local.onPointerMove);
    if (!local.disabled && isTouchOrPen(e)) {
      clearLongPressTimeout();
    }
  };
  const onPointerCancel = (e) => {
    callHandler(e, local.onPointerCancel);
    if (!local.disabled && isTouchOrPen(e)) {
      clearLongPressTimeout();
    }
  };
  const onPointerUp = (e) => {
    callHandler(e, local.onPointerUp);
    if (!local.disabled && isTouchOrPen(e)) {
      clearLongPressTimeout();
    }
  };
  return createComponent(Polymorphic, mergeProps({
    as: "div",
    ref(r$) {
      const _ref$ = mergeRefs(menuContext.setTriggerRef, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get style() {
      return combineStyle({
        // prevent iOS context menu from appearing
        "-webkit-touch-callout": "none"
      }, local.style);
    },
    get ["data-disabled"]() {
      return local.disabled ? "" : void 0;
    },
    onContextMenu,
    onPointerDown,
    onPointerMove,
    onPointerCancel,
    onPointerUp
  }, () => menuContext.dataset(), others));
}
var ContextMenu = Object.assign(ContextMenuRoot, {
  Arrow: PopperArrow,
  CheckboxItem: MenuCheckboxItem,
  Content: ContextMenuContent,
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
  Trigger: ContextMenuTrigger
});

// src/components/overlays/ContextMenu.tsx
var _KbContent = ContextMenu.Content;
var _KbItem = ContextMenu.Item;
var _KbSeparator = ContextMenu.Separator;
var ContextMenuRoot2 = ContextMenu;
var ContextMenuTrigger2 = ContextMenu.Trigger;
function ContextMenuContent2(props) {
  const [local, others] = splitProps(props, ["class", "children"]);
  return createComponent(ContextMenu.Portal, {
    get children() {
      return createComponent(_KbContent, mergeProps({
        get ["class"]() {
          return cn("z-[80] min-w-[160px] rounded-lg border border-surface-border bg-surface-raised p-1 shadow-lg outline-none", local.class);
        }
      }, others, {
        get children() {
          return local.children;
        }
      }));
    }
  });
}
function ContextMenuItem(props) {
  const [local, others] = splitProps(props, ["class", "children"]);
  return createComponent(_KbItem, mergeProps({
    get ["class"]() {
      return cn("flex cursor-pointer select-none items-center rounded-md px-2 py-1.5 text-sm text-ink-700 outline-none", "data-[highlighted]:bg-surface-overlay data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed", local.class);
    }
  }, others, {
    get children() {
      return local.children;
    }
  }));
}
function ContextMenuSeparator(props) {
  const [local, others] = splitProps(props, ["class"]);
  return createComponent(_KbSeparator, mergeProps({
    get ["class"]() {
      return cn("my-1 h-px border-none bg-surface-border", local.class);
    }
  }, others));
}
var ContextMenu2 = Object.assign(ContextMenuRoot2, {
  Trigger: ContextMenuTrigger2,
  Content: ContextMenuContent2,
  Item: ContextMenuItem,
  Separator: ContextMenuSeparator
});
var hover_card_exports = {};
__export(hover_card_exports, {
  Arrow: () => PopperArrow,
  Content: () => HoverCardContent,
  HoverCard: () => HoverCard,
  Portal: () => HoverCardPortal,
  Root: () => HoverCardRoot,
  Trigger: () => HoverCardTrigger,
  useHoverCardContext: () => useHoverCardContext
});
var HoverCardContext = createContext();
function useHoverCardContext() {
  const context = useContext(HoverCardContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useHoverCardContext` must be used within a `HoverCard` component");
  }
  return context;
}
function HoverCardContent(props) {
  const context = useHoverCardContext();
  const [local, others] = splitProps(props, ["ref", "style"]);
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
            disableOutsidePointerEvents: false,
            get style() {
              return combineStyle({
                "--kb-hovercard-content-transform-origin": "var(--kb-popper-content-transform-origin)",
                position: "relative"
              }, local.style);
            },
            onFocusOutside: (e) => e.preventDefault(),
            get onDismiss() {
              return context.close;
            }
          }, () => context.dataset(), others));
        }
      });
    }
  });
}
function HoverCardPortal(props) {
  const context = useHoverCardContext();
  return createComponent(Show, {
    get when() {
      return context.contentPresent();
    },
    get children() {
      return createComponent(Portal, props);
    }
  });
}
function getHoverCardSafeArea(placement, anchorEl, floatingEl) {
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
function HoverCardRoot(props) {
  const defaultId = `hovercard-${createUniqueId()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    openDelay: 700,
    closeDelay: 300
  }, props);
  const [local, others] = splitProps(mergedProps, ["id", "open", "defaultOpen", "onOpenChange", "openDelay", "closeDelay", "ignoreSafeArea", "forceMount"]);
  let openTimeoutId;
  let closeTimeoutId;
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
  } = index_default({
    show: () => local.forceMount || disclosureState.isOpen(),
    element: () => contentRef() ?? null
  });
  const {
    addGlobalListener,
    removeGlobalListener
  } = createGlobalListeners();
  const openWithDelay = () => {
    if (isServer) {
      return;
    }
    openTimeoutId = window.setTimeout(() => {
      openTimeoutId = void 0;
      disclosureState.open();
    }, local.openDelay);
  };
  const closeWithDelay = () => {
    if (isServer) {
      return;
    }
    closeTimeoutId = window.setTimeout(() => {
      closeTimeoutId = void 0;
      disclosureState.close();
    }, local.closeDelay);
  };
  const cancelOpening = () => {
    if (isServer) {
      return;
    }
    window.clearTimeout(openTimeoutId);
    openTimeoutId = void 0;
  };
  const cancelClosing = () => {
    if (isServer) {
      return;
    }
    window.clearTimeout(closeTimeoutId);
    closeTimeoutId = void 0;
  };
  const isTargetOnHoverCard = (target) => {
    return contains(triggerRef(), target) || contains(contentRef(), target);
  };
  const getPolygonSafeArea = (placement) => {
    const triggerEl = triggerRef();
    const contentEl = contentRef();
    if (!triggerEl || !contentEl) {
      return;
    }
    return getHoverCardSafeArea(placement, triggerEl, contentEl);
  };
  const onHoverOutside = (event) => {
    const target = event.target;
    if (isTargetOnHoverCard(target)) {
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
    closeWithDelay();
  };
  createEffect(() => {
    if (!disclosureState.isOpen()) {
      return;
    }
    addGlobalListener(document, "pointermove", onHoverOutside, true);
    onCleanup(() => {
      removeGlobalListener(document, "pointermove", onHoverOutside, true);
    });
  });
  onCleanup(() => {
    cancelOpening();
    cancelClosing();
  });
  const dataset = createMemo(() => ({
    "data-expanded": disclosureState.isOpen() ? "" : void 0,
    "data-closed": !disclosureState.isOpen() ? "" : void 0
  }));
  const context = {
    dataset,
    isOpen: disclosureState.isOpen,
    contentPresent,
    openWithDelay,
    closeWithDelay,
    cancelOpening,
    cancelClosing,
    close: disclosureState.close,
    isTargetOnHoverCard,
    setTriggerRef,
    setContentRef
  };
  return createComponent(HoverCardContext.Provider, {
    value: context,
    get children() {
      return createComponent(Popper, mergeProps({
        anchorRef: triggerRef,
        contentRef,
        onCurrentPlacementChange: setCurrentPlacement
      }, others));
    }
  });
}
function HoverCardTrigger(props) {
  const context = useHoverCardContext();
  const [local, others] = splitProps(props, ["ref", "onPointerEnter", "onPointerLeave", "onFocus", "onBlur"]);
  const onPointerEnter = (e) => {
    callHandler(e, local.onPointerEnter);
    if (e.pointerType === "touch" || others.disabled || e.defaultPrevented) {
      return;
    }
    context.cancelClosing();
    if (!context.isOpen()) {
      context.openWithDelay();
    }
  };
  const onPointerLeave = (e) => {
    callHandler(e, local.onPointerLeave);
    if (e.pointerType === "touch") {
      return;
    }
    context.cancelOpening();
  };
  const onFocus = (e) => {
    callHandler(e, local.onFocus);
    if (others.disabled || e.defaultPrevented) {
      return;
    }
    context.cancelClosing();
    if (!context.isOpen()) {
      context.openWithDelay();
    }
  };
  const onBlur = (e) => {
    callHandler(e, local.onBlur);
    context.cancelOpening();
    const relatedTarget = e.relatedTarget;
    if (context.isTargetOnHoverCard(relatedTarget)) {
      return;
    }
    context.closeWithDelay();
  };
  onCleanup(context.cancelOpening);
  return createComponent(LinkRoot, mergeProps({
    ref(r$) {
      const _ref$ = mergeRefs(context.setTriggerRef, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    onPointerEnter,
    onPointerLeave,
    onFocus,
    onBlur
  }, () => context.dataset(), others));
}
var HoverCard = Object.assign(HoverCardRoot, {
  Arrow: PopperArrow,
  Content: HoverCardContent,
  Portal: HoverCardPortal,
  Trigger: HoverCardTrigger
});

// src/components/overlays/HoverCard.tsx
var _tmpl$ = /* @__PURE__ */ template(`<div>`);
function HoverCardRoot2(props) {
  const [local, others] = splitProps(props, ["align", "side", "placement"]);
  const side = () => local.side ?? "bottom";
  const align = () => local.align ?? "center";
  const placement = () => {
    if (local.placement) return local.placement;
    const s = side();
    const a = align();
    return a === "center" ? s : `${s}-${a}`;
  };
  return createComponent(HoverCard, mergeProps(others, {
    get placement() {
      return placement();
    }
  }));
}
var HoverCardTrigger2 = HoverCard.Trigger;
var HoverCardPortal2 = HoverCard.Portal;
var HoverCardArrow = HoverCard.Arrow;
function HoverCardContent2(props) {
  const [local, others] = splitProps(props, ["class", "children", "showArrow"]);
  return createComponent(HoverCard.Portal, {
    get children() {
      return createComponent(HoverCard.Content, mergeProps({
        get ["class"]() {
          return cn("z-[80] min-w-[220px] max-w-sm rounded-xl border border-surface-border bg-surface-raised shadow-lg", "data-[expanded]:animate-in data-[closed]:animate-out", "data-[expanded]:fade-in-0 data-[closed]:fade-out-0", "data-[expanded]:zoom-in-95 data-[closed]:zoom-out-95", "data-[side=top]:slide-in-from-bottom-2 data-[side=bottom]:slide-in-from-top-2", "data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2", local.class);
        }
      }, others, {
        get children() {
          return [memo(() => local.children), memo(() => memo(() => local.showArrow !== false)() && createComponent(HoverCard.Arrow, {
            "class": "fill-surface-raised stroke-surface-border"
          }))];
        }
      }));
    }
  });
}
function HoverCardHeader(props) {
  return (() => {
    var _el$ = _tmpl$();
    insert(_el$, () => props.children);
    effect(() => className(_el$, cn("px-4 pt-4 pb-2", props.class)));
    return _el$;
  })();
}
function HoverCardBody(props) {
  return (() => {
    var _el$2 = _tmpl$();
    insert(_el$2, () => props.children);
    effect(() => className(_el$2, cn("px-4 py-3", props.class)));
    return _el$2;
  })();
}
function HoverCardFooter(props) {
  return (() => {
    var _el$3 = _tmpl$();
    insert(_el$3, () => props.children);
    effect(() => className(_el$3, cn("px-4 pb-4 pt-2 border-t border-surface-border", props.class)));
    return _el$3;
  })();
}
function HoverCardSeparator(props) {
  return (() => {
    var _el$4 = _tmpl$();
    effect(() => className(_el$4, cn("h-px bg-surface-border", props.class)));
    return _el$4;
  })();
}
var HoverCard2 = Object.assign(HoverCardRoot2, {
  Trigger: HoverCardTrigger2,
  Content: HoverCardContent2,
  Header: HoverCardHeader,
  Body: HoverCardBody,
  Footer: HoverCardFooter,
  Separator: HoverCardSeparator
});
var _tmpl$2 = /* @__PURE__ */ template(`<button type=button class="shrink-0 rounded p-0.5 text-ink-400 hover:text-ink-600 outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$22 = /* @__PURE__ */ template(`<div class="flex items-center gap-3 border-b border-surface-border px-4 py-3"><input type=text class="flex-1 bg-transparent text-sm text-ink-900 placeholder:text-ink-400 outline-none">`);
var _tmpl$3 = /* @__PURE__ */ template(`<div class="border-b border-surface-border px-4 py-3"><p class="mb-2 text-xs font-medium text-ink-500"></p><div class="flex flex-wrap gap-1.5">`);
var _tmpl$4 = /* @__PURE__ */ template(`<div class="flex-1 overflow-y-auto"role=listbox>`);
var _tmpl$5 = /* @__PURE__ */ template(`<div class="flex items-center gap-4 border-t border-surface-border px-4 py-2 text-xs text-ink-400"><span class="inline-flex items-center gap-1"><kbd class="rounded border border-surface-border bg-surface-overlay px-1 py-0.5 font-mono text-[10px] text-ink-700">\u2191</kbd><kbd class="rounded border border-surface-border bg-surface-overlay px-1 py-0.5 font-mono text-[10px] text-ink-700">\u2193</kbd>To navigate</span><span class="inline-flex items-center gap-1"><kbd class="rounded border border-surface-border bg-surface-overlay px-1 py-0.5 font-mono text-[10px] text-ink-700">\u21B5</kbd>To select</span><span class="inline-flex items-center gap-1"><kbd class="rounded border border-surface-border bg-surface-overlay px-1 py-0.5 font-mono text-[10px] text-ink-700">esc</kbd>To close`);
var _tmpl$6 = /* @__PURE__ */ template(`<div class="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">`);
var _tmpl$7 = /* @__PURE__ */ template(`<span class="h-3.5 w-3.5">`);
var _tmpl$8 = /* @__PURE__ */ template(`<button type=button>`);
var _tmpl$9 = /* @__PURE__ */ template(`<div class="px-4 py-8 text-center text-sm text-ink-500">`);
var _tmpl$0 = /* @__PURE__ */ template(`<button type=button class="px-4 py-1.5 text-xs font-medium text-primary-500 hover:text-primary-600 outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50">`);
var _tmpl$1 = /* @__PURE__ */ template(`<div class=py-2><p class="px-4 pb-1 text-xs font-medium text-ink-500">`);
var _tmpl$10 = /* @__PURE__ */ template(`<span class="flex h-5 w-5 shrink-0 items-center justify-center text-ink-400">`);
var _tmpl$11 = /* @__PURE__ */ template(`<span class="block truncate text-xs text-ink-400 mt-0.5">`);
var _tmpl$12 = /* @__PURE__ */ template(`<span class=shrink-0>`);
var _tmpl$13 = /* @__PURE__ */ template(`<button type=button role=option><span class="min-w-0 flex-1"><span class="block truncate">`);
function SearchPalette(props) {
  const [local, others] = splitProps(props, ["open", "onOpenChange", "query", "onQueryChange", "categories", "selectedCategories", "onCategoryChange", "groups", "onSelect", "placeholder", "emptyMessage", "categoriesLabel", "showKeyboardHints", "class"]);
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  let inputRef;
  const [activeIndex, setActiveIndex] = createSignal(-1);
  const flatItems = () => {
    const items = [];
    for (const group of local.groups) {
      for (const item of group.items) {
        items.push(item);
      }
    }
    return items;
  };
  createEffect(on(() => local.groups, () => setActiveIndex(-1)));
  createEffect(on(() => local.open, (open) => {
    if (open) {
      setActiveIndex(-1);
      requestAnimationFrame(() => inputRef?.focus());
    }
  }));
  const handleGlobalKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      local.onOpenChange(!local.open);
    }
  };
  onMount(() => {
    document.addEventListener("keydown", handleGlobalKeyDown);
  });
  onCleanup(() => {
    document.removeEventListener("keydown", handleGlobalKeyDown);
  });
  function handleKeyDown(e) {
    const items = flatItems();
    const count = items.length;
    if (count === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % count);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => i <= 0 ? count - 1 : i - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const idx = activeIndex();
      if (idx >= 0 && idx < count) {
        local.onSelect(items[idx]);
      }
    }
  }
  function toggleCategory(key) {
    const current = local.selectedCategories ?? [];
    const next = current.includes(key) ? current.filter((k) => k !== key) : [...current, key];
    local.onCategoryChange?.(next);
  }
  const totalItems = () => {
    let n = 0;
    for (const g of local.groups) n += g.items.length;
    return n;
  };
  const flatIndex = (groupIdx, itemIdx) => {
    let idx = 0;
    for (let g = 0; g < groupIdx; g++) {
      idx += local.groups[g].items.length;
    }
    return idx + itemIdx;
  };
  const resolveContent = (value) => typeof value === "function" ? value() : value;
  return createComponent(Dialog, {
    get open() {
      return local.open;
    },
    get onOpenChange() {
      return local.onOpenChange;
    },
    get children() {
      return createComponent(Dialog.Portal, {
        get children() {
          return [createComponent(Dialog.Overlay, {
            "class": "fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          }), (() => {
            var _el$ = _tmpl$6();
            insert(_el$, createComponent(Dialog.Content, {
              get ["class"]() {
                return cn("w-full max-w-lg rounded-xl bg-surface-raised shadow-2xl border border-surface-border", "flex flex-col max-h-[60vh]", local.class);
              },
              onKeyDown: handleKeyDown,
              get children() {
                return [(() => {
                  var _el$2 = _tmpl$22(), _el$3 = _el$2.firstChild;
                  insert(_el$2, () => icons.search({
                    class: "h-5 w-5 shrink-0 text-ink-400",
                    "aria-hidden": "true"
                  }), _el$3);
                  _el$3.$$input = (e) => local.onQueryChange(e.currentTarget.value);
                  var _ref$ = inputRef;
                  typeof _ref$ === "function" ? use(_ref$, _el$3) : inputRef = _el$3;
                  insert(_el$2, createComponent(Show, {
                    get when() {
                      return local.query.length > 0;
                    },
                    get children() {
                      var _el$4 = _tmpl$2();
                      _el$4.$$click = () => {
                        local.onQueryChange("");
                        inputRef?.focus();
                      };
                      insert(_el$4, () => icons.close({
                        class: "h-4 w-4",
                        "aria-hidden": "true"
                      }));
                      effect(() => setAttribute(_el$4, "aria-label", zh() ? "\u6E05\u9664\u641C\u7D22" : "Clear search"));
                      return _el$4;
                    }
                  }), null);
                  effect(() => setAttribute(_el$3, "placeholder", local.placeholder ?? (zh() ? "\u641C\u7D22\u2026" : "Search\u2026")));
                  effect(() => _el$3.value = local.query);
                  return _el$2;
                })(), createComponent(Show, {
                  get when() {
                    return memo(() => !!local.categories)() && local.categories.length > 0;
                  },
                  get children() {
                    var _el$5 = _tmpl$3(), _el$6 = _el$5.firstChild, _el$7 = _el$6.nextSibling;
                    insert(_el$6, () => local.categoriesLabel ?? (zh() ? "\u6B63\u5728\u641C\u7D22\u2026" : "I'm Searching\u2026"));
                    insert(_el$7, createComponent(For, {
                      get each() {
                        return local.categories;
                      },
                      children: (cat) => {
                        const isSelected = () => (local.selectedCategories ?? []).includes(cat.key);
                        return (() => {
                          var _el$0 = _tmpl$8();
                          _el$0.$$click = () => toggleCategory(cat.key);
                          insert(_el$0, createComponent(Show, {
                            get when() {
                              return cat.icon;
                            },
                            get children() {
                              var _el$1 = _tmpl$7();
                              insert(_el$1, () => resolveContent(cat.icon));
                              return _el$1;
                            }
                          }), null);
                          insert(_el$0, () => cat.label, null);
                          effect(() => className(_el$0, cn("inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors", "outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50", isSelected() ? "border-primary-500 bg-primary-50 text-primary-600" : "border-surface-border bg-surface-raised text-ink-600 hover:bg-surface-overlay")));
                          return _el$0;
                        })();
                      }
                    }));
                    return _el$5;
                  }
                }), (() => {
                  var _el$8 = _tmpl$4();
                  insert(_el$8, createComponent(Show, {
                    get when() {
                      return totalItems() > 0;
                    },
                    get fallback() {
                      return (() => {
                        var _el$10 = _tmpl$9();
                        insert(_el$10, () => local.emptyMessage ?? (zh() ? "\u6682\u65E0\u7ED3\u679C" : "No results found."));
                        return _el$10;
                      })();
                    },
                    get children() {
                      return createComponent(Index, {
                        get each() {
                          return local.groups;
                        },
                        children: (group, gi) => (() => {
                          var _el$11 = _tmpl$1(), _el$12 = _el$11.firstChild;
                          insert(_el$12, () => group().title);
                          insert(_el$11, createComponent(For, {
                            get each() {
                              return group().items;
                            },
                            children: (item, ii) => {
                              const idx = () => flatIndex(gi, ii());
                              return (() => {
                                var _el$14 = _tmpl$13(), _el$16 = _el$14.firstChild, _el$17 = _el$16.firstChild;
                                _el$14.addEventListener("mouseenter", () => setActiveIndex(idx()));
                                _el$14.$$click = () => local.onSelect(item);
                                insert(_el$14, createComponent(Show, {
                                  get when() {
                                    return item.icon;
                                  },
                                  get children() {
                                    var _el$15 = _tmpl$10();
                                    insert(_el$15, () => resolveContent(item.icon));
                                    return _el$15;
                                  }
                                }), _el$16);
                                insert(_el$17, () => item.label);
                                insert(_el$16, createComponent(Show, {
                                  get when() {
                                    return item.description;
                                  },
                                  get children() {
                                    var _el$18 = _tmpl$11();
                                    insert(_el$18, () => item.description);
                                    return _el$18;
                                  }
                                }), null);
                                insert(_el$14, createComponent(Show, {
                                  get when() {
                                    return item.trailing;
                                  },
                                  get children() {
                                    var _el$19 = _tmpl$12();
                                    insert(_el$19, () => resolveContent(item.trailing));
                                    return _el$19;
                                  }
                                }), null);
                                effect((_p$) => {
                                  var _v$ = activeIndex() === idx() ? "true" : "false", _v$2 = cn("flex w-full items-center gap-3 px-4 py-2 text-left text-sm transition-colors", "outline-none", activeIndex() === idx() ? "bg-surface-overlay text-ink-900" : "text-ink-700 hover:bg-surface-overlay");
                                  _v$ !== _p$.e && setAttribute(_el$14, "aria-selected", _p$.e = _v$);
                                  _v$2 !== _p$.t && className(_el$14, _p$.t = _v$2);
                                  return _p$;
                                }, {
                                  e: void 0,
                                  t: void 0
                                });
                                return _el$14;
                              })();
                            }
                          }), null);
                          insert(_el$11, createComponent(Show, {
                            get when() {
                              return group().seeAll;
                            },
                            get children() {
                              var _el$13 = _tmpl$0();
                              _el$13.$$click = () => group().seeAll.onClick();
                              insert(_el$13, () => group().seeAll.label);
                              return _el$13;
                            }
                          }), null);
                          return _el$11;
                        })()
                      });
                    }
                  }));
                  return _el$8;
                })(), createComponent(Show, {
                  get when() {
                    return local.showKeyboardHints !== false;
                  },
                  get children() {
                    return _tmpl$5();
                  }
                })];
              }
            }));
            return _el$;
          })()];
        }
      });
    }
  });
}
delegateEvents(["input", "click"]);

export { ContextMenu2 as ContextMenu, ContextMenuContent2 as ContextMenuContent, ContextMenuItem, ContextMenuRoot2 as ContextMenuRoot, ContextMenuSeparator, ContextMenuTrigger2 as ContextMenuTrigger, HoverCard2 as HoverCard, HoverCardArrow, HoverCardBody, HoverCardContent2 as HoverCardContent, HoverCardFooter, HoverCardHeader, HoverCardPortal2 as HoverCardPortal, HoverCardRoot2 as HoverCardRoot, HoverCardSeparator, HoverCardTrigger2 as HoverCardTrigger, SearchPalette };
