import React from "react"

import Icon from "@images/vector/usecase_common_icon.svg"

interface Props {
    dict: Dictionary
}

interface Content {
    title: string;
    desc: string;
}


const Challenge: React.FC<Props> = ({ dict }) => {
    return <div className="flex flex-col items-center">
        <div className="bg-tertiary-100 text-tertiary-700 text-bs px-2 rounded-3xl">Challenges</div>
        <h4 className="max-w-[34.25rem] text-center mt-4 mb-12">{dict.challenge.title}</h4>
        <div className="grid grid-cols-2 gap-12 justify-center">
            {dict.challenge.contents?.map((content: Content, index: number) => {
                return <div key={index} className="flex gap-4">
                    <div className="bg-primary-25 w-[5rem] h-[5rem] rounded-2xl  shrink-0 flex items-center justify-center" >
                        <Icon className="w-8 h-8" />
                    </div>
                    <div className="flex flex-col text-primary-900 text-bs gap-2">
                        <label className="font-bold">{content.title}</label>
                        <span>{content.desc}</span>
                    </div>
                </div>
            })}
        </div>
    </div>
}

export default Challenge