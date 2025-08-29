import { Responsive } from "@components/layout"
import { tw } from "@functions/style";

interface Props {
    dict: Dictionary;
    className?: string;
    background?: string;
}

const Description: React.FC<Props> = ({ dict, className, background = "bg-tertiary-25" }) => {
    return <Responsive parentClassName={background}>
        <div className="py-28 lg:py-18 sm:py-10 flex justify-center">
            <h4 className={tw("max-w-[42.5rem] lg:text-h5 sm:text-bl", className)}>
                {dict.description}
            </h4>
        </div>
    </Responsive>
}

export default Description