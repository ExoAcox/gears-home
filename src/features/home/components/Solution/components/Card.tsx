import { Link } from "@components/navigation";


interface Props {
    label: string,
    Icon: React.ElementType
    href: string;
}

const Card: React.FC<Props> = ({ label, Icon, href }) => {
    return <Link href={href} className="group overflow-hidden relative cursor-pointer border border-primary-300 hover:border-base-black rounded-lg text-primary-600 py-3 px-4 bg-white w-full max-w-[14.375rem] sm:max-w-none sm:w-[45%] h-[7rem]">
        <div className="invisible group-hover:visible absolute inset-0 flex items-center justify-center blur-xl" >
            <div className="w-24 h-12 bg-information-400 rounded-full" />
        </div>
        <div className="relative z-[2] flex flex-col justify-between h-full">
            <label className="text-bl sm:text-cl text-primary-600 group-hover:text-base-black group-hover:font-semibold">{label}</label>
            <Icon className="w-8 h-8 group-hover:fill-base-black" />
        </div>
    </Link>
}

export default Card