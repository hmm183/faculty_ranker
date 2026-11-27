// src/pages/AboutUs.jsx
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Seo, { SITE_URL } from '../components/Seo';
import { getInitials } from '../utils/score';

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

function MemberPortrait({ member }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#E6E1D6] ring-1 ring-inset ring-black/15">
      {member.image && !failed ? (
        <img
          src={member.image}
          alt={`Portrait of ${member.name}`}
          width="80"
          height="80"
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center font-display text-lg font-bold text-muted">
          {getInitials(member.name)}
        </div>
      )}
    </div>
  );
}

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
        <header className="mb-10 border-b border-line pb-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terra">
            Built by VIT-AP Students
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            About Faculty Ranker
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
            Faculty Ranker lets VIT-AP students search for professors and read ratings for
            teaching, paper correction, and attendance. Verified VIT-AP students rate professors
            they have studied under, and admins verify new faculty entries before they go live.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-line bg-card p-4 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-terra">Teaching</p>
              <p className="mt-1 text-sm text-muted">Concept clarity, pace, and helpfulness in class.</p>
            </div>
            <div className="rounded-lg border border-line bg-card p-4 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-terra">Correction</p>
              <p className="mt-1 text-sm text-muted">How fair and transparent CAT/FAT grading feels.</p>
            </div>
            <div className="rounded-lg border border-line bg-card p-4 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-terra">Attendance</p>
              <p className="mt-1 text-sm text-muted">Strictness on attendance &amp; leave accommodations.</p>
            </div>
          </div>
        </header>

        <section aria-labelledby="team-heading">
          <h2 id="team-heading" className="mb-5 font-display text-2xl font-bold">
            The team
          </h2>

          <ul className="space-y-4">
            {teamMembers.map((member) => (
              <li
                key={member.id}
                className="flex flex-col gap-5 rounded-card border border-line bg-card p-6 shadow-card sm:flex-row sm:items-start"
              >
                <MemberPortrait member={member} />
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">{member.name}</h3>
                  <p className="mt-0.5 text-sm font-semibold text-terra">
                    {member.role}
                    <span className="font-normal text-subtle"> · {member.specialty}</span>
                  </p>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted">
                    {member.contribution}
                  </p>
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
