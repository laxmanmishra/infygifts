export default function Blogs() {
  const topics = [
    'How to choose the perfect corporate gift',
    'Sustainable gifting options in 2025',
    'Onboarding kits that wow new hires',
    'Best practices for event giveaways'
  ]

  return (
    <div className="container-responsive py-12 md:py-16">
      <h1 className="text-3xl font-bold text-gray-900">Blogs</h1>
      <p className="mt-3 text-gray-700">Insights and ideas to elevate your gifting strategy. Posts are static for now.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {topics.map((t) => (
          <article key={t} className="rounded-lg border bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900">{t}</h3>
            <p className="mt-2 text-sm text-gray-700">Read tips, checklists, and trends from our team.</p>
          </article>
        ))}
      </div>
    </div>
  )
}
