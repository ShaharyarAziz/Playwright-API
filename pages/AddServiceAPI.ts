// pages/AddServiceAPI.ts
import { BaseAPI } from "./BaseApi";

export class AddServiceAPI extends BaseAPI {
    async addServiceUser(token: string) {

        const payload = {
            name: "Test Service",
            description: "Service created via automation",
            price: 1000,
            duration: "2 hours",
            group_id: "63ff47f321501f093ca964a1"
        };
        return this.post("/pro/service", payload, token);
    }
}
