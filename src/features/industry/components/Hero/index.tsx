import { Button } from "@components/button"
import { Responsive } from "@components/layout"
import { useSidebar } from "@hooks/useSidebar";

import Image, { StaticImageData } from "next/image"

interface Props {
    dict: Dictionary
    background: StaticImageData;
}

const Hero: React.FC<Props> = ({ dict, background }) => {
    const sidebar = useSidebar()

    const scrollHandler = () => {
        const element = document.getElementById("industry-usecase")
        element?.scrollIntoView({ behavior: "smooth" })
    }

    return <Responsive>
        <div className="mt-navbar">
            <div className="pt-12 lg:pt-8 sm:pt-4 pb-8 flex gap-8 justify-between">
                <div className="flex flex-wrap justify-between gap-6">
                    <h3 className="max-w-[35rem] sm:text-h4">{dict.hero.title}</h3>
                    <p className="text-bl text-primary-700 max-w-[35rem] sm:text-sm">
                        {dict.hero.desc}
                    </p>
                    <div className="flex gap-4 w-full">
                        <Button color="secondary" onClick={() => sidebar.set({ contactUs: true })}>{dict.hero.button1}</Button>
                        <Button variant="ghost" color="secondary" onClick={scrollHandler}>{dict.hero.button2}</Button>
                    </div>
                </div>
            </div>
            <div className="w-full h-[25rem] mb-8 relative">
                <Image src={background} alt="hero" fill={true} className="object-cover" />
            </div>
        </div>
    </Responsive>
}

export default Hero