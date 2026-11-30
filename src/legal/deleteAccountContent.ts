import { LEGAL_COMPANY, type LegalDocument } from "./legalContent";

/**
 * Public account-deletion page (/delete-account), linked from the Google Play
 * and App Store listings. Google requires it to name the app, give the steps
 * to request deletion, and say what is deleted or kept and for how long.
 *
 * Keep it in line with what the API actually does:
 * pmuforms-api src/users/account-deletion.service.ts
 */
export const DELETE_ACCOUNT_UPDATED = "November 30, 2026";

export const DELETE_ACCOUNT: LegalDocument = {
  title: "Delete your PMU Forms account",
  updated: DELETE_ACCOUNT_UPDATED,
  intro: [
    `This page explains how to delete your account in PMU Forms, the app for permanent makeup and beauty artists published by ${LEGAL_COMPANY.name}, and what happens to your data when you do.`,
  ],
  sections: [
    {
      id: "in-the-app",
      title: "Delete your account in the app",
      body: [
        "You can delete your account yourself at any time, in the PMU Forms app for iPhone or Android, or here on the web:",
        {
          list: [
            "Sign in to PMU Forms with the account you want to delete.",
            "Open Settings.",
            "Choose Delete Account.",
            "Read the list of what will be deleted, type DELETE to confirm, then choose Delete my account.",
          ],
        },
        "Your account is deleted straight away and you are signed out. This can't be undone, so if you need to keep client records, download or print your signed forms first.",
        "Only the business owner can delete the account. If you're a team member, ask the owner of the business.",
      ],
    },
    {
      id: "by-email",
      title: "Ask us to delete it by email",
      body: [
        `If you can't sign in, email ${LEGAL_COMPANY.email} from the email address on your account, with the subject "Delete my account". We'll confirm the request is yours and then delete the account and its data as described below.`,
      ],
    },
    {
      id: "deleted",
      title: "What is deleted",
      body: [
        "Deleting your account permanently deletes:",
        {
          list: [
            "Your account, sign-in and business profile, including your logo and business details",
            "Your services and consent form templates, and links you've shared to them",
            "Appointments, signed consent forms, signatures, notes and photos",
            "Clients who only booked with you, along with their sign-in and everything you hold for them",
            "Reminders, aftercare and check-in messages, and payment requests",
            "Inventory: products, batches, suppliers, product usage and compliance documents",
            "Connected integrations, such as Square",
            "Your team members' access to your business",
          ],
        },
        "Your PMU Forms subscription is cancelled right away. If you subscribed through the App Store or Google Play, also cancel it in your store's subscription settings, because we can't cancel those for you.",
      ],
    },
    {
      id: "kept",
      title: "What is kept, and for how long",
      body: [
        {
          list: [
            "Clients who also book with another artist on PMU Forms keep their account with that artist. Your notes about them are deleted.",
            "A team member's sign-in is kept only if they also use it for their own PMU Forms account or another business's team.",
            "Payment and invoice records may be kept by us and by our payment processor, Stripe, where the law requires it, for example for tax and accounting.",
            "Copies in our backups are deleted on a regular schedule.",
          ],
        },
        `For more on how we handle data, see our Privacy Policy at ${LEGAL_COMPANY.privacyUrl}.`,
      ],
    },
  ],
};
