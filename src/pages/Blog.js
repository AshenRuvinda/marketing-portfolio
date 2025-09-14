import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Button from '../components/Button';

function Blog() {
  const posts = [
    {
      title: 'The Future of Digital Marketing',
      excerpt: 'Exploring trends like AI-driven ads and personalized campaigns.',
      date: 'Sep 10, 2025',
    },
    {
      title: 'Case Study: Boosting ROI with SEO',
      excerpt: 'How a strategic SEO overhaul increased conversions by 40%.',
      date: 'Aug 15, 2025',
    },
    {
      title: 'Social Media Strategies for 2025',
      excerpt: 'Leveraging platforms for maximum engagement and growth.',
      date: 'Jul 20, 2025',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SectionTitle
        title="Blog"
        subtitle="Insights and trends in marketing management."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Card
            key={post.title}
            title={post.title}
            description={post.excerpt}
            alt={post.title}
          >
            <p className="text-sm text-gray-500 mt-2">Posted: {post.date}</p>
            <Button className="mt-4">Read More</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Blog;
