export default function ShyamBusinessServicesWebsite() {
  const services = [
    { name: 'GST Registration', price: '₹999 onwards' },
    { name: 'GST Return Filing', price: '₹499 onwards' },
    { name: 'ITR Filing', price: '₹799 onwards' },
    { name: 'PAN Card Services', price: '₹199 onwards' },
    { name: 'MSME / Udyam Registration', price: '₹299 onwards' },
    { name: 'FSSAI Food License', price: '₹999 onwards' },
    { name: 'Trademark Registration', price: '₹4,999 onwards' },
    { name: 'Company Registration', price: '₹6,999 onwards' },
    { name: 'Insurance Services', price: 'Contact Us' },
    { name: 'Business Loan Assistance', price: 'Contact Us' },
  ];

  const whatsappNumber = '917300846986';

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-16 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          SAM GST & Business Solutions
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto">
          GST • ITR • PAN • MSME • FSSAI • Trademark • Company Registration
        </p>

        <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center">
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            className="bg-white text-blue-700 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition"
          >
            Contact on WhatsApp
          </a>

          <a
            href="#services"
            className="bg-yellow-400 text-black px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition"
          >
            View Services
          </a>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 px-6 max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-3xl font-bold mb-4">About Us</h2>
          <p className="text-lg leading-8 text-gray-700">
            We provide professional digital tax, business registration, accounting,
            and government services for individuals, startups, shopkeepers,
            freelancers, and companies.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-12 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Services & Pricing
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition"
            >
              <h3 className="text-2xl font-semibold mb-3">{service.name}</h3>
              <p className="text-xl text-blue-700 font-bold mb-5">
                {service.price}
              </p>

              <a
                href={`https://wa.me/${whatsappNumber}?text=Hello%20I%20want%20to%20know%20about%20${encodeURIComponent(service.name)}`}
                target="_blank"
                className="inline-block bg-green-500 text-white px-5 py-3 rounded-2xl font-medium hover:scale-105 transition"
              >
                Enquire on WhatsApp
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Consultation Booking */}
      <section className="py-12 px-6 bg-white mt-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Book Consultation</h2>

          <p className="text-lg text-gray-700 mb-8">
            Need help with GST, ITR, company registration, tax saving,
            or business setup? Book your consultation now.
          </p>

          <a
            href={`https://wa.me/${whatsappNumber}?text=Hello%20I%20want%20to%20book%20a%20consultation`}
            target="_blank"
            className="bg-blue-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg hover:scale-105 transition"
          >
            Book Consultation on WhatsApp
          </a>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">
          Why Choose Us?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl shadow-lg text-center">
            <h3 className="text-2xl font-semibold mb-3">Fast Service</h3>
            <p>Quick document processing and customer support.</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg text-center">
            <h3 className="text-2xl font-semibold mb-3">Trusted Support</h3>
            <p>Professional guidance for tax and registration services.</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg text-center">
            <h3 className="text-2xl font-semibold mb-3">Digital Process</h3>
            <p>Easy WhatsApp-based document and payment process.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-900 text-white py-14 px-6 mt-10">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl font-bold mb-4">
              SAM GST & Business Solutions
            </h2>

            <p className="text-lg text-gray-300 leading-8">
              GST Services, PAN Card, ITR Filing, MSME Registration,
              Trademark, FSSAI, Insurance, Loans and more.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-4">Contact Us</h3>

            <div className="space-y-4 text-lg">
              <p>📞 Phone & WhatsApp: +91 7300846986</p>
              <p>📧 Email: tulsiheart@gmail.com</p>
              <p>🕒 Timing: 9 AM – 8 PM</p>
            </div>

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              className="inline-block mt-6 bg-green-500 text-white px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
