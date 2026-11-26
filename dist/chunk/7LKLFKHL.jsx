import {
  Polymorphic,
  __export,
  createTagName,
  mergeRefs
} from "./IKNH2HXI.jsx";

// node_modules/@kobalte/core/dist/chunk/3QQCO6IA.js
import { createComponent, mergeProps } from "solid-js/web";
import { splitProps } from "solid-js";
var link_exports = {};
__export(link_exports, {
  Link: () => Link,
  Root: () => LinkRoot
});
function LinkRoot(props) {
  let ref;
  const [local, others] = splitProps(props, ["ref", "href", "disabled"]);
  const tagName = createTagName(() => ref, () => "a");
  return createComponent(Polymorphic, mergeProps({
    as: "a",
    ref(r$) {
      const _ref$ = mergeRefs((el) => ref = el, local.ref);
      typeof _ref$ === "function" && _ref$(r$);
    },
    get role() {
      return tagName() !== "a" || local.disabled ? "link" : void 0;
    },
    get tabIndex() {
      return tagName() !== "a" && !local.disabled ? 0 : void 0;
    },
    get href() {
      return !local.disabled ? local.href : void 0;
    },
    get ["aria-disabled"]() {
      return local.disabled ? true : void 0;
    },
    get ["data-disabled"]() {
      return local.disabled ? "" : void 0;
    }
  }, others));
}
var Link = LinkRoot;

export {
  LinkRoot
};
