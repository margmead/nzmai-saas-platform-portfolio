import Link from "next/link";
import Image from "next/image";

const features = [
  {
    title: "Secure Member Platform",
    text: "Built authentication, protected calculators, gated AI tools, and role-based member workflows using Supabase and Next.js.",
  },
  {
    title: "Stripe Subscription Workflows",
    text: "Implemented checkout, billing portal, webhooks, and active subscription validation to unlock premium tools.",
  },
  {
    title: "AI Policy Search",
    text: "Created document chunking, embeddings, semantic search, and lender policy retrieval workflows using OpenAI.",
  },
  {
    title: "Document Validation Workflows",
    text: "Built secure upload and validation workflows to identify missing evidence, support adviser document checking, and manage files securely.",
  },
  {
    title: "Engine-Driven Calculators",
    text: "Integrated protected calculator tools and controlled access to business logic-driven features for subscribed members.",
  },
  {
    title: "Production Deployment",
    text: "Managed Vercel deployments, environment variables, Supabase storage, Resend email flows, and production debugging.",
  },
];


const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "Stripe",
  "OpenAI",
  "Vercel",
  "Resend",
];

const challenges = [
  {
    title: "Secure access to premium features",
    solution:
      "Used authentication, role checks, and subscription validation so only approved and active users could access calculators and AI tools.",
  },
  {
    title: "Handling real-world SaaS billing",
    solution:
      "Integrated Stripe checkout, billing portal, and webhook-driven subscription updates to keep access in sync.",
  },
  {
    title: "Finding relevant lender policy information",
    solution:
      "Built a document pipeline using chunking and embeddings so users could search policy content semantically instead of manually reading files.",
  },
  {
    title: "Managing production deployment issues",
    solution:
      "Worked through environment variables, deployment settings, API errors, storage issues, and domain configuration in Vercel and Supabase.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#120027] text-white">
      {/* Animates S swirl background */}
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* glow blobs */}
  <div className="absolute left-[-8rem] top-24 h-[26rem] w-[26rem] rounded-full bg-sky-400/10 blur-[120px]" />
  <div className="absolute right-[-6rem] top-[40rem] h-[22rem] w-[22rem] rounded-full bg-blue-400/10 blur-[120px]" />
  <div className="absolute left-[20%] top-[65rem] h-[18rem] w-[18rem] rounded-full bg-fuchsia-500/10 blur-[120px]" />

  <svg
    className="absolute left-0 top-0 h-full w-full"
    viewBox="0 0 1440 2200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="swirlGradient" x1="0" y1="0" x2="1440" y2="2200">
        <stop offset="0%" stopColor="#7DD3FC" />
        <stop offset="45%" stopColor="#60A5FA" />
        <stop offset="100%" stopColor="#A855F7" />
      </linearGradient>
    </defs>

    {/* soft glow layer */}
    <path
      d="M220 40
         C 980 120, 920 470, 300 620
         S 120 1080, 1020 1210
         S 1280 1700, 760 2100"
      stroke="url(#swirlGradient)"
      strokeWidth="18"
      strokeLinecap="round"
      opacity="0.08"
      filter="blur(14px)"
    />

    {/* subtle base line */}
    <path
      d="M220 40
         C 980 120, 920 470, 300 620
         S 120 1080, 1020 1210
         S 1280 1700, 760 2100"
      stroke="url(#swirlGradient)"
      strokeWidth="4"
      strokeLinecap="round"
      opacity="0.12"
    />

    {/* animated highlight */}
    <path
      d="M220 40
         C 980 120, 920 470, 300 620
         S 120 1080, 1020 1210
         S 1280 1700, 760 2100"
      stroke="url(#swirlGradient)"
      strokeWidth="5"
      strokeLinecap="round"
      strokeDasharray="180 2400"
      strokeDashoffset="0"
      opacity="0.35"
    >
      <animate
        attributeName="stroke-dashoffset"
        from="2600"
        to="0"
        dur="9s"
        repeatCount="indefinite"
      />
    </path>
  </svg>
</div>
      {/* HERO */}
      <section className="relative overflow-hidden px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
            Level 6 Industry Project
          </p>

          <h1 className="max-w-5xl text-5xl font-extrabold leading-tight md:text-7xl">
            Building an{" "}
            <span className="bg-gradient-to-r from-blue-300 via-blue-500 to-fuchsia-500 bg-clip-text text-transparent">
              AI-Powered
            </span>{" "}
            SaaS Platform for{" "}
            <span className="bg-gradient-to-r from-blue-300 via-blue-500 to-fuchsia-500 bg-clip-text text-transparent">
              Mortgage Advisers
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-white/80 md:text-xl">
            NZMAI was my Level 6 applied software development project, where I
            built secure member workflows, subscription systems, AI-powered
            document tools, and production-ready full stack features using
            modern web technologies.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#project"
              className="rounded-full bg-gradient-to-r from-fuchsia-500 to-blue-500 px-8 py-4 text-base font-bold text-white transition hover:scale-[1.02]"
              >
              View Project
            </a>

            <a
              href="#tech"
              className="rounded-full border border-white/20 px-8 py-4 text-base font-bold text-white/90 transition hover:bg-white/10"
              >
              Tech Stack
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="project" className="px-6 py-20 md:px-12 lg:px-20">
       
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              Project Overview
            </p>
            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Transforming Adviser Workflows with{" "}
              <span className="bg-gradient-to-r from-blue-300 via-blue-500 to-fuchsia-500 bg-clip-text text-transparent">
                Secure SaaS + AI
              </span>
            </h2>
          </div>

          <div className="text-lg leading-8 text-white/80">
            <p className="mb-6">
              During Level 6, I worked on NZMAI, a software platform designed to
              support mortgage advisers through protected business tools, member
              access workflows, AI-powered policy search, document uploads, and
              subscription-based services.
            </p>
            <p>
              This project gave me hands-on experience across frontend
              development, backend APIs, database design, third-party
              integrations, and cloud deployment.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 py-20 md:px-12 lg:px-20">
        
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
            What I Built
          </p>

          <h2 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-5xl">
            Core systems delivered during the{" "}
            <span className="bg-gradient-to-r from-blue-300 via-blue-500 to-fuchsia-500 bg-clip-text text-transparent">
              NZMAI project
            </span>
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => (
              <div
              key={feature.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
              >
                <h3 className="text-2xl font-bold">{feature.title}</h3>
                <p className="mt-4 text-base leading-7 text-white/75">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section id="tech" className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
            Tech Stack
          </p>
          <h2 className="text-4xl font-extrabold md:text-5xl">
            Built with modern{" "}
            <span className="bg-gradient-to-r from-blue-300 via-blue-500 to-fuchsia-500 bg-clip-text text-transparent">
              full stack tools
            </span>
          </h2>

          <div className="mt-10 flex flex-wrap gap-4">
            {techStack.map((item) => (
              <span
              key={item}
              className="rounded-full border border-blue-400/30 bg-blue-500/10 px-5 py-3 text-sm font-semibold text-blue-100"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CHALLENGES */}
      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
            Challenges Solved
          </p>

          <h2 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-5xl">
            Real engineering problems solved during{" "}
            <span className="bg-gradient-to-r from-blue-300 via-blue-500 to-fuchsia-500 bg-clip-text text-transparent">
              Level 6 delivery
            </span>
          </h2>

          <div className="mt-12 space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-2xl font-bold">
                Secure access to premium business tools
              </h3>
              <p className="mt-4 text-white/75">
                Built role-based access and subscription validation so calculators and
                AI tools were only available to approved active members.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-2xl font-bold">
                Automating subscription and billing workflows
              </h3>
              <p className="mt-4 text-white/75">
                Integrated Stripe checkout, webhooks, and billing portal logic to
                automate membership access and keep subscription data synced.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-2xl font-bold">
                Making lender policy search faster
              </h3>
              <p className="mt-4 text-white/75">
                Built a semantic document search pipeline using chunking, embeddings,
                and similarity ranking to surface relevant policy information quickly.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-2xl font-bold">
                Debugging production deployment issues
              </h3>
              <p className="mt-4 text-white/75">
                Solved real-world Vercel, environment variable, storage bucket, and
                API route issues while preparing production-ready releases.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LEARNINGS */}

      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
            Project Highlights
          </p>

          <h2 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-5xl">
            Key platform workflows from the{" "}
            <span className="bg-gradient-to-r from-blue-300 via-blue-500 to-fuchsia-500 bg-clip-text text-transparent">
              NZMAI project
            </span>
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <Image
                src="/images/policy-search.png"
                alt="AI Policy Search"
                width={1200}
                height={800}
                className="h-64 w-full rounded-2xl object-cover"
              />
              <h3 className="mt-4 text-2xl font-bold">AI Policy Search</h3>
              <p className="mt-2 text-white/75">
                Semantic search across lender documents with embeddings and ranked
                retrieval.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <Image
                src="/images/document-upload.png"
                alt="Document Upload Validation"
                width={1200}
                height={800}
                className="h-64 w-full rounded-2xl object-cover"
              />
              <h3 className="mt-4 text-2xl font-bold">
                Document Upload & Validation
              </h3>
              <p className="mt-2 text-white/75">
                Secure uploads, storage buckets, signed URLs, and evidence validation
                workflows.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <Image
                src="/images/membership-flow.png"
                alt="Membership Workflow"
                width={1200}
                height={800}
                className="h-64 w-full rounded-2xl object-cover"
              />
              <h3 className="mt-4 text-2xl font-bold">Membership Workflow</h3>
              <p className="mt-2 text-white/75">
                Sign-up, vetting, approval, and Stripe subscription onboarding.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <Image
                src="/images/calculator-access.png"
                alt="Calculator Access"
                width={1200}
                height={800}
                className="h-64 w-full rounded-2xl object-cover"
              />
              <h3 className="mt-4 text-2xl font-bold">Calculator Access</h3>
              <p className="mt-2 text-white/75">
                Protected calculators unlocked only for subscribed members.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-gradient-to-r from-fuchsia-500/10 to-blue-500/10 p-10 md:p-14">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
            My Unique Value
          </p>

          <h2 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-5xl">
            I built{" "}
            <span className="bg-gradient-to-r from-blue-300 via-blue-500 to-fuchsia-500 bg-clip-text text-transparent">
              end-to-end SaaS platforms
            </span>{" "}
            that solve real business workflow problems
          </h2>

          <p className="mt-8 max-w-4xl text-lg leading-8 text-white/80">
            Through my Level 6 NZMAI industry project, I developed production-ready
            systems across secure authentication, subscription billing, AI-powered
            document workflows, storage pipelines, calculator access control, and
            cloud deployment. My strength is combining technical delivery with product
            thinking to build software that directly supports business operations.
          </p>
        </div>
      </section>

      {/* FOOTER / CONTACT */}
      <section className="px-6 pb-20 pt-10 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-white/5 p-10 text-center">
          <h2 className="text-3xl font-extrabold md:text-4xl">
            NZMAI Level 6 Portfolio
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-white/75">
            A case study of my applied software development work across SaaS,
            subscriptions, AI integration, and cloud deployment.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/cv"
              className="rounded-full bg-gradient-to-r from-fuchsia-500 to-blue-500 px-8 py-4 font-bold text-white"
            >
              View CV
            </Link>

            <Link
              href="/contact"
              className="rounded-full border border-white/20 px-8 py-4 font-bold text-white/90"
            >
              Contact
            </Link>

            <a
              href="https://www.linkedin.com/in/margaret-mead-78b04634a"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-8 py-4 font-bold text-white"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/margmead"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-8 py-4 font-bold text-white"
            >
              GitHub
            </a>


          </div>

          <p className="mt-8 text-white/70">
            Email: muthrof1@gmail.com | Phone: 027 224 5212
          </p>
        </div>
      </section>
    </main>
  );
}