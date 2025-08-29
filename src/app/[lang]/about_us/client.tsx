"use client";

import { Footer } from "@features/global/components";

import { Wrapper } from "@components/layout";
import { Description } from "@features/global/components";

import Capability from "@features/aboutUs/components/Capability";

import Hero from "@features/aboutUs/components/Hero";
import JoinUs from "@features/aboutUs/components/ContactUs";
import Impact from "@features/aboutUs/components/Impact";


const Client: React.FC<Page> = ({ device, dict, globalDict, locale }) => {
    return (
        <Wrapper device={device} locale={locale} dict={globalDict}>
            <Hero dict={dict} />
            <Description dict={dict} background="bg-primary-25" className="text-center" />
            <Capability dict={dict} />
            <Impact dict={dict} />
            <JoinUs dict={dict} />
            <Footer locale={locale} dict={globalDict} />
        </Wrapper>
    );
};

export default Client;
