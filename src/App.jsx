import { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, BriefcaseBusiness, Check, ChevronDown, Globe2, MapPin, Search, Sparkles, Users } from 'lucide-react';
import { opportunities } from './opportunities.js';

const products = ['All experiences', 'Global Volunteer', 'Global Teaching', 'Global Talent'];

function App() {
  const [product, setProduct] = useState('All experiences');
  const [query, setQuery] = useState('');
  const [salary, setSalary] = useState('Any compensation');

  const filtered = useMemo(() => opportunities.filter((item) => {
    const matchesProduct = product === 'All experiences' || item.product === product;
    const text = `${item.title} ${item.organisation} ${item.product}`.toLowerCase();
    const matchesQuery = text.includes(query.toLowerCase().trim());
    const paid = item.salary !== 'Not specified';
    const matchesSalary = salary === 'Any compensation' || (salary === 'Compensation listed' && paid) || (salary === 'No salary listed' && !paid);
    return matchesProduct && matchesQuery && matchesSalary;
  }), [product, query, salary]);

  const productCount = (name) => opportunities.filter((item) => item.product === name).length;

  return (
    <div className="min-h-screen">
      <header className="absolute inset-x-0 top-0 z-10">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 text-white sm:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="AIESEC Hadrumet home">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/30 bg-white/10 text-lg font-black">A</span>
            <span className="leading-tight"><span className="block text-sm font-extrabold tracking-[0.14em]">AIESEC</span><span className="text-xs text-blue-100">HADRUMET · SOUSSE</span></span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-semibold text-blue-50 md:flex">
            <a className="transition hover:text-aqua" href="#experiences">Experiences</a>
            <a className="transition hover:text-aqua" href="#about">About us</a>
            <a className="transition hover:text-aqua" href="#faq">Questions</a>
          </div>
          <a href="#experiences" className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-aqua">Explore roles <ArrowRight className="ml-1 inline h-4 w-4" /></a>
        </nav>
      </header>

      <main id="top">
        <section className="relative isolate overflow-hidden bg-navy text-white">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_15%,rgba(67,214,195,.30),transparent_28%),radial-gradient(ellipse_at_0%_100%,rgba(8,120,201,.45),transparent_40%),linear-gradient(120deg,#061b4a,#073a87_58%,#06245f)]" />
          <div className="absolute -right-24 top-36 -z-10 h-72 w-72 rounded-full border border-white/10 sm:right-[8%] sm:h-96 sm:w-96" />
          <div className="absolute right-[12%] top-56 -z-10 hidden h-56 w-56 rounded-full border border-white/10 sm:block" />
          <div className="mx-auto grid min-h-[690px] max-w-7xl items-center gap-10 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.1fr_.9fr]">
            <div className="max-w-2xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-aqua"><Sparkles className="h-4 w-4" /> Grow beyond the familiar</div>
              <h1 className="text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">Your next chapter is <span className="text-aqua">out there.</span></h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-blue-100">Discover hands-on experiences, meet new perspectives and build skills that stay with you. Start your journey with AIESEC Hadrumet in Sousse, Tunisia.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#experiences" className="rounded-full bg-aqua px-6 py-3.5 font-extrabold text-navy shadow-lg shadow-aqua/20 transition hover:-translate-y-0.5">Find an experience <ArrowRight className="ml-2 inline h-4 w-4" /></a>
                <a href="#about" className="rounded-full border border-white/30 px-6 py-3.5 font-bold text-white transition hover:bg-white/10">Meet Hadrumet</a>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm text-blue-100">
                <span className="flex items-center gap-2"><Check className="h-4 w-4 text-aqua" /> Real-world learning</span>
                <span className="flex items-center gap-2"><Check className="h-4 w-4 text-aqua" /> Global community</span>
                <span className="flex items-center gap-2"><Check className="h-4 w-4 text-aqua" /> Local support</span>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-lg">
              <div className="rounded-[2rem] border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-md">
                <div className="rounded-[1.5rem] bg-white p-6 text-ink sm:p-8">
                  <div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue"><Globe2 className="h-6 w-6" /></span><span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">Your journey starts here</span></div>
                  <p className="mt-7 text-sm font-bold uppercase tracking-[.18em] text-blue">Explore Hadrumet</p>
                  <h2 className="mt-2 text-3xl font-black leading-tight">Find work that means something.</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600">Teaching, professional projects and volunteer experiences—choose the path that fits your next step.</p>
                  <a href="#experiences" className="mt-7 flex items-center justify-between rounded-2xl bg-navy px-5 py-4 font-bold text-white transition hover:bg-blue"><span>See available experiences</span><ArrowRight className="h-5 w-5 text-aqua" /></a>
                  <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                    {[['16','listings'],['3','pathways'],['1','next step']].map(([n, label]) => <div key={label} className="rounded-xl bg-slate-50 px-2 py-3"><p className="text-xl font-black text-navy">{n}</p><p className="mt-1 text-[11px] font-semibold text-slate-500">{label}</p></div>)}
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-5 hidden rounded-2xl bg-aqua px-5 py-4 text-navy shadow-lg sm:block"><p className="text-xs font-bold uppercase tracking-wider">Be curious</p><p className="mt-1 text-lg font-black">Build your future</p></div>
            </div>
          </div>
          <a className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-semibold text-blue-100 md:flex" href="#experiences">Scroll to explore <ArrowDown className="h-4 w-4" /></a>
        </section>

        <section id="experiences" className="mx-auto max-w-7xl scroll-mt-8 px-5 py-20 sm:px-8 sm:py-24">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div><p className="text-sm font-extrabold uppercase tracking-[.18em] text-blue">Opportunities</p><h2 className="mt-3 text-4xl font-black tracking-tight text-navy sm:text-5xl">Choose your path.</h2><p className="mt-4 max-w-2xl text-slate-600">Filter the current listings by experience type, role or compensation. Each opportunity is listed from the shared source sheet.</p></div>
            <div className="flex gap-3 text-sm"><div className="rounded-2xl bg-white px-4 py-3 shadow-soft"><span className="font-black text-navy">{opportunities.length}</span><span className="ml-2 text-slate-500">listings</span></div><div className="rounded-2xl bg-white px-4 py-3 shadow-soft"><span className="font-black text-navy">{new Set(opportunities.map((x) => x.organisation)).size}</span><span className="ml-2 text-slate-500">partners</span></div></div>
          </div>

          <div className="mt-9 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Filter by experience type">
            {products.map((name) => <button key={name} role="tab" aria-selected={product === name} onClick={() => setProduct(name)} className={`shrink-0 rounded-full px-5 py-3 text-sm font-bold transition ${product === name ? 'bg-navy text-white shadow-md' : 'bg-white text-slate-600 hover:bg-blue-50'}`}>{name}{name === 'All experiences' ? <span className="ml-2 text-xs opacity-70">{opportunities.length}</span> : <span className="ml-2 text-xs opacity-70">{productCount(name)}</span>}</button>)}
          </div>

          <div className="mt-5 grid gap-3 rounded-3xl bg-white p-4 shadow-soft sm:grid-cols-[1fr_240px_210px] sm:p-5">
            <label className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4"><Search className="h-5 w-5 text-slate-400" /><span className="sr-only">Search roles or organisations</span><input value={query} onChange={(e) => setQuery(e.target.value)} className="w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-slate-400" placeholder="Search roles or organisations" /></label>
            <label className="relative flex items-center rounded-2xl bg-slate-50 px-4"><span className="sr-only">Filter compensation</span><BriefcaseBusiness className="mr-3 h-5 w-5 text-slate-400" /><select value={salary} onChange={(e) => setSalary(e.target.value)} className="w-full appearance-none bg-transparent py-3.5 pr-7 text-sm font-semibold text-slate-700 outline-none"><option>Any compensation</option><option>Compensation listed</option><option>No salary listed</option></select><ChevronDown className="pointer-events-none absolute right-4 h-4 w-4 text-slate-400" /></label>
            <div className="flex items-center justify-center rounded-2xl bg-blue-50 px-4 py-3 text-sm font-bold text-blue"><Users className="mr-2 h-4 w-4" /> {filtered.reduce((sum, item) => sum + item.openings, 0)} listed openings</div>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((item) => <article key={item.id} className="group flex flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl">
              <div className="flex items-center justify-between gap-3"><span className={`rounded-full px-3 py-1.5 text-xs font-extrabold ${item.product === 'Global Volunteer' ? 'bg-amber-50 text-amber-800' : item.product === 'Global Teaching' ? 'bg-teal-50 text-teal-800' : 'bg-blue-50 text-blue-800'}`}>{item.product}</span><span className="text-xs font-semibold text-slate-400">{item.duration}</span></div>
              <h3 className="mt-5 text-xl font-black leading-snug text-navy">{item.title}</h3>
              <p className="mt-1 min-h-6 text-sm font-semibold text-slate-500">{item.organisation}</p>
              <div className="mt-5 grid grid-cols-2 gap-3 border-y border-slate-100 py-4"><div><p className="text-xs text-slate-400">Openings listed</p><p className="mt-1 font-extrabold text-ink">{item.openings}</p></div><div><p className="text-xs text-slate-400">Compensation</p><p className="mt-1 font-extrabold text-ink">{item.salary}</p></div></div>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-400"><span>Added {item.created}</span><a href="https://aiesec.org/search" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-bold text-blue transition group-hover:text-navy">Check details <ArrowRight className="h-3.5 w-3.5" /></a></div>
            </article>)}
          </div>
          {filtered.length === 0 && <div className="mt-8 rounded-3xl bg-white p-12 text-center shadow-soft"><Search className="mx-auto h-8 w-8 text-slate-300" /><p className="mt-4 font-bold text-navy">No matching experiences</p><p className="mt-2 text-sm text-slate-500">Try a different role, product or compensation filter.</p></div>}
          <p className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-6 text-amber-950"><strong>Availability note:</strong> this page uses a snapshot from the shared opportunities sheet. Dates show when listings were added; they are not application deadlines. Confirm the current status, salary terms and eligibility on the official AIESEC opportunity page before applying.</p>
        </section>

        <section id="about" className="scroll-mt-8 bg-white py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
            <div className="relative overflow-hidden rounded-[2rem] bg-navy p-8 text-white sm:p-12"><div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[30px] border-aqua/15" /><MapPin className="h-8 w-8 text-aqua" /><p className="mt-8 text-sm font-bold uppercase tracking-[.18em] text-aqua">Rooted in Sousse</p><h2 className="mt-3 text-4xl font-black">Local energy.<br />Global perspective.</h2><p className="mt-5 max-w-sm leading-7 text-blue-100">Hadrumet connects students and partners with opportunities to learn through real experiences, teamwork and cross-cultural exchange.</p><a href="https://aiesec.org/search" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 font-bold text-white hover:text-aqua">Explore AIESEC experiences <ArrowRight className="h-4 w-4" /></a></div>
            <div><p className="text-sm font-extrabold uppercase tracking-[.18em] text-blue">About Hadrumet</p><h3 className="mt-3 text-3xl font-black leading-tight text-navy sm:text-4xl">A starting point for people ready to grow.</h3><p className="mt-5 leading-8 text-slate-600">Tunisia brings together rich history, a vibrant student community and a strong spirit of hospitality. From Sousse, AIESEC Hadrumet helps young people explore leadership through practical projects, international experiences and local collaboration.</p><div className="mt-8 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl bg-slate-50 p-5"><span className="text-sm font-extrabold text-blue">01</span><h4 className="mt-2 font-black text-navy">Explore with purpose</h4><p className="mt-2 text-sm leading-6 text-slate-500">Find an experience that matches your interests and the kind of impact you want to make.</p></div><div className="rounded-2xl bg-slate-50 p-5"><span className="text-sm font-extrabold text-blue">02</span><h4 className="mt-2 font-black text-navy">Grow with support</h4><p className="mt-2 text-sm leading-6 text-slate-500">Get guidance from a local team as you prepare for the next step.</p></div></div></div>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-5xl scroll-mt-8 px-5 py-20 sm:px-8 sm:py-24">
          <div className="text-center"><p className="text-sm font-extrabold uppercase tracking-[.18em] text-blue">Before you apply</p><h2 className="mt-3 text-4xl font-black text-navy">A few useful notes.</h2></div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2"><div className="rounded-3xl bg-white p-6 shadow-soft"><h3 className="font-black text-navy">Are these listings current?</h3><p className="mt-3 text-sm leading-7 text-slate-600">They were copied from the shared source sheet and may change. Use the official AIESEC page to confirm current availability before you apply.</p></div><div className="rounded-3xl bg-white p-6 shadow-soft"><h3 className="font-black text-navy">What does “salary not specified” mean?</h3><p className="mt-3 text-sm leading-7 text-slate-600">The source sheet did not include compensation for that listing. Confirm any costs, benefits or support directly with the opportunity host.</p></div><div className="rounded-3xl bg-white p-6 shadow-soft"><h3 className="font-black text-navy">How do I choose a product?</h3><p className="mt-3 text-sm leading-7 text-slate-600">Global Volunteer centers on community projects; Global Teaching on education roles; Global Talent on professional experience. Check eligibility and terms for each listing.</p></div><div className="rounded-3xl bg-white p-6 shadow-soft"><h3 className="font-black text-navy">Who can guide me?</h3><p className="mt-3 text-sm leading-7 text-slate-600">The Hadrumet team can help explain the steps and direct you to the official listing. Contact details should be added here after the LC approves the published address.</p></div></div>
        </section>
      </main>

      <footer className="bg-[#04183f] text-white"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between"><div><p className="font-extrabold tracking-[.15em]">AIESEC HADRUMET</p><p className="mt-2 text-sm text-blue-100">Sousse, Tunisia · Grow through experience.</p></div><p className="max-w-xl text-xs leading-6 text-blue-200">Opportunity details are a source-sheet snapshot and may be outdated. Confirm eligibility, dates and compensation with the official listing and host before making a decision.</p><a href="#top" className="text-sm font-bold text-aqua">Back to top ↑</a></div></footer>
    </div>
  );
}

export default App;
