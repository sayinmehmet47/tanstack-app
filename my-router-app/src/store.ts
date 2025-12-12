import { Store } from "@tanstack/react-store";

// Define the store state type
interface AppState {
  theme: "light" | "dark";
  favorites: number[];
  sidebarOpen: boolean;
}

// Initial state
const initialState: AppState = {
  theme: "light",
  favorites: [],
  sidebarOpen: true,
};

// Create the store
export const appStore = new Store<AppState>(initialState);

// Helper actions for cleaner API
export const actions = {
  toggleTheme: () => {
    appStore.setState((state) => ({
      ...state,
      theme: state.theme === "light" ? "dark" : "light",
    }));
  },

  addFavorite: (postId: number) => {
    appStore.setState((state) => ({
      ...state,
      favorites: state.favorites.includes(postId)
        ? state.favorites
        : [...state.favorites, postId],
    }));
  },

  removeFavorite: (postId: number) => {
    appStore.setState((state) => ({
      ...state,
      favorites: state.favorites.filter((id) => id !== postId),
    }));
  },

  toggleFavorite: (postId: number) => {
    appStore.setState((state) => ({
      ...state,
      favorites: state.favorites.includes(postId)
        ? state.favorites.filter((id) => id !== postId)
        : [...state.favorites, postId],
    }));
  },

  toggleSidebar: () => {
    appStore.setState((state) => ({
      ...state,
      sidebarOpen: !state.sidebarOpen,
    }));
  },
};

// Selectors for common state slices
export const selectors = {
  isFavorite: (state: AppState, postId: number) =>
    state.favorites.includes(postId),
  favoritesCount: (state: AppState) => state.favorites.length,
};
