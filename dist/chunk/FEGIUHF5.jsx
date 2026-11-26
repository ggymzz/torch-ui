import {
  LinkRoot
} from "./7LKLFKHL.jsx";
import {
  Button,
  CollapsibleContentStyled,
  CollapsibleRoot,
  CollapsibleTrigger,
  DismissableLayer,
  DropdownMenu,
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
  MenuTrigger,
  MenubarContext,
  NavigationMenuContext,
  Polymorphic,
  Popper,
  PopperArrow,
  Select,
  SeparatorRoot,
  TabsKeyboardDelegate,
  __export,
  access,
  asArray,
  callHandler,
  combineStyle,
  composeEventHandlers,
  contains,
  createControllableSignal,
  createDomCollection,
  createDomCollectionItem,
  createGenerateId,
  createInteractOutside,
  createListState,
  createSelectableCollection,
  createSelectableItem,
  filterNonNullable,
  focusWithoutScrolling,
  getFocusableTreeWalker,
  handleDiffArray,
  index_default,
  isWebKit,
  mergeDefaultProps,
  mergeRefs,
  noop,
  resolveLocale,
  useIcons,
  useLocale,
  useLocaleConfig,
  useMenuContext,
  useMenuRootContext,
  useMenubarContext,
  useNavigationMenuContext,
  useOptionalMenuContext
} from "./IKNH2HXI.jsx";
import {
  cn
} from "./45MX2UXX.jsx";

// src/components/navigation/Breadcrumbs.tsx
import { For, Show, splitProps as splitProps2 } from "solid-js";

// node_modules/@kobalte/core/dist/chunk/K6ON3K7Z.js
import { createComponent, mergeProps } from "solid-js/web";
import { splitProps, createContext, useContext } from "solid-js";
var breadcrumbs_exports = {};
__export(breadcrumbs_exports, {
  Breadcrumbs: () => Breadcrumbs,
  Link: () => BreadcrumbsLink,
  Root: () => BreadcrumbsRoot,
  Separator: () => BreadcrumbsSeparator,
  useBreadcrumbsContext: () => useBreadcrumbsContext
});
function BreadcrumbsLink(props) {
  const [local, others] = splitProps(props, ["current", "disabled", "aria-current"]);
  const ariaCurrent = () => {
    if (!local.current) {
      return void 0;
    }
    return local["aria-current"] || "page";
  };
  return createComponent(LinkRoot, mergeProps({
    get disabled() {
      return local.disabled || local.current;
    },
    get ["aria-current"]() {
      return ariaCurrent();
    },
    get ["data-current"]() {
      return local.current ? "" : void 0;
    }
  }, others));
}
var BreadcrumbsContext = createContext();
function useBreadcrumbsContext() {
  const context = useContext(BreadcrumbsContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useBreadcrumbsContext` must be used within a `Breadcrumbs.Root` component");
  }
  return context;
}
var BREADCRUMBS_INTL_TRANSLATIONS = {
  // `aria-label` of the navigation.
  breadcrumbs: "Breadcrumbs"
};
function BreadcrumbsRoot(props) {
  const mergedProps = mergeDefaultProps({
    separator: "/",
    translations: BREADCRUMBS_INTL_TRANSLATIONS
  }, props);
  const [local, others] = splitProps(mergedProps, ["separator", "translations"]);
  const context = {
    separator: () => local.separator
  };
  return createComponent(BreadcrumbsContext.Provider, {
    value: context,
    get children() {
      return createComponent(Polymorphic, mergeProps({
        as: "nav",
        get ["aria-label"]() {
          return local.translations.breadcrumbs;
        }
      }, others));
    }
  });
}
function BreadcrumbsSeparator(props) {
  const context = useBreadcrumbsContext();
  return createComponent(Polymorphic, mergeProps({
    as: "span",
    "aria-hidden": "true"
  }, props, {
    get children() {
      return props.children ?? context.separator();
    }
  }));
}
var Breadcrumbs = Object.assign(BreadcrumbsRoot, {
  Link: BreadcrumbsLink,
  Separator: BreadcrumbsSeparator
});

// src/components/navigation/Breadcrumbs.tsx
function DefaultSeparator(props) {
  const icons = useIcons();
  return icons.chevronRight({
    class: cn("h-4 w-4 shrink-0", props.inverted ? "text-white/50" : "text-ink-400"),
    "aria-hidden": "true"
  });
}
function Breadcrumbs2(props) {
  const [local] = splitProps2(props, ["items", "separator", "inverted", "class"]);
  const separator = () => local.separator ?? <DefaultSeparator inverted={local.inverted} />;
  const inv = () => local.inverted ?? false;
  return <Breadcrumbs class={cn("flex flex-wrap items-center gap-1 text-sm", local.class)}>
			<ol class="flex flex-wrap items-center gap-1">
				<For each={local.items}>
					{(item, i) => {
    const isLast = () => i() === local.items.length - 1;
    return <li
      class="flex items-center gap-1"
      classList={{
        "text-ink-500": !isLast() && !inv(),
        "text-white/50": !isLast() && inv()
      }}
    >
								<Show when={i() > 0}>
									<Breadcrumbs.Separator class="flex shrink-0">
										{separator()}
									</Breadcrumbs.Separator>
								</Show>
								<Show
      when={!!item.href && !isLast()}
      fallback={<span
        class={cn("font-medium", isLast() ? inv() ? "text-white" : "text-ink-800" : inv() ? "text-white/50" : "text-ink-500")}
        {...isLast() && { "aria-current": "page" }}
      >
											{item.label}
										</span>}
    >
									<Breadcrumbs.Link
      href={item.href}
      class={cn(
        "underline-offset-2 hover:underline",
        inv() ? "text-white/70 hover:text-white" : "text-ink-600 hover:text-ink-900"
      )}
    >
										{item.label}
									</Breadcrumbs.Link>
								</Show>
							</li>;
  }}
				</For>
			</ol>
		</Breadcrumbs>;
}

// src/components/navigation/DropdownMenu.tsx
import { splitProps as splitProps3 } from "solid-js";
var _KbContent = DropdownMenu.Content;
var _KbItem = DropdownMenu.Item;
var _KbSeparator = DropdownMenu.Separator;
var _KbTrigger = DropdownMenu.Trigger;
function DropdownMenuContent(props) {
  const [local, others] = splitProps3(props, ["class", "children"]);
  return <DropdownMenu.Portal>
			<_KbContent
    class={cn(
      "z-[80] min-w-[160px] rounded-lg border border-surface-border bg-surface-raised p-1 shadow-lg outline-none",
      local.class
    )}
    {...others}
  >
				{local.children}
			</_KbContent>
		</DropdownMenu.Portal>;
}
function DropdownMenuItem(props) {
  const [local, others] = splitProps3(props, ["class", "children"]);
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
function DropdownMenuSeparator(props) {
  const [local, others] = splitProps3(props, ["class"]);
  return <_KbSeparator
    class={cn("my-1 h-px border-none bg-surface-border", local.class)}
    {...others}
  />;
}
function DropdownMenuTrigger(props) {
  const [local, others] = splitProps3(props, ["class", "children"]);
  return <_KbTrigger
    class={cn(local.class)}
    {...others}
  >
			{local.children}
		</_KbTrigger>;
}
var DropdownMenu2 = Object.assign(DropdownMenu, {
  Trigger: DropdownMenuTrigger,
  Content: DropdownMenuContent,
  Item: DropdownMenuItem,
  Separator: DropdownMenuSeparator
});

// src/components/navigation/Pagination.tsx
import { Show as Show2, For as For2, splitProps as splitProps4, createEffect, on, createSignal, createUniqueId, onMount, onCleanup } from "solid-js";
var DEFAULT_PAGE_SIZE_OPTIONS = [10, 25, 50];
var EN_LABELS = {
  navAriaLabel: "Pagination",
  infoPrefix: "Showing ",
  infoMiddle: " of ",
  infoSuffix: "",
  perPage: "Per page",
  firstPage: "First page",
  previousPage: "Previous page",
  nextPage: "Next page",
  lastPage: "Last page",
  currentPage: "Page {page}",
  goToPage: "Go to page {page}"
};
var ZH_LABELS = {
  navAriaLabel: "\u5206\u9875",
  infoPrefix: "\u663E\u793A ",
  infoMiddle: " \u6761\uFF0C\u5171 ",
  infoSuffix: " \u6761",
  perPage: "\u6BCF\u9875",
  firstPage: "\u7B2C\u4E00\u9875",
  previousPage: "\u4E0A\u4E00\u9875",
  nextPage: "\u4E0B\u4E00\u9875",
  lastPage: "\u6700\u540E\u4E00\u9875",
  currentPage: "\u7B2C {page} \u9875",
  goToPage: "\u8DF3\u8F6C\u5230\u7B2C {page} \u9875"
};
function range(start, end) {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}
function formatPage(tmpl, p) {
  return tmpl.replace("{page}", String(p));
}
function Pagination(props) {
  const [local, others] = splitProps4(props, [
    "page",
    "totalPages",
    "onPageChange",
    "maxPages",
    "showFirstLast",
    "totalItems",
    "pageSize",
    "onPageSizeChange",
    "pageSizeOptions",
    "selectId",
    "locale",
    "labels",
    "class"
  ]);
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const t = () => ({
    ...EN_LABELS,
    ...resolveLocale(local.locale, contextLocale) === "zh" ? ZH_LABELS : {},
    ...local.labels ?? {}
  });
  const total = () => Math.max(1, local.totalPages);
  const page = () => Math.max(1, Math.min(local.page, total()));
  const userMaxPages = () => local.maxPages ?? 5;
  const hasInfo = () => local.totalItems != null;
  const hasPageSize = () => local.pageSize != null && local.onPageSizeChange != null;
  const showNav = () => total() > 1;
  let navEl;
  let fixedEl;
  const [navWidth, setNavWidth] = createSignal(0);
  const [fixedWidth, setFixedWidth] = createSignal(0);
  const [btnWidth, setBtnWidth] = createSignal(40);
  let ro;
  onMount(() => {
    if (!navEl || !fixedEl) {
      return;
    }
    setNavWidth(navEl.clientWidth);
    setFixedWidth(fixedEl.scrollWidth);
    ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === navEl) setNavWidth(entry.contentRect.width);
        if (entry.target === fixedEl) setFixedWidth(entry.contentRect.width);
      }
      const btn = navEl.querySelector("button[data-page-btns]");
      if (btn) setBtnWidth(btn.offsetWidth + 4);
    });
    ro.observe(navEl);
    ro.observe(fixedEl);
  });
  onCleanup(() => ro?.disconnect());
  const iconBtnCount = () => 2 + (local.showFirstLast ? 2 : 0);
  const iconBtnsWidth = () => iconBtnCount() * 40;
  const effectiveMaxPages = () => {
    const m = userMaxPages();
    if (m === 0) return 0;
    const nw = navWidth();
    if (nw === 0) return m;
    const gap = fixedWidth() > 0 ? 16 : 0;
    const available = nw - fixedWidth() - gap - iconBtnsWidth() - 16;
    const fits = Math.floor(available / btnWidth()) - 1;
    if (fits < 3) return 0;
    return Math.min(m, fits);
  };
  const showPageNumbers = () => effectiveMaxPages() > 0;
  createEffect(on([() => local.page, total], ([currentPage, totalPages]) => {
    const clamped = Math.max(1, Math.min(currentPage, totalPages));
    if (clamped !== currentPage) local.onPageChange(clamped);
  }));
  const pageSizeVal = () => local.pageSize ?? 10;
  const start = () => (page() - 1) * pageSizeVal();
  const end = () => Math.min(start() + pageSizeVal(), local.totalItems ?? 0);
  const pageSizeOptions = () => local.pageSizeOptions ?? DEFAULT_PAGE_SIZE_OPTIONS;
  const pageSizeSelectOptions = () => pageSizeOptions().map((n) => ({ value: String(n), label: String(n) }));
  const uniqueId = createUniqueId();
  const selectElId = () => local.selectId ?? `pagination-page-size-${uniqueId}`;
  const perPageLabelId = () => `pagination-per-page-label-${uniqueId}`;
  const pageRange = () => {
    const t2 = total();
    const c = page();
    const m = effectiveMaxPages();
    if (!showPageNumbers() || t2 <= 1) return [];
    if (t2 <= m) return range(1, t2);
    const result = [];
    result.push(1);
    const windowSize = Math.max(0, m - 2);
    if (windowSize === 0) {
      if (t2 > 2) result.push("...");
      result.push(t2);
      return result;
    }
    const half = Math.floor(windowSize / 2);
    let wStart = Math.max(2, c - half);
    let wEnd = Math.min(t2 - 1, wStart + windowSize - 1);
    wStart = Math.max(2, wEnd - windowSize + 1);
    if (wStart > 2) result.push("...");
    for (let i = wStart; i <= wEnd; i++) result.push(i);
    if (wEnd < t2 - 1) result.push("...");
    result.push(t2);
    return result;
  };
  const canPrev = () => page() > 1;
  const canNext = () => page() < total();
  function handlePageSizeChange(v) {
    const newPageSize = Number(v);
    if (newPageSize === pageSizeVal()) return;
    local.onPageSizeChange?.(newPageSize);
    local.onPageChange(1);
  }
  return <nav
    ref={(el) => navEl = el}
    role="navigation"
    aria-label={t().navAriaLabel}
    {...others}
    class={cn(
      "flex w-full items-center gap-4",
      hasInfo() || hasPageSize() ? "" : "justify-center",
      local.class
    )}
  >
			{
    /* Info + per-page selector. Measured by ResizeObserver for available-width calc. */
  }
			<div ref={(el) => fixedEl = el} class="flex shrink-0 items-center gap-4">
				<Show2 when={hasInfo()}>
					<p class="shrink-0 text-sm text-ink-600">
						{(local.totalItems ?? 0) === 0 ? <>
								{t().infoPrefix}
								<span class="font-medium text-ink-900">0</span>
								{t().infoMiddle}
								<span class="font-medium text-ink-900">0</span>
								{t().infoSuffix}
							</> : <>
								{t().infoPrefix}
								<span class="font-medium text-ink-900">{start() + 1}</span>–
								<span class="font-medium text-ink-900">{end()}</span>
								{t().infoMiddle}
								<span class="font-medium text-ink-900">{local.totalItems}</span>
								{t().infoSuffix}
							</>}
					</p>
				</Show2>
				<Show2 when={hasPageSize()}>
					<div class="flex shrink-0 items-center gap-2">
						<span id={perPageLabelId()} class="whitespace-nowrap text-sm text-ink-500">
							{t().perPage}
						</span>
						<Select
    id={selectElId()}
    aria-labelledby={perPageLabelId()}
    value={String(pageSizeVal())}
    onValueChange={handlePageSizeChange}
    options={pageSizeSelectOptions()}
  />
					</div>
				</Show2>
			</div>
			{
    /* All nav buttons in one gap-1 cluster: «first ‹prev [pages] next› last» */
  }
			<Show2 when={showNav()}>
				<div class={cn("flex items-center gap-1", (hasInfo() || hasPageSize()) && "ml-auto")}>
					<Show2 when={local.showFirstLast}>
						<Button
    type="button"
    variant="outlined"
    size="sm"
    iconOnly
    icon={icons.chevronsLeft({ class: "h-4 w-4", "aria-hidden": "true" })}
    aria-label={t().firstPage}
    disabled={!canPrev()}
    onClick={() => local.onPageChange(1)}
    class="rounded-lg"
  />
					</Show2>
					<Button
    type="button"
    variant="outlined"
    size="sm"
    iconOnly
    icon={icons.chevronLeft({ class: "h-4 w-4", "aria-hidden": "true" })}
    aria-label={t().previousPage}
    disabled={!canPrev()}
    onClick={() => local.onPageChange(page() - 1)}
    class="rounded-lg"
  />
					<Show2 when={showPageNumbers()}>
						<For2 each={pageRange()}>
							{(p) => typeof p === "number" ? <Button
    type="button"
    variant={p === page() ? "primary" : "outlined"}
    size="sm"
    aria-label={p === page() ? formatPage(t().currentPage, p) : formatPage(t().goToPage, p)}
    aria-current={p === page() ? "page" : void 0}
    onClick={() => local.onPageChange(p)}
    class="min-w-[2.25rem] rounded-lg"
    data-page-btns
  >
										{p}
									</Button> : <span class="px-1 text-ink-400" aria-hidden="true">
										…
									</span>}
						</For2>
					</Show2>
					<Button
    type="button"
    variant="outlined"
    size="sm"
    iconOnly
    icon={icons.chevronRight({ class: "h-4 w-4", "aria-hidden": "true" })}
    aria-label={t().nextPage}
    disabled={!canNext()}
    onClick={() => local.onPageChange(page() + 1)}
    class="rounded-lg"
  />
					<Show2 when={local.showFirstLast}>
						<Button
    type="button"
    variant="outlined"
    size="sm"
    iconOnly
    icon={icons.chevronsRight({ class: "h-4 w-4", "aria-hidden": "true" })}
    aria-label={t().lastPage}
    disabled={!canNext()}
    onClick={() => local.onPageChange(total())}
    class="rounded-lg"
  />
					</Show2>
				</div>
			</Show2>
		</nav>;
}

// src/components/navigation/Tabs.tsx
import { For as For3, splitProps as splitProps6 } from "solid-js";

// node_modules/@kobalte/core/dist/chunk/7DPKSDZL.js
import { createComponent as createComponent2, mergeProps as mergeProps2, memo } from "solid-js/web";
import { createContext as createContext2, useContext as useContext2, createSignal as createSignal2, splitProps as splitProps5, createEffect as createEffect3, on as on2, onCleanup as onCleanup3, Show as Show3, createUniqueId as createUniqueId2, createMemo, mergeProps as mergeProps$1 } from "solid-js";

// node_modules/@solid-primitives/resize-observer/dist/index.js
import { createEffect as createEffect2, onCleanup as onCleanup2, sharedConfig } from "solid-js";
import { isServer } from "solid-js/web";
function makeResizeObserver(callback, options) {
  if (isServer) {
    return { observe: noop, unobserve: noop };
  }
  const observer = new ResizeObserver(callback);
  onCleanup2(observer.disconnect.bind(observer));
  return {
    observe: (ref) => observer.observe(ref, options),
    unobserve: observer.unobserve.bind(observer)
  };
}
function createResizeObserver(targets, onResize, options) {
  if (isServer)
    return;
  const previousMap = /* @__PURE__ */ new WeakMap(), { observe, unobserve } = makeResizeObserver((entries) => {
    for (const entry of entries) {
      const { contentRect, target } = entry, width = Math.round(contentRect.width), height = Math.round(contentRect.height), previous = previousMap.get(target);
      if (!previous || previous.width !== width || previous.height !== height) {
        onResize(contentRect, target, entry);
        previousMap.set(target, { width, height });
      }
    }
  }, options);
  createEffect2((prev) => {
    const refs = filterNonNullable(asArray(access(targets)));
    handleDiffArray(refs, prev, observe, unobserve);
    return refs;
  }, []);
}

// node_modules/@kobalte/core/dist/chunk/7DPKSDZL.js
var tabs_exports = {};
__export(tabs_exports, {
  Content: () => TabsContent,
  Indicator: () => TabsIndicator,
  List: () => TabsList,
  Root: () => TabsRoot,
  Tabs: () => Tabs,
  Trigger: () => TabsTrigger,
  useTabsContext: () => useTabsContext
});
var TabsContext = createContext2();
function useTabsContext() {
  const context = useContext2(TabsContext);
  if (context === void 0) {
    throw new Error("[kobalte]: `useTabsContext` must be used within a `Tabs` component");
  }
  return context;
}
function TabsContent(props) {
  const [ref, setRef] = createSignal2();
  const context = useTabsContext();
  const [local, others] = splitProps5(props, ["ref", "id", "value", "forceMount"]);
  const [tabIndex, setTabIndex] = createSignal2(0);
  const id = () => local.id ?? context.generateContentId(local.value);
  const isSelected = () => context.listState().selectedKey() === local.value;
  const {
    present
  } = index_default({
    show: () => local.forceMount || isSelected(),
    element: () => ref() ?? null
  });
  createEffect3(on2([() => ref(), () => present()], ([ref2, isPresent]) => {
    if (ref2 == null || !isPresent) {
      return;
    }
    const updateTabIndex = () => {
      const walker = getFocusableTreeWalker(ref2, {
        tabbable: true
      });
      setTabIndex(walker.nextNode() ? void 0 : 0);
    };
    updateTabIndex();
    const observer = new MutationObserver(updateTabIndex);
    observer.observe(ref2, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["tabindex", "disabled"]
    });
    onCleanup3(() => {
      observer.disconnect();
    });
  }));
  createEffect3(on2([() => local.value, id], ([value, id2]) => {
    context.contentIdsMap().set(value, id2);
  }));
  return createComponent2(Show3, {
    get when() {
      return present();
    },
    get children() {
      return createComponent2(Polymorphic, mergeProps2({
        as: "div",
        ref(r$) {
          const _ref$ = mergeRefs(setRef, local.ref);
          typeof _ref$ === "function" && _ref$(r$);
        },
        get id() {
          return id();
        },
        role: "tabpanel",
        get tabIndex() {
          return tabIndex();
        },
        get ["aria-labelledby"]() {
          return context.triggerIdsMap().get(local.value);
        },
        get ["data-orientation"]() {
          return context.orientation();
        },
        get ["data-selected"]() {
          return isSelected() ? "" : void 0;
        }
      }, others));
    }
  });
}
function TabsIndicator(props) {
  const context = useTabsContext();
  const [local, others] = splitProps5(props, ["style"]);
  const [style, setStyle] = createSignal2();
  const {
    direction
  } = useLocale();
  const computeStyle = () => {
    const selectedTab = context.selectedTab();
    if (selectedTab == null || selectedTab.getClientRects().length === 0) {
      return;
    }
    const styleObj = {
      transform: void 0,
      width: void 0,
      height: void 0,
      transition: style() == null ? "none" : void 0
    };
    const offset = direction() === "rtl" ? -1 * (selectedTab.offsetParent?.offsetWidth - selectedTab.offsetWidth - selectedTab.offsetLeft) : selectedTab.offsetLeft;
    styleObj.transform = context.orientation() === "vertical" ? `translateY(${selectedTab.offsetTop}px)` : `translateX(${offset}px)`;
    if (context.orientation() === "horizontal") {
      styleObj.width = `${selectedTab.offsetWidth}px`;
    } else {
      styleObj.height = `${selectedTab.offsetHeight}px`;
    }
    setStyle(styleObj);
  };
  createEffect3(on2([context.selectedTab, context.orientation, direction], () => {
    if (style() != null) {
      computeStyle();
    }
  }, {
    defer: true
  }));
  const [resizing, setResizing] = createSignal2(false);
  let timeout = null;
  let prevTarget = null;
  createResizeObserver(context.selectedTab, (_, t) => {
    if (prevTarget !== t) {
      prevTarget = t;
      computeStyle();
      return;
    }
    setResizing(true);
    if (timeout)
      clearTimeout(timeout);
    timeout = setTimeout(() => {
      timeout = null;
      setResizing(false);
    }, 1);
    computeStyle();
  });
  return createComponent2(Polymorphic, mergeProps2({
    as: "div",
    role: "presentation",
    get style() {
      return combineStyle(style() ?? {
        visibility: "hidden"
      }, local.style);
    },
    get ["data-orientation"]() {
      return context.orientation();
    },
    get ["data-resizing"]() {
      return resizing();
    }
  }, others));
}
function TabsList(props) {
  let ref;
  const context = useTabsContext();
  const [local, others] = splitProps5(props, ["ref", "onKeyDown", "onMouseDown", "onFocusIn", "onFocusOut"]);
  const {
    direction
  } = useLocale();
  const delegate = new TabsKeyboardDelegate(() => context.listState().collection(), direction, context.orientation);
  const selectableCollection = createSelectableCollection({
    selectionManager: () => context.listState().selectionManager(),
    keyboardDelegate: () => delegate,
    selectOnFocus: () => context.activationMode() === "automatic",
    shouldFocusWrap: false,
    // handled by the keyboard delegate
    disallowEmptySelection: true
  }, () => ref);
  createEffect3(() => {
    if (ref == null) {
      return;
    }
    const selectedTab = ref.querySelector(`[data-key="${context.listState().selectedKey()}"]`);
    if (selectedTab != null) {
      context.setSelectedTab(selectedTab);
    }
  });
  return createComponent2(Polymorphic, mergeProps2({
    as: "div",
    ref(r$) {
      const _ref$ = mergeRefs((el) => ref = el, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    role: "tablist",
    get ["aria-orientation"]() {
      return context.orientation();
    },
    get ["data-orientation"]() {
      return context.orientation();
    },
    get onKeyDown() {
      return composeEventHandlers([local.onKeyDown, selectableCollection.onKeyDown]);
    },
    get onMouseDown() {
      return composeEventHandlers([local.onMouseDown, selectableCollection.onMouseDown]);
    },
    get onFocusIn() {
      return composeEventHandlers([local.onFocusIn, selectableCollection.onFocusIn]);
    },
    get onFocusOut() {
      return composeEventHandlers([local.onFocusOut, selectableCollection.onFocusOut]);
    }
  }, others));
}
function createSingleSelectListState(props) {
  const [selectedKey, setSelectedKey] = createControllableSignal({
    value: () => access(props.selectedKey),
    defaultValue: () => access(props.defaultSelectedKey),
    onChange: (value) => props.onSelectionChange?.(value)
  });
  const selectedKeys = createMemo(() => {
    const selection = selectedKey();
    return selection != null ? [selection] : [];
  });
  const [, defaultCreateListStateProps] = splitProps5(props, [
    "onSelectionChange"
  ]);
  const createListStateProps = mergeProps$1(defaultCreateListStateProps, {
    selectionMode: "single",
    disallowEmptySelection: true,
    allowDuplicateSelectionEvents: true,
    selectedKeys,
    onSelectionChange: (keys) => {
      const key = keys.values().next().value;
      if (key === void 0) {
        return;
      }
      if (key === selectedKey()) {
        props.onSelectionChange?.(key);
      }
      setSelectedKey(key);
    }
  });
  const { collection, selectionManager } = createListState(createListStateProps);
  const selectedItem = createMemo(() => {
    const selection = selectedKey();
    return selection != null ? collection().getItem(selection) : void 0;
  });
  return {
    collection,
    selectionManager,
    selectedKey,
    setSelectedKey,
    selectedItem
  };
}
function TabsRoot(props) {
  const defaultId = `tabs-${createUniqueId2()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    orientation: "horizontal",
    activationMode: "automatic"
  }, props);
  const [local, others] = splitProps5(mergedProps, ["value", "defaultValue", "onChange", "orientation", "activationMode", "disabled"]);
  const [items, setItems] = createSignal2([]);
  const [selectedTab, setSelectedTab] = createSignal2();
  const {
    DomCollectionProvider
  } = createDomCollection({
    items,
    onItemsChange: setItems
  });
  const listState = createSingleSelectListState({
    selectedKey: () => local.value,
    defaultSelectedKey: () => local.defaultValue,
    onSelectionChange: (key) => local.onChange?.(String(key)),
    dataSource: items
  });
  let lastSelectedKey = listState.selectedKey();
  createEffect3(on2([() => listState.selectionManager(), () => listState.collection(), () => listState.selectedKey()], ([selectionManager, collection, currentSelectedKey]) => {
    let selectedKey = currentSelectedKey;
    if (selectionManager.isEmpty() || selectedKey == null || !collection.getItem(selectedKey)) {
      selectedKey = collection.getFirstKey();
      let selectedItem = selectedKey != null ? collection.getItem(selectedKey) : void 0;
      while (selectedItem?.disabled && selectedItem.key !== collection.getLastKey()) {
        selectedKey = collection.getKeyAfter(selectedItem.key);
        selectedItem = selectedKey != null ? collection.getItem(selectedKey) : void 0;
      }
      if (selectedItem?.disabled && selectedKey === collection.getLastKey()) {
        selectedKey = collection.getFirstKey();
      }
      if (selectedKey != null) {
        selectionManager.setSelectedKeys([selectedKey]);
      }
    }
    if (selectionManager.focusedKey() == null || !selectionManager.isFocused() && selectedKey !== lastSelectedKey) {
      selectionManager.setFocusedKey(selectedKey);
    }
    lastSelectedKey = selectedKey;
  }));
  const triggerIdsMap = /* @__PURE__ */ new Map();
  const contentIdsMap = /* @__PURE__ */ new Map();
  const context = {
    isDisabled: () => local.disabled ?? false,
    orientation: () => local.orientation,
    activationMode: () => local.activationMode,
    triggerIdsMap: () => triggerIdsMap,
    contentIdsMap: () => contentIdsMap,
    listState: () => listState,
    selectedTab,
    setSelectedTab,
    generateTriggerId: (value) => `${others.id}-trigger-${value}`,
    generateContentId: (value) => `${others.id}-content-${value}`
  };
  return createComponent2(DomCollectionProvider, {
    get children() {
      return createComponent2(TabsContext.Provider, {
        value: context,
        get children() {
          return createComponent2(Polymorphic, mergeProps2({
            as: "div",
            get ["data-orientation"]() {
              return context.orientation();
            }
          }, others));
        }
      });
    }
  });
}
function TabsTrigger(props) {
  let ref;
  const context = useTabsContext();
  const mergedProps = mergeDefaultProps({
    type: "button"
  }, props);
  const [local, others] = splitProps5(mergedProps, ["ref", "id", "value", "disabled", "onPointerDown", "onPointerUp", "onClick", "onKeyDown", "onMouseDown", "onFocus"]);
  const id = () => local.id ?? context.generateTriggerId(local.value);
  const isHighlighted = () => context.listState().selectionManager().focusedKey() === local.value;
  const isDisabled = () => local.disabled || context.isDisabled();
  const contentId = () => context.contentIdsMap().get(local.value);
  createDomCollectionItem({
    getItem: () => ({
      ref: () => ref,
      type: "item",
      key: local.value,
      textValue: "",
      // not applicable here
      disabled: isDisabled()
    })
  });
  const selectableItem = createSelectableItem({
    key: () => local.value,
    selectionManager: () => context.listState().selectionManager(),
    disabled: isDisabled
  }, () => ref);
  const onClick = (e) => {
    if (isWebKit()) {
      focusWithoutScrolling(e.currentTarget);
    }
  };
  createEffect3(on2([() => local.value, id], ([value, id2]) => {
    context.triggerIdsMap().set(value, id2);
  }));
  return createComponent2(Polymorphic, mergeProps2({
    as: "button",
    ref(r$) {
      const _ref$ = mergeRefs((el) => ref = el, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get id() {
      return id();
    },
    role: "tab",
    get tabIndex() {
      return memo(() => !!!isDisabled())() ? selectableItem.tabIndex() : void 0;
    },
    get disabled() {
      return isDisabled();
    },
    get ["aria-selected"]() {
      return selectableItem.isSelected();
    },
    get ["aria-disabled"]() {
      return isDisabled() || void 0;
    },
    get ["aria-controls"]() {
      return memo(() => !!selectableItem.isSelected())() ? contentId() : void 0;
    },
    get ["data-key"]() {
      return selectableItem.dataKey();
    },
    get ["data-orientation"]() {
      return context.orientation();
    },
    get ["data-selected"]() {
      return selectableItem.isSelected() ? "" : void 0;
    },
    get ["data-highlighted"]() {
      return isHighlighted() ? "" : void 0;
    },
    get ["data-disabled"]() {
      return isDisabled() ? "" : void 0;
    },
    get onPointerDown() {
      return composeEventHandlers([local.onPointerDown, selectableItem.onPointerDown]);
    },
    get onPointerUp() {
      return composeEventHandlers([local.onPointerUp, selectableItem.onPointerUp]);
    },
    get onClick() {
      return composeEventHandlers([local.onClick, selectableItem.onClick, onClick]);
    },
    get onKeyDown() {
      return composeEventHandlers([local.onKeyDown, selectableItem.onKeyDown]);
    },
    get onMouseDown() {
      return composeEventHandlers([local.onMouseDown, selectableItem.onMouseDown]);
    },
    get onFocus() {
      return composeEventHandlers([local.onFocus, selectableItem.onFocus]);
    }
  }, others));
}
var Tabs = Object.assign(TabsRoot, {
  Content: TabsContent,
  Indicator: TabsIndicator,
  List: TabsList,
  Trigger: TabsTrigger
});

// src/components/navigation/Tabs.tsx
function Tabs2(props) {
  const [local, others] = splitProps6(props, [
    "tabs",
    "value",
    "defaultValue",
    "onValueChange",
    "ariaLabel",
    "class"
  ]);
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const resolvedValue = () => {
    const v = local.value;
    if (v === void 0) return void 0;
    return typeof v === "function" ? v() : v;
  };
  const isControlled = () => local.value !== void 0;
  const normalizedValue = () => {
    const v = resolvedValue();
    return v && v.length > 0 ? v : void 0;
  };
  return <div class={cn("mb-6 border-b border-surface-border", local.class)}>
			<Tabs
    value={isControlled() ? normalizedValue() : void 0}
    defaultValue={!isControlled() ? local.defaultValue ?? local.tabs[0]?.id : void 0}
    onChange={local.onValueChange}
    {...others}
  >
				<Tabs.List
    class="flex w-full flex-nowrap gap-1 overflow-x-auto rounded-none border-0 bg-transparent p-0"
    aria-label={local.ariaLabel ?? (zh() ? "\u6807\u7B7E\u9875" : "Tabs")}
  >
					<For3 each={local.tabs}>
						{(tab) => <Tabs.Trigger
    value={tab.id}
    class="shrink-0 whitespace-nowrap rounded-none border-b-2 border-transparent bg-transparent px-5 py-3 text-sm font-medium text-ink-500 transition-colors hover:border-primary-300 hover:text-primary-700 data-[selected]:border-primary-500 data-[selected]:bg-transparent data-[selected]:text-primary-600 data-[selected]:shadow-none"
  >
								{tab.label}
							</Tabs.Trigger>}
					</For3>
				</Tabs.List>
			</Tabs>
		</div>;
}
function TabsList2(props) {
  const [local, others] = splitProps6(props, ["class"]);
  return <Tabs.List
    class={cn(
      "inline-flex items-center gap-1 rounded-lg border border-surface-border bg-surface-raised p-1",
      local.class
    )}
    {...others}
  />;
}
function TabsTrigger2(props) {
  const [local, others] = splitProps6(props, ["class"]);
  return <Tabs.Trigger
    class={cn(
      "rounded-md px-3 py-1.5 text-xs font-medium text-ink-500 transition-colors",
      "data-[selected]:bg-surface-overlay data-[selected]:text-ink-900",
      "data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed",
      local.class
    )}
    {...others}
  />;
}
function TabsContent2(props) {
  const [local, others] = splitProps6(props, ["class"]);
  return <Tabs.Content
    class={cn("mt-4", local.class)}
    {...others}
  />;
}

// src/components/navigation/ViewSwitcher.tsx
import { For as For4, Show as Show4, createEffect as createEffect4, createMemo as createMemo2, createSignal as createSignal3, onCleanup as onCleanup4, onMount as onMount2, splitProps as splitProps7 } from "solid-js";
var DIVIDER_WIDTH = 1;
var ESTIMATED_TAB_WIDTH = 80;
var OVERFLOW_TRIGGER_WIDTH = 100;
var ADD_BUTTON_WIDTH = 40;
function ViewSwitcher(props) {
  const [local] = splitProps7(props, [
    "views",
    "activeId",
    "onValueChange",
    "onAdd",
    "addIcon",
    "maxVisible",
    "moreLabel",
    "variant",
    "ariaLabel",
    "class"
  ]);
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const [dynamicMax, setDynamicMax] = createSignal3(null);
  let containerRef;
  const widthCache = /* @__PURE__ */ new Map();
  let lastContainerWidth = 0;
  const isEmbedded = () => local.variant === "embedded";
  const dividerWidth = () => isEmbedded() ? DIVIDER_WIDTH : 0;
  const maxVisible = () => {
    if (local.maxVisible != null) return Math.max(local.maxVisible, 1);
    const d = dynamicMax();
    return d != null ? Math.max(d, 1) : local.views.length;
  };
  const measureViews = createMemo2(() => {
    const pinned = local.views.filter((v) => v.pinned);
    const unpinned = local.views.filter((v) => !v.pinned);
    return [...pinned, ...unpinned];
  });
  const renderViews = createMemo2(() => {
    const sorted = measureViews();
    const max = maxVisible();
    if (max <= 0) return sorted;
    const activeIdx = sorted.findIndex((v) => v.id === local.activeId);
    if (activeIdx < 0 || activeIdx < max) return sorted;
    const result = [...sorted];
    [result[max - 1], result[activeIdx]] = [result[activeIdx], result[max - 1]];
    return result;
  });
  const visibleAndOverflow = createMemo2(() => {
    const all = renderViews();
    const max = Math.min(maxVisible(), all.length);
    return { visible: all.slice(0, max), overflow: all.slice(max) };
  });
  const visibleViews = createMemo2(() => visibleAndOverflow().visible);
  const overflowViews = createMemo2(() => visibleAndOverflow().overflow);
  const fitCount = (views, available, reserved) => {
    const divW = dividerWidth();
    let total = 0;
    let count = 0;
    for (const view of views) {
      const w = widthCache.get(view.id) ?? ESTIMATED_TAB_WIDTH;
      const nextDividers = count * divW;
      if (total + w + nextDividers + reserved > available && count > 0) break;
      total += w;
      count++;
    }
    return count;
  };
  const measure = (force = false) => {
    if (!containerRef) return;
    const containerWidth = Math.ceil(containerRef.getBoundingClientRect().width);
    if (containerWidth <= 0) return;
    if (!force && containerWidth === lastContainerWidth) return;
    lastContainerWidth = containerWidth;
    const tabElements = containerRef.querySelectorAll("[data-view-tab]");
    for (const el of tabElements) {
      const id = el.dataset.viewId;
      if (id) {
        const width = Math.ceil(el.getBoundingClientRect().width) || el.offsetWidth;
        widthCache.set(id, width);
      }
    }
    const views = measureViews();
    const addReserve = local.onAdd ? ADD_BUTTON_WIDTH : 0;
    let count = fitCount(views, containerWidth, addReserve);
    if (count < views.length) {
      count = fitCount(views, containerWidth, addReserve + OVERFLOW_TRIGGER_WIDTH);
    }
    const next = Math.max(count, 1);
    setDynamicMax((prev) => prev !== next ? next : prev);
  };
  let raf = 0;
  const scheduleMeasure = (force = false) => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => measure(force));
  };
  onMount2(() => {
    if (local.maxVisible != null) return;
    if (!containerRef) return;
    const ro = new ResizeObserver(() => scheduleMeasure(false));
    ro.observe(containerRef);
    scheduleMeasure(true);
    let cancelled = false;
    const fontsReady = typeof document !== "undefined" ? document.fonts?.ready : void 0;
    fontsReady?.then(() => {
      if (!cancelled) scheduleMeasure(true);
    });
    onCleanup4(() => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
    });
  });
  createEffect4(() => {
    if (local.maxVisible != null) return;
    let acc = local.views.length;
    for (const v of local.views) {
      acc = acc * 31 + v.id.length + v.label.length + (v.count ?? 0) + (v.pinned ? 1 : 0) | 0;
    }
    void acc;
    scheduleMeasure(true);
  });
  createEffect4(() => {
    const ids = new Set(local.views.map((v) => v.id));
    for (const key of widthCache.keys()) {
      if (!ids.has(key)) widthCache.delete(key);
    }
  });
  const onTabKeyDown = (e) => {
    const key = e.key;
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(key)) return;
    e.preventDefault();
    const tabs = containerRef?.querySelectorAll("[data-view-tab]");
    if (!tabs || tabs.length === 0) return;
    const idx = Array.prototype.indexOf.call(tabs, e.currentTarget);
    let next = idx;
    if (key === "ArrowLeft") next = Math.max(0, idx - 1);
    if (key === "ArrowRight") next = Math.min(tabs.length - 1, idx + 1);
    if (key === "Home") next = 0;
    if (key === "End") next = tabs.length - 1;
    tabs[next]?.focus();
    const nextId = tabs[next]?.dataset.viewId;
    if (nextId) local.onValueChange(nextId);
  };
  const containerClass = () => isEmbedded() ? "flex min-w-0 w-full items-stretch gap-0 overflow-hidden rounded-t-2xl" : "inline-flex w-full max-w-full items-center gap-1.5 overflow-hidden rounded-xl border border-surface-border bg-surface-dim px-2 py-1.5";
  return <div
    ref={(el) => containerRef = el}
    role="group"
    aria-label={local.ariaLabel ?? (zh() ? "\u89C6\u56FE" : "Views")}
    class={cn(containerClass(), local.class)}
  >
			{(() => {
    const vis = visibleViews();
    const ov = overflowViews();
    return <>
						<For4 each={vis}>
							{(view, i) => {
      const isActive = () => view.id === local.activeId;
      const isFirst = () => i() === 0;
      const isLastVisible = () => i() === vis.length - 1;
      const hideDivider = () => {
        const next = vis[i() + 1];
        return isActive() || next?.id === local.activeId;
      };
      return <>
										<button
        type="button"
        data-view-tab
        data-view-id={view.id}
        class={cn(
          "inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium transition-colors",
          isEmbedded() && "max-w-[200px] shrink-0 rounded-t-2xl rounded-b-none border border-transparent border-b-0",
          isEmbedded() && isFirst() && "rounded-tl-2xl",
          isEmbedded() && isLastVisible() && "rounded-tr-2xl",
          isEmbedded() && (isActive() ? "relative z-10 -mx-px -mt-px bg-surface-raised text-ink-900 border border-surface-border border-b-transparent" : "bg-transparent text-ink-500 hover:text-ink-700"),
          !isEmbedded() && (isActive() ? "rounded-lg border border-surface-border bg-surface-raised text-ink-900 shadow-sm" : "rounded-lg border border-transparent text-ink-500 hover:text-ink-700 hover:bg-surface-overlay")
        )}
        aria-current={isActive() ? "page" : void 0}
        tabIndex={isActive() ? 0 : -1}
        onKeyDown={onTabKeyDown}
        onClick={() => local.onValueChange(view.id)}
      >
											<Show4 when={view.pinned}>
												{icons.pin({ width: 12, height: 12, class: "shrink-0 text-ink-400", "aria-hidden": "true" })}
											</Show4>
											<span class="min-w-0 truncate">{view.label}</span>
											<Show4 when={typeof view.count === "number"}>
												<span class="shrink-0 rounded-full bg-surface-overlay/80 px-2 py-0.5 text-xs font-semibold text-ink-600">
													{view.count}
												</span>
											</Show4>
										</button>
										<Show4 when={isEmbedded() && !isLastVisible() && !hideDivider()}>
											<span class="w-px bg-surface-border" role="presentation" aria-hidden="true" />
										</Show4>
									</>;
    }}
						</For4>
						<Show4 when={ov.length > 0}>
							<DropdownMenu>
								<DropdownMenu.Trigger as="button" type="button" class="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-ink-600 hover:bg-surface-raised hover:text-ink-900">
									{local.moreLabel ?? (zh() ? "\u66F4\u591A" : "More")}
									<span class="rounded-full bg-surface-overlay px-2 py-0.5 text-xs font-semibold text-ink-600">
										{ov.length}
									</span>
								</DropdownMenu.Trigger>
								<DropdownMenuContent>
									<For4 each={ov}>
										{(view) => <DropdownMenuItem onSelect={() => local.onValueChange(view.id)}>
												<div class="flex w-full items-center justify-between gap-3">
													<div class="flex min-w-0 flex-1 items-center gap-2">
														<Show4 when={view.pinned}>
															{icons.pin({ width: 12, height: 12, class: "shrink-0 text-ink-400", "aria-hidden": "true" })}
														</Show4>
														<span class="truncate">{view.label}</span>
													</div>
													<Show4 when={typeof view.count === "number"}>
														<span class="shrink-0 rounded-full bg-surface-overlay px-2 py-0.5 text-xs font-semibold text-ink-600">
															{view.count}
														</span>
													</Show4>
												</div>
											</DropdownMenuItem>}
									</For4>
								</DropdownMenuContent>
							</DropdownMenu>
						</Show4>
					</>;
  })()}
			<Show4 when={local.onAdd}>
				<Button
    iconOnly
    variant="ghost"
    size="xs"
    icon={local.addIcon}
    label={zh() ? "\u6DFB\u52A0\u89C6\u56FE" : "Add view"}
    onClick={local.onAdd}
    class="ml-2 self-center h-7 w-7 hover:bg-surface-raised hover:text-ink-900"
  />
			</Show4>
		</div>;
}

// src/components/navigation/Sidebar.tsx
import { splitProps as splitProps8, Show as Show5, For as For5 } from "solid-js";
import { createStore } from "solid-js/store";
function hasActiveItem(items) {
  for (const item of items) {
    if (item.active) return true;
    if (item.items && hasActiveItem(item.items)) return true;
  }
  return false;
}
function ChevronIcon() {
  const icons = useIcons();
  return icons.chevronDown({ class: "h-3.5 w-3.5 shrink-0 transition-transform rotate-90 [[data-expanded]>&]:rotate-0", "aria-hidden": "true" });
}
function Sidebar(props) {
  const icons = useIcons();
  const contextLocale = useLocaleConfig();
  const zh = () => resolveLocale(void 0, contextLocale) === "zh";
  const [local, others] = splitProps8(props, [
    "header",
    "items",
    "groups",
    "linkComponent",
    "title",
    "showTitle",
    "collapsible",
    "collapsed",
    "onCollapseChange",
    "showIcons",
    "showBadges",
    "footer",
    "variant",
    "class"
  ]);
  const variantClasses = () => {
    switch (local.variant) {
      case "minimal":
        return "";
      case "padded":
        return "border-r border-surface-border bg-surface-raised";
      default:
        return "border-r border-surface-border";
    }
  };
  const hasStickyFooter = () => local.footer != null && typeof local.footer === "object" && "sticky" in local.footer && local.footer.sticky === true;
  const sidebarClass = () => cn(
    hasStickyFooter() ? "flex flex-col h-full min-w-0" : "h-full overflow-x-hidden overflow-y-auto min-w-0",
    variantClasses(),
    local.collapsed ? "w-16" : local.variant === "padded" ? "w-72" : "w-64",
    "transition-all duration-300 ease-in-out",
    local.class
  );
  const titleClass = () => cn(
    "shrink-0 flex items-center border-b border-surface-border/50",
    local.collapsed ? "justify-center px-3 py-3" : "justify-between px-4 py-3"
  );
  const navigationClass = () => cn(
    hasStickyFooter() ? "flex-1 overflow-x-hidden overflow-y-auto" : "",
    local.variant === "minimal" ? "p-2" : "p-3"
  );
  const footerClass = () => cn(
    "border-t border-surface-border p-4",
    local.collapsed ? "hidden" : "block"
  );
  const [groupOpenByTitle, setGroupOpenByTitle] = createStore({});
  const renderLink = (item, cls, children) => {
    const LinkTag = local.linkComponent;
    if (LinkTag) {
      return <LinkTag
        href={item.href}
        class={cls}
        onClick={item.onClick}
        aria-current={item.active ? "page" : void 0}
      >

					{children}

				</LinkTag>;
    }
    return <a
      href={item.href}
      class={cls}
      onClick={item.onClick}
      aria-current={item.active ? "page" : void 0}
    >

				{children}

			</a>;
  };
  const renderSidebarItem = (item, level = 0) => {
    const itemClass = () => cn(
      "flex items-center w-full min-w-0 transition-colors",
      local.variant === "minimal" ? "rounded px-2 py-1 text-xs" : local.variant === "padded" ? "rounded-lg px-4 py-2.5 text-sm" : "rounded-lg px-3 py-2 text-sm",
      "outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 focus-visible:ring-inset",
      item.active ? [
        local.variant === "minimal" ? "" : "bg-primary-500/10",
        "text-primary-600 font-medium"
      ] : [
        "text-ink-600",
        local.variant === "minimal" ? "hover:text-ink-900" : "hover:bg-surface-overlay hover:text-ink-900"
      ],
      item.disabled && "opacity-50",
      level > 0 && "ml-4"
    );
    const iconClass = () => cn(
      "w-5 h-5 flex-shrink-0",
      (local.showIcons ?? true) && !local.collapsed && "mr-3",
      (local.showIcons ?? true) && local.collapsed && "mx-auto",
      item.active ? "text-primary-600" : "text-ink-500"
    );
    const badgeClass = () => cn(
      "px-2 py-0.5 text-xs rounded-full font-medium flex-shrink-0",
      (local.showBadges ?? true) && !local.collapsed && "ml-auto",
      item.active ? "bg-primary-100 text-primary-600" : "bg-surface-dim text-ink-600"
    );
    const ItemContent = () => <>

				<Show5 when={item.icon && (local.showIcons ?? true)}>

					<div class={iconClass()}>{item.icon}</div>

				</Show5>

				<Show5 when={!local.collapsed}>

					<span class="truncate">{item.label}</span>

				</Show5>

				<Show5 when={item.badge != null && (local.showBadges ?? true) && !local.collapsed}>

					<span class={badgeClass()}>{item.badge}</span>

				</Show5>

			</>;
    if (item.items && item.items.length > 0) {
      return <li>

					<div class="space-y-0.5">

						{item.href ? renderLink(item, itemClass(), <ItemContent />) : <button
        type="button"
        class={itemClass()}
        onClick={item.onClick}
        disabled={item.disabled}
        aria-current={item.active ? "page" : void 0}
      >

									<ItemContent />

								</button>}

						<Show5 when={!local.collapsed}>

							<ul class="ml-4 space-y-0.5">

								<For5 each={item.items}>

									{(child) => renderSidebarItem(child, level + 1)}

								</For5>

							</ul>

						</Show5>

					</div>

				</li>;
    }
    return <li>

				{item.href ? renderLink(item, itemClass(), <ItemContent />) : <button
      type="button"
      class={itemClass()}
      onClick={item.onClick}
      disabled={item.disabled}
      aria-current={item.active ? "page" : void 0}
    >

							<ItemContent />

						</button>}

			</li>;
  };
  const renderGroup = (group) => {
    const groupKey = group.id ?? group.title;
    if (group.collapsible) {
      const isOpen = () => hasActiveItem(group.items) || (groupOpenByTitle[groupKey] ?? (group.defaultOpen ?? false));
      return <CollapsibleRoot
        class="mb-2"
        open={isOpen()}
        onOpenChange={(next) => setGroupOpenByTitle(groupKey, next)}
      >

					<CollapsibleTrigger
        class={cn(
          "flex w-full items-center justify-between gap-1 rounded px-2 py-1",
          "text-[11px] font-semibold uppercase tracking-wider",
          "text-ink-400 hover:text-ink-600",
          "outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 focus-visible:ring-inset"
        )}
      >

						<span>{group.title}</span>

						<ChevronIcon />

					</CollapsibleTrigger>

					<CollapsibleContentStyled variant="minimal" class="pt-0.5">

						<ul class="space-y-0.5">

							<For5 each={group.items}>

								{(item) => renderSidebarItem(item)}

							</For5>

						</ul>

					</CollapsibleContentStyled>

				</CollapsibleRoot>;
    }
    return <div class="mb-2">

				<Show5 when={group.title && !local.collapsed}>

					<p class="px-2 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider text-ink-400 select-none">

						{group.title}

					</p>

				</Show5>

				<ul class="space-y-0.5">

					<For5 each={group.items}>

						{(item) => renderSidebarItem(item)}

					</For5>

				</ul>

			</div>;
  };
  return <div class={sidebarClass()} {...others}>

			<Show5 when={local.header}>

				<div class="shrink-0">{local.header}</div>

			</Show5>

			<Show5 when={local.title && local.showTitle !== false || local.collapsible}>

				<div class={titleClass()}>

					<Show5 when={!local.collapsed && local.title && local.showTitle !== false}>

						<span class="text-base font-semibold text-ink-900 truncate">{local.title}</span>

					</Show5>

					<Show5 when={local.collapsible}>

						<button
    type="button"
    class="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-ink-400 hover:bg-surface-overlay hover:text-ink-700 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"
    onClick={() => local.onCollapseChange?.(!local.collapsed)}
    aria-label={local.collapsed ? zh() ? "\u5C55\u5F00\u4FA7\u8FB9\u680F" : "Expand sidebar" : zh() ? "\u6298\u53E0\u4FA7\u8FB9\u680F" : "Collapse sidebar"}
  >

							{icons.chevronLeft({ class: cn("h-4 w-4 transition-transform duration-200", local.collapsed && "rotate-180"), "aria-hidden": "true" })}

						</button>

					</Show5>

				</div>

			</Show5>



			<nav
    class={navigationClass()}
    aria-label={local.title || (zh() ? "\u4FA7\u8FB9\u680F\u5BFC\u822A" : "Sidebar navigation")}
  >

				<Show5 when={local.groups} fallback={<ul class={local.variant === "padded" ? "space-y-1" : "space-y-0.5"} role="list">

						<For5 each={local.items}>

							{(item) => renderSidebarItem(item)}

						</For5>

					</ul>}>

					<For5 each={local.groups}>

						{(group) => renderGroup(group)}

					</For5>

				</Show5>

			</nav>



			<Show5 when={local.footer}>

				<div class={footerClass()}>

					{!local.collapsed && local.footer && (typeof local.footer === "object" && "content" in local.footer ? local.footer.content : local.footer)}

				</div>

			</Show5>

		</div>;
}

// src/components/navigation/NavigationMenu.tsx
import { splitProps as splitProps10, Show as Show6, onMount as onMount3 } from "solid-js";

// node_modules/@kobalte/core/dist/chunk/F7TEHGBS.js
import { createComponent as createComponent3, mergeProps as mergeProps3, isServer as isServer2 } from "solid-js/web";
import { splitProps as splitProps9, createUniqueId as createUniqueId3, createSignal as createSignal4, createMemo as createMemo3, createEffect as createEffect5, onCleanup as onCleanup5 } from "solid-js";
function MenubarMenu(props) {
  const menubarContext = useMenubarContext();
  const mergedProps = mergeDefaultProps({
    modal: false
  }, props);
  const [local, others] = splitProps9(mergedProps, ["value"]);
  const uniqueid = createUniqueId3();
  const defaultId = menubarContext.generateId(`menubar-menu-${uniqueid}`);
  const mergedPropsWithId = mergeDefaultProps({
    id: defaultId
  }, others);
  return createComponent3(MenuRoot, mergeProps3({
    get value() {
      return local.value ?? uniqueid;
    }
  }, mergedPropsWithId));
}
function MenubarRoot(props) {
  let ref;
  const defaultId = `menubar-${createUniqueId3()}`;
  const mergedProps = mergeDefaultProps({
    id: defaultId,
    loop: true,
    orientation: "horizontal"
  }, props);
  const [local, others] = splitProps9(mergedProps, ["ref", "value", "defaultValue", "onValueChange", "loop", "focusOnAlt", "autoFocusMenu", "onAutoFocusMenuChange", "orientation"]);
  const [value, setValue] = createControllableSignal({
    value: () => local.value,
    defaultValue: () => local.defaultValue,
    onChange: (value2) => local.onValueChange?.(value2)
  });
  const [lastValue, setLastValue] = createSignal4();
  const [menuRefs, setMenuRefs] = createSignal4(/* @__PURE__ */ new Map());
  const [autoFocusMenu, setAutoFocusMenu] = createControllableSignal({
    value: () => local.autoFocusMenu,
    defaultValue: () => false,
    onChange: local.onAutoFocusMenuChange
  });
  const expanded = () => {
    return value() && autoFocusMenu() && !value()?.includes("link-trigger-");
  };
  const dataset = createMemo3(() => ({
    "data-expanded": expanded() ? "" : void 0,
    "data-closed": !expanded() ? "" : void 0
  }));
  const context = {
    dataset,
    value,
    setValue,
    lastValue,
    setLastValue,
    menus: () => /* @__PURE__ */ new Set([...menuRefs().keys()]),
    menuRefs: () => [...menuRefs().values()].flat(),
    menuRefMap: () => menuRefs(),
    registerMenu: (value2, refs) => {
      setMenuRefs((prev) => {
        const map = /* @__PURE__ */ new Map();
        prev.forEach((value3, key) => map.set(key, value3));
        map.set(value2, refs);
        return map;
      });
    },
    unregisterMenu: (value2) => {
      setMenuRefs((prev) => {
        prev.delete(value2);
        const map = /* @__PURE__ */ new Map();
        prev.forEach((value3, key) => map.set(key, value3));
        return map;
      });
    },
    nextMenu: () => {
      const menusArray = [...menuRefs().keys()];
      if (value() == null) {
        setValue(menusArray[0]);
        return;
      }
      const currentIndex = menusArray.indexOf(value());
      if (currentIndex === menusArray.length - 1) {
        if (local.loop)
          setValue(menusArray[0]);
        return;
      }
      setValue(menusArray[currentIndex + 1]);
    },
    previousMenu: () => {
      const menusArray = [...menuRefs().keys()];
      if (value() == null) {
        setValue(menusArray[0]);
        return;
      }
      const currentIndex = menusArray.indexOf(value());
      if (currentIndex === 0) {
        if (local.loop)
          setValue(menusArray[menusArray.length - 1]);
        return;
      }
      setValue(menusArray[currentIndex - 1]);
    },
    closeMenu: () => {
      setAutoFocusMenu(false);
      setValue(void 0);
    },
    autoFocusMenu: () => autoFocusMenu(),
    setAutoFocusMenu,
    generateId: createGenerateId(() => others.id),
    orientation: () => local.orientation
  };
  createEffect5(() => {
    if (value() == null)
      setAutoFocusMenu(false);
  });
  createInteractOutside({
    onInteractOutside: () => {
      context.closeMenu();
      setTimeout(() => context.closeMenu());
    },
    shouldExcludeElement: (element) => {
      return [ref, ...menuRefs().values()].flat().some((ref2) => contains(ref2, element));
    }
  }, () => ref);
  const keydownHandler = (e) => {
    if (e.key === "Alt") {
      e.preventDefault();
      e.stopPropagation();
      if (context.value() === void 0)
        context.nextMenu();
      else
        context.closeMenu();
    }
  };
  createEffect5(() => {
    if (isServer2)
      return;
    if (local.focusOnAlt)
      window.addEventListener("keydown", keydownHandler);
    else
      window.removeEventListener("keydown", keydownHandler);
    onCleanup5(() => {
      window.removeEventListener("keydown", keydownHandler);
    });
  });
  createEffect5(() => {
    if (value() != null)
      setLastValue(value());
  });
  return createComponent3(MenubarContext.Provider, {
    value: context,
    get children() {
      return createComponent3(Polymorphic, mergeProps3({
        as: "div",
        ref(r$) {
          const _ref$ = mergeRefs((el) => ref = el, local.ref);
          typeof _ref$ === "function" && _ref$(r$);
        },
        role: "menubar",
        get ["data-orientation"]() {
          return local.orientation;
        },
        get ["aria-orientation"]() {
          return local.orientation;
        }
      }, others));
    }
  });
}
function MenubarTrigger(props) {
  const menubarContext = useMenubarContext();
  const menuContext = useOptionalMenuContext();
  if (menuContext === void 0 && Object.hasOwn(props, "href")) {
    const id = menubarContext.generateId("link-trigger-") + createUniqueId3();
    return createComponent3(MenubarMenu, {
      value: id,
      get children() {
        return createComponent3(MenuTrigger, props);
      }
    });
  }
  return MenuTrigger(props);
}

// node_modules/@kobalte/core/dist/chunk/HGQEWLD2.js
var menubar_exports = {};
__export(menubar_exports, {
  Arrow: () => PopperArrow,
  CheckboxItem: () => MenuCheckboxItem,
  Content: () => MenuContent,
  Group: () => MenuGroup,
  GroupLabel: () => MenuGroupLabel,
  Icon: () => MenuIcon,
  Item: () => MenuItem,
  ItemDescription: () => MenuItemDescription,
  ItemIndicator: () => MenuItemIndicator,
  ItemLabel: () => MenuItemLabel,
  Menu: () => MenubarMenu,
  Menubar: () => Menubar,
  Portal: () => MenuPortal,
  RadioGroup: () => MenuRadioGroup,
  RadioItem: () => MenuRadioItem,
  Root: () => MenubarRoot,
  Separator: () => SeparatorRoot,
  Sub: () => MenuSub,
  SubContent: () => MenuSubContent,
  SubTrigger: () => MenuSubTrigger,
  Trigger: () => MenubarTrigger,
  useMenubarContext: () => useMenubarContext
});
var Menubar = Object.assign(MenubarRoot, {
  Arrow: PopperArrow,
  CheckboxItem: MenuCheckboxItem,
  Content: MenuContent,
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
  Menu: MenubarMenu,
  Separator: SeparatorRoot,
  Sub: MenuSub,
  SubContent: MenuSubContent,
  SubTrigger: MenuSubTrigger,
  Trigger: MenubarTrigger
});

// src/components/navigation/NavigationMenu.tsx
function injectMenuBarStyles() {
  const id = "torchui-menu-bar-styles";
  if (typeof document === "undefined") return;
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement("style");
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = `
    @keyframes torchui-menu-in  { from { opacity: 0; transform: scale(0.96) } to { opacity: 1; transform: scale(1) } }
    @keyframes torchui-menu-out { from { opacity: 1; transform: scale(1) } to { opacity: 0; transform: scale(0.96) } }
    .torchui-menubar-content {
        transform-origin: var(--kb-menu-content-transform-origin);
        animation: torchui-menu-out 150ms ease-in forwards;
    }
    .torchui-menubar-content[data-expanded] {
        animation: torchui-menu-in 150ms ease-out;
    }
`;
}
function MenuBarTrigger(props) {
  const [local, others] = splitProps10(props, ["class", "children", "noChevron", "variant", "icon", "iconPosition"]);
  const icons = useIcons();
  const v = () => local.variant ?? "default";
  const ip = () => local.iconPosition ?? "start";
  const isStacked = () => ip() === "top" || ip() === "bottom";
  return <Menubar.Trigger
    class={cn(
      "group relative inline-flex text-sm font-medium text-ink-700 transition-colors",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50",
      isStacked() ? "flex-col items-center justify-center gap-1 px-3 py-2" : "flex-row items-center gap-1.5",
      v() === "default" && [
        !isStacked() && "h-9",
        "rounded-md px-3 py-2",
        "hover:bg-surface-overlay hover:text-ink-900",
        "data-[expanded]:bg-surface-overlay data-[expanded]:text-ink-900"
      ],
      v() === "underline" && [
        !isStacked() && "h-full",
        "rounded-none px-4",
        "hover:text-primary-600 data-[expanded]:text-primary-600"
      ],
      v() === "ghost" && [
        !isStacked() && "h-9",
        "rounded-md px-3 py-2",
        "hover:text-primary-600 data-[expanded]:text-primary-600"
      ],
      local.class
    )}
    {...others}
  >
			<Show6 when={local.icon && (ip() === "start" || ip() === "top")}>
				<span class="flex h-4 w-4 shrink-0 items-center justify-center">{local.icon}</span>
			</Show6>
			<span class={cn(isStacked() && "text-xs leading-none")}>{local.children}</span>
			<Show6 when={local.icon && (ip() === "end" || ip() === "bottom")}>
				<span class="flex h-4 w-4 shrink-0 items-center justify-center">{local.icon}</span>
			</Show6>
			<Show6 when={!local.noChevron && !isStacked()}>
				{icons.chevronDown({
    class: "relative h-3.5 w-3.5 shrink-0 text-ink-400 transition-transform duration-200 group-data-[expanded]:rotate-180",
    "aria-hidden": "true"
  })}
			</Show6>
			<Show6 when={v() === "underline"}>
				<span
    aria-hidden="true"
    class="absolute inset-x-0 bottom-0 h-[2px] origin-center scale-x-0 bg-primary-500 transition-transform duration-200 group-hover:scale-x-100 group-data-[expanded]:scale-x-100"
  />
			</Show6>
		</Menubar.Trigger>;
}
function MenuBarContent(props) {
  const [local, others] = splitProps10(props, ["class", "children"]);
  return <Menubar.Portal>
			<Menubar.Content
    class={cn(
      "torchui-menubar-content",
      "z-[9999] mt-2 rounded-xl border border-surface-border bg-surface-raised shadow-lg p-2 outline-none",
      local.class
    )}
    {...others}
  >
				{local.children}
			</Menubar.Content>
		</Menubar.Portal>;
}
function MenuBarItem(props) {
  const [local, others] = splitProps10(props, ["class", "children", "icon", "description", "iconPosition"]);
  const ip = () => local.iconPosition ?? "start";
  return <Menubar.Item
    class={cn(
      "relative flex cursor-default select-none rounded-lg px-3 py-2 text-sm outline-none transition-colors",
      "text-ink-700 hover:bg-surface-overlay hover:text-ink-900",
      "focus-visible:bg-surface-overlay focus-visible:text-ink-900",
      "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      ip() === "start" || ip() === "end" ? "items-start gap-2.5" : "flex-col items-center text-center gap-1.5",
      ip() === "end" && "flex-row-reverse",
      ip() === "bottom" && "flex-col-reverse",
      local.class
    )}
    {...others}
  >
			<Show6 when={local.icon}>
				<span class={cn(
    "flex shrink-0 items-center justify-center text-ink-500",
    ip() === "start" || ip() === "end" ? "mt-0.5 h-5 w-5" : "h-5 w-5"
  )}>
					{local.icon}
				</span>
			</Show6>
			<div class={cn("min-w-0", (ip() === "start" || ip() === "end") && "flex-1")}>
				<div class="font-medium text-ink-900">{local.children}</div>
				<Show6 when={local.description}>
					<div class="mt-0.5 text-xs text-ink-500 leading-relaxed">{local.description}</div>
				</Show6>
			</div>
		</Menubar.Item>;
}
function MenuBarLabel(props) {
  return <div class={cn("px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-ink-400", props.class)}>
			{props.children}
		</div>;
}
function MenuBarDivider(props) {
  return <div role="separator" aria-orientation="horizontal" class={cn("-mx-2 my-1 h-px bg-surface-border", props.class)} />;
}
function MenuBarLink(props) {
  const v = () => props.variant ?? "default";
  const ip = () => props.iconPosition ?? "start";
  return <a
    href={props.disabled ? void 0 : props.href}
    aria-disabled={props.disabled ? "true" : void 0}
    tabIndex={props.disabled ? -1 : void 0}
    onClick={props.disabled ? (e) => e.preventDefault() : void 0}
    class={cn(
      "relative flex select-none text-sm outline-none transition-colors",
      ip() === "start" || ip() === "end" ? "items-start gap-2.5" : "flex-col items-center text-center gap-1.5",
      ip() === "end" && "flex-row-reverse",
      ip() === "bottom" && "flex-col-reverse",
      v() === "default" && [
        "rounded-lg px-3 py-2",
        props.active ? "bg-primary-50 text-primary-700" : "text-ink-700 hover:bg-surface-overlay hover:text-ink-900"
      ],
      v() === "underline" && [
        "rounded-lg px-3 py-2",
        props.active ? "text-primary-700 underline underline-offset-2" : "text-ink-700 hover:text-ink-900 hover:underline hover:underline-offset-2"
      ],
      v() === "ghost" && [
        "rounded-lg px-3 py-2",
        props.active ? "text-primary-700" : "text-ink-500 hover:text-ink-900"
      ],
      props.class
    )}
  >
			<Show6 when={props.icon}>
				<span class={cn(
    "flex shrink-0 items-center justify-center",
    ip() === "start" || ip() === "end" ? "mt-0.5 h-5 w-5" : "h-5 w-5",
    props.active ? "text-primary-500" : "text-ink-500"
  )}>
					{props.icon}
				</span>
			</Show6>
			<div class={cn("min-w-0", (ip() === "start" || ip() === "end") && "flex-1")}>
				<div class={cn("font-medium", props.active ? "text-primary-700" : "text-ink-900")}>
					{props.children}
				</div>
				<Show6 when={props.description}>
					<div class="mt-0.5 text-xs text-ink-500 leading-relaxed">{props.description}</div>
				</Show6>
			</div>
		</a>;
}
function MenuBarRoot(props) {
  const [local, others] = splitProps10(props, ["class", "children", "justify"]);
  onMount3(injectMenuBarStyles);
  return <Menubar
    class={cn(
      "flex h-full items-center gap-1",
      local.justify === "center" && "justify-center",
      local.justify === "end" && "justify-end",
      local.class
    )}
    {...others}
  >
			{local.children}
		</Menubar>;
}
function MenuBarMenu(props) {
  return <Menubar.Menu {...props} />;
}
function MenuBarNavLink(props) {
  const v = () => props.variant ?? "default";
  return <a
    href={props.disabled ? void 0 : props.href}
    aria-disabled={props.disabled ? "true" : void 0}
    tabIndex={props.disabled ? -1 : void 0}
    onClick={props.disabled ? (e) => e.preventDefault() : void 0}
    class={cn(
      "group relative inline-flex h-full items-center text-sm font-medium text-ink-700 transition-colors",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50",
      v() === "default" && "h-9 rounded-md px-3 py-2 hover:bg-surface-overlay hover:text-ink-900",
      v() === "underline" && "rounded-none px-4 hover:text-primary-600",
      v() === "ghost" && "h-9 rounded-md px-3 py-2 hover:text-primary-600",
      props.class
    )}
  >
			{props.children}
			<Show6 when={v() === "underline"}>
				<span
    aria-hidden="true"
    class="absolute inset-x-0 bottom-0 h-[2px] origin-center scale-x-0 bg-primary-500 transition-transform duration-200 group-hover:scale-x-100"
  />
			</Show6>
		</a>;
}
var MenuBar = Object.assign(MenuBarRoot, {
  Menu: MenuBarMenu,
  Trigger: MenuBarTrigger,
  Content: MenuBarContent,
  Item: MenuBarItem,
  NavLink: MenuBarNavLink,
  Label: MenuBarLabel,
  Divider: MenuBarDivider,
  Link: MenuBarLink
});

// src/components/navigation/MegaMenu.tsx
import { Show as Show8, splitProps as splitProps12, onMount as onMount4, createContext as createContext3, useContext as useContext3 } from "solid-js";
import { Dynamic } from "solid-js/web";

// node_modules/@kobalte/core/dist/chunk/B2CSS4CB.js
import { createSignal as createSignal5, createEffect as createEffect6, onCleanup as onCleanup6 } from "solid-js";
function createSize(ref) {
  const [height, setHeight] = createSignal5(0);
  const [width, setWidth] = createSignal5(0);
  createEffect6(() => {
    const element = ref();
    if (!element)
      return;
    syncSize(element);
    const observer = new ResizeObserver(resizeObserverCallback);
    observer.observe(element);
    onCleanup6(() => {
      observer.disconnect();
    });
  });
  const resizeObserverCallback = (entries) => {
    for (const entry of entries) {
      if (entry.target !== ref())
        continue;
      syncSize(entry.target);
    }
  };
  const syncSize = (element) => {
    setWidth(element.offsetWidth);
    setHeight(element.offsetHeight);
  };
  return {
    width,
    height
  };
}

// node_modules/@kobalte/core/dist/navigation-menu/index.js
import { createComponent as createComponent4, mergeProps as mergeProps4, insert, memo as memo2, template } from "solid-js/web";
import { splitProps as splitProps11, createSignal as createSignal6, createEffect as createEffect7, on as on3, batch, createUniqueId as createUniqueId4, Show as Show7, createMemo as createMemo4 } from "solid-js";
function NavigationMenuArrow(props) {
  let ref;
  const menubarContext = useMenubarContext();
  const mergedProps = mergeDefaultProps({
    size: 15
  }, props);
  const [local, others] = splitProps11(mergedProps, ["ref"]);
  const [offset, setOffset] = createSignal6(0);
  const horizontal = () => menubarContext.orientation() === "horizontal";
  createEffect7(on3(menubarContext.value, (value) => {
    setTimeout(() => {
      if (!value || value.includes("link-trigger-"))
        return;
      const triggerRef = document.querySelector(`[data-kb-menu-value-trigger="${value}"]`);
      if (!triggerRef || !ref)
        return;
      const middle = triggerRef.getBoundingClientRect()[horizontal() ? "x" : "y"] + triggerRef.getBoundingClientRect()[horizontal() ? "width" : "height"] / 2;
      const computed = window.getComputedStyle(ref);
      const initalArrowPos = ref.getBoundingClientRect()[horizontal() ? "x" : "y"] + ref.getBoundingClientRect()[horizontal() ? "width" : "height"] / 2 - Number.parseFloat(computed.transform.split(",")[horizontal() ? 4 : 5]);
      setOffset(middle - initalArrowPos);
    });
  }));
  return createComponent4(PopperArrow, mergeProps4({
    ref(r$) {
      const _ref$ = mergeRefs((el) => ref = el, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get style() {
      return {
        transform: `translate${horizontal() ? "X" : "Y"}(${offset()}px)`,
        color: "red"
      };
    }
  }, others));
}
function NavigationMenuContent(props) {
  const context = useNavigationMenuContext();
  const menubarContext = useMenubarContext();
  const menuRootContext = useMenuRootContext();
  const [motion, setMotion] = createSignal6();
  const [local, others] = splitProps11(props, ["onPointerEnter", "onPointerLeave"]);
  const onPointerEnter = (e) => {
    callHandler(e, local.onPointerEnter);
    context.cancelLeaveTimer();
  };
  const onPointerLeave = (e) => {
    callHandler(e, local.onPointerLeave);
    context.startLeaveTimer();
  };
  createEffect7(on3(menubarContext.value, (contextValue) => {
    batch(() => {
      if (!contextValue || contextValue.includes("link-trigger-")) {
        context.setPreviousMenu(void 0);
        return;
      }
      if (contextValue === menuRootContext.value()) {
        if (context.previousMenu() != null) {
          const menus2 = [...menubarContext.menus()];
          const prevIndex2 = menus2.indexOf(context.previousMenu());
          const nextIndex2 = menus2.indexOf(contextValue);
          if (prevIndex2 < nextIndex2)
            setMotion("from-end");
          else
            setMotion("from-start");
        } else {
          setMotion(void 0);
        }
        context.setPreviousMenu(contextValue);
        return;
      }
      const menus = [...menubarContext.menus()];
      const prevIndex = menus.indexOf(context.previousMenu());
      const nextIndex = menus.indexOf(contextValue);
      if (prevIndex > nextIndex)
        setMotion("to-end");
      else
        setMotion("to-start");
    });
  }));
  return createComponent4(MenuContent, mergeProps4({
    as: "ul",
    onPointerEnter,
    onPointerLeave,
    onInteractOutside: () => {
      context.setAutoFocusMenu(false);
    },
    get ["data-motion"]() {
      return motion();
    }
  }, others));
}
var _tmpl$ = /* @__PURE__ */ template(`<li role="presentation">`);
function NavigationMenuItem(props) {
  return (() => {
    const _el$ = _tmpl$();
    insert(_el$, createComponent4(MenuItem, mergeProps4({
      as: "a"
    }, props)));
    return _el$;
  })();
}
function NavigationMenuMenu(props) {
  const menubarContext = useMenubarContext();
  const context = useNavigationMenuContext();
  const [local, others] = splitProps11(props, ["value"]);
  const uniqueid = createUniqueId4();
  const defaultId = menubarContext.generateId(`navigation-menu-menu-${uniqueid}`);
  const mergedPropsWithId = mergeDefaultProps({
    id: defaultId
  }, others);
  const value = () => local.value ?? uniqueid;
  const [forceMount, setForceMount] = createSignal6(false);
  const animationEnd = () => {
    if (menubarContext.value() !== value()) {
      setForceMount(false);
    }
    context.viewportRef()?.removeEventListener("animationend", animationEnd);
    context.viewportRef()?.removeEventListener("animationcancel", animationEnd);
  };
  createEffect7(on3(menubarContext.value, (contextValue) => {
    if (contextValue === value()) {
      setForceMount(true);
    } else {
      const viewportRef = context.viewportRef();
      if (!viewportRef || ["", "none"].includes(window.getComputedStyle(viewportRef).animationName)) {
        setForceMount(false);
        return;
      }
      viewportRef.addEventListener("animationend", animationEnd);
    }
  }));
  return createComponent4(MenubarMenu, mergeProps4({
    get forceMount() {
      return forceMount();
    },
    get value() {
      return value();
    }
  }, mergedPropsWithId));
}
function NavigationMenuPortal(props) {
  const context = useNavigationMenuContext();
  const menuContext = useMenuContext();
  const [local, others] = splitProps11(props, ["ref"]);
  return createComponent4(Show7, {
    get when() {
      return context.viewportPresent();
    },
    get children() {
      return createComponent4(MenuPortal, mergeProps4({
        ref(r$) {
          const _ref$ = mergeRefs((ref) => {
            if (ref)
              ref.setAttribute("role", "presentation");
          }, local.ref);
          typeof _ref$ === "function" && _ref$(r$);
        },
        get mount() {
          return memo2(() => menuContext.parentMenuContext() == null)() ? context.viewportRef() : void 0;
        }
      }, others));
    }
  });
}
var _tmpl$2 = /* @__PURE__ */ template(`<nav>`);
function NavigationMenuRoot(props) {
  const mergedProps = mergeDefaultProps({
    delayDuration: 200,
    skipDelayDuration: 300
  }, props);
  const [local, popperProps, others] = splitProps11(mergedProps, ["ref", "delayDuration", "skipDelayDuration", "autoFocusMenu", "onAutoFocusMenuChange", "defaultValue", "value", "onValueChange", "forceMount"], ["getAnchorRect", "placement", "gutter", "shift", "flip", "slide", "overlap", "sameWidth", "fitViewport", "hideWhenDetached", "detachedPadding", "arrowPadding", "overflowPadding"]);
  const [value, setValue] = createControllableSignal({
    value: () => local.value,
    defaultValue: () => local.defaultValue,
    onChange: (value2) => local.onValueChange?.(value2)
  });
  const [autoFocusMenu, setAutoFocusMenu] = createControllableSignal({
    value: () => local.autoFocusMenu,
    defaultValue: () => false,
    onChange: local.onAutoFocusMenuChange
  });
  const [viewportRef, setViewportRef] = createSignal6();
  const [rootRef, setRootRef] = createSignal6();
  const [currentPlacement, setCurrentPlacement] = createSignal6(popperProps.placement ?? others.orientation === "vertical" ? "right" : "bottom");
  createEffect7(() => {
    setCurrentPlacement(others.orientation === "vertical" ? "right" : "bottom");
  });
  let timeoutId;
  const [previousMenu, setPreviousMenu] = createSignal6();
  const [show, setShow] = createSignal6(false);
  const [expanded, setExpanded] = createSignal6(false);
  createEffect7(() => {
    if (value() && !value().includes("link-trigger-") && autoFocusMenu()) {
      batch(() => {
        setExpanded(true);
        setShow(true);
      });
    } else {
      setExpanded(false);
      setShow(false);
    }
  });
  const dataset = createMemo4(() => ({
    "data-expanded": expanded() ? "" : void 0,
    "data-closed": !expanded() ? "" : void 0
  }));
  const {
    present: viewportPresent
  } = index_default({
    show: () => local.forceMount || show() || expanded(),
    element: () => viewportRef() ?? null
  });
  createEffect7(() => {
    if (!viewportPresent()) {
      context.setPreviousMenu(void 0);
    }
  });
  const context = {
    dataset,
    delayDuration: () => local.delayDuration,
    skipDelayDuration: () => local.skipDelayDuration,
    autoFocusMenu,
    setAutoFocusMenu,
    startLeaveTimer: () => {
      timeoutId = window.setTimeout(() => {
        context.setAutoFocusMenu(false);
        setValue(void 0);
      }, context.skipDelayDuration());
    },
    cancelLeaveTimer: () => {
      if (timeoutId)
        clearTimeout(timeoutId);
    },
    rootRef,
    setRootRef,
    viewportRef,
    setViewportRef,
    viewportPresent,
    currentPlacement,
    previousMenu,
    setPreviousMenu
  };
  return createComponent4(NavigationMenuContext.Provider, {
    value: context,
    get children() {
      return createComponent4(Popper, mergeProps4({
        anchorRef: rootRef,
        contentRef: viewportRef,
        get placement() {
          return currentPlacement();
        },
        onCurrentPlacementChange: setCurrentPlacement
      }, popperProps, {
        get children() {
          const _el$ = _tmpl$2();
          insert(_el$, createComponent4(MenubarRoot, mergeProps4({
            as: "ul",
            ref(r$) {
              const _ref$ = mergeRefs(context.setRootRef, local.ref);
              typeof _ref$ === "function" && _ref$(r$);
            },
            get value() {
              return value() ?? null;
            },
            onValueChange: setValue,
            get autoFocusMenu() {
              return autoFocusMenu();
            },
            onAutoFocusMenuChange: setAutoFocusMenu
          }, others)));
          return _el$;
        }
      }));
    }
  });
}
var _tmpl$3 = /* @__PURE__ */ template(`<li role="presentation">`);
function NavigationMenuTrigger(props) {
  const context = useNavigationMenuContext();
  const menuContext = useOptionalMenuContext();
  const [local, others] = splitProps11(props, ["onPointerEnter", "onPointerLeave", "onClick"]);
  let timeoutId;
  const onClick = (e) => {
    callHandler(e, local.onClick);
    if (timeoutId)
      clearTimeout(timeoutId);
  };
  const onPointerEnter = (e) => {
    callHandler(e, local.onPointerEnter);
    if (e.pointerType === "touch")
      return;
    context.cancelLeaveTimer();
    if (context.dataset()["data-expanded"] === "")
      return;
    timeoutId = window.setTimeout(() => {
      menuContext?.triggerRef()?.focus();
      setTimeout(() => {
        context.setAutoFocusMenu(true);
      });
    }, context.delayDuration());
  };
  const onPointerLeave = (e) => {
    callHandler(e, local.onPointerLeave);
    if (e.pointerType === "touch")
      return;
    context.startLeaveTimer();
    if (timeoutId)
      clearTimeout(timeoutId);
  };
  return (() => {
    const _el$ = _tmpl$3();
    insert(_el$, createComponent4(MenubarTrigger, mergeProps4({
      onClick,
      onPointerEnter,
      onPointerLeave
    }, others)));
    return _el$;
  })();
}
function NavigationMenuViewport(props) {
  const context = useNavigationMenuContext();
  const menubarContext = useMenubarContext();
  const [ref, setRef] = createSignal6();
  const [local, others] = splitProps11(props, ["ref", "style", "onEscapeKeyDown"]);
  const close = () => {
    menubarContext.setAutoFocusMenu(false);
    menubarContext.closeMenu();
  };
  const onEscapeKeyDown = (e) => {
    close();
  };
  const size = createSize(ref);
  createEffect7(on3(() => menubarContext.value() ? menubarContext.menuRefMap().get(menubarContext.value()) : void 0, (menu) => {
    if (menu === void 0 || menu[0] === void 0)
      return;
    setRef(menu[0]);
  }));
  const height = createMemo4((prev) => {
    if (ref() === void 0 || !context.viewportPresent())
      return void 0;
    if (size.height() === 0)
      return prev;
    return size.height();
  });
  const width = createMemo4((prev) => {
    if (ref() === void 0 || !context.viewportPresent())
      return void 0;
    if (size.width() === 0)
      return prev;
    return size.width();
  });
  return createComponent4(Show7, {
    get when() {
      return context.viewportPresent();
    },
    get children() {
      return createComponent4(Popper.Positioner, {
        role: "presentation",
        get children() {
          return createComponent4(DismissableLayer, mergeProps4({
            as: "li",
            ref(r$) {
              const _ref$ = mergeRefs(context.setViewportRef, local.ref);
              typeof _ref$ === "function" && _ref$(r$);
            },
            get excludedElements() {
              return [context.rootRef];
            },
            bypassTopMostLayerCheck: true,
            get style() {
              return combineStyle({
                "--kb-menu-content-transform-origin": "var(--kb-popper-content-transform-origin)",
                "--kb-navigation-menu-viewport-height": height() ? `${height()}px` : void 0,
                "--kb-navigation-menu-viewport-width": width() ? `${width()}px` : void 0,
                position: "relative"
              }, local.style);
            },
            get onEscapeKeyDown() {
              return composeEventHandlers([local.onEscapeKeyDown, onEscapeKeyDown]);
            },
            onDismiss: close,
            get ["data-orientation"]() {
              return menubarContext.orientation();
            }
          }, () => context.dataset(), others));
        }
      });
    }
  });
}
var NavigationMenu = Object.assign(NavigationMenuRoot, {
  Arrow: NavigationMenuArrow,
  CheckboxItem: MenuCheckboxItem,
  Content: NavigationMenuContent,
  Group: MenuGroup,
  GroupLabel: MenuGroupLabel,
  Icon: MenuIcon,
  Item: NavigationMenuItem,
  ItemDescription: MenuItemDescription,
  ItemIndicator: MenuItemIndicator,
  ItemLabel: MenuItemLabel,
  Portal: NavigationMenuPortal,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  Menu: NavigationMenuMenu,
  Separator: SeparatorRoot,
  Sub: MenuSub,
  SubContent: MenuSubContent,
  SubTrigger: MenuSubTrigger,
  Trigger: NavigationMenuTrigger,
  Viewport: NavigationMenuViewport
});

// src/components/navigation/MegaMenu.tsx
var VariantContext = createContext3("default");
var InvertedContext = createContext3(false);
function injectMegaMenuStyles() {
  document.getElementById("torchui-mega-menu-styles")?.remove();
  document.getElementById("torchui-mega-menu-styles-v2")?.remove();
  const id = "torchui-mega-menu-styles-v3";
  const el = document.getElementById(id);
  if (el) return;
  const style = document.createElement("style");
  style.id = id;
  document.head.appendChild(style);
  style.textContent = `
		/* No width transition: animating viewport width reflows text every frame and reads as blurry. */
		.torchui-mm-viewport {
			position: relative;
			transform-origin: var(--kb-menu-content-transform-origin);
			pointer-events: none;
			opacity: 0;
			overflow-x: clip;
			overflow-y: visible;
			outline: none;
			transition: opacity 120ms ease;
		}
		.torchui-mm-viewport[data-expanded] {
			pointer-events: auto;
			opacity: 1;
			transform: none;
		}
		.torchui-mm-arrow {
			color: var(--color-surface-raised);
			transition: transform 200ms ease;
		}
		.torchui-mm-content { 
			position: absolute; 
			top: 0; 
			left: 0; 
			z-index: 1; 
			min-width: max-content;
			animation-duration: 80ms;
			animation-timing-function: ease;
			animation-fill-mode: forwards;
			pointer-events: none;
			outline: none;
		}
		.torchui-mm-viewport[data-fullwidth] .torchui-mm-content { width: 100%; min-width: unset; }
		.torchui-mm-viewport[data-fullwidth] { transform-origin: top left; }
		.torchui-mm-content:not([data-expanded]):not([data-motion]) { opacity: 0; pointer-events: none; }
		.torchui-mm-content[data-expanded]              { pointer-events: auto; z-index: 2; transform: none; }
		.torchui-mm-content[data-motion="from-end"]     { animation-name: torchui-mm-from-end;   z-index: 2; }
		.torchui-mm-content[data-motion="from-start"]   { animation-name: torchui-mm-from-start; z-index: 2; }
		.torchui-mm-content[data-motion="to-end"]       { animation-name: torchui-mm-to-end;     z-index: 1; }
		.torchui-mm-content[data-motion="to-start"]     { animation-name: torchui-mm-to-start;   z-index: 1; }
		@keyframes torchui-mm-from-end   { from { opacity: 0; } to { opacity: 1; } }
		@keyframes torchui-mm-from-start { from { opacity: 0; } to { opacity: 1; } }
		@keyframes torchui-mm-to-end     { from { opacity: 1; } to { opacity: 0; } }
		@keyframes torchui-mm-to-start   { from { opacity: 1; } to { opacity: 0; } }
		.torchui-mm-root { display: flex; gap: 0.25rem; position: relative; height: 100%; align-items: stretch; width: 100%; min-width: max-content; }
		.torchui-mm-root > div { height: 100%; }
		.torchui-mm-root > div > li { height: 100%; display: flex; }
		.torchui-mm-root[data-variant="underline"] { align-items: stretch; }
		.torchui-mm-root[data-variant="default"],
		.torchui-mm-root[data-variant="ghost"]     { align-items: center; }
		.torchui-mm-root ul[role="menubar"]        { display: flex; gap: inherit; align-items: inherit; }
		.torchui-mm-root[data-variant="underline"] button[role="menuitem"],
		.torchui-mm-root[data-variant="underline"] a { padding-top: 2px; }
	`;
}
function MegaMenuBar(props) {
  const [local, others] = splitProps12(props, ["class", "children", "variant", "fullWidth", "containerRef", "justify", "inverted"]);
  const variant = () => local.variant ?? "default";
  const isUnderline = () => variant() === "underline";
  let wrapperRef;
  onMount4(() => {
    injectMegaMenuStyles();
  });
  return <div ref={wrapperRef} class={cn(
    "relative flex h-full self-stretch",
    variant() === "underline" ? "items-stretch" : "items-center",
    local.justify === "center" && "justify-center",
    local.justify === "end" && "justify-end",
    local.justify && "w-full",
    local.class
  )}>
			<NavigationMenu
    data-variant={variant()}
    class="torchui-mm-root"
    getAnchorRect={local.fullWidth ? (() => {
      const el = local.containerRef ?? wrapperRef;
      const rect = el.getBoundingClientRect();
      return { x: rect.left, y: rect.bottom, width: rect.width, height: 0 };
    }) : void 0}
    sameWidth={local.fullWidth}
    {...others}
  >
				<VariantContext.Provider value={variant()}>
				<InvertedContext.Provider value={local.inverted ?? false}>
					{local.children}
				</InvertedContext.Provider>
				</VariantContext.Provider>

				{
    /* Viewport anchor */
  }
				<div class="z-[9999] pointer-events-none absolute top-full left-0 flex w-full justify-center">
					<NavigationMenu.Viewport
    data-fullwidth={local.fullWidth ? "" : void 0}
    class={cn(
      "torchui-mm-viewport",
      "relative isolate border border-surface-border bg-surface-raised shadow-lg",
      local.fullWidth ? "mt-0" : isUnderline() ? "mt-0" : "mt-3",
      local.fullWidth ? "w-full rounded-b-xl rounded-t-none h-[var(--kb-navigation-menu-viewport-height)]" : "rounded-xl h-[var(--kb-navigation-menu-viewport-height)] w-[var(--kb-navigation-menu-viewport-width)]"
    )}
  >
						<NavigationMenu.Arrow class="torchui-mm-arrow" />
					</NavigationMenu.Viewport>
				</div>
			</NavigationMenu>
		</div>;
}
function MegaMenuMenu(props) {
  const [local, others] = splitProps12(props, ["class"]);
  const variant = useContext3(VariantContext);
  return <div class={cn(
    "flex items-stretch",
    variant === "underline" && "self-stretch",
    local.class
  )}>
			<NavigationMenu.Menu {...others} />
		</div>;
}
function MegaMenuTrigger(props) {
  const [local, others] = splitProps12(props, ["class", "children", "noChevron", "variant", "icon", "iconPosition"]);
  const icons = useIcons();
  const contextVariant = useContext3(VariantContext);
  const inv = useContext3(InvertedContext);
  const v = () => local.variant ?? contextVariant;
  const ip = () => local.iconPosition ?? "start";
  const isStacked = () => ip() === "top" || ip() === "bottom";
  return <NavigationMenu.Trigger
    class={cn(
      "group relative flex items-center gap-1.5 text-sm font-medium transition-colors",
      inv ? "text-white/65" : "text-ink-700",
      "outline-none",
      v() !== "underline" && (inv ? "data-[focus-visible]:ring-2 data-[focus-visible]:ring-white/40" : "data-[focus-visible]:ring-2 data-[focus-visible]:ring-primary-500/50"),
      v() === "default" && [
        !isStacked() && "h-9",
        "rounded-md px-3 py-2",
        inv ? "hover:bg-white/10 hover:text-white data-[expanded]:bg-white/10 data-[expanded]:text-white" : "hover:bg-surface-overlay hover:text-ink-900 data-[expanded]:bg-surface-overlay data-[expanded]:text-ink-900"
      ],
      v() === "underline" && [
        "h-full rounded-none px-3",
        isStacked() && "py-2",
        "border-b-2 border-transparent",
        inv ? "hover:border-white/60 hover:text-white data-[expanded]:border-white/60 data-[expanded]:text-white" : "hover:border-primary-500 hover:text-primary-600 data-[expanded]:border-primary-500 data-[expanded]:text-primary-600"
      ],
      v() === "ghost" && [
        !isStacked() && "h-9",
        "rounded-md px-3 py-2",
        inv ? "hover:text-white data-[expanded]:text-white" : "hover:text-primary-600 data-[expanded]:text-primary-600"
      ],
      local.class
    )}
    {...others}
  >
			{
    /* top/bottom: icon+label stacked in a flex-col block, chevron to the right */
  }
			<Show8 when={isStacked()}>
				<span class="flex flex-col items-center gap-1 translate-y-1">
					<Show8 when={local.icon && ip() === "top"}>
						<span class="flex h-4 w-4 shrink-0 items-center justify-center [&>svg]:h-full [&>svg]:w-full">{local.icon}</span>
					</Show8>
					<span class="text-xs leading-none">{local.children}</span>
					<Show8 when={local.icon && ip() === "bottom"}>
						<span class="flex h-4 w-4 shrink-0 items-center justify-center [&>svg]:h-full [&>svg]:w-full">{local.icon}</span>
					</Show8>
				</span>
			</Show8>
			{
    /* start/end: normal inline layout */
  }
			<Show8 when={!isStacked()}>
				<Show8 when={local.icon && ip() === "start"}>
					<span class="flex h-4 w-4 shrink-0 items-center justify-center [&>svg]:h-full [&>svg]:w-full">{local.icon}</span>
				</Show8>
				<span>{local.children}</span>
				<Show8 when={local.icon && ip() === "end"}>
					<span class="flex h-4 w-4 shrink-0 items-center justify-center [&>svg]:h-full [&>svg]:w-full">{local.icon}</span>
				</Show8>
			</Show8>
			<Show8 when={!local.noChevron && !isStacked()}>
				{icons.chevronDown({
    class: cn(
      "relative h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-data-[expanded]:rotate-180",
      inv ? "text-white/40 group-hover:text-white/60" : "text-ink-400"
    ),
    "aria-hidden": "true"
  })}
			</Show8>
		</NavigationMenu.Trigger>;
}
function MegaMenuContent(props) {
  const [local, others] = splitProps12(props, ["class", "children"]);
  return <NavigationMenu.Portal>
			{
    /* `as="div"`: default Kobalte NavigationMenu.Content is `ul`; our panel is divs + buttons. Invalid
       `ul > div` makes browsers insert implied list boxes, so each extra row looks progressively indented. */
  }
			<NavigationMenu.Content
    as="div"
    class={cn("torchui-mm-content", local.class)}
    {...others}
  >
				{local.children}
			</NavigationMenu.Content>
		</NavigationMenu.Portal>;
}
function MegaMenuPanel(props) {
  const cols = () => props.columns ?? 3;
  const gridClass = () => ({ 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-4" })[cols()] ?? "grid-cols-3";
  return props.fullWidth ? <div class={cn("w-full px-6 py-5", props.class)}>
			<div class={cn("mx-auto grid gap-x-8 gap-y-2", gridClass())} style={{ "max-width": props.maxWidth ?? "1280px" }}>
				{props.children}
			</div>
		</div> : <div class={cn("grid gap-x-6 gap-y-2 p-5", gridClass(), props.class)}>
			{props.children}
		</div>;
}
function MegaMenuColumn(props) {
  return <div class={cn("flex flex-col gap-1", props.class)}>
			{props.children}
		</div>;
}
function MegaMenuSection(props) {
  return <div class={cn("flex flex-col gap-1", props.class)}>
			<div class="px-3 text-[11px] font-semibold uppercase tracking-widest text-ink-400">
				{props.label}
			</div>
			<div class="flex flex-col gap-1">
				{props.children}
			</div>
		</div>;
}
function MegaMenuItem(props) {
  return <Dynamic
    component={props.href && !props.disabled ? "a" : "button"}
    href={props.href && !props.disabled ? props.href : void 0}
    type={props.href && !props.disabled ? void 0 : "button"}
    tabIndex={props.disabled ? -1 : void 0}
    onClick={(e) => {
      if (props.disabled) {
        e.preventDefault();
        return;
      }
      props.onClick?.();
    }}
    aria-disabled={props.disabled ? "true" : void 0}
    class={cn(
      "group flex w-full min-w-0 items-start gap-3 rounded-lg px-3 py-1.5 text-left text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-primary-500/50",
      props.active ? "bg-primary-50" : "hover:bg-surface-overlay",
      props.disabled && "pointer-events-none opacity-40",
      props.class
    )}
  >
			<Show8 when={props.icon}>
				<span class={cn(
    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors [&>svg]:h-4 [&>svg]:w-4",
    props.active ? "bg-primary-100 text-primary-600" : "bg-surface-overlay text-ink-500 group-hover:bg-surface-dim group-hover:text-ink-700"
  )}>
					{props.icon}
				</span>
			</Show8>
			<div class="min-w-0 flex-1">
				<div class="flex items-center gap-2">
					<span class={cn("font-medium leading-none", props.active ? "text-primary-700" : "text-ink-900")}>
						{props.label}
					</span>
					<Show8 when={props.badge}>
						<span class="rounded-full bg-primary-100 px-1.5 py-0.5 text-[10px] font-semibold text-primary-700">
							{props.badge}
						</span>
					</Show8>
				</div>
				<Show8 when={props.description}>
					<div class="mt-0.5 text-xs leading-relaxed text-ink-500">{props.description}</div>
				</Show8>
			</div>
		</Dynamic>;
}
function MegaMenuFeatured(props) {
  const icons = useIcons();
  return <Dynamic
    component={props.href ? "a" : "div"}
    href={props.href}
    class={cn(
      "group relative flex h-full flex-col justify-between overflow-hidden rounded-xl p-5 outline-none transition-opacity hover:opacity-90",
      "focus-visible:ring-2 focus-visible:ring-white/70",
      props.backgroundClass ?? "bg-gradient-to-br from-primary-500 to-primary-600",
      props.class
    )}
  >
			<Show8 when={props.image}>
				<div class="pointer-events-none absolute inset-0 opacity-20">{props.image}</div>
			</Show8>
			<div class="relative">
				<p class="text-sm font-semibold text-white">{props.title}</p>
				<Show8 when={props.description}>
					<p class="mt-1 text-xs text-white/70 leading-relaxed" style={{ "max-width": "160px" }}>{props.description}</p>
				</Show8>
			</div>
			<div class="relative mt-4 flex items-center gap-1 text-xs font-semibold text-white">
				{props.cta ?? "Learn more"}
				{icons.chevronRight({ class: "h-3 w-3 transition-transform group-hover:translate-x-0.5", "aria-hidden": "true" })}
			</div>
		</Dynamic>;
}
function MegaMenuDivider(props) {
  return <div role="separator" aria-orientation="horizontal" class={cn("my-2 h-px bg-surface-border", props.class)} />;
}
function MegaMenuFooter(props) {
  return <div class={cn("border-t border-surface-border", props.fullWidth ? "px-6 py-3" : "px-5 py-3", props.class)}>
			<div
    class="flex items-center gap-2"
    style={props.fullWidth ? { "max-width": props.maxWidth ?? "1280px", margin: "0 auto" } : {}}
  >
				{props.children}
			</div>
		</div>;
}
function MegaMenuFooterLink(props) {
  return <Dynamic
    component={props.href ? "a" : "button"}
    href={props.href}
    type={props.href ? void 0 : "button"}
    onClick={props.onClick}
    class={cn(
      "text-xs font-medium text-ink-500 hover:text-primary-600 transition-colors",
      "outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50",
      props.class
    )}
  >
			{props.children}
		</Dynamic>;
}
function MegaMenuBarLink(props) {
  const contextVariant = useContext3(VariantContext);
  const v = () => props.variant ?? contextVariant;
  return <div class={cn("flex items-stretch", v() === "underline" && "h-full")}>
			<a
    href={props.href}
    class={cn(
      "flex items-center text-sm font-medium text-ink-700 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50",
      v() === "default" && "h-9 rounded-md px-3 py-2 hover:bg-surface-overlay hover:text-ink-900",
      v() === "underline" && [
        "h-full rounded-none px-3",
        "border-b-2 border-transparent",
        "hover:border-primary-500 hover:text-primary-600"
      ],
      v() === "ghost" && "h-9 rounded-md px-3 py-2 hover:text-primary-600",
      props.class
    )}
  >
				{props.children}
			</a>
		</div>;
}
var MegaMenu = Object.assign(MegaMenuBar, {
  Menu: MegaMenuMenu,
  Trigger: MegaMenuTrigger,
  Content: MegaMenuContent,
  Panel: MegaMenuPanel,
  Column: MegaMenuColumn,
  Section: MegaMenuSection,
  Item: MegaMenuItem,
  Featured: MegaMenuFeatured,
  Divider: MegaMenuDivider,
  Footer: MegaMenuFooter,
  FooterLink: MegaMenuFooterLink,
  BarLink: MegaMenuBarLink
});

export {
  Breadcrumbs2 as Breadcrumbs,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenu2 as DropdownMenu,
  Pagination,
  Tabs,
  Tabs2,
  TabsList2 as TabsList,
  TabsTrigger2 as TabsTrigger,
  TabsContent2 as TabsContent,
  ViewSwitcher,
  Sidebar,
  MenuBarTrigger,
  MenuBarContent,
  MenuBarItem,
  MenuBarLabel,
  MenuBarDivider,
  MenuBarLink,
  MenuBarMenu,
  MenuBarNavLink,
  MenuBar,
  MegaMenuBar,
  MegaMenuMenu,
  MegaMenuTrigger,
  MegaMenuContent,
  MegaMenuPanel,
  MegaMenuColumn,
  MegaMenuSection,
  MegaMenuItem,
  MegaMenuFeatured,
  MegaMenuDivider,
  MegaMenuFooter,
  MegaMenuFooterLink,
  MegaMenuBarLink,
  MegaMenu
};
