type SupabaseLikeError = {
  code?: string;
  message?: string;
} | null | undefined;

export function isMissingColumnError(error: SupabaseLikeError, columnName: string) {
  const message = error?.message?.toLowerCase() ?? "";

  return (
    error?.code === "42703" ||
    error?.code === "PGRST204" ||
    (message.includes(columnName.toLowerCase()) &&
      (message.includes("schema cache") || message.includes("does not exist")))
  );
}
