import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Github, GraduationCap, Linkedin, Mail } from '../components/icons';
import { profile } from '../data/profile';
import { openSource } from '../data/openSource';

type Project = {
  title: string;
  meta: string;
  href: string;
  summary: string;
  result: string;
};

type Entry = {
  title: string;
  meta: string;
  to: string;
  summary: string;
  result: string;
};

const products: Entry[] = [
  {
    title: 'MeshJob',
    meta: 'Pre-release · Dec. 2026 - Present',
    to: '/products#meshjob',
    summary: 'A Chrome extension that reads public employer job boards, scores roles, autofills applications, and tracks them. Application data is stored locally in the browser; selected inputs go to Anthropic only when AI features are enabled.',
    result: 'Kept estimated Claude spend within user-set limits and cut a 100-posting Workday board save over 8,400 synthetic jobs from 15.9 s to 0.17 s.',
  },
  {
    title: 'MeshForth 1.2',
    meta: 'App Store · Dec. 2026',
    to: '/products#meshforth',
    summary: 'A native SwiftUI app for saving what you want to do and keeping a private record of what you did.',
    result: 'Moved saved 1.1 data into a unified record model with one additive migration that keeps installed 1.1 clients working; ownership is enforced by PostgreSQL row-level security.',
  },
  {
    title: 'MeshBill',
    meta: 'In development · Dec. 2026 - Present',
    to: '/products#meshbill',
    summary: 'An iOS app that tracks subscriptions and ranks the cards you hold by what they earn this month, with no backend of its own.',
    result: 'Ships rewards updates as Ed25519-signed bundles the app verifies before an atomic swap; 200 cards and 409 rules, each tied to an official source.',
  },
];

const research: Entry[] = [
  {
    title: 'PolyDiT',
    meta: 'Research · Sept. 2024 - Aug. 2025',
    to: '/research#polydit',
    summary: 'Masked Diffusion Transformers trained across five data representations and four model sizes on multi-GPU DDP.',
    result: 'Across 200,000 generations, no single representation won both validity and property prediction.',
  },
  {
    title: 'RL Inverse Design',
    meta: 'Research · Sept. 2025 - Mar. 2026',
    to: '/research#rl-inverse-design',
    summary: 'Aligned a conditional Diffusion Transformer to a multi-constraint reward with PPO, GRPO, and DPO.',
    result: 'Discovery hit rate rose from 66.9% to 93.2% with conditioning and to 98.2% with GRPO (93.5% quota fill); PPO reached 98.9% at 79.7% fill.',
  },
  {
    title: 'Uncertainty Quantification Benchmark',
    meta: 'Publication · JCIM 2025',
    to: '/research#uq-benchmark',
    summary: 'Benchmarked nine uncertainty-quantification methods for polymer property prediction across four properties and out-of-distribution shifts.',
    result: 'No method wins everywhere; the right choice depends on the data regime.',
  },
];

const sections = [
  { id: 'about', label: 'About' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'products', label: 'Products' },
  { id: 'research', label: 'Research' },
] as const;

const linkClass = 'inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline';

const useActiveSection = () => {
  const [active, setActive] = React.useState<string>(sections[0].id);
  React.useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el);
    const update = () => {
      // The active section is the last one whose top has passed the reading line below the sticky bars.
      const line = window.innerHeight * 0.3;
      let current: string = sections[0].id;
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = els[els.length - 1].id;
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return active;
};

const SectionNav: React.FC<{ active: string }> = ({ active }) => (
  <nav
    aria-label="Homepage sections"
    className="sticky top-[var(--header-h)] z-40 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md"
  >
    <ul className="max-w-3xl mx-auto px-6 flex gap-5 sm:gap-8 overflow-x-auto text-sm font-medium">
      {sections.map((s) => (
        <li key={s.id}>
          <Link
            to={`/#${s.id}`}
            aria-current={active === s.id ? 'location' : undefined}
            className={`block whitespace-nowrap py-3 border-b-2 transition-colors ${
              active === s.id
                ? 'border-blue-600 text-slate-900 dark:border-blue-400 dark:text-slate-100'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            {s.label}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

const EntryList: React.FC<{ entries: Entry[] }> = ({ entries }) => (
  <div className="mt-5 space-y-5 border-l-2 border-slate-200 dark:border-slate-800 pl-5">
    {entries.map((entry) => (
      <article key={entry.title}>
        <Link
          to={entry.to}
          className="group inline-flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400"
        >
          {entry.title}
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </Link>
        <p className="text-xs font-medium uppercase text-slate-500">{entry.meta}</p>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{entry.summary}</p>
        <p className="mt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{entry.result}</p>
      </article>
    ))}
  </div>
);

const Home: React.FC = () => {
  const active = useActiveSection();
  return (
    <div className="pb-20">
      <section id="about" className="max-w-4xl mx-auto px-6 pt-28 md:pt-32">
        <div className="flex flex-col md:flex-row md:items-stretch gap-8 md:gap-10 border-b border-slate-200 dark:border-slate-800 pb-10">
          <div className="h-48 w-48 sm:h-56 sm:w-56 md:h-auto md:w-56 flex-none overflow-hidden rounded-lg border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-4">
                About
              </h1>
              <div className="space-y-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {profile.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400">
                <Mail size={16} />
                {profile.email}
              </a>
              <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400">
                <Github size={16} />
                GitHub
              </a>
              <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400">
                <Linkedin size={16} />
                LinkedIn
              </a>
              <a href={profile.social.googleScholar} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400">
                <GraduationCap size={16} />
                Google Scholar
              </a>
            </div>
          </div>
        </div>
      </section>

      <SectionNav active={active} />

      <section id="open-source" aria-labelledby="open-source-title" className="scroll-mt-32 max-w-3xl mx-auto px-6 py-10 border-b border-slate-200 dark:border-slate-800">
        <h2 id="open-source-title" className="text-xl font-semibold text-slate-900 dark:text-slate-100">Open Source</h2>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Upstream work on LLM serving: scheduling, KV-cache behavior, routing, and autoscaling. Status as of December 15, 2026.
        </p>
        <div className="mt-8 space-y-10">
          {openSource.map((project) => (
            <div key={project.id}>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{project.name}</h3>
              <p className="text-sm text-slate-500">{project.focus}</p>
              <div className="mt-4 space-y-5 border-l-2 border-slate-200 dark:border-slate-800 pl-5">
                {project.contributions.map((c) => (
                  <article key={c.id}>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {c.title}
                      <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                    <p className="text-xs font-medium uppercase text-slate-500">{c.status}</p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{c.summary}</p>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{c.result}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          I also replayed other contributors' KV-load readiness and request-retirement designs against vLLM's real scheduler and block manager and posted the findings in{' '}
          <a href="https://github.com/vllm-project/vllm/issues/62532#issuecomment-7195339098" target="_blank" rel="noopener noreferrer" className="font-medium text-blue-600 dark:text-blue-400 hover:underline">#62532</a>,{' '}
          <a href="https://github.com/vllm-project/vllm/issues/70051#issuecomment-7195350570" target="_blank" rel="noopener noreferrer" className="font-medium text-blue-600 dark:text-blue-400 hover:underline">#70051</a>, and{' '}
          <a href="https://github.com/vllm-project/vllm/issues/65424#issuecomment-7195424992" target="_blank" rel="noopener noreferrer" className="font-medium text-blue-600 dark:text-blue-400 hover:underline">#65424</a>.
        </p>
      </section>

      <section id="products" aria-labelledby="products-title" className="scroll-mt-32 max-w-3xl mx-auto px-6 py-10 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between gap-4">
          <h2 id="products-title" className="text-xl font-semibold text-slate-900 dark:text-slate-100">Products</h2>
          <Link to="/products" className={linkClass}>All products <ArrowRight size={15} /></Link>
        </div>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Native iOS apps and a local-first Chrome extension, built around explicit limits on cost, data, and trust.
        </p>
        <EntryList entries={products} />
      </section>

      <section id="research" aria-labelledby="research-title" className="scroll-mt-32 max-w-3xl mx-auto px-6 py-10 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between gap-4">
          <h2 id="research-title" className="text-xl font-semibold text-slate-900 dark:text-slate-100">Research</h2>
          <Link to="/research" className={linkClass}>All research <ArrowRight size={15} /></Link>
        </div>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Training generative models, aligning them with reinforcement learning, and measuring how far to trust their predictions.
        </p>
        <EntryList entries={research} />
      </section>

      <section className="max-w-3xl mx-auto px-6 py-10">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Contact</h2>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          I am open to AI Engineer, AI Infrastructure, Machine Learning Engineer, and Software Engineer roles.
        </p>
        <a href={`mailto:${profile.email}`} className="mt-4 inline-flex items-center gap-2 text-base font-medium text-blue-600 dark:text-blue-400 hover:underline">
          <Mail size={18} />
          {profile.email}
        </a>
      </section>
    </div>
  );
};

export default Home;
