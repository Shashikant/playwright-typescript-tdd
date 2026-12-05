import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";

const toNumber = (text: string): number => parseFloat(text.replace(/[^0-9.]/g, ""));

test.describe("Home page: products API vs UI", () => {
    let homePage: HomePage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
    });

    test("Verify product name and price on UI match API response", async () => {
        const apiPromise = homePage.waitForProductAPI();
        await homePage.navigateToHomePage();
        const apiProducts = await apiPromise;

        expect(apiProducts.length).toBeGreaterThan(0);

        const uiNames = (await homePage.getProductNamesDisplayed()).map(n => n.trim());
        const uiPrices = (await homePage.getProductPrices()).map(toNumber);

        expect(uiNames).toHaveLength(apiProducts.length);
        expect(uiPrices).toHaveLength(apiProducts.length);

        apiProducts.forEach((api, i) => {
            expect.soft(uiNames[i], `Name mismatch at index ${i}`).toBe(api.name.trim());
            expect.soft(uiPrices[i], `Price mismatch for "${api.name}"`).toBe(api.price);
        });
    });
    
    test("debug: list API calls", async ({ page }) => {
        page.on("response", res => {
            if (res.url().includes("api.")) {
                console.log(res.request().method(), res.status(), res.url());
            }
        });
        page.on("requestfailed", req => console.log("FAILED", req.url(), req.failure()?.errorText));

        await page.goto("https://practicesoftwaretesting.com/");
        await page.waitForTimeout(5000);
        console.log("Page title:", await page.title(), "| URL:", page.url());
    });
});