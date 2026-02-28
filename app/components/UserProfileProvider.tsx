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

const STORAGE_KEY = "amzonia_user";

type Address = {
  id: string;
  label: string;
  name: string;
  line1: string;
  city: string;
  state: string;
  zip: string;
  country: string;
};

type PaymentMethod = {
  id: string;
  brand: string;
  last4: string;
  expiry: string;
};

type Profile = {
  name: string;
  email: string;
  phone: string;
};

type UserProfileState = {
  profile: Profile;
  addresses: Address[];
  payments: PaymentMethod[];
  defaultAddressId: string | null;
  defaultPaymentId: string | null;
};

type UserProfileContextValue = UserProfileState & {
  updateProfile: (profile: Profile) => void;
  addAddress: (address: Address) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  addPayment: (payment: PaymentMethod) => void;
  removePayment: (id: string) => void;
  setDefaultPayment: (id: string) => void;
};

const defaultState: UserProfileState = {
  profile: { name: "Alex Harper", email: "alex@e-commerce.com", phone: "" },
  addresses: [],
  payments: [],
  defaultAddressId: null,
  defaultPaymentId: null,
};

function loadInitialUserProfile(): UserProfileState {
  if (typeof window === "undefined") {
    return defaultState;
  }
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return defaultState;
  }
  try {
    const parsed = JSON.parse(stored) as UserProfileState;
    return { ...defaultState, ...parsed };
  } catch {
    return defaultState;
  }
}

const UserProfileContext = createContext<UserProfileContextValue | null>(null);

export function UserProfileProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<UserProfileState>(loadInitialUserProfile);
  const hydrated = useHasHydrated();
  const visibleState = hydrated ? state : defaultState;

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const updateProfile = useCallback((profile: Profile) => {
    setState((prev) => ({ ...prev, profile }));
  }, []);

  const addAddress = useCallback((address: Address) => {
    setState((prev) => ({
      ...prev,
      addresses: [address, ...prev.addresses],
      defaultAddressId: prev.defaultAddressId ?? address.id,
    }));
  }, []);

  const removeAddress = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      addresses: prev.addresses.filter((item) => item.id !== id),
      defaultAddressId:
        prev.defaultAddressId === id ? null : prev.defaultAddressId,
    }));
  }, []);

  const setDefaultAddress = useCallback((id: string) => {
    setState((prev) => ({ ...prev, defaultAddressId: id }));
  }, []);

  const addPayment = useCallback((payment: PaymentMethod) => {
    setState((prev) => ({
      ...prev,
      payments: [payment, ...prev.payments],
      defaultPaymentId: prev.defaultPaymentId ?? payment.id,
    }));
  }, []);

  const removePayment = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      payments: prev.payments.filter((item) => item.id !== id),
      defaultPaymentId:
        prev.defaultPaymentId === id ? null : prev.defaultPaymentId,
    }));
  }, []);

  const setDefaultPayment = useCallback((id: string) => {
    setState((prev) => ({ ...prev, defaultPaymentId: id }));
  }, []);

  const value = useMemo(
    () => ({
      ...visibleState,
      updateProfile,
      addAddress,
      removeAddress,
      setDefaultAddress,
      addPayment,
      removePayment,
      setDefaultPayment,
    }),
    [
      visibleState,
      updateProfile,
      addAddress,
      removeAddress,
      setDefaultAddress,
      addPayment,
      removePayment,
      setDefaultPayment,
    ]
  );

  return (
    <UserProfileContext.Provider value={value}>
      {children}
    </UserProfileContext.Provider>
  );
}

export function useUserProfile() {
  const ctx = useContext(UserProfileContext);
  if (!ctx) {
    throw new Error("useUserProfile must be used within UserProfileProvider");
  }
  return ctx;
}
