import * as React from "react";
import { cn } from "@/lib/utils";

/** The storefront keeps its established classes and native semantics. */
export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea data-slot="textarea" className={cn(className)} {...props} />;
}
