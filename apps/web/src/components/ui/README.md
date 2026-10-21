# Storefront UI source

The app uses the local, editable shadcn/ui source pattern (`components.json`, React 19 props, `data-slot`, `cn`, CVA variants, and Radix Slot). Button is adapted from the [official Radix Button registry source](https://ui.shadcn.com/r/styles/new-york-v4/button.json).

`storefront` is the default Button variant and size. It preserves each existing class without adding dimensions, resets, focus overrides, or wrapper elements. Input, Textarea, NativeSelect, and Label preserve the same native element semantics and forward all props, including React 19 refs. All storefront buttons and form controls now use these shared components. Native selects and radio inputs intentionally remain native so keyboard behavior and appearance are preserved.

Tailwind classes for new component variants use the same `@theme` palette as the active storefront stylesheet. Existing controls inherit the tokenized storefront rules. Preflight remains disabled.
