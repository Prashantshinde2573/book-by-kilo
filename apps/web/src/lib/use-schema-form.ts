"use client";
import { useForm, useWatch, type DefaultValues, type FieldValues, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import type { SetStateAction } from "react";

/** Adapts the existing controlled inputs to RHF without changing their markup. */
export function useSchemaForm<T extends FieldValues>(schema: z.ZodType<T, T>, defaults: T) {
  const methods = useForm<T>({ defaultValues: defaults as DefaultValues<T>, resolver: zodResolver(schema) as Resolver<T> });
  const form = useWatch({ control: methods.control }) as T;
  const setForm = (update: SetStateAction<T>) => {
    const next = typeof update === "function" ? update(methods.getValues()) : update;
    for (const [key, value] of Object.entries(next)) {
      methods.setValue(key as import("react-hook-form").Path<T>, value, { shouldDirty: true });
    }
  };
  return { form, setForm, methods };
}
