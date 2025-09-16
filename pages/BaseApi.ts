// pages/BaseAPI.ts
import { APIRequestContext } from "@playwright/test";
import { url } from "../URL/url";

export class BaseAPI {
  readonly request: APIRequestContext;
  readonly baseUrl: string;

  constructor(request: APIRequestContext) {
    this.request = request;
    this.baseUrl = url;
  }

  async post(endpoint: string, payload: object, token?: string) {
    const response = await this.request.post(`${this.baseUrl}${endpoint}`, {
      data: payload,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    const status = response.status();
    const contentType = response.headers()["content-type"] || "";
    const body = contentType.includes("application/json")
      ? await response.json()
      : await response.text();

    return { status, body };
  }

  async get(endpoint: string, token?: string) {
    const response = await this.request.get(`${this.baseUrl}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    const status = response.status();
    const contentType = response.headers()["content-type"] || "";
    const body = contentType.includes("application/json")
      ? await response.json()
      : await response.text();

    return { status, body };
  }
}
