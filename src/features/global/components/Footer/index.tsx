import { tw } from "@functions/style";


import GearsLogo from "@images/bitmap/gears_white_logo.png";

import { Link } from "@components/navigation";

import { Image, Responsive } from "../../../../components/layout";

import { FaFacebookSquare, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";


import { getSegments } from "@constants/segments"
import { getIndustries } from "@constants/industries"

interface Section {
    title: string;
    className?: string;
    contents: {
        name: string;
        href?: string;
    }[];
}

const Section: React.FC<Section> = ({ title, contents, className }) => {
    return (
        <section className={tw("md:w-[45%]", className)}>
            <h6 className="text-bs font-semibold">{title}</h6>
            <ul className="flex flex-col gap-2 mt-2 text-cl">
                {contents.map((content) => {
                    return (
                        <li key={content.name}>
                            <Link href={content.href || "*"}>{content.name}</Link>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
};

interface Props {
    locale: Locale
    dict: Dictionary
}

const Footer: React.FC<Props> = ({ locale, dict }) => {
    const segments = getSegments(locale)
    const industries = getIndustries(locale)

    return (
        <Responsive parentClassName="bg-tertiary-900 text-white">
            <div className="pt-[3.69rem] sm:pt-[2.75rem] flex lg:flex-col justify-between gap-8 gap-y-20 sm:gap-y-14 relative z-[2]">
                <div className="text-sm flex flex-col">
                    <Image src={GearsLogo} alt="Gears Logo" parentClassName="justify-start mb-4 w-[8rem]" />
                    <span className="text-bs font-semibold mt-auto lg:mt-4 mb-4">{dict.follow_us}</span>
                    <div className="flex gap-12">
                        <FaFacebookSquare className="fill-white w-6 h-6" />
                        <FaInstagram className="fill-white w-6 h-6" />
                        <FaLinkedin className="fill-white w-6 h-6" />
                        <FaYoutube className="fill-white w-6 h-6" />
                    </div>
                </div>
                <div className="flex gap-24 gap-y-7 flex-wrap">
                    <Section title={dict.segmentation} contents={segments} />
                    <Section title={dict.industry} contents={industries} />
                    <Section title="GEARS" contents={[{ name: "Tentang Kami", href: "/about_us" }]} />
                </div>
            </div>
            <div className="bg-primary-300 h-[1px] w-full my-14 lg:my-8" />
            <div className="flex flex-wrap items-center pb-12 gap-4">
                <span className="flex-1 font-semibold text-bs">© 2025 GEARS</span>
                <div className="flex gap-8 gap-y-4 text-cs justify-center items-center min-w-[15rem] flex-wrap">
                    <button className="whitespace-nowrap">{dict.terms_conditions}</button>
                    <button className="whitespace-nowrap">{dict.privacy_policy}</button>
                    <button className="whitespace-nowrap">{dict.cookie_setting}</button>
                    <span className="whitespace-nowrap">Gambir, DKI Jakarta - Indonesia</span>
                </div>
            </div>
        </Responsive>
    );
};

export default Footer;
