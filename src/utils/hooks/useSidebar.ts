import { create } from "zustand";

export const useSidebar = create<{ contactUs: boolean; usecase: boolean; set: (data: object) => void }>((set) => ({
    contactUs: false,
    usecase: false,
    set: (data) => set((state) => ({ ...state, ...data })),
}));
