import Link from 'next/link';

export const metadata = {
  title: 'Policies & Terms | AmarBazar',
  description: 'Terms, seller rules, payments, complaints, privacy and marketplace policies for AmarBazar.',
};

const sections = [
  {
    title: '1. Platform role and eligibility',
    body: 'AmarBazar operates an online marketplace that enables independent sellers to list products and customers to place orders. Sellers are independent businesses and are responsible for the accuracy, quality, legality, packaging and fulfilment of their listings. AmarBazar may verify account details and restrict access where required for safety, legal compliance or prevention of fraud.',
  },
  {
    title: '2. Customer and seller accounts',
    body: 'Registration requires the account holder’s name and a valid mobile number. Mobile verification by one-time password (OTP) is required when the relevant OTP service is enabled. Users must provide accurate information, keep credentials and OTPs confidential, and promptly report unauthorised account access. One person must not impersonate another person or create accounts for deceptive purposes.',
  },
  {
    title: '3. Seller onboarding fee',
    body: 'A seller activation fee of ₹500 is charged once when a seller applies to activate a seller account. The fee is described as non-refundable after successful activation, except where a refund is required by applicable law, where the payment was duplicated or unauthorised, or where AmarBazar is legally required to return it. The fee is separate from sales commission. Seller activation is subject to successful payment verification and any checks required by AmarBazar or its payment provider.',
  },
  {
    title: '4. Commission and delivery charges',
    body: 'AmarBazar’s platform commission is 5% of the eligible product selling value for each completed sale. Delivery charges are excluded from the commission calculation. Any applicable taxes, gateway charges, statutory deductions, discounts, refunds or adjustments will be shown or accounted for as required by law and the payment provider’s terms. The applicable commission and calculation must be displayed to sellers before they accept these terms.',
  },
  {
    title: '5. Online payments and seller settlements',
    body: 'Customers pay online through payment methods enabled at checkout. AmarBazar uses an appropriately authorised payment service provider and its supported marketplace settlement process. Seller payouts are initiated according to the provider’s settlement cycle, after the seller records delivery completion and the transaction is eligible for settlement. Actual credit timing depends on the payment provider, banking network, seller onboarding and compliance checks. AmarBazar does not promise instant bank credit. Sellers must provide accurate payout details directly through the approved provider process.',
  },
  {
    title: '6. Seller fulfilment and delivery',
    body: 'The seller arranges delivery using its own delivery staff or a courier/logistics provider. The seller is responsible for dispatching the correct product, safe packaging, delivery coordination, accurate tracking or delivery information, and compliance with applicable product and consumer laws. Sellers must mark an order delivered only after delivery has genuinely occurred and must retain reasonable proof of dispatch and delivery.',
  },
  {
    title: '7. Complaints and no voluntary change-of-mind returns',
    body: 'AmarBazar does not currently offer a general change-of-mind return programme. A customer may submit a complaint through the platform within 3 calendar days after delivery is recorded. This complaint window is an internal support process and does not remove, reduce or waive any mandatory rights or remedies available to consumers under applicable law. Where a product is defective, damaged, unsafe, counterfeit, materially misdescribed, not delivered or otherwise covered by mandatory consumer protections, the complaint will be assessed under applicable law. Delivery charges and refunds will be handled according to the facts, the disclosed checkout terms and applicable law; this policy does not automatically make the customer liable for delivery charges in every case.',
  },
  {
    title: '8. Complaints, evidence and seller conduct',
    body: 'Customers and sellers may be asked to provide relevant evidence, such as order details, photographs, courier records, delivery confirmation or a genuine packing video. Evidence is reviewed fairly and is not treated as conclusive merely because one party supplied it. AmarBazar may issue guidance or warnings, restrict listings, suspend or terminate seller accounts, or take other proportionate action where credible repeated complaints, fraud, unsafe products, policy violations or misconduct are found. A seller may submit an explanation or appeal through the support process. False complaints and fabricated evidence are also prohibited.',
  },
  {
    title: '9. Product listings, prohibited conduct and intellectual property',
    body: 'Sellers must have the rights and approvals needed to list and sell each product. Listings must be truthful, include accurate prices and material product details, and must not infringe another party’s intellectual property or offer prohibited, counterfeit, unsafe or unlawful goods. AmarBazar may remove listings or restrict accounts to meet legal obligations or protect users. Users may not misuse the platform, interfere with its security, scrape restricted data, upload malware or attempt unauthorised access.',
  },
  {
    title: '10. Privacy, security, support and changes',
    body: 'AmarBazar will process personal information for account administration, OTP verification, order fulfilment, payments, fraud prevention, customer support and legal compliance, as described in its Privacy Policy. Access to personal data must be limited to authorised purposes. API keys, authentication secrets and payment credentials are confidential server-side configuration and must never be published in browser code or source control. Users may contact AmarBazar through the support channel published on the website for complaints, privacy requests or account concerns. Policies may be updated with notice where required.',
  },
];

export default function PoliciesPage() {
  return (
    <main className="min-h-screen bg-[#100d09] px-4 py-12 text-stone-100 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm text-amber-300 hover:text-amber-200">← Back to AmarBazar</Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-amber-400">AmarBazar Marketplace</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Policies & Terms</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-300">This is a working policy draft for the AmarBazar marketplace model. It is provided for review and must be checked by an Indian lawyer before public launch. It is not legal advice and cannot guarantee that the platform will have no legal issues.</p>
        <div className="mt-8 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm leading-7 text-amber-100">
          <strong>Important:</strong> No-return wording does not override statutory consumer rights. Applicable Indian consumer, e-commerce, data-protection, tax, payment and product-specific rules prevail where they apply.
        </div>
        <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
          <h2 className="text-xl font-semibold text-amber-200">All Legal Policies</h2>
          <p className="mt-2 text-sm leading-6 text-stone-300">প্রতিটি নীতির জন্য আলাদা পেজ খুলুন। এগুলো বর্তমানে review draft, চূড়ান্ত আইনি নথি নয়।</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              ['Terms & Conditions', '/policies/terms'],
              ['Seller Agreement', '/policies/seller-agreement'],
              ['Seller Registration Fee Policy', '/policies/registration-fee'],
              ['Commission & Settlement Policy', '/policies/commission-settlement'],
              ['Shipping & Delivery Policy', '/policies/shipping-delivery'],
              ['Return & Refund Policy', '/policies/return-refund'],
              ['Fake Return & Fraud Prevention Policy', '/policies/fraud-prevention'],
              ['Dispute Resolution Policy', '/policies/dispute-resolution'],
              ['Privacy Policy', '/policies/privacy'],
              ['Cancellation Policy', '/policies/cancellation'],
            ].map(([label, href]) => (
              <Link key={href} href={href} className="rounded-xl border border-white/10 px-4 py-3 text-sm text-stone-200 transition hover:border-amber-400/50 hover:text-amber-200">{label} ↗</Link>
            ))}
          </div>
        </section>
        <div className="mt-8 space-y-5">
          {sections.map((section) => (
            <section key={section.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
              <h2 className="text-lg font-semibold text-amber-200">{section.title}</h2>
              <p className="mt-3 text-sm leading-7 text-stone-300">{section.body}</p>
            </section>
          ))}
        </div>
        <p className="mt-8 text-xs leading-6 text-stone-500">Policy owner: AmarBazar · Project attribution: Surajit · Last updated: December 2026. Add the operator’s legal name, business address, grievance officer/contact details, support email, applicable timelines and payment-provider disclosures before launch.</p>
      </div>
    </main>
  );
}
