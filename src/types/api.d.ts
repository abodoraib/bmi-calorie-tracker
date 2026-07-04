/* API Client Interfaces */

import { AxiosInstance } from 'axios';

export interface ApiClient {
  get: AxiosInstance['get'];
  post: AxiosInstance['post'];
  put: AxiosInstance['put'];
  delete: AxiosInstance['delete'];
  interceptors: {
    request: AxiosInstance['interceptors']['request'];
    response: AxiosInstance['interceptors']['response'];
  };
}

export interface ApiError {
  response?: {
    data?: {
      error?: string;
      message?: string;
    };
  };
  message?: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}
