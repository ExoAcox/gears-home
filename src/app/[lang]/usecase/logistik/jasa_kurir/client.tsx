"use client";

import { Responsive, Wrapper } from "@components/layout";

import { Footer } from "@features/global/components";

import { Hero, Sidebar, Challenge, Solution, Result, ContactUs } from "@features/usecase/components";

import background from "@images/background/industry_hero_logistik.jpg"


const Client: React.FC<Page> = ({ device, dict, globalDict, locale }) => {
    return (
        <Wrapper device={device} locale={locale} dict={globalDict}>
            <Hero dict={dict} background={background} />
            <Responsive>
                <div className="border-t border-slate-300 flex">
                    <Sidebar />
                    <div className="p-12">
                        <Challenge dict={dict} />
                        <Solution dict={dict} image={background} />
                        <Result dict={dict} />
                    </div>
                </div>

            </Responsive>

            <ContactUs dict={dict} />
            <Footer locale={locale} dict={globalDict} />
        </Wrapper>
    );
};

export default Client;
