import type { Metadata } from "next";
import { ParticipationFormLayout } from "../form-layout";
import { DonationPledgeForm } from "./donation-pledge-form";

export const metadata: Metadata = {
  title: "Pledge Form | Paskong May Puso | Konnex PH",
  description: "Pledge cash or goods to the Paskong May Puso community outreach.",
};

export default function DonationFormPage() {
  return (
    <ParticipationFormLayout
      title="Cash and goods pledge"
      description="Tell us what you would like to contribute to the Paskong May Puso outreach. Fields marked with an asterisk are required."
    >
      <DonationPledgeForm />
    </ParticipationFormLayout>
  );
}
