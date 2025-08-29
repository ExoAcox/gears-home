import { tw } from "@functions/style";
import Image, { StaticImageData } from "next/image";
import React from "react"

interface Props {
    dict: Dictionary
    image: StaticImageData
}

interface Content {
    title: string;
    desc: string;
}


const Solution: React.FC<Props> = ({ dict, image }) => {
    return <div className="flex flex-col items-center my-12 py-12 border-y border-primary-100">
        <div className="bg-tertiary-100 text-tertiary-700 text-bs px-2 rounded-3xl">GEARS Solutions</div>
        <h4 className="max-w-[34.25rem] text-center mt-4 mb-12">{dict.solution.title}</h4>
        <div className="flex flex-col gap-8">
            {dict.solution.contents?.map((content: Content, index: number) => {
                return <div key={index} className={tw("flex gap-6", index % 2 === 0 ? "flex-row-reverse" : "flex-row")}>
                    <div className="shrink-0 w-[25rem] h-[25rem]  relative" >
                        <Image alt="image" src={image} fill className="object-cover rounded-2xl " />
                    </div>
                    <div className="rounded-3xl p-6 flex w-full h-[25rem] flex-col justify-between gap-4 bg-primary-25">
                        <h5 className="text-primary-900 ">{content.title}</h5>
                        <span className="text-bl text-primary-500">{content.desc}</span>
                    </div>
                </div>
            })}
        </div>
    </div>
}

export default Solution