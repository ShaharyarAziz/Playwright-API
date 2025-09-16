// pages/LoginAPI.ts
import { BaseAPI } from "./BaseApi";

export class LoginAPI extends BaseAPI {
  async loginUser(email: string, password: string): Promise<{ status: number; body: any }> {
    const payload = { email, password, device_token: "device_token" };
    return this.post("/accounts/login", payload); // returns { status, body }
  }
}
