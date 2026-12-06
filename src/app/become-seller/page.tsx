import Link from 'next/link';
import { ArrowRight, Store, ShieldCheck } from 'lucide-react';

export default function BecomeSellerPage() {
  return (
    <main className="min-h-[65vh] bg-[#100d09] px-5 py-16 text-[#eee7dc]">
      <section className="mx-auto max-w-3xl rounded-2xl border border-[#806047]/40 bg-[#19130e] p-8 sm:p-12">
        <p className="mb-4 flex items-center gap-2 text-sm text-[#c69a73]"><Store size={18}/> SELL WITH AMARBAZAR</p>
        <h1 className="text-4xl font-semibold sm:text-5xl">Become a Seller</h1>
        <p className="mt-5 leading-7 text-[#b9ad9d]">Join AmarBazar as an independent seller. Seller onboarding, business details and verification will be completed through the seller registration process.</p>
        <div className="mt-7 rounded-xl border border-[#806047]/30 bg-black/20 p-5 text-sm leading-7 text-[#d9c9b7]">
          <p className="flex items-center gap-2 font-semibold text-[#e8c6a4]"><ShieldCheck size={17}/> Before you continue</p>
          <p className="mt-2">Create a regular customer account first if you do not already have one. Then sign in using the same email and password. Seller onboarding and the ₹500 activation payment will be enabled only after the seller verification and payment workflows are fully implemented.</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/auth/login" className="header-cta">Login to continue <ArrowRight size={16}/></Link>
          <Link href="/auth/register" className="button-outline">Create customer account</Link>
        </div>
        <p className="mt-6 text-xs text-[#928475]">Seller onboarding is not yet open for live applications. Do not make any payment outside the official AmarBazar checkout.</p>
      </section>
    </main>
  );
}
