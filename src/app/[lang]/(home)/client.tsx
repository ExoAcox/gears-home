"use client";

import { Hero, Solution, Capability, FAQ, Description } from "@features/home/components";
import { Footer, Testimony, ContactUs } from "@features/global/components";

import { Wrapper } from "@components/layout";
import { getIndustries } from "@constants/industries";

const descOrigin = "Dengan GEARS Anda dapat Menyederhanakan Operasional Bisnis dari awal hingga akhir jadi lebih efisien, Penerapan Fleksibel mulai dari skala menengah, korporasi, hingga pemerintah, dengan Data & Informasi Kredibel"


const HomeClient: React.FC<Page> = ({ device, dict, globalDict, locale }) => {

    const industries = getIndustries(locale)


    return (
        <Wrapper device={device} locale={locale} dict={globalDict}>
            <Hero industries={industries} dict={dict} locale={locale} />
            <Solution industries={industries} dict={dict} />
            <Description desc={descOrigin} />
            <Capability dict={dict} />
            <Testimony dict={globalDict} background="bg-tertiary-25" />
            <FAQ dict={dict} />
            <ContactUs dict={dict} />
            <Footer locale={locale} dict={globalDict} />
        </Wrapper>
    );
};

export default HomeClient;
