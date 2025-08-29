"use client";

import { Footer, Description, Usecase, Testimony } from "@features/global/components";

import { Wrapper } from "@components/layout";

import { MdMap } from "react-icons/md";
import { Hero, ContactUs } from "@features/industry/components";

import background from "@images/background/industry_hero_fnb.jpg"

const usecases = [{
    name: "Manajemen Distribusi Bahan Baku",
    cases: [{
        desc: "Menentukan rute pengiriman bahan baku ke cabang restoran dengan efisien.",
        icon: MdMap,
    }, {
        desc: "Memantau stok bahan baku di gudang regional dan pusat untuk mencegah kekurangan.",
        icon: MdMap,
    }, {
        desc: "Menganalisis performa logistik untuk menekan biaya dalam pengiriman.",
        icon: MdMap,
    }]
}, {
    name: "Pemilihan Lokasi Restoran Baru",
    cases: [{
        desc: "Mengidentifikasi wilayah yang memiliki jumlah konsumen potensial tinggi.",
        icon: MdMap,
    }, {
        desc: "Estimasi pendapatan area: Memproyeksikan keuntungan berdasarkan data demografi dan daya beli lokal.",
        icon: MdMap,
    }, {
        desc: "Pemantauan kompetitor lokal: Melihat keberadaan dan kinerja restoran kompetitor di sekitar lokasi.",
        icon: MdMap,
    }]
}, {
    name: "Strategi Pemasaran Regional",
    cases: [{
        desc: "Analisis perilaku konsumen: Mengidentifikasi tren konsumsi di area tertentu untuk merancang promosi yang relevan.",
        icon: MdMap,
    }, {

        desc: "Efektivitas promosi berbasis area: Melacak keberhasilan kampanye pemasaran di berbagai wilayah untuk perbaikan strategi.",
        icon: MdMap,
    }, {
        desc: "Segmentasi pelanggan regional: Menentukan target pelanggan berdasarkan pola belanja di setiap area untuk personalisasi promosi.",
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
