import { Button } from "@components/button"
import { Responsive } from "@components/layout"
import { useSidebar } from "@hooks/useSidebar"

import Image from "next/image"

import cubes from "@images/bitmap/cubes.jpg"

interface Props {
    dict: Dictionary
}

const JoinUs: React.FC<Props> = ({ dict }) => {
    const sidebar = useSidebar()

    return <Responsive parentClassName="bg-tertiary-25">
        <div className="py-20 lg:py-10 sm:py-7">
            <div className="text-white rounded-3xl overflow-hidden flex lg:flex-col-reverse lg:p-8 justify-between gap-8 items-center bg-tertiary-900">
                <div className="max-w-[33.75rem] mx-12 lg:max-w-none lg:w-full">
                    <h4>{dict.contact_us.title}</h4>
                    <p className="text-bl my-4">{dict.contact_us.desc}</p>
                    <Button onClick={() => sidebar.set({ contactUs: true })} className="bg-tertiary-500 border-tertiary-500">{dict.contact_us.button}</Button>
                </div>
                <div className="w-[25rem] h-[18.75rem] relative shrink-0 lg:w-full">
                    <Image src={cubes} alt="contact" fill={true} className="object-contain lg:object-cover" />
                </div>

            </div>
        </div>
    </Responsive>
}

export default JoinUs