import * as React from "react";
import { cn } from "@/lib/utils";

/** The storefront keeps its established classes and native semantics. */
export function NativeSelect({ className, ...props }: React.ComponentProps<"select">) {
  return <select data-slot="native-select" className={cn(className)} {...props} />;
}
