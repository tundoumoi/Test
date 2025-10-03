import { toast } from "sonner@2.0.3";

export class ApiError extends Error {
  public status: number;
  public errors?: Record<string, string[]>;

  constructor(message: string, status: number, errors?: Record<string, string[]>) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

export const handleApiError = (error: any, customMessage?: string): void => {
  console.error('API Error:', error);

  if (error instanceof ApiError) {
    if (error.errors) {
      // Handle validation errors
      Object.entries(error.errors).forEach(([field, messages]) => {
        messages.forEach(message => {
          toast.error(`${field}: ${message}`);
        });
      });
    } else {
      toast.error(customMessage || error.message);
    }
  } else if (error.message) {
    toast.error(customMessage || error.message);
  } else {
    toast.error(customMessage || 'An unexpected error occurred');
  }
};

export const handleSuccess = (message: string): void => {
  toast.success(message);
};

export const handleInfo = (message: string): void => {
  toast.info(message);
};

export const handleWarning = (message: string): void => {
  toast.warning(message);
};