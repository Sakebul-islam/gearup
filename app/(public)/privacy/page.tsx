import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — GearUp",
};

const PrivacyPolicyPage = () => {
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: {new Date().getFullYear()}</p>
      </div>

      <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
        <section className="space-y-2">
          <h2 className="text-base font-medium text-foreground">1. Information we collect</h2>
          <p>
            When you register for a GearUp account, we collect your name, email address, and
            optionally your phone number and address. When you place a rental order, we store the
            gear items, quantities, and rental dates associated with that order. Payment details
            are never stored on our servers — payments are processed entirely by Stripe, and we
            only retain the transaction reference and status returned by their platform.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-medium text-foreground">2. How we use your information</h2>
          <p>
            Your information is used to operate your account, process rental orders and payments,
            connect customers with gear providers, and communicate updates about your orders. We
            do not sell your personal information to third parties.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-medium text-foreground">3. Sharing between users</h2>
          <p>
            To fulfil a rental order, a customer&apos;s name, email, and phone number are shared
            with the provider fulfilling that order, and vice versa. This is limited to what&apos;s
            necessary to coordinate pickup and return of the gear.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-medium text-foreground">4. Data retention</h2>
          <p>
            We retain account and order information for as long as your account remains active, or
            as needed to comply with legal obligations, resolve disputes, and enforce our
            agreements.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-medium text-foreground">5. Your choices</h2>
          <p>
            You can review and update your account details at any time from your dashboard. To
            request account deletion, contact your platform administrator.
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
