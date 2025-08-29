import { Responsive } from "@components/layout"
import { tw } from "@functions/style";

interface Props {
    desc: string;
}

const Description: React.FC<Props> = ({ desc }) => {
    return <Responsive parentClassName="bg-tertiary-25">
        <div className="py-28 lg:py-18 sm:py-10 flex justify-center">
            <h4 className={tw("max-w-[42.5rem] lg:text-h5 sm:text-bl")}>
                {desc}
            </h4>
        </div>
    </Responsive>
}

export default Description