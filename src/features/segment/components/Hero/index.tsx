import { Button } from "@components/button"
import { Responsive } from "@components/layout"
import { useSidebar } from "@hooks/useSidebar";


import Image, { StaticImageData } from "next/image"
import { When } from "react-if";

interface Props {
    dict: Dictionary;
    haveUsecase?: boolean;
    background: StaticImageData
}

const Hero: React.FC<Props> = ({ dict, haveUsecase = true, background }) => {
    const sidebar = useSidebar()

    return <Responsive>
        <div className="mt-navbar">
            <div className="absolute inset-0">
                <Image src={background} alt="umkm" fill={true} className="object-cover" />
            </div>
            <div className="absolute inset-0 bg-black/35" />
            <div className="h-[31.25rem] lg:h-[24rem] flex items-center relative text-white">
                <div>
                    <h3 className="max-w-[35rem] sm:text-h4">{dict.hero.title}</h3>
                    <p className="text-bl  max-w-[35rem] mt-5 mb-8">
                        {dict.hero.desc}
                    </p>
                    <div className="flex gap-4">
                        <Button onClick={() => sidebar.set({ contactUs: true })}>{dict.hero.button1}</Button>
                        <When condition={haveUsecase}>
                            <Button variant="ghost" className="bg-tertiary-50 border-tertiary-50">{dict.hero.button2}</Button>
                        </When>
                    </div>
                </div>

            </div>
        </div>
    </Responsive>
}

export default Hero