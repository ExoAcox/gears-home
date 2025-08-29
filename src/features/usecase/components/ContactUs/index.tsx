import { Button } from "@components/button"
import { Responsive } from "@components/layout"
import { useSidebar } from "@hooks/useSidebar"


interface Props {
    dict: Dictionary
}

const JoinUs: React.FC<Props> = ({ dict }) => {
    const sidebar = useSidebar()

    return <Responsive parentClassName="bg-tertiary-25">
        <div className="py-18 px-24 my-20 rounded-3xl bg-tertiary-900 flex justify-between gap-24 text-white">
            <h3 className="max-w-[28rem]">{dict.contact_us.title}</h3>
            <div className="flex flex-col gap-4 max-w-[28rem]">
                <p className="text-bl">{dict.contact_us.desc}</p>
                <Button onClick={() => sidebar.set({ contactUs: true })} className="bg-tertiary-500 border-tertiary-500">{dict.contact_us.button}</Button>
            </div>
        </div>
    </Responsive>
}

export default JoinUs