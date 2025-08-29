"use client";

import { Footer, Description, Usecase, Testimony } from "@features/global/components";

import { Wrapper } from "@components/layout";


import { MdMap } from "react-icons/md";
import { Hero, ContactUs } from "@features/industry/components";

import background from "@images/background/industry_hero_edukasi.jpg"

const usecases = [{
    name: "Sekolah",
    cases: [{
        desc: "Identifikasi kebutuhan pendidikan wilayah baru menggunakan.",
        icon: MdMap,
    }, {
        desc: "Penentuan lokasi sekolah baru berdasarkan profil ekonomi wilayah.",
        icon: MdMap,
    }, {
        desc: "Optimasi transportasi siswa dengan rute efisien.",
        icon: MdMap,
    }]
}, {
    name: "Platform E-learning",
    cases: [{
        desc: "Rekomendasi area target pemasaran berbasis data profil pasar dari Market Profiling.",
        icon: MdMap,
    }, {
        desc: "Integrasi layanan pengguna berbasis lokasi menggunakan Maps Search Engine.",
        icon: MdMap,
    }, {
        desc: "Analisis kebutuhan teknologi edukasi di suatu wilayah melalui Market Research.",
        icon: MdMap,
    }]
}, {
    name: "Lembaga Kursus",
    cases: [{
        desc: "Penentuan lokasi kelas offline menggunakan data POI dari Data Inventory.",
        icon: MdMap,
    }, {

        desc: "Analisis kompetitor kursus untuk menentukan strategi pemasaran dengan Competition Strategy.",
        icon: MdMap,
    }, {
        desc: "Rekomendasi harga kelas berdasarkan profil ekonomi wilayah menggunakan Market Profiling.",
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
