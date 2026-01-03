export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="container-responsive py-16 md:py-24">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900">Corporate Gifting, Done Right</h1>
            <p className="mt-4 text-lg text-gray-700">InfyGifts delivers premium, customized gifts that strengthen relationships and elevate your brand across the UAE.</p>
            <div className="mt-6 flex gap-3">
              <a href="/products" className="inline-flex items-center rounded bg-brand-600 px-5 py-2.5 text-white hover:bg-brand-700">Explore Products</a>
              <a href="/images/catalog/InfyGifts_eCatalog.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded border border-brand-600 text-brand-700 px-5 py-2.5 hover:bg-brand-50">E-Catalog</a>
            </div>
          </div>
        </div>
      </section>

      <section className="container-responsive py-12 md:py-16">
        <h2 className="text-2xl font-semibold text-gray-900">Who We Are</h2>
        <p className="mt-3 text-gray-700">A dedicated team providing curated gifting experiences with fast turnarounds and seamless branding.</p>
      </section>

      <section className="bg-gray-50">
        <div className="container-responsive py-12 md:py-16">
          <h2 className="text-2xl font-semibold text-gray-900">What We Offer</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3 text-gray-700">
            <li className="rounded-lg border bg-white p-4 shadow-sm">Premium branded merchandise</li>
            <li className="rounded-lg border bg-white p-4 shadow-sm">Custom logo printing and engraving</li>
            <li className="rounded-lg border bg-white p-4 shadow-sm">Eco-friendly and sustainable options</li>
            <li className="rounded-lg border bg-white p-4 shadow-sm">Employee onboarding kits</li>
            <li className="rounded-lg border bg-white p-4 shadow-sm">Event and conference giveaways</li>
            <li className="rounded-lg border bg-white p-4 shadow-sm">Festive and VIP gift sets</li>
          </ul>
        </div>
      </section>

      <section className="container-responsive py-12 md:py-16">
        <h2 className="text-2xl font-semibold text-gray-900">Why Choose InfyGifts</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          <Feature title="Curated Quality" desc="Top global brands and reliable suppliers." />
          <Feature title="Fast Turnaround" desc="Quick sourcing and delivery across the UAE." />
          <Feature title="Customization" desc="Branding options that reflect your identity." />
          <Feature title="Dedicated Support" desc="End-to-end assistance from brief to delivery." />
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="container-responsive py-12 md:py-16">
          <h2 className="text-2xl font-semibold text-gray-900">Industries We Serve</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {['Finance','Tech','Healthcare','Hospitality','Education','Real Estate','Events','Government'].map((i) => (
              <div key={i} className="rounded-lg border bg-white p-4 shadow-sm text-center">{i}</div>
            ))}
          </div>
        </div>
      </section>
      {/* Our Brands Section */}
      <section className="container-responsive py-12 md:py-16">
        <h2 className="text-center text-2xl font-semibold tracking-wide text-gray-900">
          OUR <span className="italic">BRANDS</span>
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {homeBrands.map((b) => (
            <HomeBrandTile key={b.name} {...b} />
          ))}
        </div>
      </section>
    </div>
  )
}

function Feature({ title, desc }) {
  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm">
      <h3 className="font-semibold text-gray-900">{title}</h3>
      <p className="mt-1 text-sm text-gray-700">{desc}</p>
    </div>
  )
}

const homeBrands = [
  { name: 'STORMTECH', src: '/images/brands/stormtech.png' },
  { name: 'CROSS', src: '/images/brands/cross.png' },
  { name: 'MOLESKINE', src: '/images/brands/moleskine.png' },
  { name: 'XD DESIGN', src: '/images/brands/xd-design.png' },
  { name: 'OCEAN BOTTLE', src: '/images/brands/ocean-bottle.png' },
  { name: 'SKROSS', src: '/images/brands/skross.png' },
  { name: 'Hans Larsen', src: '/images/brands/hans-larsen.png' },
  { name: 'CHANGE', src: '/images/brands/change.png' },
]

function HomeBrandTile({ name, src }) {
  return (
    <div className="relative aspect-[5/3] overflow-hidden rounded-xl transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg bg-gray-900">
      <div className="absolute inset-0 bg-gradient-to-tr from-gray-900/40 to-gray-700/20" />
      <div className="relative z-10 flex h-full items-center justify-center p-6">
        {src ? (
          <img src={src} alt={name} className="max-h-16 md:max-h-20 w-auto object-contain opacity-95" loading="lazy" />
        ) : (
          <span className="select-none text-xl font-semibold tracking-wider text-white drop-shadow">{name}</span>
        )}
      </div>
    </div>
  )
}
