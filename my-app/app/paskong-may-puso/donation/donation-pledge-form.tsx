"use client";

import { useState } from "react";

const controlClassName =
  "mt-2 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-stone-950 focus:ring-2 focus:ring-stone-950/15";
const fieldsetClassName = "rounded-2xl border border-stone-200 p-5 sm:p-6";

type DonationType = "goods" | "cash" | "both";
type PaymentMethod = "online" | "turnover";

export function DonationPledgeForm() {
  const [donationType, setDonationType] = useState<DonationType | "">("");
  const [donorType, setDonorType] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | "">("");

  const includesGoods = donationType === "goods" || donationType === "both";
  const includesCash = donationType === "cash" || donationType === "both";

  return (
    <form className="space-y-6">
      <div className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-stone-800" htmlFor="donor-email">Email <span aria-hidden="true">*</span></label>
          <input className={controlClassName} id="donor-email" name="email" type="email" autoComplete="email" placeholder="Your email" required />
        </div>
        <div>
          <label className="block text-sm font-semibold text-stone-800" htmlFor="donor-name">Full Name/Donor Name <span aria-hidden="true">*</span></label>
          <input className={controlClassName} id="donor-name" name="name" autoComplete="name" placeholder="Your answer" required />
        </div>
        <div>
          <label className="block text-sm font-semibold text-stone-800" htmlFor="donor-phone">Contact Number <span aria-hidden="true">*</span></label>
          <input className={controlClassName} id="donor-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your answer" required />
        </div>
        <div>
          <label className="block text-sm font-semibold text-stone-800" htmlFor="donor-facebook">Facebook link <span className="font-normal text-stone-500">(e.g., facebook.com/juandelacruz)</span> <span aria-hidden="true">*</span></label>
          <input className={controlClassName} id="donor-facebook" name="facebook" type="url" placeholder="https://facebook.com/your-profile" required />
        </div>
      </div>

      <fieldset className={fieldsetClassName}>
        <legend className="px-1 text-sm font-semibold text-stone-900">Are you donating as an individual or on behalf of an organization? <span aria-hidden="true">*</span></legend>
        <div className="mt-3 grid gap-3">
          {[
            ["individual", "Individual"],
            ["organization", "Organization / Company"],
            ["business", "Business / Establishment"],
            ["group", "Group / Community"],
            ["other", "Other"],
          ].map(([value, label]) => (
            <label key={value} className="flex items-center gap-3 text-sm text-stone-800">
              <input className="size-4 accent-stone-950" type="radio" name="donorType" value={value} onChange={() => setDonorType(value)} required />
              <span>{label}</span>
              {value === "other" && donorType === "other" ? (
                <input className="min-w-32 flex-1 border-b border-stone-300 bg-transparent px-2 py-1 outline-none focus:border-stone-950" name="donorTypeOther" aria-label="Other donor type" />
              ) : null}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className="block text-sm font-semibold text-stone-800" htmlFor="organization-name">Name of Organization / Business (if applicable)</label>
        <input className={controlClassName} id="organization-name" name="organizationName" placeholder="Your answer" />
      </div>

      <fieldset className={fieldsetClassName}>
        <legend className="px-1 text-sm font-semibold text-stone-900">What would you like to donate? <span aria-hidden="true">*</span></legend>
        <div className="mt-3 grid gap-3">
          {[
            ["goods", "Goods Donation"],
            ["cash", "Cash Donation"],
            ["both", "Both Goods and Cash"],
          ].map(([value, label]) => (
            <label key={value} className="flex items-center gap-3 text-sm text-stone-800">
              <input className="size-4 accent-stone-950" type="radio" name="donationType" value={value} onChange={() => setDonationType(value as DonationType)} required />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {includesGoods ? (
        <section aria-labelledby="goods-donation-title" className="space-y-5 border-t border-stone-200 pt-7">
          <h2 id="goods-donation-title" className="text-2xl font-semibold tracking-tight text-stone-950">Goods donation</h2>

          <fieldset className={fieldsetClassName}>
            <legend className="px-1 text-sm font-semibold text-stone-900">What goods would you like to contribute? <span aria-hidden="true">*</span></legend>
            <div className="mt-3 grid gap-3">
              {[
                "Rice",
                "Canned Goods",
                "Instant Noodles",
                "Grocery / Food Packs",
                "Biscuits and Snacks",
                "Bottled Water / Beverages",
                "Hygiene and Personal Care Kits",
                "School Supplies",
                "Clothing / Essential Items",
                "Christmas Gifts / Toys",
                "Packing Materials",
              ].map((item) => (
                <label key={item} className="flex items-start gap-3 text-sm leading-relaxed text-stone-800">
                  <input className="mt-1 size-4 accent-stone-950" type="checkbox" name="goodsTypes" value={item} />
                  <span>{item}</span>
                </label>
              ))}
              <label className="flex flex-wrap items-center gap-3 text-sm text-stone-800">
                <input className="size-4 accent-stone-950" type="checkbox" name="goodsTypes" value="other" />
                <span>Other:</span>
                <input className="min-w-32 flex-1 border-b border-stone-300 bg-transparent px-2 py-1 outline-none focus:border-stone-950" name="goodsOther" aria-label="Other goods" />
              </label>
            </div>
          </fieldset>

          <div>
            <label className="block text-sm font-semibold text-stone-800" htmlFor="goods-details">Please specify the items and quantities of your donation. <span aria-hidden="true">*</span></label>
            <p className="mt-2 text-sm italic leading-relaxed text-stone-500">Example: 10 kilograms of rice, 2 boxes of canned goods, 50 packs of instant noodles.</p>
            <textarea className={`${controlClassName} min-h-28 resize-y`} id="goods-details" name="goodsDetails" placeholder="Your answer" required />
          </div>

          <fieldset className={fieldsetClassName}>
            <legend className="px-1 text-sm font-semibold text-stone-900">What is the current status of your goods donation? <span aria-hidden="true">*</span></legend>
            <div className="mt-3 grid gap-3">
              {[
                "Ready for turnover",
                "Will be available on a later date",
                "Still to be purchased / prepared",
                "For coordination with the KONNEXPH team",
              ].map((status) => (
                <label key={status} className="flex items-start gap-3 text-sm leading-relaxed text-stone-800">
                  <input className="mt-1 size-4 accent-stone-950" type="radio" name="goodsStatus" value={status} required />
                  <span>{status}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className={fieldsetClassName}>
            <legend className="px-1 text-sm font-semibold text-stone-900">How would you prefer to turn over your donated goods? <span aria-hidden="true">*</span></legend>
            <div className="mt-3 grid gap-3">
              {[
                "Personal Drop-off",
                "Request for Pick-up",
                "Meet-up / Designated Turnover Point",
                "Coordinate with the KONNEXPH team",
              ].map((method) => (
                <label key={method} className="flex items-start gap-3 text-sm leading-relaxed text-stone-800">
                  <input className="mt-1 size-4 accent-stone-950" type="radio" name="goodsTurnoverMethod" value={method} required />
                  <span>{method}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label className="block text-sm font-semibold text-stone-800" htmlFor="goods-turnover-time">Preferred Date and Time of Turnover <span aria-hidden="true">*</span></label>
            <input className={controlClassName} id="goods-turnover-time" name="goodsTurnoverTime" placeholder="Your answer" required />
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-800" htmlFor="goods-turnover-location">Location / Area for Pick-up or Meet-up</label>
            <p id="goods-location-note" className="mt-1 text-sm italic leading-relaxed text-stone-500">Please provide your city or general location for initial coordination. Exact details may be discussed privately with our team.</p>
            <input className={controlClassName} id="goods-turnover-location" name="goodsTurnoverLocation" placeholder="Your answer" aria-describedby="goods-location-note" />
          </div>
        </section>
      ) : null}

      {includesCash ? (
        <section aria-labelledby="cash-donation-title" className="space-y-5 border-t border-stone-200 pt-7">
          <div>
            <h2 id="cash-donation-title" className="text-2xl font-semibold tracking-tight text-stone-950">Cash donation</h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">Please enter your intended or actual donation amount in Philippine pesos (PHP). For example: ₱500, ₱1,000, or ₱2,500.</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-800" htmlFor="cash-amount">How much would you like to donate? (PHP) <span aria-hidden="true">*</span></label>
            <input className={controlClassName} id="cash-amount" name="cashAmount" type="number" min="1" step="1" placeholder="e.g. 1000" required />
          </div>

          <fieldset className={fieldsetClassName}>
            <legend className="px-1 text-sm font-semibold text-stone-900">How would you like to send your cash donation? <span aria-hidden="true">*</span></legend>
            <div className="mt-3 grid gap-3">
              <label className="flex items-center gap-3 text-sm text-stone-800">
                <input className="size-4 accent-stone-950" type="radio" name="paymentMethod" value="online" onChange={() => setPaymentMethod("online")} required />
                <span>GCash / Bank Transfer / Online Payment</span>
              </label>
              <label className="flex items-center gap-3 text-sm text-stone-800">
                <input className="size-4 accent-stone-950" type="radio" name="paymentMethod" value="turnover" onChange={() => setPaymentMethod("turnover")} required />
                <span>Cash (Personal Turnover)</span>
              </label>
            </div>
          </fieldset>

          {paymentMethod === "online" ? (
            <div className="space-y-5">
              <div className="rounded-2xl bg-stone-50 p-5 sm:p-6">
                <p className="font-semibold text-stone-950">Online payment details</p>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">You may send your contribution through either of these payment channels:</p>
                <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-stone-200 bg-white p-4">
                    <dt className="font-semibold text-stone-950">GCash</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-stone-700"><span className="font-medium">Account Name:</span> Konnex PH<br /><span className="font-medium">Account Number:</span> 0927 151 9668</dd>
                  </div>
                  <div className="rounded-xl border border-stone-200 bg-white p-4">
                    <dt className="font-semibold text-stone-950">BDO Bank Transfer</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-stone-700"><span className="font-medium">Account Name:</span> KONNEXPH<br /><span className="font-medium">Account Number:</span> 0130 7006 0360</dd>
                  </div>
                </dl>
                <p className="mt-4 text-sm font-medium text-stone-700">No amount is too small. Your generosity goes a long way.</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-stone-800" htmlFor="payment-proof">Upload your proof of payment / transaction receipt</label>
                <p className="mt-1 text-sm leading-relaxed text-stone-500">Please upload a clear screenshot or copy of your transaction receipt. Make sure the amount and transaction details are visible.</p>
                <input className="mt-3 block w-full text-sm text-stone-700 file:mr-4 file:rounded-full file:border-0 file:bg-stone-950 file:px-4 file:py-2 file:font-semibold file:text-white hover:file:bg-stone-700" id="payment-proof" name="paymentProof" type="file" accept="image/*,.pdf" />
                <p className="mt-1 text-xs text-stone-500">Upload one file, up to 10 MB.</p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-stone-800" htmlFor="transaction-date">Date of Transaction</label>
                  <input className={controlClassName} id="transaction-date" name="transactionDate" type="date" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-stone-800" htmlFor="transaction-reference">Reference Number / Transaction ID</label>
                  <input className={controlClassName} id="transaction-reference" name="transactionReference" placeholder="Your answer" />
                </div>
              </div>
            </div>
          ) : null}

          {paymentMethod === "turnover" ? (
            <div>
              <label className="block text-sm font-semibold text-stone-800" htmlFor="turnover-details">Preferred schedule and location for cash turnover</label>
              <textarea className={`${controlClassName} min-h-24 resize-y`} id="turnover-details" name="turnoverDetails" placeholder="Share a preferred time and place for coordination." />
            </div>
          ) : null}
        </section>
      ) : null}

      <button className="rounded-full bg-stone-300 px-6 py-3 font-semibold text-stone-600" type="button" disabled>
        Submit pledge
      </button>
    </form>
  );
}
