import React from "react"

import Icon from "@images/vector/usecase_common_icon.svg"

interface Props {
    dict: Dictionary
}

interface Content {
    title: string;
    desc: string;
}


const Result: React.FC<Props> = ({ dict }) => {
    return <div className="flex flex-col items-center">
        <div className="bg-tertiary-100 text-tertiary-700 text-bs px-2 rounded-3xl">Result</div>
        <h4 className="max-w-[34.25rem] text-center mt-4 mb-12">{dict.result.title}</h4>
        <div className="flex justify-around w-full">
            {dict.result.contents?.map((content: Content, index: number) => {
                return <div key={index} className="flex max-w-[13.75rem] flex-col gap-4 text-primary-900 items-center">
                    <div className="w-[5rem] h-[5rem] rounded-2xl bg-primary-25 flex justify-center items-center" >
                        <Icon className="w-8 h-8" />
                    </div>
                    <label className="font-bold text-center">{content.title}</label>
                    <span className="text-center">{content.desc}</span>
                </div>
            })}
        </div>
    </div >
}

export default Result