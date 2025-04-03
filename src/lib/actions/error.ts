export type ActionError = { error: string };
export type ServerActionResponse<T = object> = ActionError | undefined | T;

export function isActionError(error: unknown): error is ActionError {
  return (
    typeof error === "object" &&
    error !== null &&
    "error" in error &&
    typeof error.error === "string" &&
    error.error.trim().length > 0
  );
}
