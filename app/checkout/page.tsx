"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../components/CartProvider";
import { useUserProfile } from "../components/UserProfileProvider";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clear } = useCart();
  const { addresses, payments, defaultAddressId, defaultPaymentId } =
    useUserProfile();

  const [addressId, setAddressId] = useState("");
  const [paymentId, setPaymentId] = useState("");
  const effectiveAddressId = addressId || defaultAddressId || "";
  const effectivePaymentId = paymentId || defaultPaymentId || "";

  const tax = subtotal * 0.06;
  const total = subtotal + tax;

  const canSubmit =
    items.length > 0 &&
    Boolean(effectiveAddressId) &&
    Boolean(effectivePaymentId);

  const selectedAddress = useMemo(
    () => addresses.find((item) => item.id === effectiveAddressId),
    [addresses, effectiveAddressId]
  );
  const selectedPayment = useMemo(
    () => payments.find((item) => item.id === effectivePaymentId),
    [payments, effectivePaymentId]
  );

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 py-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Checkout
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Secure checkout
        </h1>
      </div>

      <section className="grid gap-6 lg:grid-cols-[0.65fr_0.35fr]">
        <div className="space-y-6">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
              Shipping information
            </p>
            {addresses.length === 0 ? (
              <p className="mt-4 text-sm text-slate-600">
                No saved addresses. Add one in Account settings.
              </p>
            ) : (
              <div className="mt-4 grid gap-3">
                {addresses.map((address) => (
                  <label
                    key={address.id}
                    className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                      effectiveAddressId === address.id
                        ? "border-amber-300 bg-amber-50"
                        : "border-slate-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="address"
                      checked={effectiveAddressId === address.id}
                      onChange={() => setAddressId(address.id)}
                    />
                    <div>
                      <p className="font-semibold text-slate-900">
                        {address.label}
                      </p>
                      <p className="text-slate-600">{address.name}</p>
                      <p className="text-slate-600">{address.line1}</p>
                      <p className="text-slate-600">
                        {address.city}, {address.state} {address.zip}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
              Payment
            </p>
            {payments.length === 0 ? (
              <p className="mt-4 text-sm text-slate-600">
                No saved payment methods. Add one in Account settings.
              </p>
            ) : (
              <div className="mt-4 grid gap-3">
                {payments.map((payment) => (
                  <label
                    key={payment.id}
                    className={`flex items-center gap-3 rounded-2xl border p-4 text-sm ${
                      effectivePaymentId === payment.id
                        ? "border-amber-300 bg-amber-50"
                        : "border-slate-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={effectivePaymentId === payment.id}
                      onChange={() => setPaymentId(payment.id)}
                    />
                    <div>
                      <p className="font-semibold text-slate-900">
                        {payment.brand} •••• {payment.last4}
                      </p>
                      <p className="text-slate-600">Expires {payment.expiry}</p>
                    </div>
                  </label>
                ))}
              </div>
            )}
          </div>

          <button
            className="w-full rounded-full bg-[#131921] px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!canSubmit}
            onClick={() => {
              clear();
              router.push("/order-confirmation");
            }}
          >
            Place order
          </button>
        </div>

        <div className="h-fit rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
            Order summary
          </p>
          <div className="mt-4 space-y-3 text-sm text-slate-700">
            <div className="flex items-center justify-between">
              <span>Items ({items.length})</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Taxes</span>
              <span>${tax.toFixed(2)}</span>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4 text-base font-semibold">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          {items.length === 0 && (
            <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-700">
              Your cart is empty. Add items before placing an order.
            </div>
          )}
          <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
            {selectedAddress
              ? `Deliver to ${selectedAddress.city}, ${selectedAddress.state}`
              : "Select a delivery address."}
            <br />
            {selectedPayment
              ? `Paying with ${selectedPayment.brand} •••• ${selectedPayment.last4}`
              : "Select a payment method."}
          </div>
        </div>
      </section>
    </main>
  );
}
