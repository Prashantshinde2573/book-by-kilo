import * as React from "react";
import { cn } from "@/lib/utils";

/** The storefront keeps its established classes and native semantics. */
export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input data-slot="input" className={cn(className)} {...props} />;
}
