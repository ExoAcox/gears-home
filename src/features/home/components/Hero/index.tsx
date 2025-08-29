

import { Button } from "@components/button";
import { Responsive } from "@components/layout";
import { useSidebar } from "@hooks/useSidebar";
import { useEffect, useState } from "react";
import Image from "next/image"

import TextTransition, { presets } from 'react-text-transition';
import { Industry } from "@constants/industries";



interface Props {
    locale: Locale;
    industries: Industry[]
    dict: Dictionary;
}

const MainHero: React.FC<Props> = ({ industries, dict, locale }) => {
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        const intervalId = setInterval(
            () => {
                setActiveIndex((index) => index === industries.length - 1 ? 0 : index + 1)
            },
            3000, // every 3 seconds
        );
        return () => clearTimeout(intervalId);
    }, [])


    const sidebar = useSidebar()

    const scrollHandler = () => {
        const element = document.getElementById("home-solution")
        element?.scrollIntoView({ behavior: "smooth" })
    }


    return (
        <Responsive parentClassName="flex overflow-hidden sm:bg-tertiary-50" className="w-full mt-navbar pt-12 lg:pt-10 sm:pt-0">
            <div className="bg-tertiary-50 rounded-[2rem] p-6 sm:px-2 flex items-center justify-between gap-4 gap-y-8 lg:flex-wrap w-full">
                <div className="mx-8 lg:ml-0 lg:mr-16 md:mr-0">
                    <h2 className="lg:text-h3 sm:lg-text-h4">{industries[activeIndex].title} <TextTransition inline springConfig={presets.wobbly}><span className="inline-block min-w-[7.5rem] bg-clip-text text-transparent bg-gradient-to-r from-[#F59A4B] via-[#863982] to-[#0C8CBD]">{industries[activeIndex].name}</span></TextTransition>{locale === "en" && " Industry"}</h2>
                    <h6 className="my-8 lg:mb-4 lg:mt-2 lg:text-bl">{industries[activeIndex].desc}</h6>
                    <div className="flex gap-4">
                        <Button color="secondary" onClick={() => sidebar.set({ contactUs: true })}>{dict.hero.button1}</Button>
                        <Button variant="ghost" color="secondary" onClick={scrollHandler}>{dict.hero.button2}</Button>
                    </div>
                </div>
                <div className="w-[28.375rem] h-[24.875rem] lg:w-full relative rounded-3xl overflow-hidden shrink-0">
                    <Image src={industries[activeIndex].image} alt="contact" fill={true} className="object-cover" />
                </div>
            </div>
        </Responsive>
    );
};

export default MainHero;
