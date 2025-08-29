import Root from "@app/layout";

import { describe, test } from "vitest";

import { render } from "@functions/test";


describe("Server side", () => {
    test("Test snapshot", async () => {
        const Page = await Root({ params: Promise.resolve({ lang: "id" }), children: <div /> })
        const view = render(Page);
        view.asFragment();
    });

});
