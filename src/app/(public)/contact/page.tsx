export default function ContactPage() {
  const supportEmail = process.env.SUPPORT_EMAIL;

  return (
    <main className="bg-gray-50 px-4 py-16 sm:px-6">
      <section className="mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-orange-600">
          Contact
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900">
          How can we help?
        </h1>
        <p className="mt-5 leading-7 text-gray-600">
          For questions about an order, include its order number and the email
          address on your PixelMart account. For product questions, include the
          product name and link so the right seller can help.
        </p>
        {supportEmail ? (
          <a
            href={`mailto:${supportEmail}`}
            className="mt-6 inline-flex rounded-lg bg-orange-600 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700"
          >
            Email PixelMart support
          </a>
        ) : (
          <p className="mt-6 rounded-lg bg-orange-50 p-4 text-sm text-orange-900">
            Support email is not configured yet. The site administrator can
            provide one by setting the SUPPORT_EMAIL environment variable.
          </p>
        )}
      </section>
    </main>
  );
}
