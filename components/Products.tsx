import React from 'react'
import Link from 'next/link'
import { publicProducts } from '@/data/products'

export default function Products() {
  return (
    <section id="products" className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="inline-block mb-6 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-200/80 text-slate-700">
            Our Products
          </span>
          <h2 className="text-slate-900 mb-4">Software products by IRONHELIX</h2>
          <p className="text-xl text-slate-600 leading-relaxed">
            IRONHELIX AI TECHNOLOGIES CO. - SMC LIMITED builds and operates focused software products. Each product has its own pricing, support contact, and terms, privacy and refund policies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {publicProducts.map((p) => (
            <div key={p.slug} id={p.slug} className="card-hover flex flex-col">
              <div className="text-xs font-medium text-slate-500 mb-2">{p.category}</div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-1">{p.name}</h3>
              <p className="text-slate-500 text-sm mb-4">{p.tagline}</p>
              <p className="text-slate-700 mb-4">{p.description}</p>
              <dl className="text-sm text-slate-600 space-y-1 mb-6">
                <div><dt className="inline font-semibold text-slate-800">For: </dt><dd className="inline">{p.audience}</dd></div>
                <div><dt className="inline font-semibold text-slate-800">Pricing: </dt><dd className="inline">{p.pricing}</dd></div>
                <div>
                  <dt className="inline font-semibold text-slate-800">Support: </dt>
                  <dd className="inline"><a href={`mailto:${p.supportEmail}`} className="text-iron-accent hover:text-iron-accent-dark">{p.supportEmail}</a></dd>
                </div>
              </dl>
              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">
                {p.external ? (
                  <a href={p.url} className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors">{p.cta}</a>
                ) : (
                  <Link href={p.url} className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors">{p.cta}</Link>
                )}
                <div className="flex gap-4 text-xs text-slate-500">
                  {(['terms', 'privacy', 'refund'] as const).map((k) => (
                    p.external
                      ? <a key={k} href={p.legal[k]} className="hover:text-slate-900 capitalize">{k}</a>
                      : <Link key={k} href={p.legal[k]} className="hover:text-slate-900 capitalize">{k}</Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
