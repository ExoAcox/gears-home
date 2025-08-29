import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { When } from "react-if";


interface Props {
    title: string;
    children: React.ReactNode
    currentIndex: number,
    activeIndex: number | null,
    setActiveIndex: (value: number | null) => void
}

const Section: React.FC<Props> = ({ title, children, activeIndex, currentIndex, setActiveIndex }) => {
    const isActive = activeIndex === currentIndex

    const handleClick = () => {
        if (activeIndex === currentIndex) {
            setActiveIndex(null)
        } else {
            setActiveIndex(currentIndex)
        }
    }

    return <div className="p-4 pb-0 border-b border-primary-50">
        <button className="flex w-full justify-between mt-1 mb-4 gap-4" onClick={handleClick}>
            <label className="bs font-semibold text-left">{title}</label>
            {!isActive ? <IoIosArrowDown className="shrink-0 mt-1" /> : <IoIosArrowUp className="shrink-0 mt-1" />}
        </button>
        <When condition={isActive}>
            <p className="text-cl text-primary-700 pb-6">{children}</p>
        </When>

    </div >
}

export default Section