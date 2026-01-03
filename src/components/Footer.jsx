import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="container-responsive grid gap-8 py-10 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">InfyGifts</h3>
          <p className="mt-2 text-sm text-gray-600">Premium corporate gifting solutions across the UAE.</p>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-brand-600">About Us</Link></li>
            <li><Link to="/products" className="hover:text-brand-600">Products</Link></li>
            <li><Link to="/blogs" className="hover:text-brand-600">Blogs</Link></li>
            <li><Link to="/contact" className="hover:text-brand-600">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900">Contact</h4>
          <p className="mt-3 text-sm text-gray-600">Dubai, United Arab Emirates</p>
          <p className="text-sm text-gray-600">info@infygifts.ae</p>
        </div>
      </div>
      <div className="border-t">
        <div className="container-responsive py-4 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} InfyGifts. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
