import Client from "@app/segment/pemerintah/client";
import Server from "@app/segment/pemerintah/page";
import dict from "@app/segment/pemerintah/dictionaries/id.json"
import globalDict from "@utils/dictionaries/id.json"

import { describe, test } from "vitest";

import { render } from "@functions/test";

describe("Server side", () => {
    test("Test snapshot", async () => {
        const Page = await Server({ params: Promise.resolve({ lang: "id" }) })
        const view = render(Page);
        view.asFragment();
    });

});


describe("Client side", () => {
    test("Test snapshot", async () => {
        const view = render(<Client device="desktop" dict={dict} globalDict={globalDict} locale="id" />);
        view.asFragment();
    });

});
