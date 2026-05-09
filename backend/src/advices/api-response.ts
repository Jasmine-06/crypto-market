export interface ApiResponse<T> {
  success: true;
  message?: string;
  data: T;
  timestamp: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  error?: any;
  stack?: string;
  timestamp: string;
}

export class ResponseAdvice {
  static success<T>(data: T, message?: string): ApiResponse<T> {
    return {
      success: true,
      message,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  static error(message: string, error?: any, stack?: string): ApiErrorResponse {
    return {
      success: false,
      message,
      error,
      stack: process.env.NODE_ENV === "development" ? stack : undefined,
      timestamp: new Date().toISOString(),
    };
  }
}
