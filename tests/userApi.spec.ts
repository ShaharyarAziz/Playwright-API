import { expect, test } from "@playwright/test";
import { SignupAPI } from "../pages/SignUpApi";
import { LoginAPI } from "../pages/LoginAPI";
import { getAllCategoriesAPI as CategoryAPI } from "../pages/getAllCategories";
import { AddServiceAPI } from "../pages/AddServiceAPI";
import { token } from "../Token/token";


test.describe("User API Testing with POM", () => {
    test.beforeAll(async ({ request }) => {
        const login = new LoginAPI(request);
        const loginResponse = await login.loginUser("testuser2882@gmail.com", "test1234");
        expect(loginResponse.status).toBe(200);
    });

    test("Signup Users Pro", async ({ request }) => {
        const signup = new SignupAPI(request);
        const responseBody = await signup.signupUserpro();
        console.log("Signup API Response:", responseBody);
    });
    test("Signup Users Client", async ({ request }) => {
        const signup = new SignupAPI(request);
        const responseBody = await signup.signupUserclient();
        console.log("Signup API Response:", responseBody);
    });

    test("Login Users", async ({ request }) => {
        const login = new LoginAPI(request);
        const responseBody = await login.loginUser("testuser7001@gmail.com", "test1234");
        console.log("Login API Response:", responseBody);
    });

    test("Login with Wrong username and valid password", async ({ request }) => {
        const login = new LoginAPI(request);
        const responseBody = await login.loginUser("testuser12@gmail.co", "test1234");
        if (responseBody.status === 404) {
            console.log(responseBody.body.message);
        }
        console.log("Login API Response:", responseBody);
    });

    test("Login with valid username and wrong password", async ({ request }) => {
        const login = new LoginAPI(request);
        const responseBody = await login.loginUser("testuser12@gmail.com", "test123");
        if (responseBody.status === 403) {
            console.log(responseBody.body.message);
        }
        console.log("Login API Response:", responseBody);
    });

    test("Login with empty Email and Password Fields", async ({ request }) => {
        const login = new LoginAPI(request);
        const responseBody = await login.loginUser("", "");
        if (responseBody.status === 403) {
            console.log("Message---->", responseBody.body.message);
        }
        console.log("Login API Response:", responseBody);
    });

    test.only("Get All Categories", async ({ request }) => {
        const getAllCategories = new CategoryAPI(request);
        const responseBody = await getAllCategories.CategoryAPI(token);
        console.log("Get All Categories API Response:", responseBody.body);
    });

    test("Add Service", async ({ request }) => {
        const addService = new AddServiceAPI(request);
        const responseBody = await addService.addServiceUser(token);
        console.log("Add Service API Response:", responseBody);
    });
});