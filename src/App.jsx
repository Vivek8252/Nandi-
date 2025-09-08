import React from 'react';

export default function App() {
  return (
    <div className=\"min-h-screen bg-gray-50 text-gray-800\">
      <header className=\"bg-white shadow\">
        <div className=\"max-w-6xl mx-auto px-6 py-6 flex items-center justify-between\">
          <div className=\"flex items-center gap-4\">
            <img src='/logo.png' alt='Nandi Travels Varanasi' className='w-14 h-14 object-contain' />
            <div>
              <h1 className=\"text-2xl font-extrabold\">Nandi Travels Varanasi</h1>
              <p className=\"text-sm text-gray-500\">Reliable taxi & tour services — Varanasi, UP</p>
            </div>
          </div>
          <div className=\"flex items-center gap-4\">
            <a href=\"tel:+917268838241\" className=\"px-4 py-2 bg-amber-500 text-white rounded-md font-semibold\">Call: 7268838241</a>
            <a href=\"https://g.page/r/CePVpJMvFSXlEBM/review\" target=\"_blank\" rel=\"noreferrer\" className=\"px-4 py-2 border rounded-md text-sm\">Google Reviews</a>
          </div>
        </div>
      </header>

      <main className=\"max-w-6xl mx-auto px-6 py-12 grid gap-12\">
        <section className=\"grid md:grid-cols-2 gap-8 items-center bg-white p-8 rounded-2xl shadow\">
          <div>
            <h2 className=\"text-3xl font-extrabold mb-4\">Safe, Comfortable & Affordable Rides in Varanasi</h2>
            <p className=\"text-gray-600 mb-6\">Nandi Travels provides taxi services, outstation trips, airport transfers, and guided local tours across Varanasi and nearby cities. Trusted drivers, clean cars, and on-time service.</p>
            <ul className=\"grid gap-3 list-inside\">
              <li>• Maruti Dzire, Swift, Innova (well maintained)</li>
              <li>• Airport transfers & hourly rentals</li>
              <li>• Temple & local city tours (Vishwanath Temple, Dashashwamedh Ghat etc.)</li>
              <li>• Transparent fares, GST-ready invoices</li>
            </ul>
            <div className=\"mt-6 flex gap-3\">
              <a href=\"tel:+917268838241\" className=\"px-5 py-3 bg-indigo-600 text-white rounded-md font-semibold\">Book a Ride</a>
              <a href=\"#contact\" className=\"px-5 py-3 border rounded-md font-medium\">Contact Us</a>
            </div>
          </div>
          <div className=\"rounded-lg overflow-hidden\">
            <img alt=\"Varanasi Taxi\" src=\"https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop\" className=\"w-full h-64 object-cover\" />
          </div>
        </section>
      </main>

      <footer className=\"bg-indigo-900 text-white mt-12 py-6 text-center\">
        © {new Date().getFullYear()} Nandi Travels Varanasi — All rights reserved
      </footer>
    </div>
  );
}
