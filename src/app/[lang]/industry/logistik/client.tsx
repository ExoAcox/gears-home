"use client";

import { Footer, Description, Usecase, Testimony } from "@features/global/components";

import { Wrapper } from "@components/layout";

import { MdMap } from "react-icons/md";
import { Hero, ContactUs } from "@features/industry/components";

import background from "@images/background/industry_hero_logistik.jpg"

const usecases = [{
    name: "Perusahaan Logistik",
    cases: [{
        desc: "Optimasi rute pengiriman barang untuk mengurangi biaya operasional.",
        icon: MdMap,
    }, {
        desc: "Analisis wilayah untuk penempatan gudang baru.",
        icon: MdMap,
    }, {
        desc: "Pemantauan lokasi dan efisiensi armada.",
        icon: MdMap,
    }]
}, {
    name: "Gudang",
    cases: [{
        desc: "Optimalisasi manajemen inventori menggunakan data POI dan Data Inventory.",
        icon: MdMap,
    }, {
        desc: "Penentuan lokasi gudang berdasarkan profil ekonomi wilayah dari Regional Economics Landscape.",
        icon: MdMap,
    }, {
        desc: "Rekomendasi pembagian area distribusi untuk efisiensi operasional dengan Operational Efficiency.",
        icon: MdMap,
    }]
}, {
    name: "Jasa Kurir",
    cases: [{
        desc: "Penentuan rute pengantaran paket yang optimal dengan Route Direction.",
        icon: MdMap,
    }, {

        desc: "Integrasi lokasi pelanggan dengan sistem tracking pengiriman menggunakan Maps Search Engine.",
        icon: MdMap,
    }, {
        desc: "Analisis wilayah layanan untuk meningkatkan jangkauan pengiriman melalui Market Research.",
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
