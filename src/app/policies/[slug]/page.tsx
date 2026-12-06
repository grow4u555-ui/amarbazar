import Link from 'next/link';
import { notFound } from 'next/navigation';

const policies = {
  terms: {
    title: 'Terms & Conditions',
    intro: 'These terms govern access to and use of AmarBazar. By using the platform, you agree to follow the terms that apply to your role and transactions.',
    sections: [
      ['Platform role', 'AmarBazar provides an online marketplace for independent sellers to list products and customers to place orders. Unless expressly stated otherwise, sellers are independent businesses and are responsible for their products, listings, packaging and fulfilment.'],
      ['Accounts and eligibility', 'Users must provide accurate information, keep login credentials and OTPs confidential, and promptly report suspected unauthorised access. Users must not impersonate others or misuse the platform.'],
      ['Orders and prices', 'Product details, prices, availability, taxes and delivery charges should be reviewed before placing an order. An order is subject to payment confirmation and acceptance under the checkout process.'],
      ['Payments', 'The initial marketplace model supports online payments only. Payment processing and any seller settlement are subject to the approved payment provider’s terms, checks and settlement cycle.'],
      ['Prohibited conduct', 'Users must not submit false information, manipulate orders or reviews, infringe intellectual property, list unlawful or unsafe products, upload malware or attempt unauthorised access.'],
      ['Legal rights', 'Nothing in these terms excludes or limits a consumer right or remedy that cannot lawfully be excluded under applicable Indian law.']
    ]
  },
  'seller-agreement': {
    title: 'Seller Agreement',
    intro: 'This working agreement describes the proposed responsibilities of sellers using AmarBazar. Seller onboarding must be completed only after the final agreement and KYC process are approved.',
    sections: [
      ['Seller status', 'The seller operates independently and is responsible for all required registrations, licences, tax compliance, product permissions and truthful business information.'],
      ['Listings and products', 'Sellers must own or have authority to sell listed goods. Product descriptions, images, condition, price, stock, warranty and other material details must be accurate. Counterfeit, prohibited, unsafe or unlawful goods are not allowed.'],
      ['Orders and fulfilment', 'Sellers must accept and fulfil orders in accordance with the information shown to customers, package goods safely, dispatch promptly and provide genuine tracking or delivery evidence.'],
      ['Delivery confirmation', 'A seller must mark an order delivered only after actual delivery. False delivery confirmations and fabricated proof are prohibited.'],
      ['Fees and commission', 'The proposed one-time seller activation fee is ₹500. The platform commission is 5% of eligible product selling value, excluding delivery charges. Applicable taxes, adjustments and provider charges may also apply as disclosed.'],
      ['Complaints and enforcement', 'Sellers must cooperate with reasonable complaint reviews and provide genuine evidence. AmarBazar may issue warnings, restrict listings or suspend an account after fair review of credible violations. Sellers may submit an explanation or appeal through the support channel.'],
      ['Payouts', 'Seller payouts are subject to successful onboarding, payment-provider approval, required compliance checks and the provider’s marketplace settlement cycle. No instant payout is promised.']
    ]
  },
  'registration-fee': {
    title: 'Seller Registration Fee Policy',
    intro: 'The proposed seller activation fee is ₹500, charged once for seller account activation. It is separate from sales commission.',
    sections: [
      ['When it is charged', 'The fee is due only as part of the seller activation process and should be shown clearly before payment.'],
      ['Refund position', 'After successful activation, the fee is intended to be non-refundable, except where a refund is required by applicable law, where a payment is duplicated or unauthorised, or where AmarBazar is legally required to return it.'],
      ['Payment confirmation', 'Activation must not be granted solely on a client-side success message. The platform must verify payment status through a trusted server-side payment-provider confirmation or signed webhook.'],
      ['Failed or pending payments', 'If a payment is pending, failed, duplicated or disputed, the seller should contact support with the transaction reference. Do not share OTPs, passwords or full card details.']
    ]
  },
  'commission-settlement': {
    title: 'Commission & Settlement Policy',
    intro: 'AmarBazar’s approved commercial model proposes a 5% platform commission on eligible product selling value, excluding delivery charges.',
    sections: [
      ['Commission calculation', 'Commission is calculated on the eligible product selling value only. Delivery charges are excluded. Discounts, refunds, taxes, chargebacks and other adjustments must be treated according to the final checkout disclosure, applicable law and payment-provider rules.'],
      ['Seller statement', 'Before accepting the seller agreement, sellers should be shown the commission rate and an understandable example of how the amount is calculated.'],
      ['Settlement method', 'Seller payouts must be processed through a payment provider that has approved the marketplace or partner settlement arrangement. Ordinary personal or business bank transfers must not be represented as an approved automated marketplace split-settlement service.'],
      ['Settlement timing', 'Payout timing follows the payment provider’s settlement cycle, seller KYC status, bank processing and compliance checks. The platform does not promise instant credit.'],
      ['Complaint window', 'The internal customer complaint window is 3 calendar days after delivery is recorded. Under the current business rule, this window does not automatically hold or delay an otherwise eligible seller settlement. Mandatory legal obligations, payment-provider rules, chargebacks or court/regulatory directions may still apply.']
    ]
  },
  'shipping-delivery': {
    title: 'Shipping & Delivery Policy',
    intro: 'Under the current marketplace model, each seller arranges delivery personally or through a courier/logistics provider.',
    sections: [
      ['Seller responsibility', 'The seller is responsible for correct items, safe packaging, dispatch, delivery coordination and accurate delivery information.'],
      ['Delivery estimates', 'Any delivery estimate shown to a customer is indicative unless expressly stated otherwise. Delays caused by courier, weather, service disruption or other events should be communicated promptly.'],
      ['Tracking and proof', 'Where available, sellers should provide a valid tracking reference and retain genuine dispatch and proof-of-delivery records. A dashboard status alone is not conclusive proof that delivery occurred.'],
      ['Incorrect or missing delivery', 'Customers should contact support promptly if an order is not received, is incomplete or appears delivered incorrectly. Complaints will be assessed on the available evidence and applicable law.']
    ]
  },
  'return-refund': {
    title: 'Return & Refund Policy',
    intro: 'AmarBazar does not currently plan a general change-of-mind return programme. This does not remove any mandatory consumer rights or remedies under applicable law.',
    sections: [
      ['No voluntary change-of-mind returns', 'A customer cannot request a return merely because they changed their mind, where no such voluntary return offer was made for the product.'],
      ['Eligible complaints', 'Customers may raise issues involving defective, damaged, unsafe, counterfeit, wrong, materially misdescribed, incomplete or undelivered products. Such cases will be reviewed under applicable law and the facts of the transaction.'],
      ['Complaint timing', 'The platform’s internal support process asks customers to submit a complaint within 3 calendar days after delivery is recorded. This is not a waiver or reduction of statutory rights or limitation periods.'],
      ['Refund decisions', 'If a refund, replacement, repair or other remedy is required, it will be handled according to applicable law, the payment provider’s process and the circumstances. Refund timing depends on the payment provider and banking network.'],
      ['Evidence', 'Customers may be asked for order details, photographs, packaging or other relevant evidence. Evidence is assessed fairly and is not automatically conclusive merely because one party supplied it.']
    ]
  },
  'fraud-prevention': {
    title: 'Fake Return & Fraud Prevention Policy',
    intro: 'AmarBazar aims to prevent fabricated complaints, false delivery claims, payment abuse and other dishonest conduct while treating genuine customers and sellers fairly.',
    sections: [
      ['Prohibited behaviour', 'Prohibited conduct includes fabricated damage claims, false non-delivery claims, substituted-item claims known to be false, manipulated photographs or videos, fake delivery confirmations, payment fraud and collusion.'],
      ['Evidence review', 'Where relevant, the platform may review order records, payment-provider status, courier tracking, delivery proof, product photographs, packaging evidence and communications. No single item of evidence is automatically decisive in every case.'],
      ['Fair process', 'A customer or seller may be asked to explain the issue and provide relevant evidence. Decisions should be proportionate to the facts and consistent with applicable law.'],
      ['Actions', 'Where credible evidence of abuse exists, AmarBazar may reject a fraudulent claim, restrict relevant activity, issue a warning, remove a listing or suspend an account. Serious matters may be referred to the relevant provider or authority.'],
      ['No waiver of genuine rights', 'Fraud prevention checks must not be used to block genuine complaints or statutory consumer remedies.']
    ]
  },
  'dispute-resolution': {
    title: 'Dispute Resolution Policy',
    intro: 'This policy describes the proposed internal process for addressing customer-seller and platform-related disputes.',
    sections: [
      ['Raise a complaint', 'The affected customer or seller should contact the published AmarBazar support channel with the order reference, a clear description and relevant evidence.'],
      ['Acknowledgement and review', 'The support team should acknowledge the issue within a reasonable time, review relevant records and request additional information where needed. The final public policy must state the actual grievance contact and legally required response timelines before launch.'],
      ['Opportunity to respond', 'Where a complaint concerns a seller, the seller should be given a reasonable opportunity to respond, except where urgent action is necessary to protect users or comply with law.'],
      ['Outcome', 'Possible outcomes may include clarification, correction of an order record, removal of a listing, a warning, account restriction, or a refund/replacement where required by law or the applicable transaction terms.'],
      ['External remedies', 'The internal process does not prevent any party from approaching a consumer commission, regulator, court, payment provider or other competent authority where legally entitled.']
    ]
  },
  privacy: {
    title: 'Privacy Policy',
    intro: 'This is a draft notice describing the intended categories and purposes of personal data processing. It must be aligned with the actual systems, vendors, retention periods and applicable Indian data-protection requirements before launch.',
    sections: [
      ['Information collected', 'Depending on the features used, AmarBazar may process name, mobile number, email address, account credentials, order details, delivery information, payment references, support communications and device or technical logs. Full payment-card credentials should be handled by the payment provider, not stored by the marketplace.'],
      ['Purposes', 'Information may be used for account creation, OTP verification, order processing, delivery coordination, payment reconciliation, seller onboarding, fraud prevention, customer support, security and legal compliance.'],
      ['Sharing', 'Relevant information may be shared with sellers, courier providers, payment providers, SMS/OTP vendors, hosting providers and competent authorities where necessary for the stated purposes or required by law.'],
      ['Security', 'The platform should apply access controls, encryption in transit, secure secret management, logging and retention limits appropriate to the data and risk. No online system can promise absolute security.'],
      ['Retention and user requests', 'Information should be retained only as long as required for the stated purposes, legal obligations and dispute handling. The final notice must explain how users can request access, correction, deletion or raise privacy concerns, subject to applicable law.'],
      ['Contact', 'Before launch, publish the legal operator name, privacy contact, grievance contact and a monitored support email or other required channel.']
    ]
  },
  cancellation: {
    title: 'Cancellation Policy',
    intro: 'This draft explains the proposed order-cancellation process. The final checkout and seller workflow must implement the same rules and clearly disclose any product-specific restrictions.',
    sections: [
      ['Before order acceptance', 'A customer may request cancellation while an order is still awaiting seller acceptance or processing. Cancellation is not confirmed until the platform records it.'],
      ['After dispatch', 'Once an order has been dispatched or handed to a courier, cancellation may no longer be operationally possible. The customer should contact support for assistance. Any remedy required by applicable law remains available.'],
      ['Seller cancellation', 'A seller should cancel only for a genuine reason, such as unavailable stock or an inability to fulfil the order, and must promptly notify the platform. Repeated unjustified cancellations may lead to review.'],
      ['Refunds', 'Where a cancellation qualifies for a refund, the refund will be initiated through the original payment method or the payment provider’s permitted process. Credit timing depends on the provider and banking network.'],
      ['Statutory rights', 'Nothing in this policy limits mandatory rights or remedies under applicable consumer law.']
    ]
  }
};

export function generateStaticParams() {
  return Object.keys(policies).map((slug) => ({ slug }));
}

export default function LegalPolicyPage({ params }: { params: { slug: string } }) {
  const policy = policies[params.slug as keyof typeof policies];
  if (!policy) notFound();

  return (
    <main className="min-h-screen bg-[#100d09] px-4 py-12 text-stone-100 sm:px-6">
      <article className="mx-auto max-w-4xl">
        <Link href="/policies" className="text-sm text-amber-300 hover:text-amber-200">← All AmarBazar policies</Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-amber-400">AmarBazar Marketplace</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{policy.title}</h1>
        <p className="mt-4 text-sm leading-7 text-stone-300">{policy.intro}</p>
        <div className="mt-7 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm leading-7 text-amber-100">
          <strong>Draft notice:</strong> This page is a working draft, not legal advice or a guarantee of compliance. Have an Indian lawyer review it and add the operator’s legal name, registered/business address, grievance officer details, actual support contact, required timelines and all applicable disclosures before public launch.
        </div>
        <div className="mt-8 space-y-5">
          {policy.sections.map(([heading, body]) => (
            <section key={heading} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
              <h2 className="text-lg font-semibold text-amber-200">{heading}</h2>
              <p className="mt-3 text-sm leading-7 text-stone-300">{body}</p>
            </section>
          ))}
        </div>
        <p className="mt-8 text-xs leading-6 text-stone-500">Policy owner: AmarBazar · Project attribution: Surajit · Last reviewed: December 2026.</p>
      </article>
    </main>
  );
}
