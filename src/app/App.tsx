import { useState, useEffect, useRef } from "react";
import { ArrowRight, Play, Menu, X, ChevronDown, ChevronUp, Film, Star, Globe, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import heroImage from "@/imports/7_jpg.jpg";
import logoSvg from "@/imports/logo-white.svg";
import yasukeImage from "@/imports/Yasuke.jpg";
import dafeFriendsImage from "@/imports/Dafe_Friends.jpg";
import generationRaptureImage from "@/imports/Generation_Rapture.jpg";
import legendActorImage from "@/imports/Legend_Actor.jpg";
import abamiImage from "@/imports/Abami.jpg";

const FILMS = [
  {
    title: "Yasuke",
    genre: "Action, Adventure",
    year: "2029",
    status: "IN PRODUCTION",
    desc: "Yasuke is a story of resilience and identity. An epic of a man who refused to be defined by where he came from, only by who he chose to become.",
    image: yasukeImage,
  },
  {
    title: "Dafe, Friends and All of Mishima",
    genre: "Comedy, Slice of Life",
    year: "2027",
    status: "COMING SOON",
    desc: "Sent away to Mishima's boarding school, Dafe and his friends must trade the comfort of home for the harder lessons of survival, friendship, and growing up on their own.",
    image: dafeFriendsImage,
  },
  {
    title: "Generation Rapture",
    genre: "Horror",
    year: "2028",
    status: "COMING SOON",
    desc: "As Lagos falls to a zombie apocalypse, a pastor and his family must fight to survive, holding onto faith and each other as the city — and everything they believed — collapses around them.",
    image: generationRaptureImage,
  },
  {
    title: "Legend of Actor and Bozze",
    genre: "Action",
    year: "2029",
    status: "COMING SOON",
    desc: "After his master is killed by Bozze, a corrupt and unbeatable ruler, young martial artist Actor trains to become strong enough to avenge him — without losing himself in the process.",
    image: legendActorImage,
  },
  {
    title: "Abami",
    genre: "Adventure",
    year: "TBA",
    status: "COMING SOON",
    desc: "When detention traps a group of kids in a dimension ruled by monsters, they must band together to survive and find their way back home.",
    image: abamiImage,
  },
];

const STATS = [
  { value: "12+", label: "Original Stories" },
  { value: "38", label: "Countries Reached" },
  { value: "2017", label: "Founded" },
];

const TESTIMONIALS = [
  {
    quote: "From the first pitch to the final frame, Araoye Studios understood exactly what we wanted to create. Their collaborative process made the entire journey seamless and the final result exceeded expectations.",
    name: "Amara Coker",
    role: "Producer · Echoes of Ife",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&auto=format",
  },
  {
    quote: "Araoye Studios understood the heart of our story and transformed it into something visually powerful. Their creativity, attention to detail, and commitment to the work made the entire process incredible.",
    name: "Tunde Donin",
    role: "Director · Kizazi: The Ouro",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format",
  },
  {
    quote: "The team brings a rare combination of craft and genuine passion for storytelling. They turned a rough idea into something audiences can truly connect with, start to finish.",
    name: "Michael Grant",
    role: "Creative Producer",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format",
  },
  {
    quote: "Working with this team felt less like hiring a studio and more like gaining creative partners who genuinely cared about getting the story right.",
    name: "Ngozi Adeyemi",
    role: "Executive Producer",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&h=100&fit=crop&auto=format",
  },
  {
    quote: "Their attention to visual detail and cultural authenticity set them apart from every other studio we considered for this project.",
    name: "Kwame Mensah",
    role: "Festival Programmer",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&auto=format",
  },
];

const FAQS = [
  {
    q: "What is Araoye Studios?",
    a: "Araoye Studios is an independent studio dedicated to developing original stories and characters entirely in house. Rather than adapting existing franchises, the studio builds its own universe of intellectual property from the ground up, from concept and world building to full production.",
  },
  {
    q: "What kind of stories does Araoye Studios focus on?",
    a: "The studio specializes in bold, genre spanning storytelling: action, adventure, coming of age, and fantasy horror, often rooted in rich cultural settings and universal themes like survival, identity, and resilience. Titles like Generation Rapture and Dafe, Friends, and All of Mishima reflect a commitment to grounding imaginative, high stakes narratives in authentic, character driven worlds.",
  },
  {
    q: "Why does Araoye Studios focus on original, in house IP instead of licensed content?",
    a: "Owning every story from the ground up gives the studio full creative control over character development, world building, and long term storytelling arcs, without the constraints of external rights holders. It also means each IP can grow organically across multiple projects, sequels, or spin offs, all shaped by the studio's own creative vision.",
  },
  {
    q: "What sets Araoye Studios apart as an independent studio?",
    a: "Independence allows for creative risk taking that larger studios often avoid: unconventional premises, culturally specific settings, and stories that don't follow a formulaic playbook. Every project is developed with a distinct voice, prioritizing originality and emotional depth over safe, market tested formulas.",
  },
  {
    q: "What can audiences expect from Araoye Studios' growing slate of titles?",
    a: "A diverse portfolio unified by strong character journeys, whether it's a samurai's fight to return home, kids surviving a monster filled dimension, or a martial artist's quest for vengeance. Each story stands on its own, but together they reflect the studio's larger mission: crafting original worlds worth returning to.",
  },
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

  const [isSending, setIsSending] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setIsSending(true);
    try {
      await fetch("https://script.google.com/macros/s/AKfycbxWnbBdOqYBKmieJVmS3WrlaDdn2og2V9DRixW8lh8RepJLrjcZbqZQWh8Wow96UfHO/exec", {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({ email }),
      });

      setSubmitted(true);
      setEmail("");
    } catch (err) {
      console.error("Subscribe error:", err);
    } finally {
      setIsSending(false);
    }
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [translateX, setTranslateX] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragDeltaX = useRef(0);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  // Centers the active card inside the viewport, in pixels
  useEffect(() => {
    const updateTranslate = () => {
      const track = trackRef.current;
      const activeCard = cardRefs.current[activeTestimonial];
      if (!track || !activeCard) return;
      const containerWidth = track.parentElement?.offsetWidth || 0;
      const cardCenter = activeCard.offsetLeft + activeCard.offsetWidth / 2;
      setTranslateX(containerWidth / 2 - cardCenter);
    };
    updateTranslate();
    window.addEventListener("resize", updateTranslate);
    return () => window.removeEventListener("resize", updateTranslate);
  }, [activeTestimonial]);

  // Touch (mobile)
  const handleTouchStart = (e: React.TouchEvent) => {
    dragStartX.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    dragDeltaX.current = e.touches[0].clientX - dragStartX.current;
  };
  const handleTouchEnd = () => {
    if (Math.abs(dragDeltaX.current) > 50) {
      dragDeltaX.current > 0 ? prevTestimonial() : nextTestimonial();
    }
    dragDeltaX.current = 0;
  };

  // Mouse drag (desktop)
  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    dragStartX.current = e.clientX;
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    dragDeltaX.current = e.clientX - dragStartX.current;
  };
  const handleMouseUp = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    if (Math.abs(dragDeltaX.current) > 50) {
      dragDeltaX.current > 0 ? prevTestimonial() : nextTestimonial();
    }
    dragDeltaX.current = 0;
  };

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const toggleFaq = (i: number) => {
    setOpenFaq((prev) => (prev === i ? null : i));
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
              <img src={logoSvg} alt="ARAOYE STUDIOS" className="h-12 w-auto" />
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
                <p className="font-['DM_Mono',monospace] text-primary text-xs tracking-[0.35em] uppercase mb-4">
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

        {/* TESTIMONIALS */}
        <section id="testimonial" className="relative py-24 md:py-32 overflow-hidden" aria-label="Testimonials Araoye Studios">
          {/* Ambient glow */}
          <div
            className="pointer-events-none absolute left-[52%] -translate-x-1/2 w-[470px] h-[150px] rounded-[72px] bottom-10"
            style={{
              backgroundColor: "rgba(201, 145, 58, 0.5)",
              opacity: 0.5,
              filter: "blur(90px)",
            }}
          />
          <div
            className="pointer-events-none absolute left-[65%] -translate-x-1/2 w-[295px] h-[166px] top-22"
            style={{
              backgroundColor: "rgba(201, 145, 58, 0.4)",
              opacity: 0.4,
              filter: "blur(60px)",
            }}
          />
          <div className="relative max-w-7xl mx-auto px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="font-['DM_Mono',monospace] text-primary text-xs tracking-[0.35em] uppercase mb-4">
                  Good Stories Leave a Mark.
                </p>
                <h2 className="font-['Playfair_Display',serif] font-black text-4xl md:text-5xl text-foreground leading-tight max-w-xl">
                  See what your audience has to say
                </h2>
              </div>
            </div>

            {/* Fade mask edges */}
            <div className="relative">
              <div className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-16 md:w-[20%] lg:w-[25%] z-10 bg-gradient-to-r from-background to-transparent" />
              <div className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-16 md:w-[20%] lg:w-[25%] z-10 bg-gradient-to-l from-background to-transparent" />
              <div
                className="relative overflow-hidden cursor-grab active:cursor-grabbing select-none py-8.5"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
              >
                <div
                  ref={trackRef}
                  className="flex items-stretch transition-transform duration-500 ease-out"
                  style={{ transform: `translateX(${translateX}px)` }}
                >
                  {TESTIMONIALS.map((t, i) => {
                    const isActive = i === activeTestimonial;
                    return (
                      <div
                        key={t.name}
                        ref={(el) => (cardRefs.current[i] = el)}
                        className="shrink-0 px-2 md:px-3 lg:px-4.25 w-[100%] sm:w-[65%] md:w-[55%] lg:w-[44%]"
                      >
                        <div
                          className={`relative bg-[#0E0C07] border border-[#C9913A4D] rounded-[6px] p-4.5 md:p-6.5 flex flex-col h-full justify-between overflow-hidden transition-all duration-500 ${
                            isActive ? "shadow-[8px_12px_14.8px_0px_#00000099] opacity-100" : "opacity-80"
                          }`}
                        >
                          {/* Ambient glow */}
                          <div
                            className="pointer-events-none absolute right-1 -top-3 w-[30%] h-[50%] rounded-[72px]"
                            style={{
                              backgroundColor: isActive ? "rgba(201, 145, 58, 0.5)" : "rgba(201, 145, 58, 0.2)",
                              opacity: isActive ? 0.5 : 0.2,
                              filter: "blur(60px)",
                            }}
                          />
                          <div
                            className="pointer-events-none absolute left-[50%] top-[70%] -translate-x-1/2 w-[70%] h-[60%] rounded-[72px]"
                            style={{
                              backgroundColor: isActive ? "rgba(201, 145, 58, 0.5)" : "rgba(201, 145, 58, 0.2)",
                              opacity: isActive ? 0.5 : 0.2,
                              filter: "blur(80px)",
                            }}
                          />
                          <div
                            className="pointer-events-none absolute left-0 top-0 w-[67%] h-[82%] rounded-[72px]"
                            style={{
                              backgroundColor: "rgba(17, 17, 17, 0.7)",
                              opacity: 0.7,
                              filter: "blur(30px)",
                            }}
                          />
                          <p className="relative text-muted-foreground leading-relaxed text-base">
                            {t.quote}
                          </p>
                          <div className="relative flex items-center justify-between mt-3 md:mt-5">
                            <div className="flex items-center gap-3">
                              <img
                                src={t.avatar}
                                alt={t.name}
                                draggable={false}
                                className="w-10 h-10 rounded-full object-cover grayscale"
                              />
                              <div>
                                <p className="text-primary text-base font-medium font-['Outfit',sans-serif]">
                                  {t.name}
                                </p>
                                <p className="text-foreground text-xs font-['Outfit',sans-serif]">
                                  {t.role}
                                </p>
                              </div>
                            </div>
                            <div className="flex gap-0.5">
                              {Array.from({ length: 5 }).map((_, s) => (
                                <Star key={s} size={14} className="text-primary fill-primary" />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex justify-center items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                    activeTestimonial === i ? "w-8 bg-primary" : "w-4 bg-border"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-24 md:py-32 border-y border-border" aria-label="Frequently asked questions">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16">
              <div>
                <p className="font-['DM_Mono',monospace] text-primary text-xs tracking-[0.35em] uppercase mb-4">
                  Questions, Answered
                </p>
                <h2 className="font-['Playfair_Display',serif] font-black text-4xl md:text-5xl text-foreground leading-[0.95]">
                  Everything you<br />
                  might <span className="text-primary">ask.</span>
                </h2>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs md:pt-3">
                Here are answers to the most common questions we get before starting a project.
              </p>
            </div>

            <div>
              {FAQS.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={faq.q} className="border-b border-border">
                    <button
                      onClick={() => toggleFaq(i)}
                      className="w-full cursor-pointer flex items-center justify-between gap-6 py-6 text-left"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${i}`}
                    >
                      <span
                        className={`font-['Outfit',sans-serif] text-base md:text-lg transition-colors duration-300 ${
                          isOpen ? "text-primary" : "text-foreground"
                        }`}
                      >
                        {faq.q}
                      </span>
                      <ChevronUp
                        size={18}
                        className={`shrink-0 text-primary transition-transform duration-300 ${
                          isOpen ? "rotate-0" : "rotate-180"
                        }`}
                      />
                    </button>

                    <div
                      id={`faq-answer-${i}`}
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-muted-foreground text-sm md:text-base leading-relaxed pb-6">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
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
                  disabled={isSending}
                  className="group cursor-pointer bg-primary text-primary-foreground px-8 py-4 text-xs tracking-widest uppercase font-['DM_Mono',monospace] font-medium hover:bg-primary/80 transition-colors whitespace-nowrap flex items-center justify-center gap-2 border border-primary disabled:opacity-50"
                  aria-label="Subscribe to ARAOYE STUDIOS updates"
                >
                  {isSending ? "Sending..." : "Subscribe"}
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
              <img src={logoSvg} alt="ARAOYE STUDIOS" className="h-12 w-auto mb-2" />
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
