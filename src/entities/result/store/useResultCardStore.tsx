import { create } from 'zustand'

interface USE_RESULT_CARD_STORE {
    cardRef : HTMLElement | null;
    SetCardRef : (element : HTMLElement) => void;
}

export const useResultCardStore = create<USE_RESULT_CARD_STORE>((set) => ({
    cardRef : null,
    SetCardRef(element) { set({ cardRef : element }) }
}))