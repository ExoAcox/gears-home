"use client";

import { Footer, Description, Usecase, Testimony } from "@features/global/components";

import { Wrapper } from "@components/layout";

import { MdMap } from "react-icons/md";
import { Hero, ContactUs } from "@features/industry/components";

import background from "@images/background/industry_hero_fmcg.jpg"

const usecases = [{
    name: "Produsen Barang Konsumsi",
    cases: [{
        desc: "Identifikasi wilayah dengan potensi penjualan tinggi.",
        icon: MdMap,
    }, {
        desc: "Rekomendasi lokasi pabrik baru berdasarkan data ekonomi regional.",
        icon: MdMap,
    }, {
        desc: "Penentuan strategi harga untuk produk di pasar lokal.",
        icon: MdMap,
    }]
}, {
    name: "Distributor Barang Konsumsi",
    cases: [{
        desc: "Optimasi rute distribusi ke berbagai outlet menggunakan Route Direction.",
        icon: MdMap,
    }, {
        desc: "Analisis kebutuhan wilayah untuk ekspansi distribusi melalui Market Research.",
        icon: MdMap,
    }, {
        desc: "Pemantauan kinerja distribusi di area tertentu menggunakan Operational Efficiency.",
        icon: MdMap,
    }]
}, {
    name: "Retail Modern",
    cases: [{
        desc: "Analisis produk laris di suatu wilayah dengan Market Profiling.",
        icon: MdMap,
    }, {

        desc: "Optimasi distribusi produk ke outlet berdasarkan data inventori menggunakan Data Inventory.",
        icon: MdMap,
    }, {
        desc: "Pemantauan persebaran kompetitor untuk menentukan strategi pemasaran dengan Competition Strategy.",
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
