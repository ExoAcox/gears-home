"use client";

import { Wrapper } from "@components/layout";
import { Description, Usecase, ContactUs, Footer, Testimony } from "@features/global/components";

import { MdMap } from "react-icons/md";
import { Hero } from "@features/segment/components";

import background from "@images/background/segment_hero_umkm.jpg"

const usecases = [{
    name: "E-commerce",
    cases: [{
        desc: "Pencarian gudang fulfilment terdekat untuk mempercepat pengiriman.",
        icon: MdMap,
    }, {
        desc: "Rekomendasi area kampanye pemasaran berbasis data profil pasar.",
        icon: MdMap,
    }, {
        desc: "Penentuan rute pengiriman ke pelanggan yang lebih efisien.",
        icon: MdMap,
    }]
}, {
    name: "Toko dan Minimarket Lokal",
    cases: [{
        desc: "Rekomendasi Lokasi: Menentukan lokasi terbaik untuk membuka cabang baru berdasarkan data pasar.",
        icon: MdMap,
    }, {
        desc: "Optimasi Pengiriman Barang: Merancang rute distribusi barang yang lebih efisien.",
        icon: MdMap,
    }, {
        desc: "Identifikasi Pasar Baru: Mencari area dengan permintaan produk tertinggi untuk ekspansi.",
        icon: MdMap,
    }]
}, {
    name: "Kedai Kopi",
    cases: [{
        desc: "Penentuan lokasi strategis untuk cabang baru menggunakan Regional Economics Landscape.",
        icon: MdMap,
    }, {
        desc: "Pemantauan tren kompetitor untuk menentukan strategi layanan menggunakan Competition Strategy.",
        icon: MdMap,
    }, {
        desc: "Optimasi pengelolaan inventori bahan baku menggunakan Data Inventory.",
        icon: MdMap,
    }]
}]

const Client: React.FC<Page> = ({ device, dict, globalDict, locale }) => {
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

export default Client;
