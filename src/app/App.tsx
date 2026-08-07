import { useState, useEffect, useRef } from "react";
import { ArrowRight, Play, Menu, X, ChevronDown, Film, Star, Globe } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import heroImage from "@/imports/7_jpg.jpg";

const FILMS = [
  {
    title: "Echoes of Ife",
    genre: "Epic Fantasy",
    year: "2025",
    status: "IN PRODUCTION",
    desc: "A warrior princess navigates the spirit world to reclaim her kingdom in a visually stunning journey rooted in Yoruba mythology.",
    image: "https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=700&h=900&fit=crop&auto=format",
  },
  {
    title: "Iron Tide",
    genre: "Sci-Fi Thriller",
    year: "2024",
    status: "COMING SOON",
    desc: "On a fractured Earth, a rogue engineer discovers that the machines built to save humanity are evolving their own agenda.",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=700&h=900&fit=crop&auto=format",
  },
  {
    title: "The Last Griot",
    genre: "Drama",
    year: "2024",
    status: "RELEASED",
    desc: "The final living storyteller of a dying civilization carries the memories of a people across an impossible desert.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&h=900&fit=crop&auto=format",
  },
];

const STATS = [
  { value: "12+", label: "Original Productions" },
  { value: "38", label: "Countries Reached" },
  { value: "2017", label: "Founded" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [activeFilm, setActiveFilm] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setSubmitted(true);
    setEmail("");
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      {/* SEO meta rendered via document title */}
      <title>ARAOYE STUDIOS — Independent Animation Studio | Original Films & Animation</title>

      <div className="bg-background text-foreground min-h-screen font-['Outfit',sans-serif] overflow-x-hidden">

        {/* NAV */}
        <header
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
            scrolled ? "bg-background/95 backdrop-blur-md border-b border-border" : "bg-transparent"
          }`}
        >
          <nav className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
            <button
              onClick={() => scrollTo("hero")}
              className="font-['Playfair_Display',serif] cursor-pointer font-black text-lg tracking-[0.2em] uppercase text-foreground hover:text-primary transition-colors"
              aria-label="ARAOYE STUDIOS home"
            >
              ARAOYE<span className="text-primary">.</span>
            </button>

            <div className="hidden md:flex items-center gap-8">
              {["films", "about", "contact"].map((s) => (
                <button
                  key={s}
                  onClick={() => scrollTo(s)}
                  className="text-sm cursor-pointer tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors font-['DM_Mono',monospace]"
                >
                  {s}
                </button>
              ))}
              <button
                onClick={() => {window.location.href = "mailto:info@araoyestudios.com?subject=Stay%20Updated&body=I'm%20interested";}}
                className="text-sm cursor-pointer tracking-widest uppercase bg-primary text-primary-foreground px-5 py-2 hover:bg-primary/80 transition-colors font-['DM_Mono',monospace] font-medium"
              >
                Get Updates
              </button>
            </div>

            <button
              className="md:hidden cursor-pointer text-foreground"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </nav>

          {/* Mobile menu */}
          {menuOpen && (
            <div className="md:hidden bg-background border-b border-border px-6 py-6 flex flex-col gap-4">
              {["films", "about", "contact"].map((s) => (
                <button
                  key={s}
                  onClick={() => scrollTo(s)}
                  className="text-sm cursor-pointer tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors text-left font-['DM_Mono',monospace]"
                >
                  {s}
                </button>
              ))}
              <button
                onClick={() => {window.location.href = "mailto:info@araoyestudios.com?subject=Stay%20Updated&body=I'm%20interested";}}
                className="text-sm cursor-pointer tracking-widest uppercase bg-primary text-primary-foreground px-5 py-2 hover:bg-primary/80 transition-colors font-['DM_Mono',monospace] font-medium text-left"
              >
                Get Updates
              </button>
            </div>
          )}
        </header>

        {/* HERO */}
        <section
          id="hero"
          className="relative min-h-screen flex flex-col justify-center overflow-hidden"
          aria-label="Hero section"
        >
          {/* Cinematic background */}
          <div className="absolute inset-0 bg-background">
            <ImageWithFallback
              src={heroImage}
              alt="ARAOYE STUDIOS — animated bridge and city skyline in hazy daylight"
              className="w-full h-full object-cover object-top opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/30 to-background" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-background/10" />
          </div>

          {/* Grain texture */}
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
              backgroundSize: "200px 200px",
            }}
          />

          <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-28 pb-20">
            <div className="max-w-3xl">
              <p className="font-['DM_Mono',monospace] text-primary text-xs tracking-[0.35em] uppercase mb-6">
                Independent Animation Studio
              </p>

              <h1 className="font-['Playfair_Display',serif] font-black text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tight mb-8 text-foreground">
                Stories<br />
                <em className="not-italic text-primary">Forged</em><br />
                in Fire.
              </h1>

              <p className="text-muted-foreground text-lg md:text-xl max-w-xl leading-relaxed mb-10 font-light">
                ARAOYE STUDIOS crafts original animated worlds — bold, mythic, and unapologetically African in soul. We build universes that endure.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => scrollTo("films")}
                  className="group cursor-pointer flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 text-sm tracking-widest uppercase font-medium hover:bg-primary/80 transition-all duration-300 font-['DM_Mono',monospace]"
                  aria-label="View our films"
                >
                  Our Films
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => {window.location.href = "mailto:info@araoyestudios.com?subject=Stay%20Updated&body=I'm%20interested";}}
                  className="group cursor-pointer flex items-center gap-3 border border-border text-foreground px-8 py-4 text-sm tracking-widest uppercase font-medium hover:border-primary hover:text-primary transition-all duration-300 font-['DM_Mono',monospace]"
                  aria-label="Get notified about new releases"
                >
                  <Play size={14} fill="currentColor" />
                  Stay Updated
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={() => scrollTo("films")}
            className="absolute cursor-pointer bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
            aria-label="Scroll down"
          >
            <ChevronDown size={24} />
          </button>
        </section>

        {/* STATS */}
        <section className="border-y border-border bg-secondary/30">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 grid grid-cols-3 md:grid-cols-3 gap-4 md:gap-8">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-['Playfair_Display',serif] font-black text-4xl md:text-5xl text-primary mb-1">
                  {s.value}
                </p>
                <p className="font-['DM_Mono',monospace] text-xs tracking-widest uppercase text-muted-foreground">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FILMS */}
        <section id="films" className="py-24 md:py-32" aria-label="Our films">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16">
              <div>
                <p className="font-['DM_Mono',monospace] text-primary text-xs tracking-[0.35em] uppercase mb-3">
                  Productions
                </p>
                <h2 className="font-['Playfair_Display',serif] font-black text-4xl md:text-5xl text-foreground">
                  Our Universe
                </h2>
              </div>
              <p className="text-muted-foreground max-w-xs text-sm leading-relaxed">
                Each title is an original world, built from scratch by our independent team.
              </p>
            </div>

            {/* Film selector tabs */}
            <div className="flex gap-0 border-b border-border mb-12 overflow-x-auto">
              {FILMS.map((f, i) => (
                <button
                  key={f.title}
                  onClick={() => setActiveFilm(i)}
                  className={`px-6 py-3 cursor-pointer text-xs tracking-widest uppercase font-['DM_Mono',monospace] whitespace-nowrap border-b-2 transition-all duration-200 ${
                    activeFilm === i
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                  aria-selected={activeFilm === i}
                  role="tab"
                >
                  {f.title}
                </button>
              ))}
            </div>

            {/* Active film display */}
            {FILMS.map((film, i) => (
              <div
                key={film.title}
                className={`transition-opacity duration-300 ${activeFilm === i ? "block opacity-100" : "hidden opacity-0"}`}
                role="tabpanel"
              >
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div className="relative bg-card overflow-hidden aspect-[3/4] md:aspect-auto md:h-[560px]">
                    <img
                      src={film.image}
                      alt={`${film.title} — ${film.genre} animated film by ARAOYE STUDIOS`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6">
                      <span className="font-['DM_Mono',monospace] text-xs tracking-widest uppercase bg-primary text-primary-foreground px-3 py-1">
                        {film.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center">
                    <p className="font-['DM_Mono',monospace] text-xs tracking-widest uppercase text-muted-foreground mb-4">
                      {film.genre} · {film.year}
                    </p>
                    <h3 className="font-['Playfair_Display',serif] font-black text-4xl md:text-5xl text-foreground mb-6 leading-tight">
                      {film.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-base mb-8 max-w-md">
                      {film.desc}
                    </p>
                    <button
                      onClick={() => scrollTo("subscribe")}
                      className="group cursor-pointer flex items-center gap-3 text-primary text-sm tracking-widest uppercase font-['DM_Mono',monospace] font-medium hover:gap-5 transition-all duration-300 w-fit border-b border-primary pb-1"
                      aria-label={`Get notified about ${film.title}`}
                    >
                      Get Release Updates
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-24 md:py-32 bg-secondary/20 border-y border-border" aria-label="About Araoye Studios">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="grid md:grid-cols-12 gap-12 items-center">
              <div className="md:col-span-5 relative">
                <div className="aspect-square bg-card overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=700&h=700&fit=crop&auto=format"
                    alt="Animation artists at work in ARAOYE STUDIOS"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent mix-blend-overlay" />
                </div>
                <div className="absolute -bottom-5 -right-5 bg-primary text-primary-foreground p-6 hidden md:block">
                  <Film size={32} />
                </div>
              </div>

              <div className="md:col-span-7 md:pl-8">
                <p className="font-['DM_Mono',monospace] text-primary text-xs tracking-[0.35em] uppercase mb-4">
                  Our Story
                </p>
                <h2 className="font-['Playfair_Display',serif] font-black text-4xl md:text-5xl text-foreground mb-6 leading-tight">
                  Built on<br />
                  <em className="not-italic text-primary">Conviction</em>
                </h2>

                <div className="space-y-4 text-muted-foreground leading-relaxed max-w-lg">
                  <p>
                    ARAOYE STUDIOS was founded in 2017 with a single belief: African storytelling deserves its own cinematic language — not an adaptation of someone else's.
                  </p>
                  <p>
                    We develop every project from original IP — no licenses, no franchises. Just worlds built by our team of animators, writers, and composers, from the ground up.
                  </p>
                  <p>
                    Our films have screened in over 38 countries and earned recognition from festivals across Africa, Europe, and the Americas.
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-3 gap-6">
                  {[
                    { icon: Star, label: "Award-Winning" },
                    { icon: Globe, label: "Global Distribution" },
                    { icon: Film, label: "100% Original IP" },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="flex flex-col gap-2">
                      <Icon size={20} className="text-primary" />
                      <p className="font-['DM_Mono',monospace] text-xs tracking-wider uppercase text-muted-foreground">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EMAIL CAPTURE — Primary Ad Conversion Section */}
        <section
          id="subscribe"
          className="py-24 md:py-36 relative overflow-hidden"
          aria-label="Sign up for updates and early access"
        >
          {/* Background treatment */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
          </div>

          <div className="relative max-w-3xl mx-auto px-6 md:px-10 text-center">
            <p className="font-['DM_Mono',monospace] text-primary text-xs tracking-[0.35em] uppercase mb-5">
              Exclusive Access
            </p>
            <h2 className="font-['Playfair_Display',serif] font-black text-4xl md:text-6xl text-foreground mb-5 leading-tight">
              Be First to<br />
              <em className="not-italic text-primary">Experience</em> Our Next World
            </h2>
            <p className="text-muted-foreground text-base md:text-lg mb-10 max-w-md mx-auto leading-relaxed">
              Get early access to trailers, behind-the-scenes content, and exclusive screening invitations. No spam — only the moments that matter.
            </p>

            {!submitted ? (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto"
                aria-label="Email signup form"
              >
                <label htmlFor="email-input" className="sr-only">
                  Your email address
                </label>
                <input
                  id="email-input"
                  ref={emailRef}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="flex-1 bg-card border border-border text-foreground placeholder:text-muted-foreground px-6 py-4 text-sm focus:outline-none focus:border-primary transition-colors font-['Outfit',sans-serif]"
                  aria-required="true"
                  autoComplete="email"
                />
                <button
                  type="submit"
                  className="group cursor-pointer bg-primary text-primary-foreground px-8 py-4 text-xs tracking-widest uppercase font-['DM_Mono',monospace] font-medium hover:bg-primary/80 transition-colors whitespace-nowrap flex items-center justify-center gap-2 border border-primary"
                  aria-label="Subscribe to ARAOYE STUDIOS updates"
                >
                  Subscribe
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            ) : (
              <div className="max-w-lg mx-auto border border-primary/30 bg-primary/5 px-8 py-6 text-center">
                <p className="font-['Playfair_Display',serif] font-bold text-xl text-primary mb-1">
                  Welcome to the family.
                </p>
                <p className="text-muted-foreground text-sm font-['Outfit',sans-serif]">
                  {"You're on the list. Watch your inbox — something's coming."}
                </p>
              </div>
            )}

            <p className="mt-4 text-muted-foreground text-xs font-['DM_Mono',monospace]">
              Unsubscribe anytime. No spam. We respect your inbox.
            </p>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-16 border-t border-border bg-secondary/10" aria-label="Contact information">
          <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-3 gap-12">
            <div>
              <p className="font-['Playfair_Display',serif] font-black text-2xl text-foreground mb-2">
                ARAOYE<span className="text-primary">.</span>
              </p>
              <p className="text-muted-foreground text-sm max-w-xs leading-relaxed font-['Outfit',sans-serif]">
                Independent animation studio. Original worlds. Uncompromising vision.
              </p>
            </div>

            <div>
              <p className="font-['DM_Mono',monospace] text-xs tracking-widest uppercase text-muted-foreground mb-4">
                Get in Touch
              </p>
              <div className="space-y-2">
                <a
                  href="mailto:hello@araoyestudios.com"
                  className="block text-foreground hover:text-primary transition-colors text-sm font-['Outfit',sans-serif]"
                  aria-label="Email ARAOYE STUDIOS"
                >
                  hello@araoyestudios.com
                </a>
                <a
                  href="mailto:press@araoyestudios.com"
                  className="block text-muted-foreground hover:text-primary transition-colors text-sm font-['Outfit',sans-serif]"
                  aria-label="Press inquiries"
                >
                  press@araoyestudios.com
                </a>
              </div>
            </div>

            <div>
              <p className="font-['DM_Mono',monospace] text-xs tracking-widest uppercase text-muted-foreground mb-4">
                Opportunities
              </p>
              <div className="space-y-2 text-sm font-['Outfit',sans-serif]">
                <p className="text-muted-foreground">Licensing & Distribution</p>
                <p className="text-muted-foreground">Co-production Partnerships</p>
                <p className="text-muted-foreground">Festival Submissions</p>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-border py-8">
          <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-['DM_Mono',monospace] text-xs text-muted-foreground tracking-widest">
              © 2026 ARAOYE STUDIOS. ALL RIGHTS RESERVED.
            </p>
            <div className="flex gap-6">
              {["Privacy Policy", "Terms", "Sitemap"].map((l) => (
                <a
                  key={l}
                  href="#"
                  className="font-['DM_Mono',monospace] text-xs text-muted-foreground hover:text-foreground transition-colors tracking-wider"
                  aria-label={l}
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
