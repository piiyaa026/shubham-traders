export default function JsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Shubham Traders',
    description:
      'A trusted coriander processing and trading company based in Neemuch, Madhya Pradesh, specializing in machine cleaning, grading, sorting, and packaging.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Neemuch',
      addressRegion: 'Madhya Pradesh',
      addressCountry: 'IN',
    },
    telephone: '+91 98765 43210',
    email: 'info@shubhamtraders.in',
    foundingDate: '2012',
    areaServed: ['Madhya Pradesh', 'Rajasthan', 'Gujarat', 'Maharashtra'],
    knowsAbout: ['Coriander Processing', 'Machine Cleaning', 'Grading', 'Sorting', 'Packaging'],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
