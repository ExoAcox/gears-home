import { getDictionary, getGlobalDictionary } from "@libs/i18n";

import { getDevice } from "@functions/server";

import HomeClient from "./client";

const dictionaries = {
    id: () => import("./dictionaries/id.json").then((module) => module.default),
    en: () => import("./dictionaries/en.json").then((module) => module.default),
};

const Home: React.FC<Server> = async ({ params }) => {
    const { lang } = await params;
    const device = await getDevice();
    const dict = await getDictionary(lang, dictionaries);
    const globalDict = await getGlobalDictionary(lang);

    return <HomeClient device={device} dict={dict} globalDict={globalDict} locale={lang} />;
};

export default Home;
