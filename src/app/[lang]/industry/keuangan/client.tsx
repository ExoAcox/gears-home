"use client";

import { Footer, Description, Usecase, Testimony } from "@features/global/components";

import { Wrapper } from "@components/layout";

import { MdMap } from "react-icons/md";
import { Hero, ContactUs } from "@features/industry/components";

import background from "@images/background/industry_hero_keuangan.jpg"

const usecases = [{
    name: "Bank",
    cases: [{
        desc: "Identifikasi lokasi potensial untuk pembukaan cabang baru.",
        icon: MdMap,
    }, {
        desc: "Pemantauan kompetitor di wilayah tertentu.",
        icon: MdMap,
    }, {
        desc: "Rekomendasi lokasi ATM berdasarkan data ekonomi regional melalui data.",
        icon: MdMap,
    }]
}, {
    name: "Perusahaan Asuransi",
    cases: [{
        desc: "Digitalisasi proses klaim berbasis lokasi.",
        icon: MdMap,
    }, {
        desc: "Penentuan tarif asuransi yang kompetitif berdasarkan profil ekonomi wilayah.",
        icon: MdMap,
    }, {
        desc: "Analisis pertumbuhan kompetitor untuk menyusun strategi pemasaran asuransi.",
        icon: MdMap,
    }]
}, {
    name: "Startup Fintech",
    cases: [{
        desc: "Pemantauan stok alat kesehatan menggunakan Data Inventory untuk memastikan distribusi tepat waktu.",
        icon: MdMap,
    }, {

        desc: "Optimasi rute pengiriman alat kesehatan ke berbagai wilayah dengan Operational Efficiency.",
        icon: MdMap,
    }, {
        desc: "Identifikasi lokasi gudang baru menggunakan data ekonomi wilayah dari Market Research.",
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
