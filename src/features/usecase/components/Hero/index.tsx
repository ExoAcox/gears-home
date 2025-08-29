import { Button } from "@components/button"
import { Responsive } from "@components/layout"
import { useSidebar } from "@hooks/useSidebar";

import Image, { StaticImageData } from "next/image"

import GearsLogoWhite from "@images/vector/logo_gears_white.svg"
import GearsLogoBlack from "@images/vector/logo_gears_black.svg"

interface Props {
    dict: Dictionary
    background: StaticImageData;
}

const Hero: React.FC<Props> = ({ dict, background }) => {
    const sidebar = useSidebar()


    return <Responsive>
        <div className="mt-navbar flex gap-8 pt-8">
            <div className="flex flex-col gap-6 w-full">
                <div className="flex gap-4 w-full">
                    <div className="px-2.5 rounded-2xl flex bg-black text-base-white items-center gap-1.5 text-cl font-semibold">
                        <GearsLogoWhite className="w-[4rem] h-[2rem]" /> Map Service
                    </div>
                    <div className="px-2.5 rounded-2xl flex bg-black text-base-white items-center gap-1.5 text-cl font-semibold">
                        <GearsLogoWhite className="w-[4rem] h-[2rem]" /> Route
                    </div>
                    <div className="px-2.5 rounded-2xl flex bg-[#DCD4F9] text-base-black items-center gap-1.5 text-cl font-semibold">
                        <GearsLogoBlack className="w-[4rem] h-[2rem]" /> Efficiency
                    </div>
                </div>
                <h3 className="max-w-[35rem] sm:text-h4">{dict.hero.title}</h3>
                <p className="text-bl text-primary-500 sm:text-sm">
                    {dict.hero.desc}
                </p>
            </div>
            <div className="w-full h-[25rem] mb-8 relative">
                <Image src={background} alt="hero" fill={true} className="object-cover rounded-xl" />
            </div>
        </div>
    </Responsive>
}

export default Hero