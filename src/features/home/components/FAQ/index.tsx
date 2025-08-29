import { Responsive } from "@components/layout"
import Section from "./components/Section"
import { useState } from "react"

import IconQuestion from "@images/vector/home_question.svg"





interface Props {
    dict: Dictionary
}


const FAQ: React.FC<Props> = ({ dict }) => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null)

    return <Responsive>
        <div className="flex gap-12 py-24 lg:flex-col lg:py-8 lg:gap-4">
            <div className="max-w-[28.75rem] lg:flex sm:flex-col gap-4 gap-y-0 lg:max-w-[100%]">
                <IconQuestion className="w-[5rem] h-[5rem] lg:h-[3.75rem] lg:w-[3.75rem] mb-4" />
                <h3 className="lg:text-h5 lg:mt-3 sm:-mt-2">Pertanyaan yang sering ditanyakan</h3>
            </div>
            <div className="flex-1">
                {
                    dict.faq.map((faq: { title: string, desc: string }, index: number) => {
                        return <Section key={index} title={faq.title} currentIndex={index} activeIndex={activeIndex} setActiveIndex={setActiveIndex}>
                            {faq.desc}
                        </Section>
                    })
                }
            </div>
        </div>
    </Responsive>
}

export default FAQ