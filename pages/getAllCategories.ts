// pages/LoginAPI.ts
import { BaseAPI } from "../pages/BaseApi";
export class getAllCategoriesAPI extends BaseAPI {
    async CategoryAPI(token: string) {
        return this.get("/category/all?offset=0&limit=5",token)
    }

}
