import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';

function About() {
  const skills = [
    { title: 'Digital Marketing', description: 'Expertise in SEO, PPC, and social media strategies.' },
    { title: 'Brand Strategy', description: 'Crafting compelling brand narratives that resonate.' },
    { title: 'Analytics', description: 'Data-driven insights for campaign optimization.' },
    { title: 'Content Creation', description: 'Engaging content that drives audience growth.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SectionTitle
        title="About Me"
        subtitle="A dedicated marketing professional with a passion for growth."
      />
      <div className="mb-12">
        <p className="text-lg text-gray-600 mb-4">
          With over 5 years of experience in marketing management, I specialize in
          creating impactful strategies that drive brand awareness and revenue growth.
          My journey began with a degree in Business Marketing, followed by hands-on
          experience in digital campaigns, branding, and analytics.
        </p>
        <p className="text-lg text-gray-600">
          I thrive on transforming challenges into opportunities, leveraging data and
          creativity to deliver measurable results.
        </p>
      </div>
      <h3 className="text-2xl font-semibold text-gray-800 mb-6">My Skills</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((skill) => (
          <Card
            key={skill.title}
            title={skill.title}
            description={skill.description}
            alt={skill.title}
          />
        ))}
      </div>
    </div>
  );
}

export default About;
