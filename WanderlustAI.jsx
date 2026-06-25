import React, { useState } from 'react';
import {
  AirplaneTakeoff,
  Compass,
  MapPin,
  Calendar,
  Wallet,
  Heart,
} from 'lucide-react';

function WanderlustAI() {
  const [destination, setDestination] = useState('');
  const [duration, setDuration] = useState(3);
  const [budget, setBudget] = useState('Moderate (Standard)');
  const [vibe, setVibe] = useState('Balanced');
  const [itinerary, setItinerary] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setItinerary('');

    const formState = {
      destination,
      duration,
      budget,
      vibe,
    };

    try {
      const response = await fetch('http://localhost:4000/api/itinerary', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      if (!response.ok) {
        throw new Error('Failed to generate itinerary.');
      }

      const data = await response.json();
      setItinerary(data.itinerary || 'No itinerary returned.');
    } catch (error) {
      console.error(error);
      setItinerary('Unable to generate itinerary. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900 font-sans antialiased">
      <div className="mx-auto w-full max-w-md">
        <header className="mb-8 flex items-start justify-between gap-4 rounded-3xl bg-white/80 px-5 py-6 shadow-lg shadow-slate-200/80 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-blue-50 text-blue-600 shadow-sm">
              <AirplaneTakeoff className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-sky-700 leading-tight">
                Wanderlust AI
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Modern travel planning, tailored for you.
              </p>
            </div>
          </div>
          <span className="mt-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-slate-600">
            v1.0 (Production)
          </span>
        </header>

        <main className="rounded-[2rem] bg-white p-6 shadow-xl shadow-slate-200/70">
          <div className="mb-6 flex items-center gap-3 text-slate-900">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Your next escape starts here</p>
              <h2 className="text-xl font-semibold text-slate-900">Where to next?</h2>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-700" htmlFor="destination">
                <MapPin className="h-4 w-4 text-sky-500" />
                Destination
              </label>
              <input
                id="destination"
                type="text"
                value={destination}
                onChange={(event) => setDestination(event.target.value)}
                placeholder="e.g. Tokyo, Paris, Bali"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
              />
            </div>

            <div>
              <label className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-700" htmlFor="duration">
                <Calendar className="h-4 w-4 text-emerald-500" />
                Duration (Days)
              </label>
              <input
                id="duration"
                type="number"
                min="1"
                value={duration}
                onChange={(event) => setDuration(Number(event.target.value))}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
              />
            </div>

            <div>
              <label className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-700" htmlFor="budget">
                <Wallet className="h-4 w-4 text-amber-500" />
                Budget
              </label>
              <select
                id="budget"
                value={budget}
                onChange={(event) => setBudget(event.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
              >
                <option>Moderate (Standard)</option>
                <option>Budget Friendly</option>
                <option>Premium Escape</option>
                <option>Luxury Adventure</option>
              </select>
            </div>

            <div>
              <label className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-700" htmlFor="vibe">
                <Heart className="h-4 w-4 text-pink-500" />
                Trip Vibe
              </label>
              <select
                id="vibe"
                value={vibe}
                onChange={(event) => setVibe(event.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
              >
                <option>Balanced</option>
                <option>Adventure</option>
                <option>Relaxation</option>
                <option>Culture</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-1 inline-flex w-full items-center justify-center rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:bg-sky-700 enabled:shadow-lg enabled:shadow-sky-200/50 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {isLoading ? 'Generating itinerary...' : 'Generate Itinerary'}
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}

export default WanderlustAI;
