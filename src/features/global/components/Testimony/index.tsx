import { Responsive } from "@components/layout"
import Image from "next/image"

import image from "@images/bitmap/testimony_myindibiz.jpg"


interface Props {
    dict: Dictionary,
    background?: string;
}


const Testimony: React.FC<Props> = ({ dict, background }) => {
    return <Responsive parentClassName={background}>
        <div className="flex gap-12 lg:gap-8 justify-between py-24 lg:py-8 lg:flex-col">
            <div className="max-w-[48%] lg:max-w-[100%]">
                <h4 className="text-base-black lg:text-h5 sm:text-bl">{dict.testimony[0]}</h4>
                <div className="mt-[5rem] lg:mt-6">
                    <h6 className="sm:text-bl">Alfin Kurniawan</h6>
                    <span className="text-bs text-primary-500">
                        Supply Chain Manager, PT MyIndibizz
                    </span>
                </div>
            </div>
            <div className="max-w-[48%]">

                <div className="w-[20rem] h-[16rem]  mr-[5rem] relative">
                    <Image src={image} fill={true} className="object-contain" alt="logo" />
                </div>
                {/* <div className="w-[16.25rem] h-[3.75rem] bg-red-200 ml-[16.25rem]"></div> */}
            </div>
        </div>
    </Responsive>

}

export default Testimony 