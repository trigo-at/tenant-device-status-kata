type DomainErrorName = "DomainError" | "ForbiddenError" | "NotFoundError" | "DataValidationError";

type NamedDomainError<TName extends DomainErrorName> = Error & {
  name: TName;
  cause?: unknown;
};

export type DomainError = NamedDomainError<DomainErrorName>;
export type ForbiddenError = NamedDomainError<"ForbiddenError">;
export type NotFoundError = NamedDomainError<"NotFoundError">;
export type DataValidationError = NamedDomainError<"DataValidationError">;

const createNamedDomainError = <TName extends DomainErrorName>(
  name: TName,
  message: string,
  cause?: unknown
): NamedDomainError<TName> => {
  const error = new Error(message) as NamedDomainError<TName>;
  error.name = name;

  if (cause !== undefined) {
    error.cause = cause;
  }

  return error;
};

export const createDomainError = (message: string, cause?: unknown): DomainError =>
  createNamedDomainError("DomainError", message, cause);

export const createForbiddenError = (message: string, cause?: unknown): ForbiddenError =>
  createNamedDomainError("ForbiddenError", message, cause);

export const createNotFoundError = (message: string, cause?: unknown): NotFoundError =>
  createNamedDomainError("NotFoundError", message, cause);

export const createDataValidationError = (message: string, cause?: unknown): DataValidationError =>
  createNamedDomainError("DataValidationError", message, cause);
