import IconBusiness from "@images/vector/icon_industry_business.svg";
import IconEducation from "@images/vector/icon_industry_education.svg";
import IconFmcg from "@images/vector/icon_industry_fmcg.svg";
import IconFnb from "@images/vector/icon_industry_fnb.svg";
import IconHealth from "@images/vector/icon_industry_health.svg";
import IconLogistic from "@images/vector/icon_industry_logistic.svg";
import IconRetail from "@images/vector/icon_industry_retail.svg";

export interface Industry {
    name: string;
    title: string;
    desc: string;
    icon: React.ElementType;
    href: string;
    image: string;
}

export const industriesId = [
    {
        name: "Kesehatan",
        title: "Dapatkan Insight Potensi Lokasi untuk Industri",
        desc: "Tingkatkan efisiensi layanan, pengelolaan alat kesehatan, dan pencatatan data pasien.",
        icon: IconHealth,
        href: "/industry/kesehatan",
        image: "/images/background/industry_hero_kesehatan.jpg",
    },
    {
        name: "Keuangan",
        title: "Dapatkan Insight Potensi Lokasi untuk Industri",
        desc: "Tingkatkan keamanan, otomasi, dan pengelolaan data untuk perbankan, asuransi, serta fintech.",
        icon: IconBusiness,
        href: "/industry/keuangan",
        image: "/images/background/industry_hero_keuangan.jpg",
    },
    {
        name: "Pendidikan",
        title: "Dapatkan Insight Potensi Lokasi untuk Industri",
        desc: "Kelola administrasi, atur jadwal, dan kehadiran peserta didik di lembaga pendidikan serta platform pembelajaran online dengan lebih mudah.",
        icon: IconEducation,
        href: "/industry/edukasi",
        image: "/images/background/industry_hero_edukasi.jpg",
    },
    {
        name: "Logistik",
        title: "Ketahui Potensi Lokasi untuk Industri",
        desc: "Mendukung optimalisasi sistem pengelolaan gudang, pengiriman, dan pelacakan barang.",
        icon: IconLogistic,
        href: "/industry/logistik",
        image: "/images/background/industry_hero_logistik.jpg",
    },
    {
        name: "FMCG",
        title: "Ketahui Potensi Lokasi untuk Industri",
        desc: "Tingkatkan efisiensi operasional, manajemen stok, dan analisis penjualan yang komprehensif untuk perusahaab FMCG.",
        icon: IconFmcg,
        href: "/industry/fmcg",
        image: "/images/background/industry_hero_fmcg.jpg",
    },
    {
        name: "Retail",
        title: "Optimalkan Potensi Lokasi Industri",
        desc: "Tingkatkan efisiensi proses distribusi, pengalaman pelanggan, dan pengelolaan dengan solusi yang mendukung pertumbuhan bisnis retail.",
        icon: IconRetail,
        href: "/industry/retail",
        image: "/images/background/industry_hero_retail.jpg",
    },
    {
        name: "Food & Beverage",
        title: "Optimalkan Potensi Lokasi Industri",
        desc: "Nikmati kemudahan dalam pencatatan pesanan, pengelolaan bahan baku, dan analisis kompetitor berdasarkan lokasi atau cabang untuk bisnis F&B.",
        icon: IconFnb,
        href: "/industry/fnb",
        image: "/images/background/industry_hero_fnb.jpg",
    },
];

export const industriesEn = [
    {
        name: "Healthcare",
        title: "Get Location Potential Insights for the",
        desc: "Enhance service efficiency, medical equipment management, and record patient data.",
        icon: IconHealth,
        href: "/industry/kesehatan",
        image: "/images/background/industry_hero_kesehatan.jpg",
    },
    {
        name: "Finance",
        title: "Get Location Potential Insights for the",
        desc: "Enhance security, automation, and data management for banking, insurance, and fintech.",
        icon: IconBusiness,
        href: "/industry/keuangan",
        image: "/images/background/industry_hero_keuangan.jpg",
    },
    {
        name: "Education",
        title: "Get Location Potential Insights for the",
        desc: "Manage students administration, schedule, and attendance at educational institutions and online learning platforms more easily.",
        icon: IconEducation,
        href: "/industry/edukasi",
        image: "/images/background/industry_hero_edukasi.jpg",
    },
    {
        name: "Logistics",
        title: "Discover Location Potential for the",
        desc: "Support optimizing warehouse management, shipping, and tracking systems.",
        icon: IconLogistic,
        href: "/industry/logistik",
        image: "/images/background/industry_hero_logistik.jpg",
    },
    {
        name: "FMCG",
        title: "Discover Location Potential for the",
        desc: "Improve operational efficiency, stock management, and get comprehensive sales analysis for FMCG companies.",
        icon: IconFmcg,
        href: "/industry/fmcg",
        image: "/images/background/industry_hero_fmcg.jpg",
    },
    {
        name: "Retail",
        title: "Optimize Location Potential for the",
        desc: "Enhance distribution process efficiency, customer experience, and management with solutions that support retail business growth.",
        icon: IconRetail,
        href: "/industry/retail",
        image: "/images/background/industry_hero_retail.jpg",
    },
    {
        name: "Food & Beverage",
        title: "Optimize Location Potential for the",
        desc: "Track customer orders, manage resources, and get competitor analysis based on the location or branch of your F&B businesses.",
        icon: IconFnb,
        href: "/industry/fnb",
        image: "/images/background/industry_hero_fnb.jpg",
    },
];

export const getIndustries = (locale: Locale = "id") => {
    return locale === "id" ? industriesId : industriesEn;
};
