"use client";

import { Description, ContactUs, Footer, Testimony } from "@features/global/components";

import { Wrapper } from "@components/layout";

import { Hero } from "@features/segment/components";

import background from "@images/background/segment_hero_perusahaan.jpg"

const Client: React.FC<Page> = ({ device, dict, globalDict, locale }) => {
    return (
        <Wrapper device={device} locale={locale} dict={globalDict}>
            <Hero dict={dict} background={background} />
            <Description dict={dict} />
            <Testimony dict={globalDict} />
            <ContactUs dict={dict} />
            <Footer locale={locale} dict={globalDict} />
        </Wrapper>
    );
};

export default Client;
