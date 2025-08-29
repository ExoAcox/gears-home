"use client";

import { Footer, Description, Usecase, Testimony } from "@features/global/components";

import { Wrapper } from "@components/layout";

import { MdMap } from "react-icons/md";
import { Hero, ContactUs } from "@features/industry/components";

import background from "@images/background/industry_hero_retail.jpg"

const usecases = [{
    name: "Operasional Ritel Nasional",
    cases: [{
        desc: "Menentukan rute pengiriman antar gudang dan toko dengan waktu tercepat.",
        icon: MdMap,
    }, {
        desc: "Meminimalkan biaya bahan bakar dan waktu pengiriman melalui rute optimal.",
        icon: MdMap,
    }, {
        desc: "Memantau performa cabang dan area distribusi berdasarkan data POI.",
        icon: MdMap,
    }]
}, {
    name: "Strategi Pemasaran",
    cases: [{
        desc: "Pemilihan Lokasi Strategis: Menganalisis area potensial untuk pembukaan cabang baru.",
        icon: MdMap,
    }, {
        desc: "Profil Konsumen: Mengidentifikasi demografi pelanggan di sekitar lokasi tertentu.",
        icon: MdMap,
    }, {
        desc: "Mengukur keberhasilan kampanye promosi berbasis lokasi.",
        icon: MdMap,
    }]
}, {
    name: "Analisis Kompetitor",
    cases: [{
        desc: "Pemetaan Kompetitor: Melihat persebaran toko kompetitor di area target.",
        icon: MdMap,
    }, {

        desc: "Analisis Pertumbuhan: Memantau pertumbuhan pasar kompetitor setiap kuartal.",
        icon: MdMap,
    }, {
        desc: "Strategi Kompetitif: Menyesuaikan strategi ritel berdasarkan data kompetitor lokal.",
        icon: MdMap,
    }]
}]

const HomeClient: React.FC<Page> = ({ device, dict, globalDict, locale }) => {
    return (
        <Wrapper device={device} locale={locale} dict={globalDict}>
            <Hero dict={dict} background={background} />
            <Description dict={dict} />
            <Usecase dict={dict} usecases={usecases} />
            <Testimony dict={globalDict} />
            <ContactUs dict={dict} />
            <Footer locale={locale} dict={globalDict} />
        </Wrapper>
    );
};

export default HomeClient;
