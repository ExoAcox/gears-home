import { Button } from "@components/button"
import { Responsive } from "@components/layout"
import { useSidebar } from "@hooks/useSidebar"

import Image from "next/image"


import water_cubes from "@images/bitmap/water_cubes.png"

interface Props {
    dict: Dictionary
}

const ContactUs: React.FC<Props> = ({ dict }) => {
    const sidebar = useSidebar()

    return <Responsive parentClassName="bg-tertiary-25">
        <div className="flex gap-24 gap-y-0 py-24 items-center lg:py-0 lg:gap-x-8 sm:flex-col sm:py-6">
            <div className="w-[29rem] h-[23.5625rem] relative sm:w-full">
                <Image src={water_cubes} alt="contact" fill={true} className="object-contain" />
            </div>
            <div className="flex flex-col gap-4 text-base-black lg:w-full">
                <h4 className="lg:text-h5">{dict["contact_us"]?.title ?? "Siap Bergabung Dengan Kami?"}</h4>
                <p className="text-bl">
                    {dict["contact_us"]?.desc ?? "Klik hubungi kami untuk konsultasi atau melihat demo dari solusi GEARS"}
                </p>
                <Button onClick={() => sidebar.set({ contactUs: true })} className="font-semibold bg-tertiary-500 border-tertiary-500">{dict["contact_us"]?.button ?? "Hubungi Kami"}</Button>
            </div>
        </div>
    </Responsive>
}

export default ContactUs