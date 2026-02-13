import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface UserDetails {
  name: string;
  employmentType: "salaried" | "professional" | "self-employed" | "";
  annualIncome: number;
  spendingCategories: string[];
}

export interface BookmarkedCard {
  id: string;
  name: string;
  bank: string;
}

interface UserState {
  isLoggedIn: boolean;
  userName: string;
  userDetails: UserDetails;
  bookmarkedCards: BookmarkedCard[];
  selectedCardType: string;
  compareCards: string[];
  login: (name: string) => void;
  logout: () => void;
  setUserDetails: (details: Partial<UserDetails>) => void;
  setSelectedCardType: (type: string) => void;
  toggleBookmark: (card: BookmarkedCard) => void;
  isBookmarked: (cardId: string) => boolean;
  addToCompare: (cardId: string) => void;
  removeFromCompare: (cardId: string) => void;
  clearCompare: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      isLoggedIn: false,
      userName: "",
      userDetails: {
        name: "",
        employmentType: "",
        annualIncome: 0,
        spendingCategories: [],
      },
      bookmarkedCards: [],
      selectedCardType: "",
      compareCards: [],

      login: (name) => set({ isLoggedIn: true, userName: name }),
      logout: () => set({ isLoggedIn: false, userName: "", userDetails: { name: "", employmentType: "", annualIncome: 0, spendingCategories: [] } }),

      setUserDetails: (details) =>
        set((state) => ({
          userDetails: { ...state.userDetails, ...details },
        })),

      setSelectedCardType: (type) => set({ selectedCardType: type }),

      toggleBookmark: (card) =>
        set((state) => {
          const exists = state.bookmarkedCards.find((c) => c.id === card.id);
          if (exists) {
            return { bookmarkedCards: state.bookmarkedCards.filter((c) => c.id !== card.id) };
          }
          return { bookmarkedCards: [...state.bookmarkedCards, card] };
        }),

      isBookmarked: (cardId) => get().bookmarkedCards.some((c) => c.id === cardId),

      addToCompare: (cardId) =>
        set((state) => {
          if (state.compareCards.length >= 2) return state;
          if (state.compareCards.includes(cardId)) return state;
          return { compareCards: [...state.compareCards, cardId] };
        }),

      removeFromCompare: (cardId) =>
        set((state) => ({
          compareCards: state.compareCards.filter((id) => id !== cardId),
        })),

      clearCompare: () => set({ compareCards: [] }),
    }),
    {
      name: "cardmatch-user-storage",
    }
  )
);
