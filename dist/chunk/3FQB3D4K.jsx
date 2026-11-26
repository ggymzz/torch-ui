import {
  LinkRoot
} from "./7LKLFKHL.jsx";
import {
  Dialog,
  DismissableLayer,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuIcon,
  MenuItem,
  MenuItemDescription,
  MenuItemIndicator,
  MenuItemLabel,
  MenuPortal,
  MenuRadioGroup,
  MenuRadioItem,
  MenuRoot,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  Polymorphic,
  Popper,
  PopperArrow,
  SeparatorRoot,
  __export,
  callHandler,
  combineStyle,
  contains,
  createDisclosureState,
  createGlobalListeners,
  getEventPoint,
  index_default,
  isPointInPolygon,
  mergeDefaultProps,
  mergeRefs,
  resolveLocale,
  useIcons,
  useLocale,
  useLocaleConfig,
  useMenuContext,
  useMenuRootContext
} from "./IKNH2HXI.jsx";
import {
  cn
} from "./45MX2UXX.jsx";

// src/components/overlays/ContextMenu.tsx
import { splitProps as splitProps2 } from "solid-js";

// node_modules/@kobalte/core/dist/chunk/RVJUZJKY.js
import { createComponent, mergeProps, isServer } from "solid-js/web";
import { splitProps, createContext, createUniqueId, createSignal, onCleanup, useContext } from "solid-js";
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
  const [local, others] = splitProps2(props, ["class", "children"]);
  return <ContextMenu.Portal>
			<_KbContent
    class={cn(
      "z-[80] min-w-[160px] rounded-lg border border-surface-border bg-surface-raised p-1 shadow-lg outline-none",
      local.class
    )}
    {...others}
  >
				{local.children}
			</_KbContent>
		</ContextMenu.Portal>;
}
function ContextMenuItem(props) {
  const [local, others] = splitProps2(props, ["class", "children"]);
  return <_KbItem
    class={cn(
      "flex cursor-pointer select-none items-center rounded-md px-2 py-1.5 text-sm text-ink-700 outline-none",
      "data-[highlighted]:bg-surface-overlay data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed",
      local.class
    )}
    {...others}
  >
			{local.children}
		</_KbItem>;
}
function ContextMenuSeparator(props) {
  const [local, others] = splitProps2(props, ["class"]);
  return <_KbSeparator
    class={cn("my-1 h-px border-none bg-surface-border", local.class)}
    {...others}
  />;
}
var ContextMenu2 = Object.assign(ContextMenuRoot2, {
  Trigger: ContextMenuTrigger2,
  Content: ContextMenuContent2,
  Item: ContextMenuItem,
  Separator: ContextMenuSeparator
});

// src/components/overlays/HoverCard.tsx
import { splitProps as splitProps4 } from "solid-js";

// node_modules/@kobalte/core/dist/chunk/22646QRC.js
import { createComponent as createComponent2, mergeProps as mergeProps2, Portal, isServer as isServer2 } from "solid-js/web";
import { createContext as createContext2, useContext as useContext2, splitProps as splitProps3, Show, createUniqueId as createUniqueId2, createSignal as createSignal2, createEffect, onCleanup as onCleanup2, createMemo } from "solid-js";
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
var HoverCardContext = createContext2();
function useHoverCardContext() {
  const context = useContext2(HoverCardContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useHoverCardContext` must be used within a `HoverCard` component");
  }
  return context;
}
function HoverCardContent(props) {
  const context = useHoverCardContext();
  const [local, others] = splitProps3(props, ["ref", "style"]);
  return createComponent2(Show, {
    get when() {
      return context.contentPresent();
    },
    get children() {
      return createComponent2(Popper.Positioner, {
        get children() {
          return createComponent2(DismissableLayer, mergeProps2({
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
  return createComponent2(Show, {
    get when() {
      return context.contentPresent();
    },
    get children() {
      return createComponent2(Portal, props);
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
  const defaultId = `hovercard-${createUniqueId2()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    openDelay: 700,
    closeDelay: 300
  }, props);
  const [local, others] = splitProps3(mergedProps, ["id", "open", "defaultOpen", "onOpenChange", "openDelay", "closeDelay", "ignoreSafeArea", "forceMount"]);
  let openTimeoutId;
  let closeTimeoutId;
  const [triggerRef, setTriggerRef] = createSignal2();
  const [contentRef, setContentRef] = createSignal2();
  const [currentPlacement, setCurrentPlacement] = createSignal2(others.placement);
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
    if (isServer2) {
      return;
    }
    openTimeoutId = window.setTimeout(() => {
      openTimeoutId = void 0;
      disclosureState.open();
    }, local.openDelay);
  };
  const closeWithDelay = () => {
    if (isServer2) {
      return;
    }
    closeTimeoutId = window.setTimeout(() => {
      closeTimeoutId = void 0;
      disclosureState.close();
    }, local.closeDelay);
  };
  const cancelOpening = () => {
    if (isServer2) {
      return;
    }
    window.clearTimeout(openTimeoutId);
    openTimeoutId = void 0;
  };
  const cancelClosing = () => {
    if (isServer2) {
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
    onCleanup2(() => {
      removeGlobalListener(document, "pointermove", onHoverOutside, true);
    });
  });
  onCleanup2(() => {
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
  return createComponent2(HoverCardContext.Provider, {
    value: context,
    get children() {
      return createComponent2(Popper, mergeProps2({
        anchorRef: triggerRef,
        contentRef,
        onCurrentPlacementChange: setCurrentPlacement
      }, others));
    }
  });
}
function HoverCardTrigger(props) {
  const context = useHoverCardContext();
  const [local, others] = splitProps3(props, ["ref", "onPointerEnter", "onPointerLeave", "onFocus", "onBlur"]);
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
  onCleanup2(context.cancelOpening);
  return createComponent2(LinkRoot, mergeProps2({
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
function HoverCardRoot2(props) {
  const [local, others] = splitProps4(props, ["align", "side", "placement"]);
  const side = () => local.side ?? "bottom";
  const align = () => local.align ?? "center";
  const placement = () => {
    if (local.placement) return local.placement;
    const s = side();
    const a = align();
    return a === "center" ? s : `${s}-${a}`;
  };
  return <HoverCard
    {...others}
    placement={placement()}
  />;
}
var HoverCardTrigger2 = HoverCard.Trigger;
var HoverCardPortal2 = HoverCard.Portal;
var HoverCardArrow = HoverCard.Arrow;
function HoverCardContent2(props) {
  const [local, others] = splitProps4(props, ["class", "children", "showArrow"]);
  return <HoverCard.Portal>
			<HoverCard.Content
    class={cn(
      "z-[80] min-w-[220px] max-w-sm rounded-xl border border-surface-border bg-surface-raised shadow-lg",
      "data-[expanded]:animate-in data-[closed]:animate-out",
      "data-[expanded]:fade-in-0 data-[closed]:fade-out-0",
      "data-[expanded]:zoom-in-95 data-[closed]:zoom-out-95",
      "data-[side=top]:slide-in-from-bottom-2 data-[side=bottom]:slide-in-from-top-2",
      "data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2",
      local.class
    )}
    {...others}
  >
				{local.children}
				{local.showArrow !== false && <HoverCard.Arrow class="fill-surface-raised stroke-surface-border" />}
			</HoverCard.Content>
		</HoverCard.Portal>;
}
function HoverCardHeader(props) {
  return <div class={cn("px-4 pt-4 pb-2", props.class)}>
			{props.children}
		</div>;
}
function HoverCardBody(props) {
  return <div class={cn("px-4 py-3", props.class)}>
			{props.children}
		</div>;
}
function HoverCardFooter(props) {
  return <div class={cn("px-4 pb-4 pt-2 border-t border-surface-border", props.class)}>
			{props.children}
		</div>;
}
function HoverCardSeparator(props) {
  return <div class={cn("h-px bg-surface-border", props.class)} />;
}
var HoverCard2 = Object.assign(HoverCardRoot2, {
  Trigger: HoverCardTrigger2,
  Content: HoverCardContent2,
  Header: HoverCardHeader,
  Body: HoverCardBody,
  Footer: HoverCardFooter,
  Separator: HoverCardSeparator
});

// src/components/overlays/SearchPalette.tsx
import { createSignal as createSignal3, createEffect as createEffect2, on, Show as Show2, For, Index, splitProps as splitProps5, onMount, onCleanup as onCleanup3 } from "solid-js";
function SearchPalette(props) {
  const [local, others] = splitProps5(props, [
    "open",
    "onOpenChange",
    "query",
    "onQueryChange",
    "categories",
    "selectedCategories",
    "onCategoryChange",
    "groups",
    "onSelect",
    "placeholder",
    "emptyMessage",
    "categoriesLabel",
    "showKeyboardHints",
    "class"
  ]);
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  let inputRef;
  const [activeIndex, setActiveIndex] = createSignal3(-1);
  const flatItems = () => {
    const items = [];
    for (const group of local.groups) {
      for (const item of group.items) {
        items.push(item);
      }
    }
    return items;
  };
  createEffect2(on(() => local.groups, () => setActiveIndex(-1)));
  createEffect2(on(() => local.open, (open) => {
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
  onCleanup3(() => {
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
  return <Dialog open={local.open} onOpenChange={local.onOpenChange}>
			<Dialog.Portal>
				<Dialog.Overlay
    class="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
  />
				<div class="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
					<Dialog.Content
    class={cn(
      "w-full max-w-lg rounded-xl bg-surface-raised shadow-2xl border border-surface-border",
      "flex flex-col max-h-[60vh]",
      local.class
    )}
    onKeyDown={handleKeyDown}
  >
						{
    /* Search input */
  }
						<div class="flex items-center gap-3 border-b border-surface-border px-4 py-3">
							{icons.search({ class: "h-5 w-5 shrink-0 text-ink-400", "aria-hidden": "true" })}
							<input
    ref={inputRef}
    type="text"
    value={local.query}
    onInput={(e) => local.onQueryChange(e.currentTarget.value)}
    placeholder={local.placeholder ?? (zh() ? "\u641C\u7D22\u2026" : "Search\u2026")}
    class="flex-1 bg-transparent text-sm text-ink-900 placeholder:text-ink-400 outline-none"
  />
							<Show2 when={local.query.length > 0}>
								<button
    type="button"
    onClick={() => {
      local.onQueryChange("");
      inputRef?.focus();
    }}
    class="shrink-0 rounded p-0.5 text-ink-400 hover:text-ink-600 outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"
    aria-label={zh() ? "\u6E05\u9664\u641C\u7D22" : "Clear search"}
  >
									{icons.close({ class: "h-4 w-4", "aria-hidden": "true" })}
								</button>
							</Show2>
						</div>

						{
    /* Categories */
  }
						<Show2 when={local.categories && local.categories.length > 0}>
							<div class="border-b border-surface-border px-4 py-3">
								<p class="mb-2 text-xs font-medium text-ink-500">
									{local.categoriesLabel ?? (zh() ? "\u6B63\u5728\u641C\u7D22\u2026" : "I'm Searching\u2026")}
								</p>
								<div class="flex flex-wrap gap-1.5">
									<For each={local.categories}>
										{(cat) => {
    const isSelected = () => (local.selectedCategories ?? []).includes(cat.key);
    return <button
      type="button"
      onClick={() => toggleCategory(cat.key)}
      class={cn(
        "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
        "outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50",
        isSelected() ? "border-primary-500 bg-primary-50 text-primary-600" : "border-surface-border bg-surface-raised text-ink-600 hover:bg-surface-overlay"
      )}
    >
													<Show2 when={cat.icon}>
														<span class="h-3.5 w-3.5">{resolveContent(cat.icon)}</span>
													</Show2>
													{cat.label}
												</button>;
  }}
									</For>
								</div>
							</div>
						</Show2>

						{
    /* Results */
  }
						<div class="flex-1 overflow-y-auto" role="listbox">
							<Show2
    when={totalItems() > 0}
    fallback={<div class="px-4 py-8 text-center text-sm text-ink-500">
										{local.emptyMessage ?? (zh() ? "\u6682\u65E0\u7ED3\u679C" : "No results found.")}
									</div>}
  >
								<Index each={local.groups}>
									{(group, gi) => <div class="py-2">
											<p class="px-4 pb-1 text-xs font-medium text-ink-500">
												{group().title}
											</p>
											<For each={group().items}>
												{(item, ii) => {
    const idx = () => flatIndex(gi, ii());
    return <button
      type="button"
      role="option"
      aria-selected={activeIndex() === idx() ? "true" : "false"}
      onClick={() => local.onSelect(item)}
      onMouseEnter={() => setActiveIndex(idx())}
      class={cn(
        "flex w-full items-center gap-3 px-4 py-2 text-left text-sm transition-colors",
        "outline-none",
        activeIndex() === idx() ? "bg-surface-overlay text-ink-900" : "text-ink-700 hover:bg-surface-overlay"
      )}
    >
															<Show2 when={item.icon}>
																<span class="flex h-5 w-5 shrink-0 items-center justify-center text-ink-400">
																	{resolveContent(item.icon)}
																</span>
															</Show2>
															<span class="min-w-0 flex-1">
																<span class="block truncate">{item.label}</span>
																<Show2 when={item.description}>
																	<span class="block truncate text-xs text-ink-400 mt-0.5">{item.description}</span>
																</Show2>
															</span>
															<Show2 when={item.trailing}>
																<span class="shrink-0">{resolveContent(item.trailing)}</span>
															</Show2>
														</button>;
  }}
											</For>
											<Show2 when={group().seeAll}>
												<button
    type="button"
    onClick={() => group().seeAll.onClick()}
    class="px-4 py-1.5 text-xs font-medium text-primary-500 hover:text-primary-600 outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"
  >
													{group().seeAll.label}
												</button>
											</Show2>
										</div>}
								</Index>
							</Show2>
						</div>

						{
    /* Keyboard hints */
  }
						<Show2 when={local.showKeyboardHints !== false}>
							<div class="flex items-center gap-4 border-t border-surface-border px-4 py-2 text-xs text-ink-400">
								<span class="inline-flex items-center gap-1">
									<kbd class="rounded border border-surface-border bg-surface-overlay px-1 py-0.5 font-mono text-[10px] text-ink-700">↑</kbd>
									<kbd class="rounded border border-surface-border bg-surface-overlay px-1 py-0.5 font-mono text-[10px] text-ink-700">↓</kbd>
									To navigate
								</span>
								<span class="inline-flex items-center gap-1">
									<kbd class="rounded border border-surface-border bg-surface-overlay px-1 py-0.5 font-mono text-[10px] text-ink-700">↵</kbd>
									To select
								</span>
								<span class="inline-flex items-center gap-1">
									<kbd class="rounded border border-surface-border bg-surface-overlay px-1 py-0.5 font-mono text-[10px] text-ink-700">esc</kbd>
									To close
								</span>
							</div>
						</Show2>
					</Dialog.Content>
				</div>
			</Dialog.Portal>
		</Dialog>;
}

export {
  ContextMenuRoot2 as ContextMenuRoot,
  ContextMenuTrigger2 as ContextMenuTrigger,
  ContextMenuContent2 as ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenu2 as ContextMenu,
  HoverCardRoot2 as HoverCardRoot,
  HoverCardTrigger2 as HoverCardTrigger,
  HoverCardPortal2 as HoverCardPortal,
  HoverCardArrow,
  HoverCardContent2 as HoverCardContent,
  HoverCardHeader,
  HoverCardBody,
  HoverCardFooter,
  HoverCardSeparator,
  HoverCard2 as HoverCard,
  SearchPalette
};
