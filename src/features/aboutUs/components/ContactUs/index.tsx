import { Button } from "@components/button"
import { Responsive } from "@components/layout"
import { useSidebar } from "@hooks/useSidebar"

interface Props {
    dict: Dictionary;
}

const JoinUs: React.FC<Props> = ({ dict }) => {
    const sidebar = useSidebar()

    return <Responsive>
        <div className="py-20 lg:py-10">
            <div className="rounded-xl bg-tertiary-900 w-full p-20 lg:py-10 sm:py-6 sm:px-8 text-white flex lg:flex-col items-center justify-between gap-8">
                <h3 className="max-w-[28rem] lg:text-h4 sm:text-h5 lg:max-w-none">{dict.join_us.title}</h3>
                <div className="max-w-[28rem] lg:max-w-none">
                    <span className="text-bl">{dict.join_us.desc}</span>
                    <Button className="mt-4" onClick={() => sidebar.set({ contactUs: true })}>{dict.join_us.button}</Button>
                </div>
            </div>
        </div>
    </Responsive>
}

export default JoinUs