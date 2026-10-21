import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// shadcn/ui Button (Radix Slot + CVA), adapted with a class-preserving storefront variant.
// Source: https://ui.shadcn.com/r/styles/new-york-v4/button.json
const base = "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:ring-[3px] focus-visible:ring-brand/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0";
const buttonVariants = cva("", {
  variants: {
    variant: {
      storefront: "",
      default: `${base} bg-brand text-white hover:bg-brand/90`,
      destructive: `${base} bg-brand-soft text-white hover:bg-brand-soft/90`,
      outline: `${base} border bg-surface text-ink hover:bg-ink/5`,
      secondary: `${base} bg-ink/10 text-ink hover:bg-ink/20`,
      ghost: `${base} hover:bg-ink/5`,
      link: `${base} text-brand underline-offset-4 hover:underline`,
    },
    size: { storefront: "", default: "h-9 px-4 py-2", sm: "h-8 px-3", lg: "h-10 px-6", icon: "size-9" },
  },
  defaultVariants: { variant: "storefront", size: "storefront" },
});
export function Button({ className, variant = "storefront", size = "storefront", asChild = false, ...props }: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp data-slot="button" data-variant={variant} data-size={size} className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}
export { buttonVariants };
