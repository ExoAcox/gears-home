import Image, { StaticImageData } from "next/image";

interface Props {
    title: string;
    desc: string
    image: StaticImageData
}

const Card: React.FC<Props> = ({ title, desc, image }) => {
    return <div className="flex-1 flex flex-col gap-4 lg:gap-0 items-center sm:min-w-[12.5rem]">
        <div className="w-full h-[10rem] relative">
            <Image src={image} alt="image" fill={true} className="object-contain" />
        </div>
        <h6 className="text-base-black text-center lg:text-bl lg:mb-2 sm:mt-4">{title}</h6>
        <p className="text-primary-500 text-bl text-center lg:text-bs">{desc}</p>
    </div>
}

export default Card