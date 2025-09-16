// pages/LoginAPI.ts
import { BaseAPI } from "../pages//BaseApi";  

export class LoginAPI extends BaseAPI {
  async loginUser(email: string, password: string): Promise<string> {
    const payload = {
      email,
      password,
      device_token: "device_token",
    };

    const response = await this.post("/accounts/login", payload);

    if (response.status !== 200) {
      throw new Error(`Login failed with status ${response.status}`);
    }

    // Assuming your API responds like { token: "abc123" }
    return response.body.token;
  }
}
