import { Link } from "@components/navigation"

import { LiaIndustrySolid } from "react-icons/lia";
import { FaTwitter, FaFacebookSquare, FaInstagram } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";



const Sidebar = () => {
    return <div className="flex flex-col justify-start py-8 shrink-0 w-[14.25rem] border-r border-slate-300 text-bs">
        <label className="text-primary-600 mb-4">Industry</label>
        <Link href="/industry/logistik" className="text-primary-900 underline flex items-center gap-2"><LiaIndustrySolid className="w-5 h-5" /> Logistik</Link>
        <label className="text-primary-600 mb-4 mt-8">Bagikan:</label>
        <div className="flex items-center gap-5">
            <FaFacebookSquare className="w-4.5 h-4.5" />
            <FaTwitter className="w-4.5 h-4.5" />
            <FaInstagram className="w-4.5 h-4.5" />
            <MdOutlineMailOutline className="w-4.5 h-4.5" />
        </div>
    </div>
}

export default Sidebar