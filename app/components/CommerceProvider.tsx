"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useHasHydrated } from "./useHasHydrated";

const STORAGE_KEY = "amzonia_prefs";

type CommerceState = {
  wishlist: string[];
  compare: string[];
  recentlyViewed: string[];
  recentSearches: string[];
};

type CommerceContextValue = CommerceState & {
  toggleWishlist: (slug: string) => void;
  toggleCompare: (slug: string) => void;
  addRecentView: (slug: string) => void;
  addSearch: (query: string) => void;
  clearSearches: () => void;
};

const CommerceContext = createContext<CommerceContextValue | null>(null);

const defaultState: CommerceState = {
  wishlist: [],
  compare: [],
  recentlyViewed: [],
  recentSearches: [],
};

function loadInitialCommerceState(): CommerceState {
  if (typeof window === "undefined") {
    return defaultState;
  }
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return defaultState;
  }
  try {
    const parsed = JSON.parse(stored) as CommerceState;
    return { ...defaultState, ...parsed };
  } catch {
    return defaultState;
  }
}

function uniquePush(list: string[], value: string, limit = 10) {
  const next = [value, ...list.filter((item) => item !== value)];
  return next.slice(0, limit);
}

export function CommerceProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CommerceState>(loadInitialCommerceState);
  const hydrated = useHasHydrated();
  const visibleState = hydrated ? state : defaultState;

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const toggleWishlist = useCallback((slug: string) => {
    setState((prev) => ({
      ...prev,
      wishlist: prev.wishlist.includes(slug)
        ? prev.wishlist.filter((item) => item !== slug)
        : [...prev.wishlist, slug],
    }));
  }, []);

  const toggleCompare = useCallback((slug: string) => {
    setState((prev) => {
      const exists = prev.compare.includes(slug);
      if (exists) {
        return { ...prev, compare: prev.compare.filter((item) => item !== slug) };
      }
      const next = [...prev.compare, slug].slice(0, 4);
      return { ...prev, compare: next };
    });
  }, []);

  const addRecentView = useCallback((slug: string) => {
    setState((prev) => ({
      ...prev,
      recentlyViewed: uniquePush(prev.recentlyViewed, slug, 12),
    }));
  }, []);

  const addSearch = useCallback((query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      recentSearches: uniquePush(prev.recentSearches, trimmed, 8),
    }));
  }, []);

  const clearSearches = useCallback(() => {
    setState((prev) => ({ ...prev, recentSearches: [] }));
  }, []);

  const value = useMemo(
    () => ({
      ...visibleState,
      toggleWishlist,
      toggleCompare,
      addRecentView,
      addSearch,
      clearSearches,
    }),
    [
      visibleState,
      toggleWishlist,
      toggleCompare,
      addRecentView,
      addSearch,
      clearSearches,
    ]
  );

  return (
    <CommerceContext.Provider value={value}>
      {children}
    </CommerceContext.Provider>
  );
}

export function useCommerce() {
  const ctx = useContext(CommerceContext);
  if (!ctx) {
    throw new Error("useCommerce must be used within CommerceProvider");
  }
  return ctx;
}
