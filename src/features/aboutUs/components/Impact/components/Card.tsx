
interface Props {
    title: string;
    desc: string
    Icon: React.ElementType;
}

const Card: React.FC<Props> = ({ title, desc, Icon }) => {
    return <div className="flex flex-1 flex-col gap-4 items-center lg:items-start">
        <Icon className="w-[2.5rem] h-[2.5rem]" />
        <h6 className="text-base-black text-center lg:text-start">{title}</h6>
        <p className="text-primary-500 text-bl text-center lg:text-start">{desc}</p>
    </div>
}

export default Card