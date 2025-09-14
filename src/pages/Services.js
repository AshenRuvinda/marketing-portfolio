import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';

function Services() {
  const services = [
    {
      title: 'Digital Strategy',
      description: 'Comprehensive plans to boost online presence and engagement.',
      image: '/images/services/digital-strategy.jpg',
    },
    {
      title: 'Branding',
      description: 'Creating memorable brand identities that stand out.',
      image: '/images/services/branding.jpg',
    },
    {
      title: 'Social Media Management',
      description: 'Engaging content and campaigns for social platforms.',
      image: '/images/services/social-media.jpg',
    },
    {
      title: 'Campaign Analytics',
      description: 'Data-driven insights to optimize marketing performance.',
      image: '/images/services/analytics.jpg',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SectionTitle
        title="Services"
        subtitle="Tailored marketing solutions to grow your business."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service) => (
          <Card
            key={service.title}
            title={service.title}
            description={service.description}
            image={service.image}
            alt={service.title}
          />
        ))}
      </div>
    </div>
  );
}

export default Services;
