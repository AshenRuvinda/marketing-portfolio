import { Link } from 'react-router-dom';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';
import profileImage from '../assets/profile.jpeg';

function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <section className="flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Elevate Your Brand with Expert Marketing
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            I'm a passionate marketing manager with a proven track record in driving
            growth through strategic campaigns and innovative solutions.
          </p>
          <Link to="/services">
            <Button>Explore Services</Button>
          </Link>
        </div>
        <div className="md:w-1/2">
          <img
            src={profileImage}
            alt="Profile"
            className="w-64 h-64 rounded-full mx-auto object-cover shadow-lg"
          />
        </div>
      </section>
      <SectionTitle
        title="Welcome to My Portfolio"
        subtitle="Discover how I can help your business thrive."
      />
    </div>
  );
}

export default Home;
