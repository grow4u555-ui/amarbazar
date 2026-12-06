import Link from 'next/link';
import { Activity, ArrowUpRight, Boxes, ClipboardList, Package, ShieldCheck, ShoppingCart, Store, Users, Wallet } from 'lucide-react';
import prisma from '@/lib/prisma';

const money = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value / 100);

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const [users, customers, sellers, products, activeProducts, orders, pendingOrders, paidRevenue, pendingKyc, recentOrders, recentUsers] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { role: 'CUSTOMER' } }),
    prisma.user.count({ where: { role: 'SELLER' } }),
    prisma.product.count(),
    prisma.product.count({ where: { isActive: true } }),
    prisma.order.count(),
    prisma.order.count({ where: { status: 'PENDING' } }),
    prisma.order.aggregate({ where: { paymentStatus: 'PAID' }, _sum: { totalAmount: true } }),
    prisma.sellerProfile.count({ where: { kycStatus: 'PENDING' } }),
    prisma.order.findMany({ take: 6, orderBy: { createdAt: 'desc' }, include: { customer: { select: { name: true, email: true } } } }),
    prisma.user.findMany({ take: 5, orderBy: { createdAt: 'desc' }, select: { id: true, name: true, email: true, role: true, status: true, createdAt: true } }),
  ]);

  const cards = [
    { label: 'Total users', value: users.toLocaleString('en-IN'), detail: `${customers} customers · ${sellers} sellers`, icon: Users },
    { label: 'Products', value: products.toLocaleString('en-IN'), detail: `${activeProducts} currently active`, icon: Package },
    { label: 'Orders', value: orders.toLocaleString('en-IN'), detail: `${pendingOrders} pending`, icon: ShoppingCart },
    { label: 'Paid order value', value: money(paidRevenue._sum.totalAmount ?? 0), detail: 'Based on paid orders', icon: Wallet },
  ];

  return <main className="min-h-screen bg-[#f6f7fb] text-slate-900">
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 flex-col bg-slate-950 px-5 py-6 text-white lg:flex">
        <Link href="/" className="mb-10 text-2xl font-bold tracking-tight">Amar<span className="text-emerald-400">Bazar</span><span className="mt-1 block text-[10px] font-medium tracking-[.25em] text-slate-400">ADMIN CONSOLE</span></Link>
        <p className="mb-3 text-xs uppercase tracking-widest text-slate-500">Overview</p>
        <div className="rounded-xl bg-emerald-500/15 px-3 py-3 text-sm font-semibold text-emerald-300"><Activity className="mr-3 inline" size={17}/> Dashboard</div>
        <p className="mb-3 mt-8 text-xs uppercase tracking-widest text-slate-500">Marketplace</p>
        <div className="space-y-2 text-sm text-slate-300">
          <div className="rounded-lg px-3 py-2"><Package className="mr-3 inline" size={17}/> Products</div>
          <div className="rounded-lg px-3 py-2"><Users className="mr-3 inline" size={17}/> Customers & users</div>
          <div className="rounded-lg px-3 py-2"><Store className="mr-3 inline" size={17}/> Sellers & KYC</div>
          <div className="rounded-lg px-3 py-2"><ClipboardList className="mr-3 inline" size={17}/> Orders</div>
          <div className="rounded-lg px-3 py-2"><Wallet className="mr-3 inline" size={17}/> Payments & payouts</div>
          <div className="rounded-lg px-3 py-2"><Boxes className="mr-3 inline" size={17}/> Categories & inventory</div>
          <div className="rounded-lg px-3 py-2"><ShieldCheck className="mr-3 inline" size={17}/> Reviews & disputes</div>
        </div>
        <div className="mt-auto border-t border-slate-800 pt-5 text-xs text-slate-500">AmarBazar Admin · Development</div>
      </aside>
      <section className="min-w-0 flex-1 px-4 py-6 sm:px-8 lg:px-10">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div><p className="text-sm font-medium text-emerald-700">Marketplace control centre</p><h1 className="mt-1 text-3xl font-bold tracking-tight">Dashboard</h1><p className="mt-1 text-sm text-slate-500">Live summary from your AmarBazar database.</p></div>
          <Link href="/" className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold shadow-sm hover:bg-slate-50">View storefront <ArrowUpRight className="ml-2 inline" size={16}/></Link>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
          {cards.map(({label,value,detail,icon:Icon})=><article key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-sm font-medium text-slate-500">{label}</span><span className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700"><Icon size={19}/></span></div><p className="mt-4 text-3xl font-bold tracking-tight">{value}</p><p className="mt-1 text-xs text-slate-500">{detail}</p></article>)}
        </div>
        <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between"><div><h2 className="text-lg font-bold">Recent orders</h2><p className="text-sm text-slate-500">Latest orders placed on the marketplace</p></div><span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">{pendingOrders} pending</span></div>
            {recentOrders.length===0?<p className="rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500">No orders in the database yet.</p>:<div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-xs uppercase tracking-wide text-slate-400"><tr><th className="pb-3">Order</th><th className="pb-3">Customer</th><th className="pb-3">Amount</th><th className="pb-3">Status</th></tr></thead><tbody>{recentOrders.map(order=><tr key={order.id} className="border-t border-slate-100"><td className="py-3 font-semibold">{order.orderNumber}</td><td className="py-3"><div>{order.customer.name}</div><div className="text-xs text-slate-400">{order.customer.email}</div></td><td className="py-3 font-medium">{money(order.totalAmount)}</td><td className="py-3"><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs">{order.status.replaceAll('_',' ')}</span></td></tr>)}</tbody></table></div>}
          </section>
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold">Needs attention</h2><p className="mb-5 text-sm text-slate-500">Items that may need an admin review</p>
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-amber-50 p-4"><span className="text-sm font-medium text-amber-900">Seller KYC pending</span><strong className="text-xl text-amber-800">{pendingKyc}</strong></div>
              <div className="flex items-center justify-between rounded-xl bg-sky-50 p-4"><span className="text-sm font-medium text-sky-900">Pending orders</span><strong className="text-xl text-sky-800">{pendingOrders}</strong></div>
              <div className="flex items-center justify-between rounded-xl bg-emerald-50 p-4"><span className="text-sm font-medium text-emerald-900">Active products</span><strong className="text-xl text-emerald-800">{activeProducts}</strong></div>
            </div>
          </section>
        </div>
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4"><h2 className="text-lg font-bold">Recently registered users</h2><p className="text-sm text-slate-500">Newest customer, seller and admin accounts</p></div>
          {recentUsers.length===0?<p className="text-sm text-slate-500">No registered users yet.</p>:<div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">{recentUsers.map(user=><div key={user.id} className="rounded-xl border border-slate-100 p-3"><p className="truncate font-semibold">{user.name}</p><p className="truncate text-xs text-slate-500">{user.email}</p><div className="mt-2 flex justify-between gap-2 text-[11px]"><span className="rounded-full bg-slate-100 px-2 py-1">{user.role}</span><span className="text-slate-400">{user.status}</span></div></div>)}</div>}
        </section>
        <p className="mt-6 text-center text-xs text-slate-400">Admin dashboard is being built in stages. Do not use this development console as a final production operations system yet.</p>
      </section>
    </div>
  </main>;
}
