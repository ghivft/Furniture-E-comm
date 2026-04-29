import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const departments = [
  {
    name: "Leadership",
    members: [
      { name: "Sarah Mitchell", role: "Founder & CEO", avatar: "https://i.pravatar.cc/150?img=47", bio: "10+ years in furniture design and retail." },
      { name: "James Okonkwo", role: "Co-Founder & COO", avatar: "https://i.pravatar.cc/150?img=12", bio: "Operations expert with a background in supply chain." },
    ],
  },
  {
    name: "Design & Product",
    members: [
      { name: "Priya Nair", role: "Head of Design", avatar: "https://i.pravatar.cc/150?img=25", bio: "Award-winning designer with a passion for minimalism." },
      { name: "Lucas Weber", role: "Product Manager", avatar: "https://i.pravatar.cc/150?img=8", bio: "Bridges design and engineering to ship great products." },
      { name: "Amara Diallo", role: "UI/UX Designer", avatar: "https://i.pravatar.cc/150?img=32", bio: "Crafts seamless digital experiences for our customers." },
    ],
  },
  {
    name: "Engineering",
    members: [
      { name: "Kevin Park", role: "Lead Developer", avatar: "https://i.pravatar.cc/150?img=15", bio: "Full-stack engineer who loves clean, scalable code." },
      { name: "Nadia Mensah", role: "Frontend Engineer", avatar: "https://i.pravatar.cc/150?img=44", bio: "React specialist with an eye for pixel-perfect detail." },
      { name: "Ethan Brooks", role: "Backend Engineer", avatar: "https://i.pravatar.cc/150?img=18", bio: "Keeps our systems fast, reliable, and secure." },
    ],
  },
  {
    name: "Customer Success",
    members: [
      { name: "Zoe Antwi", role: "Customer Success Lead", avatar: "https://i.pravatar.cc/150?img=56", bio: "Dedicated to making every customer experience exceptional." },
      { name: "Marcus Owusu", role: "Support Specialist", avatar: "https://i.pravatar.cc/150?img=60", bio: "First point of contact for all customer enquiries." },
    ],
  },
];

export default function OurTeam() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100">
      <Navbar />

      {/* Hero */}
      <section className="page-shell pt-24 pb-14 text-center">
        <p className="text-xs font-semibold text-violet-500 uppercase tracking-widest mb-2">Our Team</p>
        <h1 className="text-3xl font-bold text-gray-900 leading-tight md:text-4xl mb-3">
          The People Behind the Brand
        </h1>
        <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
          We're a diverse team of designers, engineers, and creatives united by one goal — 
          to help you find furniture you love.
        </p>
      </section>

      {/* Team by Department */}
      {departments.map((dept) => (
        <section key={dept.name} className="page-shell py-8">
          <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
            <span className="w-2 h-5 bg-violet-600 rounded-full inline-block" />
            {dept.name}
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {dept.members.map((member) => (
              <div key={member.name} className="bg-white rounded-2xl p-5 shadow-sm flex flex-col items-center gap-3 text-center hover:shadow-md transition-shadow">
                <img src={member.avatar} alt={member.name} className="w-16 h-16 rounded-full object-cover ring-2 ring-violet-100" />
                <div>
                  <p className="text-sm font-bold text-gray-900">{member.name}</p>
                  <p className="text-xs text-violet-500 mt-0.5">{member.role}</p>
                  <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* Join Us CTA */}
      <section className="page-shell py-12">
        <div className="bg-gray-900 rounded-3xl px-8 py-12 flex flex-col items-center text-center gap-5">
          <h2 className="text-2xl font-bold text-white md:text-3xl">Want to Join Our Team?</h2>
          <p className="text-sm text-gray-400 max-w-md">We're always looking for passionate, talented people to help us grow.</p>
          <a href="/careers" className="bg-violet-600 text-white text-sm font-semibold px-8 py-3 rounded-full hover:bg-violet-700 transition-colors">
            View Open Positions
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
