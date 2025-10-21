import React, { useState } from 'react';

const Internship = () => {
  const internships = [
    {
      id: 'intern1',
      title: 'PetroVietnam – Product Management & Automation Intern',
      sections: [
        {
          id: 'mantras',
          title: 'Mantras I repeat',
          icon: '💡',
          content:
            'Delivery > Perfection: I learned to prioritize a working MVP over endless optimization --> focusing on the 95% of Vietnamese contracts instead of trying to “do everything.”\n\n' +
            'Define before you design: Once I clarified the use-cases, decisions around AI features and design fell naturally into place.\n\n' +
            'Ask. Test. Iterate.: I stopped worrying about bothering users and started asking more questions --> constant feedback became my fastest way to improve.'
        },
        {
          id: 'objective',
          title: 'What was my objective?',
          icon: '🎯',
          content:
            'My goal was to build a centralized contract intelligence tool for 200+ employees across Sales, Procurement, Marketing, and Leadership: a system that made contract data actually usable for reporting and governance.'
        },
        {
          id: 'impact',
          title: 'What was my impact?',
          icon: '🚀',
          content:
            'I coordinated data engineers, a web designer, and department heads to align the tool’s design with real workflows.\n\n' +
            'Through iterative surveys, I distilled four key use-cases: contract type, repayment milestones, trigger-based updates, and role-based access.\n\n' +
            'I built a contract intelligence system that categorized contracts by type, deadlines, parties, and departmental relevance.\n\n' +
            'I wrote training materials for 8 department heads to guide a company-wide rollout.\n\n' +
            'I consolidated over 650 contracts from Microsoft 365, Azure, and email archives into a unified MongoDB-powered platform.'
        },
        {
          id: 'skills',
          title: 'What skills have I picked up?',
          icon: '🧠',
          content:
            'Data migration: I learned to translate non-technical workflows into technical processes engineers could build.\n\n' +
            'Cloud systems: Gained hands-on experience with Azure DataLake and MongoDB for scalable document storage.\n\n' +
            'Documentation: Learned to write with empathy — explaining not just how things work, but how to fix them when they don’t.\n\n' +
            'Agile thinking: Built sprint cycles and standups to keep schema design, UI, and testing in sync.'
        },
        {
          id: 'future',
          title: 'Moving forward?',
          icon: '🌱',
          content:
            'I came in thinking a “good product” was one that worked flawlessly.\n\n' +
            'I left understanding it’s one that evolves fast, visibly, and with users at the center.\n\n' +
            'Now, whenever I build something new, I focus on tight feedback loops — shipping early, testing often, and designing for real people.'
        }
      ],
      loom: 'https://www.loom.com/embed/4c5ca7ad2e8b4973ba9539c49c692630'
    },
  ];

  return (
    <section id="internship" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <h2 className="text-4xl sm:text-5xl font-bold mb-8 text-center gradient-text">
        Internship Journey
      </h2>

      <div className="flex flex-col gap-8">
        {internships.map((intern) => (
          <div
            key={intern.id}
            className="w-full max-w-5xl mx-auto bg-gray-50 rounded-3xl shadow-md p-6"
          >
            <h3 className="text-2xl font-semibold mb-4">{intern.title}</h3>

            <CollapsibleSections sections={intern.sections} />

            <div className="mt-6 aspect-video w-full bg-gray-200 rounded-xl overflow-hidden">
              <iframe
                src={intern.loom}
                title="Loom Demo"
                className="w-full h-full"
                frameBorder="0"
                allowFullScreen
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const CollapsibleSections = ({ sections }) => {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (id) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };

  return (
    <div className="flex flex-col gap-2">
      {sections.map((section) => (
        <div key={section.id} className="border-b border-gray-200">
          <button
            onClick={() => toggleSection(section.id)}
            className="w-full flex justify-between items-center py-3 text-left text-lg font-medium hover:text-blue-600 transition-colors"
          >
            <span className="flex items-center gap-2">
              <span className="text-2xl">{section.icon}</span>
              {section.title}
            </span>
            <span className="text-xl">{openSection === section.id ? '−' : '+'}</span>
          </button>

          {openSection === section.id && (
            <div
              className="px-4 pb-3 text-gray-700 whitespace-pre-line"
            >
              {section.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Internship;
