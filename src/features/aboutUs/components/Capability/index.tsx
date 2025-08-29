import { Responsive } from "@components/layout"
import Card from "./components/Card"

import Image1 from "@images/bitmap/aboutus_capability_1.jpg"
import Image2 from "@images/bitmap/aboutus_capability_2.jpg"
import Image3 from "@images/bitmap/aboutus_capability_3.jpg"

interface Props {
    dict: Dictionary;
}

const Capability: React.FC<Props> = ({ dict }) => {
    return <Responsive>
        <div className="py-24 lg:py-11 sm:py-8">
            <h4 className="text-center lg:text-h5 sm:text-h6 sm:mx-4">{dict.capability.title}</h4>
            <p className="mb-8 mt-2 text-bl text-center lg:text-bs sm:text-cl">
                {dict.capability.desc}
            </p>
            <div className="flex gap-8 sm:flex-wrap">
                <Card image={Image1} title={dict.capability.contents[0].title} desc={dict.capability.contents[0].desc} />
                <Card image={Image2} title={dict.capability.contents[1].title} desc={dict.capability.contents[1].desc} />
                <Card image={Image3} title={dict.capability.contents[2].title} desc={dict.capability.contents[2].desc} />
            </div>
        </div>
    </Responsive>
}

export default Capability