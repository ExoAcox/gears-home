import { Responsive } from "@components/layout"
import Card from "./components/Card"

import IconAnalytic from "@images/vector/home_capability_analytic.svg";
import IconInventory from "@images/vector/home_capability_inventory.svg";
import IconMaps from "@images/vector/home_capability_maps.svg";





interface Props {
    dict: Dictionary
}

const Capability: React.FC<Props> = ({ dict }) => {

    const capabilities = [
        {
            title: dict.capability.contents[0].title,
            desc: dict.capability.contents[0].desc,
            icon: IconAnalytic,
        },
        {
            title: dict.capability.contents[1].title,
            desc: dict.capability.contents[1].desc,
            icon: IconInventory,
        },
        {
            title: dict.capability.contents[2].title,
            desc: dict.capability.contents[2].desc,
            icon: IconMaps,
        },
    ];


    return <Responsive>
        <div className="py-24 sm:py-12">
            <h4 className="text-center lg:text-h5 sm:text-h6">{dict.capability.title}</h4>
            <div className="w-fit grid gap-6 grid-cols-ce mt-9 grid-cols-3 lg:grid-cols-2 sm:grid-cols-1">
                {capabilities.map((capability, index) => {
                    return <Card key={index} title={capability.title} desc={capability.desc} Icon={capability.icon} />
                })}
            </div>
        </div>
    </Responsive>
}

export default Capability