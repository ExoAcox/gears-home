import { Responsive } from "@components/layout"
import Card from "./components/Card"

import Icon1 from "@images/vector/aboutus_impact_1.svg"
import Icon2 from "@images/vector/aboutus_impact_2.svg"
import Icon3 from "@images/vector/aboutus_impact_3.svg"


interface Props {
    dict: Dictionary;
}

const Impact: React.FC<Props> = ({ dict }) => {
    return <Responsive parentClassName="bg-tertiary-25">
        <div className="py-24 lg:py-10 sm:py-7">
            <h4 className="text-center mb-8 lg:text-h5 sm:text-h6 lg:text-left">{dict.impact.title}</h4>
            <div className="flex gap-8 sm:flex-wrap">
                <Card Icon={Icon1} title={dict.impact.contents[0].title} desc={dict.impact.contents[0].desc} />
                <Card Icon={Icon2} title={dict.impact.contents[1].title} desc={dict.impact.contents[1].desc} />
                <Card Icon={Icon3} title={dict.impact.contents[2].title} desc={dict.impact.contents[2].desc} />
            </div>
        </div>
    </Responsive>
}

export default Impact