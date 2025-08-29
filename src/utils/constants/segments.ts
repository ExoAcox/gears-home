export interface Segment {
    name: string;
    href: string;
}

export const segmentsId = [
    {
        name: "Usaha Skala Menengah",
        href: "/segment/umkm",
    },
    {
        name: "Korporasi",
        href: "/segment/perusahaan",
    },
    {
        name: "Pemerintah",
        href: "/segment/pemerintah",
    },
];

export const segmentsEn = [
    {
        name: "Medium Enterprise",
        href: "/segment/umkm",
    },
    {
        name: "Corporation",
        href: "/segment/perusahaan",
    },
    {
        name: "Government",
        href: "/segment/pemerintah",
    },
];

export const getSegments = (locale: Locale = "id") => {
    return locale === "id" ? segmentsId : segmentsEn;
};
