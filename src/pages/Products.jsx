export default function Products() {
  const categories = [
    'SUSTAINABLE',
    'AWARDS',
    'TECH',
    'TRAVEL',
    'BAGS',
    'OFFICE & WRITING',
    'APPAREL',
    'HEADWEAR',
    'DRINKWARE',
    'ACCESSORIES',
    'HOME',
    'WELLNESS',
    'GIFT SETS',
    'PROMOTIONAL',
  ]

// Local image paths (placed under public/images/products)
const productImagePaths = [
  '/images/products/sustainable.jpg',
  '/images/products/awards.jpg',
  '/images/products/tech.jpg',
  '/images/products/travel.jpg',
  '/images/products/bags.jpg',
  '/images/products/office-writing.jpg',
  '/images/products/apparel.jpg',
  '/images/products/headwear.jpg',
  '/images/products/drinkware.jpg',
  '/images/products/accessories.jpg',
  '/images/products/home.jpg',
  '/images/products/wellness.jpg',
  '/images/products/gift-sets.jpg',
  '/images/products/promotional.jpg',
]

  // Simple color/theme rotation to mimic varied tiles without external images
  const tileStyles = [
    'from-slate-800 to-slate-600',
    'from-emerald-800 to-emerald-600',
    'from-cyan-800 to-cyan-600',
    'from-amber-800 to-amber-600',
    'from-indigo-800 to-indigo-600',
    'from-rose-800 to-rose-600',
    'from-teal-800 to-teal-600',
  ]

  return (
    <div>
      <section className="container-responsive py-12 md:py-16">
        <h1 className="text-3xl font-bold text-gray-900">Products</h1>
        <p className="mt-3 max-w-2xl text-gray-700">
          Explore our core categories. Every item can be customized with your branding and delivered across the UAE.
        </p>

        {/* Category tiles styled like image grid with overlay titles */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {categories.map((c, idx) => (
            <CategoryTile
              key={c}
              title={c}
              gradient={tileStyles[idx % tileStyles.length]}
              imageUrl={productImagePaths[idx]}
            />
          ))}
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="container-responsive py-12 md:py-16">
          <h2 className="text-2xl font-semibold text-gray-900">Customization & Branding</h2>
          <p className="mt-2 max-w-3xl text-gray-700">
            Screen printing, embroidery, laser engraving, UV printing and more. Our in-house artwork checks ensure
            your logo looks sharp on every gift.
          </p>
        </div>
      </section>

      {/* Our Brands section */}
      <section className="container-responsive py-12 md:py-16">
        <h2 className="text-center text-2xl font-semibold tracking-wide text-gray-900">
          OUR <span className="italic">BRANDS</span>
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {brands.map((b) => (
            <BrandTile key={b.name} {...b} />
          ))}
        </div>
      </section>
    </div>
  )
}

const brands = [
  { name: 'STORMTECH', src: '/images/brands/stormtech.png' },
  { name: 'CROSS', src: '/images/brands/cross.png' },
  { name: 'MOLESKINE', src: '/images/brands/moleskine.png' },
  { name: 'XD DESIGN', src: '/images/brands/xd-design.png' },
  { name: 'OCEAN BOTTLE', src: '/images/brands/ocean-bottle.png' },
  { name: 'SKROSS', src: '/images/brands/skross.png' },
  { name: 'Hans Larsen', src: '/images/brands/hans-larsen.png' },
  { name: 'CHANGE', src: '/images/brands/change.png' },
]

function CategoryTile({ title, gradient, imageUrl }) {
  return (
    <div
      className={`relative aspect-[4/3] overflow-hidden rounded-2xl transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg`}
      style={imageUrl ? { backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
    >
      {!imageUrl && (
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
      )}
      {/* Decorative pattern to hint at imagery */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      {/* Title overlay */}
      <div className="absolute inset-0 flex items-end p-4">
        <div className="w-full rounded-lg bg-black/40 px-3 py-2 text-center text-sm font-semibold tracking-wide text-white backdrop-blur">
          {title}
        </div>
      </div>
    </div>
  )
}

function BrandTile({ name, src }) {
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
