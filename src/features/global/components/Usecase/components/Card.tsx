
import React from "react"


interface Props {
    Icon: React.ElementType;
    desc: string;
}

const Card: React.FC<Props> = ({ Icon, desc }) => {

    return <div className="rounded-lg border border-primary-200 p-4 max-w-[18.75rem] h-[11.75rem]">
        <Icon className="w-[2.5rem] h-[2.5rem] mb-4" />
        <p className="text-bs text-left">{desc}</p>
    </div>
}

export default Card