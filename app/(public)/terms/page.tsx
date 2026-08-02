import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — GearUp",
};

const TermsOfServicePage = () => {
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Terms of Service</h1>
        <p className="text-sm text-muted-foreground">Last updated: {new Date().getFullYear()}</p>
      </div>

      <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
        <section className="space-y-2">
          <h2 className="text-base font-medium text-foreground">1. The GearUp marketplace</h2>
          <p>
            GearUp connects customers who want to rent sports and outdoor equipment with providers
            who list gear for rent. GearUp is not the owner of any listed gear and is not a party
            to the rental agreement between a customer and a provider beyond facilitating the
            booking and payment.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-medium text-foreground">2. Accounts and roles</h2>
          <p>
            You choose a role — Customer or Provider — when you register. Customers may browse and
            rent gear; providers may list, edit, and manage their own gear and fulfil incoming
            orders. Accounts found to violate these terms may be suspended.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-medium text-foreground">3. Rental orders and payment</h2>
          <p>
            A rental order is placed for a selected date range and must be confirmed by the
            provider before payment can be made. Payment is processed securely through Stripe once
            an order is confirmed. An order is only considered paid once Stripe confirms a
            successful transaction.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-medium text-foreground">4. Cancellations</h2>
          <p>
            Providers may cancel an order before payment is completed (for example, if the gear
            becomes unavailable); in that case, reserved stock is restored automatically. Once an
            order is paid, cancellation is handled directly between the customer and provider.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-medium text-foreground">5. Reviews</h2>
          <p>
            Customers may leave a rating and review for a gear item once the corresponding order
            has been marked as returned. Reviews should reflect a genuine rental experience.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-medium text-foreground">6. Liability</h2>
          <p>
            Providers are responsible for the condition and safety of the gear they list.
            Customers are responsible for the reasonable care and timely return of rented gear.
            GearUp facilitates the marketplace but does not inspect or warrant individual listings.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsOfServicePage;
