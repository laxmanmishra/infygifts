export default function Contact() {
  return (
    <div className="container-responsive py-12 md:py-16">
      <h1 className="text-3xl font-bold text-gray-900">Contact Us</h1>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Get in touch</h2>
          <p className="mt-2 text-gray-700">Dubai, United Arab Emirates<br/>info@infygifts.ae</p>
          <p className="mt-4 text-sm text-gray-600">Share your brief and we’ll respond with curated options and timelines.</p>
        </div>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" className="mt-1 w-full rounded border-gray-300 focus:border-brand-500 focus:ring-brand-500" placeholder="Your name" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" className="mt-1 w-full rounded border-gray-300 focus:border-brand-500 focus:ring-brand-500" placeholder="name@company.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Message</label>
            <textarea rows="4" className="mt-1 w-full rounded border-gray-300 focus:border-brand-500 focus:ring-brand-500" placeholder="Tell us what you need"></textarea>
          </div>
          <button type="button" className="inline-flex items-center rounded bg-brand-600 px-5 py-2.5 text-white hover:bg-brand-700">Submit</button>
        </form>
      </div>
    </div>
  )
}
