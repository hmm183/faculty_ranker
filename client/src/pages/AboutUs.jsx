import React from 'react';
import Navbar from '../components/Navbar';
import Seo, { SITE_URL } from '../components/Seo';

const teamMembers = [
  {
    id: 1,
    name: '183',
    role: 'DBA and Lead Engineer',
    contribution:
      'Designed and maintained the database infrastructure. Implemented data security protocols, optimized query performance for scalability, and built authentication with login and jwtAuth. Created the APIs that manage images and faculty verification for the Admin Panel.',
    image: 'https://i.postimg.cc/26zdxxVH/Vrishank-about-us.jpg',
    specialty: 'Backend APIs & Security',
  },
  {
    id: 2,
    name: 'BumbleBee',
    role: 'Data Visualization Specialist',
    contribution:
      'Developed the responsive search bar, implemented the faculty GET APIs that show faculty details with regex search, and created the About Us page.',
    image: 'https://i.postimg.cc/kGspc4JS/Vishwanath-about-us.jpg',
    specialty: 'Backend APIs & Data Visualization',
  },
  {
    id: 3,
    name: 'Odd Problem',
    role: 'Backend Developer',
    contribution:
      'Created a rate-limited POST API to add faculty. Implemented a schema that logs users and the faculty they added.',
    image: 'https://i.postimg.cc/0jcp3qRh/Argha-about-us.jpg',
    specialty: 'Backend & APIs',
  },
  {
    id: 4,
    name: 'RS',
    role: 'Frontend Developer',
    contribution:
      'Developed the responsive home interface with React and modern CSS, and built the home page that shows paginated results.',
    image: 'https://i.postimg.cc/sxLpsdK8/Raushan-about-us.jpg',
    specialty: 'Frontend & React',
  },
  {
    id: 5,
    name: 'Kunal',
    role: 'User Access Control Panel Specialist',
    contribution:
      'Designed the APIs that manage user profiles, including a PUT request to ban and unban users.',
    image: 'https://i.postimg.cc/j2BJB6SY/Kunal-about-us.jpg',
    specialty: 'User Management',
  },
];

const AboutUs = () => {
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Faculty', item: `${SITE_URL}/facultyList` },
      { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Seo
        title="About Us - VIT-AP Faculty Ranker"
        description="Meet the students who built VIT-AP Faculty Ranker, the platform where VIT-AP students look up and rate professors."
        path="/about"
        jsonLd={breadcrumbs}
      />

      <Navbar />

      <main className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6">
        <header className="mb-12 max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">About Faculty Ranker</h1>
          <p className="mt-4 leading-relaxed text-gray-400">
            Faculty Ranker lets VIT-AP students search for professors and read ratings for
            teaching, paper correction and attendance. Students rate the professors they have
            studied under, and admins verify new faculty entries before they appear in the list.
          </p>
        </header>

        <section aria-labelledby="team-heading">
          <h2 id="team-heading" className="mb-6 text-xl font-semibold">
            The team
          </h2>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <li
                key={member.id}
                className="flex flex-col rounded-lg border border-gray-800 bg-gray-800/50 p-5"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={member.image}
                    alt={`Portrait of ${member.name}`}
                    width="64"
                    height="64"
                    loading="lazy"
                    className="h-16 w-16 rounded-full border border-gray-700 object-cover"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-white">{member.name}</h3>
                    <p className="text-sm text-gray-400">{member.role}</p>
                  </div>
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-300">
                  {member.contribution}
                </p>

                <p className="mt-4 border-t border-gray-700 pt-3 text-xs text-gray-500">
                  {member.specialty}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
};

export default AboutUs;
