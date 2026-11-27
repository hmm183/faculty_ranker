// src/pages/AboutUs.jsx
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
    <div className="min-h-screen bg-paper text-ink">
      <Seo
        title="About Us - VIT-AP Faculty Ranker"
        description="Meet the students who built VIT-AP Faculty Ranker, the platform where VIT-AP students look up and rate professors."
        path="/about"
        jsonLd={breadcrumbs}
      />

      <Navbar />

      <main className="mx-auto max-w-4xl px-5 pb-20 pt-10 sm:px-6">
        <header className="mb-12">
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            About Faculty Ranker
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Faculty Ranker lets VIT-AP students search for professors and read ratings for
            teaching, paper correction and attendance. Students rate the professors they have
            studied under, and admins verify new faculty entries before they appear in the list.
          </p>
        </header>

        <section aria-labelledby="team-heading">
          <h2 id="team-heading" className="mb-6 font-display text-2xl font-bold">
            The team
          </h2>

          <ul className="space-y-0 divide-y divide-line border-y border-line">
            {teamMembers.map((member) => (
              <li key={member.id} className="flex gap-5 py-7">
                <img
                  src={member.image}
                  alt={`Portrait of ${member.name}`}
                  width="80"
                  height="80"
                  loading="lazy"
                  className="h-20 w-20 shrink-0 rounded-full border border-line object-cover object-top"
                />
                <div>
                  <h3 className="font-display text-xl font-semibold">{member.name}</h3>
                  <p className="text-sm font-semibold text-terra">
                    {member.role}
                    <span className="font-normal text-muted"> · {member.specialty}</span>
                  </p>
                  <p className="mt-2.5 max-w-2xl leading-relaxed text-muted">{member.contribution}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
};

export default AboutUs;
