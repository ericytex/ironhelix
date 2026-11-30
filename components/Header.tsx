import React from 'react'
import Link from 'next/link'
import { publicProducts } from '@/data/products'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-9 h-9 bg-slate-900 rounded-lg flex items-center justify-center group-hover:bg-slate-800 transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
              <path d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="text-slate-900 text-lg font-semibold">Data Architect</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-1">
          <div className="relative group">
            <button type="button" aria-haspopup="true" className="text-slate-600 hover:text-slate-900 px-4 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1">
              Products
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity absolute left-0 top-full pt-2 w-72 z-50">
              <div className="bg-white border border-slate-100 rounded-xl shadow-iron-xl p-2">
                {publicProducts.map((p) => {
                  const inner = (
                    <>
                      <div className="text-sm font-semibold text-slate-900">{p.name}</div>
                      <div className="text-xs text-slate-500">{p.tagline}</div>
                    </>
                  )
                  const cls = 'block px-3 py-2.5 rounded-lg hover:bg-slate-50'
                  return p.external
                    ? <a key={p.slug} href={p.productPage} className={cls}>{inner}</a>
                    : <Link key={p.slug} href={p.productPage} className={cls}>{inner}</Link>
                })}
                <Link href="/#products" className="block px-3 py-2 mt-1 border-t border-slate-100 text-xs font-medium text-iron-accent hover:text-iron-accent-dark">View all products</Link>
              </div>
            </div>
          </div>
          <Link href="/#product-overview" className="text-slate-600 hover:text-slate-900 px-4 py-2 rounded-lg text-sm font-medium transition-colors">Data Architect</Link>
          <Link href="/docs" className="text-slate-600 hover:text-slate-900 px-4 py-2 rounded-lg text-sm font-medium transition-colors">Docs</Link>
          <Link href="/pricing" className="text-slate-600 hover:text-slate-900 px-4 py-2 rounded-lg text-sm font-medium transition-colors">Pricing</Link>
          <Link href="/compliance" className="text-slate-600 hover:text-slate-900 px-4 py-2 rounded-lg text-sm font-medium transition-colors">Compliance</Link>
          <Link href="/services" className="text-slate-600 hover:text-slate-900 px-4 py-2 rounded-lg text-sm font-medium transition-colors">Services</Link>
          <Link href="/about" className="text-slate-600 hover:text-slate-900 px-4 py-2 rounded-lg text-sm font-medium transition-colors">About</Link>
        </nav>
        <a 
          href="mailto:info@ironhelixglobal.com" 
          className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors"
        >
          Contact Sales
        </a>
      </div>
    </header>
  )
}
