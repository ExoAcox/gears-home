import { Responsive } from "@components/layout";
import { useState } from "react";

import Card from "./components/Card";
import { tw } from "@functions/style";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import { useSidebar } from "@hooks/useSidebar";

type Usecase = { name: string, cases: { desc: string, icon: React.ElementType }[] }

interface Props {
    dict: Dictionary
    usecases: Usecase[]
    href?: "string"
}


const Usecase: React.FC<Props> = ({ dict, usecases }) => {
    const [activeIndex, setActiveIndex] = useState(0)
    const sidebar = useSidebar()

    return <Responsive id="industry-usecase">
        <div className="py-24 lg:py-10 flex gap-8 justify-between border-b border-primary-200 lg:flex-col">
            <div className="max-w-[25rem] lg:max-w-none">
                <h4 className="lg:text-h5 sm:text-h6">
                    {dict.usecase.title}
                </h4>
                <div className="flex flex-col gap-3 mt-10 lg:mt-7">
                    {usecases.map((usecase, index) => {
                        return <h6 key={usecase.name} className={tw("cursor-pointer lg:text-bl sm:text-bs", activeIndex === index ? "font-semibold underline" : "font-normal")} onClick={() => setActiveIndex(index)}>{usecase.name}</h6>
                    })}
                </div>
            </div>
            <div className="w-full flex justify-center lg:w-fit">
                <div className="grid grid-cols-2 gap-4 items-start sm:grid-cols-1">
                    {usecases[activeIndex].cases.map((usecase, index) => {
                        return <Card key={index} desc={usecase.desc} Icon={usecase.icon} />
                    })}

                    <div className="rounded-lg border bg-primary-25 border-primary-25 p-4 max-w-[18.75rem] h-[11.75rem] flex justify-between flex-col">
                        <p className="text-bs">Tidak menemukan usecase yang sesuai? beri kami saran</p>
                        <button onClick={() => sidebar.set({ usecase: true })} className="text-base-black flex items-center gap-1 text-cl font-semibold">Beri Saran <HiOutlineArrowUpRight /></button>
                    </div>
                </div>
            </div>
        </div>
    </Responsive>
}

export default Usecase;