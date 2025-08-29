import { Link } from "@components/navigation";


interface Props {
    title: string;
    desc: string;
    Icon: React.ElementType
}

const Card: React.FC<Props> = ({ title, desc, Icon }) => {
    return <div className="overflow-hidden border border-primary-25 rounded-xl">
        <div className="flex justify-center p-4 bg-tertiary-50"><Icon className="w-[5rem] h-[5rem]" /></div>
        <div className="p-4 bg-secondary-25 min-h-[13rem] sm:min-h-[11rem] flex flex-col">
            <h6 className="text-base-black lg:text-bl sm:text-bs">{title}</h6>
            <p className="text-bs text-primary-500 mt-2 mb-3 lg:text-cl">{desc}</p>
            <Link className="mt-auto text-base-black text-bs underline font-semibold" href="/">Pelajari Selengkapnya</Link>
        </div>

    </div>
}

export default Card