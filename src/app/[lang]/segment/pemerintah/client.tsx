"use client";

import { Wrapper } from "@components/layout";

import { Description, Usecase, ContactUs, Footer, Testimony } from "@features/global/components";

import { MdMap } from "react-icons/md";
import { Hero } from "@features/segment/components";

import background from "@images/background/segment_hero_pemerintah.jpg"

const usecases = [{
    name: "Transportasi Cerdas Berbasis Data",
    cases: [{
        desc: "Pemetaan dan Analisis Pola Lalu Lintas untuk Efisiensi Transportasi.",
        icon: MdMap,
    }, {
        desc: "Perencanaan Infrastruktur Transportasi untuk Aksesibilitas dan Efisiensi.",
        icon: MdMap,
    }, {
        desc: "Transportasi Publik dengan Layanan Kesehatan untuk Aksesibilitas.",
        icon: MdMap,
    }]
}, {
    name: "Perencanaan Tata Ruang dan Wilayah",
    cases: [{
        desc: "Analisis kesesuaian lahan: Mengidentifikasi lahan potensial untuk pembangunan infrastruktur atau permukiman baru.",
        icon: MdMap,
    }, {
        desc: "Pemetaan wilayah rentan bencana: Menentukan area rawan banjir atau longsor untuk perencanaan mitigasi bencana.",
        icon: MdMap,
    }, {
        desc: "Optimalisasi transportasi publik: Merancang jalur transportasi publik berdasarkan data mobilitas penduduk.",
        icon: MdMap,
    }]
}, {
    name: "Pemetaan Risiko Bencana",
    cases: [{
        desc: "Memetakan area rawan bencana banjir.",
        icon: MdMap,
    }, {
        desc: "Memetakan area rawan bencana longsor.",
        icon: MdMap,
    }, {
        desc: "Memetakan area rawan bencana gempa.",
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
