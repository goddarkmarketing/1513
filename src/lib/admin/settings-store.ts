"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  defaultSiteSettings,
  type CancelPolicySettings,
  type CharterSettings,
  type ContactSettings,
  type PaymentSettings,
  type RentalDepositSettings,
  type SiteSettings,
  type StaffAccount,
} from "@/lib/admin/settings";
import { siteConfig } from "@/lib/site-config";

interface SettingsState extends SiteSettings {
  updatedAt: string | null;
  saveContact: (contact: ContactSettings) => void;
  savePayment: (payment: PaymentSettings) => void;
  saveCharter: (charter: CharterSettings) => void;
  saveCancelPolicy: (cancelPolicy: CancelPolicySettings) => void;
  saveRentalDeposits: (rentalDeposits: RentalDepositSettings) => void;
  saveStaff: (staff: StaffAccount[]) => void;
  resetSettings: () => void;
}

const mark = () => new Date().toISOString();

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...defaultSiteSettings(),
      updatedAt: null,
      saveContact: (contact) => set({ contact, updatedAt: mark() }),
      savePayment: (payment) => set({ payment, updatedAt: mark() }),
      saveCharter: (charter) => set({ charter, updatedAt: mark() }),
      saveCancelPolicy: (cancelPolicy) =>
        set({ cancelPolicy, updatedAt: mark() }),
      saveRentalDeposits: (rentalDeposits) =>
        set({ rentalDeposits, updatedAt: mark() }),
      saveStaff: (staff) => set({ staff, updatedAt: mark() }),
      resetSettings: () =>
        set({ ...defaultSiteSettings(), updatedAt: null }),
    }),
    {
      name: "klt-settings",
      version: 5,
      migrate: (persistedState, version) => {
        const state = (persistedState ?? {}) as Partial<SettingsState>;
        const defaults = defaultSiteSettings();
        const next = {
          contact: {
            ...defaults.contact,
            ...(state.contact ?? {}),
          },
          payment: state.payment ?? defaults.payment,
          charter: state.charter ?? defaults.charter,
          cancelPolicy: state.cancelPolicy ?? defaults.cancelPolicy,
          rentalDeposits: state.rentalDeposits ?? defaults.rentalDeposits,
          staff: state.staff ?? [],
          updatedAt: state.updatedAt ?? null,
        };
        if (version < 2) {
          return {
            ...next,
            ...defaults,
            contact: {
              ...defaults.contact,
              ...(state.contact ?? {}),
              phone: defaults.contact.phone,
              email: defaults.contact.email,
              whatsapp: defaults.contact.whatsapp,
              line: defaults.contact.whatsapp,
              address: defaults.contact.address,
            },
            payment: defaults.payment,
          };
        }
        if (version < 3) {
          return {
            ...next,
            contact: {
              ...defaults.contact,
              ...(state.contact ?? {}),
              phone: defaults.contact.phone,
              email: defaults.contact.email,
              whatsapp: defaults.contact.whatsapp,
              line: defaults.contact.whatsapp,
              address: defaults.contact.address,
            },
          };
        }
        if (version < 4) {
          return {
            ...next,
            contact: {
              ...next.contact,
              address: defaults.contact.address,
            },
          };
        }
        if (version < 5) {
          return {
            ...next,
            payment: {
              ...defaults.payment,
              ...(state.payment ?? {}),
              methods: defaults.payment.methods,
            },
          };
        }
        return next;
      },
      partialize: (state) => ({
        contact: state.contact,
        payment: state.payment,
        charter: state.charter,
        cancelPolicy: state.cancelPolicy,
        rentalDeposits: state.rentalDeposits,
        staff: state.staff,
        updatedAt: state.updatedAt,
      }),
    }
  )
);

function live(): SiteSettings {
  if (typeof window === "undefined") return defaultSiteSettings();
  const state = useSettingsStore.getState();
  return {
    contact: state.contact,
    payment: state.payment,
    charter: state.charter,
    cancelPolicy: state.cancelPolicy,
    rentalDeposits: state.rentalDeposits,
    staff: state.staff,
  };
}

export function getActiveContact() {
  const contact = live().contact;
  return {
    ...siteConfig,
    ...contact,
    whatsapp: contact.whatsapp || contact.line || siteConfig.whatsapp,
    facebook: contact.facebook || siteConfig.facebook,
  };
}

export function getActivePaymentSettings() {
  return live().payment;
}

export function getActiveCharterRates() {
  return live().charter;
}

export function getActiveCancelPolicy() {
  return live().cancelPolicy;
}

export function getActiveRentalDeposits() {
  return live().rentalDeposits;
}

export function getActiveStaff() {
  return live().staff;
}

export function useSiteContact() {
  const contact = useSettingsStore((s) => s.contact);
  return {
    ...siteConfig,
    ...contact,
    whatsapp: contact.whatsapp || contact.line || siteConfig.whatsapp,
    facebook: contact.facebook || siteConfig.facebook,
  };
}

export function useSettingsRevision() {
  return useSettingsStore((s) => s.updatedAt);
}
