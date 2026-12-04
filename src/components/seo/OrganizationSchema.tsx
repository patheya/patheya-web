import { companyInfo } from '@/lib/data/company'
import { products } from '@/lib/data/products'

export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Patheya Technologies',
    alternateName: 'Pātheya Technologies',
    url: 'https://patheya.tech',
    logo: 'https://patheya.tech/images/logo-dark.png',
    description: 'Leading software development and IT consultancy company specializing in web development, mobile applications, cloud services, AI/ML solutions, and DevOps. Based in Pune, India.',
    foundingDate: '2019',
    taxID: companyInfo.gstNumber,
    identifier: [
      {
        '@type': 'PropertyValue',
        name: 'CIN',
        value: companyInfo.cin,
      },
      {
        '@type': 'PropertyValue',
        name: 'GeM Seller ID',
        value: companyInfo.gemRegistrationId,
      },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: companyInfo.address.street,
      addressLocality: `${companyInfo.address.locality}, ${companyInfo.address.city}`,
      addressRegion: companyInfo.address.region,
      postalCode: companyInfo.address.postalCode,
      addressCountry: companyInfo.address.country,
    },
    hasMap: companyInfo.address.mapUrl,
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'connect@patheya.tech',
      contactType: 'Customer Service',
      availableLanguage: ['English', 'Hindi'],
    },
    sameAs: [
      'https://www.linkedin.com/company/patheya-technologies',
      'https://www.youtube.com/channel/UCh_1WkL6bhMm_a65S7AfE-Q',
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '15',
    },
    numberOfEmployees: {
      '@type': 'QuantitativeValue',
      value: 15,
    },
    brand: products.map((product) => ({
      '@type': 'Brand',
      name: product.name,
      description: product.oneLiner,
      logo: `https://patheya.tech${product.logo.src}`,
      url: `https://patheya.tech/products/${product.slug}`,
    })),
    slogan: 'Build at the speed of innovation',
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    serviceArea: [
      {
        '@type': 'Country',
        name: 'India',
      },
      {
        '@type': 'Country',
        name: 'United States',
      },
      {
        '@type': 'Country',
        name: 'United Kingdom',
      },
    ],
    knowsAbout: [
      'Software Development',
      'Mobile App Development',
      'Cloud Computing',
      'DevOps',
      'Artificial Intelligence',
      'Machine Learning',
      'Business Consultancy',
      'React',
      'Next.js',
      'Node.js',
      'AWS',
      'Flutter',
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
