import { ArrowRight, BookOpen, MessageCircle, Sprout, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: Sprout,
    title: 'Explore crop options',
    description: 'Compare example crop suggestions using the soil, climate, season, land area, and budget you provide.',
    cardClass: 'border-forest-200 bg-forest-50',
    iconClass: 'bg-forest-600',
  },
  {
    icon: TrendingUp,
    title: 'Review a sample farm',
    description: 'Explore a demonstration dashboard with example charts and farm-planning indicators.',
    cardClass: 'border-sky-200 bg-sky-50',
    iconClass: 'bg-sky-600',
  },
  {
    icon: MessageCircle,
    title: 'Ask a farming question',
    description: 'Optionally connect your own Gemini API key to try the AI chat. Your key is not provided by AgriSmart.',
    cardClass: 'border-orange-200 bg-orange-50',
    iconClass: 'bg-orange-600',
  },
];

const Homepage = () => (
  <div className="min-h-screen">
    <section className="relative overflow-hidden bg-gradient-to-r from-forest-700 via-forest-800 to-earth-700 text-white">
      <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8 lg:py-32">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-forest-50">
          <Sprout className="h-4 w-4" aria-hidden="true" />
          Practical tools for farm planning
        </div>
        <h1 className="mb-6 text-4xl font-bold leading-tight md:text-7xl">
          Make your next
          <span className="block bg-gradient-to-r from-yellow-200 to-orange-200 bg-clip-text text-transparent">
            farm decision
        </span>
          with confidence
        </h1>
        <p className="mx-auto mb-10 max-w-3xl text-lg leading-relaxed text-white/85 md:text-xl">
          Explore simple crop-planning tools, sample farm insights, and optional AI assistance in one place.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/recommendations"
            className="group inline-flex items-center justify-center rounded-xl bg-white px-7 py-4 font-bold text-forest-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-forest-50"
          >
            Explore crop suggestions
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link
            to="/resources"
            className="inline-flex items-center justify-center rounded-xl border-2 border-white/80 px-7 py-4 font-bold text-white transition hover:bg-white/10"
          >
            <BookOpen className="mr-2 h-5 w-5" aria-hidden="true" />
            Browse learning resources
          </Link>
        </div>
      </div>
    </section>

    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-forest-900 md:text-4xl">Tools to explore</h2>
          <p className="text-lg leading-relaxed text-earth-700">
            Start with the tools that fit your needs. Sample data and recommendations are for demonstration,
            not a substitute for local agronomic advice.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description, cardClass, iconClass }) => (
            <article key={title} className={`rounded-2xl border p-8 ${cardClass}`}>
              <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl text-white ${iconClass}`}>
                <Icon className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-forest-900">{title}</h3>
              <p className="leading-relaxed text-earth-700">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-forest-50 py-12">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="mb-3 text-2xl font-bold text-forest-900">A transparent starting point</h2>
        <p className="leading-relaxed text-earth-700">
          This project currently uses illustrative crop rules and sample dashboard data. It is not connected
          to live weather, market prices, farm records, or support services.
        </p>
      </div>
    </section>
  </div>
);

export default Homepage;
