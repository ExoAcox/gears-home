import { Responsive } from "@components/layout";

import Image from "next/image"

import Background from "@images/background/aboutus_hero.png"

interface Props {
    dict: Dictionary;
}


const Hero: React.FC<Props> = ({ dict }) => {
    return <Responsive parentClassName="bg-tertiary-900">
        <div className="mt-navbar flex items-center gap-8 min-h-[26rem] justify-between lg:flex-col lg:items-start">
            <div className="max-w-[35.25rem] text-white py-15 lg:pb-0 lg:pt-12 lg:max-w-none">
                <span className="text-bl">{dict.hero.subtitle}</span>
                <h2 className="mt-8 lg:text-h3 lg:mt-4">
                    {dict.hero.title}
                </h2>
            </div>
            <div className="w-[37.5rem] h-[25rem] relative lg:mb-6 lg:w-full md:h-[20rem] sm:h-[15rem]">
                <Image src={Background} alt="hero" fill={true} className="object-cover" />
            </div>
        </div>
    </Responsive>
}

export default Hero;