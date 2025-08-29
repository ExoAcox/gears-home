import { Responsive } from "@components/layout"
import Card from "./components/Card"
import { Industry } from "@constants/industries"



interface Props {
    dict: Dictionary
    industries: Industry[]
}

const Solution: React.FC<Props> = ({ industries, dict }) => {
    return <Responsive id="home-solution">
        <div className="py-24 md:py-8">
            <h4 className="lg:text-h5 sm:text-h6">{dict.solution.title}</h4>
            <div className="flex gap-4 flex-wrap mt-9 sm:mt-4">
                {industries.map(industry => {
                    return <Card key={industry.name} label={industry.name} Icon={industry.icon} href={industry.href || "*"} />
                })}
            </div>
        </div>
    </Responsive>
}

export default Solution