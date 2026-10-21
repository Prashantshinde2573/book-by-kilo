import * as React from "react";
import { cn } from "@/lib/utils";

/** The storefront keeps its established classes and native semantics. */
export function Label({ className, ...props }: React.ComponentProps<"label">) {
  return <label data-slot="label" className={cn(className)} {...props} />;
}
