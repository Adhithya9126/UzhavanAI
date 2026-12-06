import { AlertCircle, BookOpen, MessageCircle, Sprout } from 'lucide-react';
import { Link } from 'react-router-dom';

const Contact = () => (
  <div className="min-h-screen bg-gray-50 py-12">
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <h1 className="mb-3 text-4xl font-bold text-forest-900">Support and guidance</h1>
        <p className="mx-auto max-w-2xl text-lg text-earth-700">
          Find the right next step for your farming question.
        </p>
      </header>

      <div className="mb-8 flex items-start gap-4 rounded-2xl border border-amber-300 bg-amber-50 p-6 text-amber-950">
        <AlertCircle className="mt-1 h-6 w-6 flex-shrink-0" aria-hidden="true" />
        <div>
          <h2 className="font-semibold">This demo has no support or contact service</h2>
          <p className="mt-1 leading-relaxed">
            No support email, phone line, office, or message-delivery backend is configured. For location-specific
            crop or safety decisions, contact your local agricultural extension service.
          </p>
        </div>
      </div>

      <section aria-labelledby="next-steps-heading" className="rounded-2xl bg-white p-8 shadow-lg">
        <h2 id="next-steps-heading" className="mb-6 text-2xl font-semibold text-forest-900">Explore AgriSmart</h2>
        <div className="grid gap-5 md:grid-cols-3">
          <Link
            to="/recommendations"
            className="rounded-xl border border-forest-200 p-6 transition hover:border-forest-400 hover:shadow-md"
          >
            <Sprout className="mb-4 h-8 w-8 text-forest-600" aria-hidden="true" />
            <h3 className="mb-2 font-semibold text-forest-900">Crop planning</h3>
            <p className="text-sm leading-relaxed text-earth-700">Try the example crop suggestion tool.</p>
          </Link>
          <Link
            to="/chat"
            className="rounded-xl border border-sky-200 p-6 transition hover:border-sky-400 hover:shadow-md"
          >
            <MessageCircle className="mb-4 h-8 w-8 text-sky-600" aria-hidden="true" />
            <h3 className="mb-2 font-semibold text-forest-900">AI chat</h3>
            <p className="text-sm leading-relaxed text-earth-700">Ask a question using your own Gemini API key.</p>
          </Link>
          <Link
            to="/resources"
            className="rounded-xl border border-orange-200 p-6 transition hover:border-orange-400 hover:shadow-md"
          >
            <BookOpen className="mb-4 h-8 w-8 text-orange-600" aria-hidden="true" />
            <h3 className="mb-2 font-semibold text-forest-900">Learning resources</h3>
            <p className="text-sm leading-relaxed text-earth-700">Browse the sample resource catalogue.</p>
          </Link>
        </div>
      </section>
    </div>
  </div>
);

export default Contact;
