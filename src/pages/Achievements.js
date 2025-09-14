import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';

function Achievements() {
  const achievements = [
    {
      title: 'Google Ads Certification',
      description: 'Certified in Google Ads Search and Display.',
      image: '/images/certifications/google-ads.jpg',
      date: 'Jan 2023',
    },
    {
      title: 'HubSpot Marketing',
      description: 'Certified in Inbound Marketing and Content Strategy.',
      image: '/images/certifications/hubspot.jpg',
      date: 'Mar 2022',
    },
    {
      title: 'Meta Blueprint',
      description: 'Certified in Social Media Advertising.',
      image: '/images/certifications/meta-blueprint.jpg',
      date: 'Jun 2021',
    },
    {
      title: 'MBA in Marketing',
      description: 'University degree with focus on strategic marketing.',
      image: '/images/certifications/mba.jpg',
      date: 'May 2020',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SectionTitle
        title="Achievements & Certifications"
        subtitle="Recognized credentials in marketing management."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {achievements.map((achievement) => (
          <Card
            key={achievement.title}
            title={achievement.title}
            description={achievement.description}
            image={achievement.image}
            alt={achievement.title}
          >
            <p className="text-sm text-gray-500 mt-2">Issued: {achievement.date}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Achievements;
