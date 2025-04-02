export type ActionError = { error: string };
export type ServerActionResponse<T = {}> = ActionError | undefined | T;

export function isActionError(error: any): error is ActionError {
  return (
    typeof error === "object" &&
    error !== null &&
    "error" in error &&
    typeof error.error === "string" &&
    error.error.trim().length > 0
  );
}
