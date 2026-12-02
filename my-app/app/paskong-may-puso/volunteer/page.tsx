import type { Metadata } from "next";
import { formControlClassName, ParticipationFormLayout } from "../form-layout";

export const metadata: Metadata = {
  title: "Volunteer Form | Paskong May Puso | Konnex PH",
  description: "Sign up to volunteer for the Paskong May Puso community outreach.",
};

export default function VolunteerFormPage() {
  return (
    <ParticipationFormLayout
      title="Volunteer sign-up"
      description="Thank you for your interest in volunteering for the Paskong May Puso: Outreach Program."
    >
      <div className="mb-8 space-y-6 text-stone-700">
        <p className="leading-relaxed">
          We are looking for people willing to lend their time, effort, vehicles,
          and skills to help make this outreach possible. Please fill out this
          form so we can properly organize our volunteers and logistics for the
          event.
        </p>

        <div>
          <h2 className="text-sm font-bold tracking-wide text-stone-950">EVENT DETAILS</h2>
          <dl className="mt-3 space-y-3">
            <div className="flex gap-3">
              <dt aria-hidden="true">📅</dt>
              <dd><span className="font-semibold text-stone-950">Date:</span> <time dateTime="2026-12-19">December 19, 2026 (Saturday)</time></dd>
            </div>
            <div className="flex gap-3">
              <dt aria-hidden="true">⏰</dt>
              <dd><span className="font-semibold text-stone-950">Time:</span> To be announced</dd>
            </div>
            <div className="flex gap-3">
              <dt aria-hidden="true">📍</dt>
              <dd><span className="font-semibold text-stone-950">Venue:</span> Marikina Covered Court (specific court to follow)</dd>
            </div>
          </dl>
        </div>

        <p className="leading-relaxed">
          Further details and updates regarding the program, schedule, and
          volunteer assignments will be announced soon. We will personally
          contact registered volunteers to share important announcements and
          additional information.
        </p>

        <p className="font-medium leading-relaxed text-stone-950">
          Every helping hand matters. Thank you for being part of something
          bigger!
        </p>
      </div>

      <form className="space-y-5">
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-stone-800" htmlFor="volunteer-email">Email <span aria-hidden="true">*</span></label>
            <input className={formControlClassName} id="volunteer-email" name="email" type="email" autoComplete="email" placeholder="Your email" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-stone-800" htmlFor="volunteer-name">Full Name <span aria-hidden="true">*</span></label>
            <input className={formControlClassName} id="volunteer-name" name="name" autoComplete="name" placeholder="Your answer" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-stone-800" htmlFor="volunteer-phone">Contact Number <span aria-hidden="true">*</span></label>
            <input className={formControlClassName} id="volunteer-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your answer" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-stone-800" htmlFor="volunteer-facebook">Facebook link <span className="font-normal text-stone-500">(e.g., facebook.com/juandelacruz)</span> <span aria-hidden="true">*</span></label>
            <input className={formControlClassName} id="volunteer-facebook" name="facebook" type="url" placeholder="https://facebook.com/your-profile" required />
          </div>
        </div>

        <fieldset className="rounded-2xl border border-stone-200 p-5 sm:p-6" aria-describedby="volunteer-help-note">
          <legend className="px-1 text-sm font-semibold text-stone-900">How would you like to help? <span aria-hidden="true">*</span></legend>
          <p id="volunteer-help-note" className="mt-1 text-sm text-stone-500">Select all that apply.</p>
          <div className="mt-4 grid gap-3">
            {[
              "Manpower / Physical Assistance",
              "Transportation / Providing a Vehicle",
              "Packing and Sorting Goods",
              "Distribution / Assisting Beneficiaries",
              "Event Setup and Cleanup",
              "Coordination / Organizing",
            ].map((option) => (
              <label key={option} className="flex items-start gap-3 text-sm leading-relaxed text-stone-800">
                <input className="mt-1 size-4 accent-stone-950" type="checkbox" name="help" value={option} />
                <span>{option}</span>
              </label>
            ))}
            <label className="flex flex-wrap items-center gap-3 text-sm text-stone-800">
              <input className="size-4 accent-stone-950" type="checkbox" name="help" value="other" />
              <span>Other:</span>
              <input className="min-w-40 flex-1 border-b border-stone-300 bg-transparent px-2 py-1 outline-none focus:border-stone-950" name="helpOther" aria-label="Other volunteer role" />
            </label>
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-stone-200 p-5 sm:p-6">
          <legend className="px-1 text-sm font-semibold text-stone-900">If you’re bringing a vehicle, what type will you be using? <span aria-hidden="true">*</span></legend>
          <div className="mt-3 grid gap-3">
            {["N/A", "Motorcycle", "Sedan", "SUV", "Van", "Pickup Truck"].map((option) => (
              <label key={option} className="flex items-center gap-3 text-sm text-stone-800">
                <input className="size-4 accent-stone-950" type="radio" name="vehicleType" value={option} required />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label className="block text-sm font-semibold text-stone-800" htmlFor="vehicle-capacity">If you’re bringing a vehicle, how many people can it accommodate?</label>
          <p className="mt-1 text-sm text-stone-500">Please indicate the number of passengers you can accommodate, excluding yourself.</p>
          <input className={formControlClassName} id="vehicle-capacity" name="vehicleCapacity" type="number" min="0" placeholder="Your answer" />
        </div>

        <fieldset className="rounded-2xl border border-stone-200 p-5 sm:p-6">
          <legend className="px-1 text-sm font-semibold text-stone-900">Can your vehicle also carry donated goods? <span aria-hidden="true">*</span></legend>
          <div className="mt-3 grid gap-3">
            {["Yes", "No", "Depends on the amount / size of goods", "N/A"].map((option) => (
              <label key={option} className="flex items-center gap-3 text-sm text-stone-800">
                <input className="size-4 accent-stone-950" type="radio" name="canCarryGoods" value={option} required />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-stone-200 p-5 sm:p-6">
          <legend className="px-1 text-sm font-semibold text-stone-900">What time are you available on outreach day? <span aria-hidden="true">*</span></legend>
          <div className="mt-3 grid gap-3">
            {[
              "Before the event (Setup / Preparation)",
              "Morning",
              "Afternoon",
              "Whole day",
              "During distribution only",
              "Cleanup / After the event",
            ].map((option) => (
              <label key={option} className="flex items-start gap-3 text-sm leading-relaxed text-stone-800">
                <input className="mt-1 size-4 accent-stone-950" type="checkbox" name="availability" value={option} />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-stone-200 p-5 sm:p-6">
          <legend className="px-1 text-sm font-semibold text-stone-900">Are you willing to be assigned to other tasks if needed? <span aria-hidden="true">*</span></legend>
          <div className="mt-3 grid gap-3">
            {["Yes", "No", "Depends on the task"].map((option) => (
              <label key={option} className="flex items-center gap-3 text-sm text-stone-800">
                <input className="size-4 accent-stone-950" type="radio" name="flexibleTasks" value={option} required />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label className="block text-sm font-semibold text-stone-800" htmlFor="volunteer-note">What else can you offer?</label>
          <p className="mt-1 text-sm text-stone-500">Share any skills, limitations, or additional assistance you can provide.</p>
          <textarea className={`${formControlClassName} min-h-28 resize-y`} id="volunteer-note" name="note" placeholder="Your answer" />
        </div>

        <button className="rounded-full bg-stone-300 px-6 py-3 font-semibold text-stone-600" type="button" disabled>
          Submit volunteer interest
        </button>
      </form>
    </ParticipationFormLayout>
  );
}
