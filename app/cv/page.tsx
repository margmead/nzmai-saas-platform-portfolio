export default function CVPage() {
  return (
    <main className="min-h-screen bg-[#120027] px-6 py-20 text-white md:px-12 lg:px-20">
      <div className="mx-auto max-w-5xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
          Curriculum Vitae
        </p>

        <h1 className="text-5xl font-extrabold md:text-6xl">
          Margaret Mead
        </h1>

        <p className="mt-4 text-lg text-white/80">
          Junior Full Stack Developer
        </p>

        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-bold">Contact Details</h2>
          <div className="mt-4 space-y-2 text-white/80">
            <p>Phone: 027 224 5212</p>
            <p>Email: muthrof1@gmail.com</p>
            <p>
              LinkedIn:{" "}
              <a
                href="https://www.linkedin.com/in/margaret-mead-78b04634a"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 underline"
              >
                View Profile
              </a>
            </p>
            <p>Status: New Zealand Citizen</p>
          </div>
        </div>

        <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-3xl font-bold">Professional Summary</h2>
          <p className="mt-4 leading-8 text-white/80">
            I am a motivated and adaptable professional with experience across
            customer service, transport operations, aircraft refuelling, and
            full stack development. I bring strong problem-solving skills,
            teamwork, and a willingness to learn. Through Mission Ready and my
            NZMAI Level 6 industry project, I developed practical experience in
            SaaS development, secure authentication, Stripe subscriptions,
            AI-powered workflows, and cloud deployment.
          </p>
        </section>

        <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-3xl font-bold">Technical Skills</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 text-white/80">
            <p>• React</p>
            <p>• Next.js</p>
            <p>• TypeScript</p>
            <p>• Node.js</p>
            <p>• Supabase</p>
            <p>• MongoDB</p>
            <p>• Docker</p>
            <p>• Vercel</p>
            <p>• GitHub</p>
            <p>• Jira</p>
            <p>• Google AI</p>
            <p>• Azure</p>
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-3xl font-bold">Soft Skills</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 text-white/80">
            <p>• Creativity and Leadership</p>
            <p>• Organisation and Problem Solving</p>
            <p>• Teamwork and Communication</p>
            <p>• Customer Service and Operations</p>
            <p>• Administrative and Accounts Experience</p>
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-3xl font-bold">
            Experience
          </h2>

          <div className="mt-6 space-y-8 text-white/80">
            <div>
              <h3 className="text-2xl font-semibold text-white">
                NZMAI — Level 6 Applied Industry Project
              </h3>
              <p className="mt-1">February 2026 – April 2026</p>
              <ul className="mt-4 space-y-2 leading-8">
                <li>• Built a production-ready SaaS platform for mortgage advisers using Next.js, TypeScript, Supabase, and Vercel</li>
                <li>• Developed secure authentication, role-based access, and protected member workflows</li>
                <li>• Implemented Stripe subscription systems including checkout, webhooks, billing portal, and access validation</li>
                <li>• Built AI-powered policy search and document evidence tools using OpenAI embeddings and semantic search</li>
                <li>• Designed and managed Supabase PostgreSQL schemas, RLS policies, and storage buckets</li>
                <li>• Created document upload, signed URL, and evidence validation workflows</li>
                <li>• Deployed and debugged production systems across Vercel, Supabase, Stripe, and Resend</li>
                <li>• Worked across frontend UI, backend APIs, database design, and cloud deployment</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-white">
                Mead Freight — Driver
              </h3>
              <p className="mt-1">2024 – 2025</p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-white">
                Stillwater Motor Camp — Caretaker
              </h3>
              <p className="mt-1">2022 – 2024</p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-white">
                M2 Transport Ltd — Owner / Driver
              </h3>
              <p className="mt-1">2000 – 2019</p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-white">
                Royal New Zealand Air Force — Aircraft Refueller
              </h3>
              <p className="mt-1">2005 – 2011</p>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-3xl font-bold">Education</h2>
          <div className="mt-6 space-y-3 text-white/80">
            <p>• Mission Ready — Level 6 Certificate Internship NZMAI Full Stack Development</p>
            <p>• Mission Ready — Level 5 Certificate in AI-Powered Advanced Full Stack Development</p>
            <p>• Mission Ready — Level 4 Certificate in Full Stack Development (2025)</p>
            <p>• AUT — Chinese Language (C+)</p>
            <p>• Karington Road Polytechnic — School Certificate (1984)</p>
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-3xl font-bold">Interests</h2>
          <div className="mt-6 space-y-2 text-white/80">
            <p>• Making jewellery</p>
            <p>• Macramé</p>
          </div>
        </section>
      </div>
    </main>
  );
}