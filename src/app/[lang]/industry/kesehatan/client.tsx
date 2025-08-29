"use client";

import { Wrapper } from "@components/layout";

import { Footer, Description, Usecase, Testimony } from "@features/global/components";

import { MdMap } from "react-icons/md";
import { Hero, ContactUs } from "@features/industry/components";

import background from "@images/background/industry_hero_kesehatan.jpg"

const usecases = [{
    name: "Klinik",
    cases: [{
        desc: "Analisis lokasi optimal untuk pembukaan klinik baru.",
        icon: MdMap,
    }, {
        desc: "Rekomendasi penentuan tarif layanan berdasarkan kondisi ekonomi wilayah.",
        icon: MdMap,
    }, {
        desc: "Optimasi jadwal dokter dan pasien dengan pemetaan lokasi.",
        icon: MdMap,
    }]
}, {
    name: "Rumah Sakit",
    cases: [{
        desc: "Optimasi rute ambulans untuk respon darurat.",
        icon: MdMap,
    }, {
        desc: "Pemanfaatan data POI untuk perencanaan ekspansi fasilitas rumah sakit.",
        icon: MdMap,
    }, {
        desc: "Analisis persebaran kompetitor untuk menyusun strategi layanan kesehatan yang kompetitif.",
        icon: MdMap,
    }]
}, {
    name: "Distributor Alat Kesehatan",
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
