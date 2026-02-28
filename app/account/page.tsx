"use client";

import { useState } from "react";
import { useUserProfile } from "../components/UserProfileProvider";

export default function AccountPage() {
  const {
    profile,
    updateProfile,
    addresses,
    payments,
    addAddress,
    removeAddress,
    setDefaultAddress,
    defaultAddressId,
    addPayment,
    removePayment,
    setDefaultPayment,
    defaultPaymentId,
  } = useUserProfile();

  const [profileForm, setProfileForm] = useState(profile);
  const [addressForm, setAddressForm] = useState({
    label: "Home",
    name: "",
    line1: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  });
  const [paymentForm, setPaymentForm] = useState({
    brand: "Visa",
    last4: "",
    expiry: "",
  });

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 py-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Account
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Welcome back
        </h1>
      </div>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
            Profile
          </p>
          <div className="mt-4 grid gap-3">
            <input
              value={profileForm.name}
              onChange={(event) =>
                setProfileForm((prev) => ({ ...prev, name: event.target.value }))
              }
              className="rounded-2xl border border-slate-200 px-4 py-3 text-sm"
              placeholder="Name"
            />
            <input
              value={profileForm.email}
              onChange={(event) =>
                setProfileForm((prev) => ({ ...prev, email: event.target.value }))
              }
              className="rounded-2xl border border-slate-200 px-4 py-3 text-sm"
              placeholder="Email"
            />
            <input
              value={profileForm.phone}
              onChange={(event) =>
                setProfileForm((prev) => ({ ...prev, phone: event.target.value }))
              }
              className="rounded-2xl border border-slate-200 px-4 py-3 text-sm"
              placeholder="Phone"
            />
            <button
              onClick={() => updateProfile(profileForm)}
              className="rounded-full bg-[#131921] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white"
            >
              Save profile
            </button>
          </div>
        </div>

        <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
            Address book
          </p>
          <div className="mt-4 grid gap-3">
            <input
              value={addressForm.label}
              onChange={(event) =>
                setAddressForm((prev) => ({ ...prev, label: event.target.value }))
              }
              className="rounded-2xl border border-slate-200 px-4 py-3 text-sm"
              placeholder="Label (Home, Work)"
            />
            <input
              value={addressForm.name}
              onChange={(event) =>
                setAddressForm((prev) => ({ ...prev, name: event.target.value }))
              }
              className="rounded-2xl border border-slate-200 px-4 py-3 text-sm"
              placeholder="Recipient name"
            />
            <input
              value={addressForm.line1}
              onChange={(event) =>
                setAddressForm((prev) => ({ ...prev, line1: event.target.value }))
              }
              className="rounded-2xl border border-slate-200 px-4 py-3 text-sm"
              placeholder="Street address"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                value={addressForm.city}
                onChange={(event) =>
                  setAddressForm((prev) => ({ ...prev, city: event.target.value }))
                }
                className="rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                placeholder="City"
              />
              <input
                value={addressForm.state}
                onChange={(event) =>
                  setAddressForm((prev) => ({ ...prev, state: event.target.value }))
                }
                className="rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                placeholder="State"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                value={addressForm.zip}
                onChange={(event) =>
                  setAddressForm((prev) => ({ ...prev, zip: event.target.value }))
                }
                className="rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                placeholder="ZIP"
              />
              <input
                value={addressForm.country}
                onChange={(event) =>
                  setAddressForm((prev) => ({ ...prev, country: event.target.value }))
                }
                className="rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                placeholder="Country"
              />
            </div>
            <button
              onClick={() => {
                addAddress({ id: crypto.randomUUID(), ...addressForm });
                setAddressForm({
                  label: "Home",
                  name: "",
                  line1: "",
                  city: "",
                  state: "",
                  zip: "",
                  country: "",
                });
              }}
              className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700"
            >
              Add address
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {addresses.map((address) => (
              <div
                key={address.id}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-900">
                    {address.label}
                  </p>
                  <button
                    onClick={() => removeAddress(address.id)}
                    className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400"
                  >
                    Remove
                  </button>
                </div>
                <p className="text-xs text-slate-600">{address.name}</p>
                <p className="text-xs text-slate-600">{address.line1}</p>
                <p className="text-xs text-slate-600">
                  {address.city}, {address.state} {address.zip}
                </p>
                <button
                  onClick={() => setDefaultAddress(address.id)}
                  className={`mt-2 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${
                    defaultAddressId === address.id
                      ? "bg-emerald-100 text-emerald-700"
                      : "border border-slate-200 text-slate-500"
                  }`}
                >
                  {defaultAddressId === address.id ? "Default" : "Set default"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Payment methods
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <input
            value={paymentForm.brand}
            onChange={(event) =>
              setPaymentForm((prev) => ({ ...prev, brand: event.target.value }))
            }
            className="rounded-2xl border border-slate-200 px-4 py-3 text-sm"
            placeholder="Brand"
          />
          <input
            value={paymentForm.last4}
            onChange={(event) =>
              setPaymentForm((prev) => ({ ...prev, last4: event.target.value }))
            }
            className="rounded-2xl border border-slate-200 px-4 py-3 text-sm"
            placeholder="Last 4 digits"
          />
          <input
            value={paymentForm.expiry}
            onChange={(event) =>
              setPaymentForm((prev) => ({ ...prev, expiry: event.target.value }))
            }
            className="rounded-2xl border border-slate-200 px-4 py-3 text-sm"
            placeholder="Expiry (MM/YY)"
          />
        </div>
        <button
          onClick={() => {
            addPayment({ id: crypto.randomUUID(), ...paymentForm });
            setPaymentForm({ brand: "Visa", last4: "", expiry: "" });
          }}
          className="mt-4 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700"
        >
          Add payment method
        </button>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {payments.map((payment) => (
            <div
              key={payment.id}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-900">
                  {payment.brand} •••• {payment.last4}
                </p>
                <button
                  onClick={() => removePayment(payment.id)}
                  className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400"
                >
                  Remove
                </button>
              </div>
              <p className="text-xs text-slate-600">Expires {payment.expiry}</p>
              <button
                onClick={() => setDefaultPayment(payment.id)}
                className={`mt-2 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${
                  defaultPaymentId === payment.id
                    ? "bg-emerald-100 text-emerald-700"
                    : "border border-slate-200 text-slate-500"
                }`}
              >
                {defaultPaymentId === payment.id ? "Default" : "Set default"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
