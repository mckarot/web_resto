'use client';

import { useState } from 'react';

export default function Home() {
  const [guests, setGuests] = useState('2');
  const [date, setDate] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary/30">
      {/* Top Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center max-w-7xl mx-auto rounded-full mx-4 mt-4 px-6 py-3 bg-neutral-900/60 backdrop-blur-2xl shadow-xl shadow-black/40">
        <div className="text-2xl font-headline italic text-primary">Zen Glass</div>
        <div className="hidden md:flex items-center gap-8">
          <a className="font-headline tracking-wider uppercase text-amber-200 font-bold border-b border-amber-400/30 hover:scale-105 transition-all duration-500" href="#philosophy">Philosophy</a>
          <a className="font-headline tracking-wider uppercase text-neutral-300 hover:text-amber-100 hover:scale-105 transition-all duration-500" href="#menu">Menu</a>
          <a className="font-headline tracking-wider uppercase text-neutral-300 hover:text-amber-100 hover:scale-105 transition-all duration-500" href="#provenance">Provenance</a>
          <a className="font-headline tracking-wider uppercase text-neutral-300 hover:text-amber-100 hover:scale-105 transition-all duration-500" href="#contact">Contact</a>
        </div>
        <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-8 py-2.5 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all duration-300 active:scale-95">
          Book a Table
        </button>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
          <div className="absolute inset-0 z-0">
            <img
              alt="Macro Sushi"
              className="w-full h-full object-cover scale-110 opacity-60"
              src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2070&auto=format&fit=crop"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background"></div>
          </div>
          <div className="relative z-10 text-center px-6 max-w-4xl">
            <h1 className="font-headline text-6xl md:text-8xl tracking-tight leading-tight mb-8">
              Kaizen <span className="italic text-primary">Sushi</span> &amp; Grill
            </h1>
            <p className="text-xl md:text-2xl font-light text-on-surface-variant max-w-2xl mx-auto mb-12 leading-relaxed">
              L&apos;art de la perfection continue, où chaque pièce raconte une histoire millénaire sublimée par la modernité.
            </p>
            <div className="flex flex-col md:flex-row gap-6 justify-center">
              <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-10 py-4 rounded-full font-bold text-lg shadow-2xl shadow-primary/20 hover:scale-105 transition-all duration-500">
                Découvrir la Carte
              </button>
              <button className="glass-card text-on-surface px-10 py-4 rounded-full font-bold text-lg border border-outline-variant/20 hover:scale-105 transition-all duration-500">
                Notre Histoire
              </button>
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section id="philosophy" className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="glass-card rounded-xl p-12 md:p-24 flex flex-col md:flex-row items-center gap-16 border border-outline-variant/10 shadow-2xl">
              <div className="w-full md:w-1/2">
                <span className="font-label text-primary tracking-[0.3em] uppercase block mb-6">L&apos;Esprit Kaizen</span>
                <h2 className="font-headline text-4xl md:text-5xl mb-8 leading-snug">La Philosophie du Geste Parfait</h2>
                <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
                  Au-delà d&apos;un simple restaurant, Kaizen est une quête. Celle du produit d&apos;exception, du geste précis et de l&apos;harmonie visuelle. Notre cuisine est un dialogue entre les traditions nippones et l&apos;audace contemporaine.
                </p>
                <div className="flex items-center gap-4 text-primary">
                  <span className="material-symbols-outlined text-3xl">eco</span>
                  <span className="font-headline italic text-xl">Sourcing Éthique &amp; Durable</span>
                </div>
              </div>
              <div className="w-full md:w-1/2 relative">
                <div className="aspect-square rounded-xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
                  <img
                    alt="Chef Hands"
                    className="w-full h-full object-cover"
                    src="https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1968&auto=format&fit=crop"
                  />
                </div>
                <div className="absolute -bottom-8 -left-8 w-48 h-48 rounded-xl glass-dark border border-outline-variant/20 p-4 -rotate-6 hidden md:block">
                  <img
                    alt="Ingredient Detail"
                    className="w-full h-full object-cover rounded-lg"
                    src="https://images.unsplash.com/photo-1615880484488-fc84f4a9b95a?q=80&w=1974&auto=format&fit=crop"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Omakase Grid */}
        <section id="menu" className="py-32 px-6 bg-surface-container-lowest/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-24">
              <h2 className="font-headline text-5xl mb-6">Expériences Omakase</h2>
              <p className="text-on-surface-variant max-w-xl mx-auto">Laissez-vous guider par l&apos;inspiration du Chef à travers nos sélections signatures.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Featured Card */}
              <div className="md:col-span-8 group relative rounded-xl overflow-hidden h-[600px]">
                <img
                  alt="Omakase Selection"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  src="https://images.unsplash.com/photo-1611113669185-af224c5e3252?q=80&w=2070&auto=format&fit=crop"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-12 w-full">
                  <div className="glass-card p-8 rounded-lg border border-white/5 inline-block">
                    <span className="text-primary font-label tracking-widest uppercase text-sm mb-4 block">Signature</span>
                    <h3 className="font-headline text-4xl mb-4">Le Grand Voyage</h3>
                    <p className="text-on-surface-variant mb-6 max-w-md">Un parcours sensoriel en 14 temps, incluant nos poissons les plus rares et des accords saké d&apos;exception.</p>
                    <span className="text-2xl font-headline text-primary">145€</span>
                  </div>
                </div>
              </div>

              {/* Secondary Card 1 */}
              <div className="md:col-span-4 group relative rounded-xl overflow-hidden">
                <img
                  alt="Grill Dish"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  src="https://images.unsplash.com/photo-1544025157-1e01f8e642ed?q=80&w=1974&auto=format&fit=crop"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="font-headline text-2xl mb-2">Binchotan Grill</h3>
                  <p className="text-on-surface-variant mb-4">La pureté du feu de charbon.</p>
                  <span className="text-xl font-headline text-primary">À partir de 42€</span>
                </div>
              </div>

              {/* Secondary Card 2 */}
              <div className="md:col-span-4 group relative rounded-xl overflow-hidden h-[400px]">
                <img
                  alt="Sake Experience"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  src="https://images.unsplash.com/photo-1596450519634-8e6f4aa28a79?q=80&w=2070&auto=format&fit=crop"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="font-headline text-2xl mb-2">Cave à Saké</h3>
                  <p className="text-on-surface-variant mb-4">Raretés et terroirs nippons.</p>
                </div>
              </div>

              {/* Secondary Card 3 */}
              <div className="md:col-span-8 group relative rounded-xl overflow-hidden h-[400px]">
                <img
                  alt="Interior"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-12">
                  <h3 className="font-headline text-3xl mb-2">L&apos;Espace Privé</h3>
                  <p className="text-on-surface-variant">Un cocon de sérénité pour vos moments exclusifs.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reservation Form */}
        <section id="contact" className="relative py-40 px-6 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px]"></div>
          <div className="max-w-4xl mx-auto relative z-10">
            <div className="glass-card rounded-xl border border-outline-variant/15 p-8 md:p-16 shadow-2xl">
              <div className="text-center mb-16">
                <h2 className="font-headline text-4xl md:text-5xl mb-4">Réserver une Table</h2>
                <p className="text-on-surface-variant italic">Vivez l&apos;expérience Zen Glass au cœur de la ville.</p>
              </div>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="block font-label text-sm text-primary uppercase tracking-widest ml-4">Nombre de Personnes</label>
                  <div className="relative">
                    <select
                      className="w-full bg-surface-container-lowest/50 border-none rounded-full py-4 px-8 focus:ring-2 focus:ring-primary/40 appearance-none text-on-surface"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                    >
                      <option value="1">1 Personne</option>
                      <option value="2">2 Personnes</option>
                      <option value="3">3 Personnes</option>
                      <option value="4">4 Personnes</option>
                      <option value="5">5 Personnes</option>
                      <option value="6+">6+ Personnes</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="block font-label text-sm text-primary uppercase tracking-widest ml-4">Date &amp; Heure</label>
                  <div className="relative">
                    <input
                      className="w-full bg-surface-container-lowest/50 border-none rounded-full py-4 px-8 focus:ring-2 focus:ring-primary/40 text-on-surface placeholder:text-neutral-600"
                      placeholder="Choisir un créneau"
                      type="datetime-local"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 space-y-4 pt-4">
                  <label className="block font-label text-sm text-primary uppercase tracking-widest ml-4">Demandes Spéciales</label>
                  <textarea
                    className="w-full bg-surface-container-lowest/50 border-none rounded-xl py-6 px-8 focus:ring-2 focus:ring-primary/40 text-on-surface placeholder:text-neutral-600"
                    placeholder="Régimes alimentaires, célébrations..."
                    rows={3}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                  />
                </div>
                <div className="md:col-span-2 mt-8">
                  <button
                    className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary py-5 rounded-full font-bold text-xl shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all duration-500"
                    type="submit"
                  >
                    Confirmer ma Réservation
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full flex flex-col items-center border-t border-white/5 bg-neutral-950 pt-24 pb-12">
        <div className="text-3xl font-headline text-amber-500 mb-6">Zen Glass</div>
        <div className="flex flex-wrap justify-center gap-12 mb-16">
          <a className="font-headline text-sm italic text-neutral-500 hover:text-amber-200 hover:tracking-widest transition-all duration-700" href="#philosophy">Philosophy</a>
          <a className="font-headline text-sm italic text-neutral-500 hover:text-amber-200 hover:tracking-widest transition-all duration-700" href="#provenance">Provenance</a>
          <a className="font-headline text-sm italic text-neutral-500 hover:text-amber-200 hover:tracking-widest transition-all duration-700" href="#private">Private Dining</a>
          <a className="font-headline text-sm italic text-neutral-500 hover:text-amber-200 hover:tracking-widest transition-all duration-700" href="#contact">Contact</a>
        </div>
        <div className="text-center">
          <p className="font-headline text-sm italic text-neutral-600 mb-4 opacity-80">© 2024 Ethereal Omakase. All Rights Reserved.</p>
          <div className="flex gap-6 justify-center text-amber-500/50">
            <span className="material-symbols-outlined hover:text-amber-500 cursor-pointer transition-colors">language</span>
            <span className="material-symbols-outlined hover:text-amber-500 cursor-pointer transition-colors">restaurant</span>
            <span className="material-symbols-outlined hover:text-amber-500 cursor-pointer transition-colors">wine_bar</span>
          </div>
        </div>
      </footer>

      {/* FAB for mobile */}
      <button className="fixed bottom-8 right-8 z-40 bg-primary text-on-primary w-16 h-16 rounded-full flex items-center justify-center shadow-2xl shadow-primary/40 md:hidden">
        <span className="material-symbols-outlined text-3xl">restaurant_menu</span>
      </button>
    </div>
  );
}
