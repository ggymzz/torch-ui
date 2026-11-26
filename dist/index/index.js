export { Code, Icon } from '../chunk/Z6YC6Z52.js';
import '../chunk/WVMITX4D.js';
export { AvatarGroup, Badge, Board, Carousel, ColorSwatch, DataTable, EmptyState, Image, KEY, Kbd, KbdShortcut, Persona, StatCard, TABLE_CONTAINER_CLASS, Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow, Tag, Timeline, TreeView, Video } from '../chunk/G4GEXHWJ.js';
export { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuRoot, ContextMenuSeparator, ContextMenuTrigger, HoverCard, HoverCardArrow, HoverCardBody, HoverCardContent, HoverCardFooter, HoverCardHeader, HoverCardPortal, HoverCardRoot, HoverCardSeparator, HoverCardTrigger, SearchPalette } from '../chunk/PVPCSORJ.js';
export { Chart, Sparkline } from '../chunk/S43K6HN3.js';
export { Banner, Loading, PasswordStrengthIndicator, SkeletonCard, SkeletonForm, SkeletonHeading, SkeletonNavBlock, SkeletonSection, SkeletonTable, ToastProvider, isPasswordWeak, useToast, validatePassword } from '../chunk/YGRLZVMU.js';
export { Breadcrumbs, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger, Tabs as KobalteTabs, MegaMenu, MegaMenuBar, MegaMenuBarLink, MegaMenuColumn, MegaMenuContent, MegaMenuDivider, MegaMenuFeatured, MegaMenuFooter, MegaMenuFooterLink, MegaMenuItem, MegaMenuMenu, MegaMenuPanel, MegaMenuSection, MegaMenuTrigger, MenuBar, MenuBarContent, MenuBarDivider, MenuBarItem, MenuBarLabel, MenuBarLink, MenuBarMenu, MenuBarNavLink, MenuBarTrigger, Pagination, Sidebar, Tabs2 as Tabs, TabsContent, TabsList, TabsTrigger, ViewSwitcher } from '../chunk/ZSJFXNML.js';
import '../chunk/I4WOG4Z7.js';
import { I18nProvider, useLocale } from '../chunk/XL6HKB6V.js';
export { AccordionContent, AccordionContentStyled, AccordionHeader, AccordionItem, AccordionItemStyled, AccordionRoot, AccordionTrigger, AccordionTriggerStyled, Alert, AlertDialog, Autocomplete, Avatar, BlockQuote, Button, ButtonGroup, Card, Checkbox, CodeBlock, CodeInput, Collapsible, CollapsibleContent, CollapsibleContentStyled, CollapsibleRoot, CollapsibleTrigger, CollapsibleTriggerStyled, ColorPicker, ComponentSizeProvider, Container, Copy, DarkModeToggle, DatePicker, DateRangePicker, Dialog2 as Dialog, Divider, Drawer, FieldPicker, FileUpload, FilterBuilder, Form, FormActions, ComponentSizeProvider as FormSizeProvider, Grid, IconsProvider, Inline, Input, Link, LocaleProvider, MultiSelect, NumberField, PageHeading, Popover, PopoverAnchor, PopoverArrow, PopoverCloseButton, PopoverContent, PopoverContentPrimitive, PopoverPortal, PopoverRoot, PopoverTrigger, Progress, PromptWithAction, RadioGroup, RelativeDateDefaultInput, ReorderableList, Section, Select, Skeleton, Slider, Switch, TablePanel, TextArea, TimePicker, Tooltip, TooltipArrow, TooltipContent, TooltipContentPrimitive, TooltipPortal, TooltipRoot, TooltipTrigger, VerticalWizard, Wizard, WizardStep, WizardStepper, createSortableDrag, defaultIcons, filterGroupToExpression, inputSizeConfig, mergeRefs2 as mergeRefs, newGroup, newRule, resolveLocale, useComponentSize, useCopyToClipboard, useComponentSize as useFormSize, useIcons, useLocaleConfig } from '../chunk/XL6HKB6V.js';
export { cn } from '../chunk/BP5LULVE.js';
import { createComponent } from 'solid-js/web';

function AppI18nProvider(props) {
  return createComponent(I18nProvider, {
    get locale() {
      return props.locale;
    },
    get children() {
      return props.children;
    }
  });
}
function useAppLocale() {
  const {
    locale,
    direction
  } = useLocale();
  return {
    locale,
    direction
  };
}

export { AppI18nProvider, useAppLocale };
