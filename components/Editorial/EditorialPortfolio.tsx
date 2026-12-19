"use client";

import * as React from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { Projects } from "@/data/ProjectDatas";
import { Certificates } from "@/data/CertificateDatas";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const EXPERIENCE = [
  {
    period: "2026 — Present",
    role: "Full Stack Developer",
    company: "Monolithic Design Bali (PT Timedoor Indonesia)",
    location: "Denpasar, Bali",
    summary:
      "Designing and engineering production web and mobile applications for international stakeholders using Django, Angular, and Flutter.",
  },
  {
    period: "2023 — 2026",
    role: "Software Engineering Educator & Lab Head",
    company: "SMK Purnawarman",
    location: "Purwakarta, West Java",
    summary:
      "Led the Software Engineering curriculum and directed the computer laboratory, mentoring students in modern web architecture, Linux systems, and production infrastructure.",
  },
  {
    period: "2024 — 2025",
    role: "Frontend Developer",
    company: "Wako GmbH (Remote)",
    location: "Germany · Remote",
    summary:
      "Architected and delivered Meshify and AIDDDO, translating complex product requirements into reliable, scalable production software.",
  },
];

const CAPABILITIES = [
  {
    title: "Web & Mobile Engineering",
    description:
      "End-to-end product development spanning Next.js, React, Angular, Laravel, Django, Flutter, and React Native.",
    items: ["Next.js", "React", "Angular", "Flutter", "React Native", "Laravel", "Django"],
  },
  {
    title: "Systems & Backend Architecture",
    description:
      "Clean APIs, relational data modeling, and resilient services tailored for real-world operational scale.",
    items: ["Golang", "Python", "TypeScript", "MySQL", "REST APIs", "Git"],
  },
  {
    title: "Infrastructure & DevOps",
    description:
      "Bare-metal homelab administration, containerization, virtualization, and zero-trust public edge routing.",
    items: ["Docker", "Linux", "TrueNAS", "Cloudflare Tunnel", "CI/CD"],
  },
];

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/ricoerian",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rico-eriansyah-6729a8204/",
    icon: FaLinkedin,
  },
  {
    label: "Email",
    href: "mailto:ricoeriansyahm@gmail.com",
    icon: Mail,
  },
];

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.75, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function EditorialPortfolio() {
  const heroRef = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(heroScroll, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(heroScroll, [0, 1], [1.02, 1.14]);
  const titleY = useTransform(heroScroll, [0, 1], ["0%", "28%"]);
  const titleOpacity = useTransform(heroScroll, [0, 0.85], [1, 0]);

  const [contactForm, setContactForm] = React.useState({
    name: "",
    email: "",
    message: "",
  });

  function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Project Inquiry — ${contactForm.name || "Portfolio Visitor"}`,
    );
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\n${contactForm.message}`,
    );
    window.open(
      `mailto:ricoeriansyahm@gmail.com?subject=${subject}&body=${body}`,
      "_blank",
    );
  }

  return (
    <div className="font-editorial-sans relative min-h-screen overflow-x-clip bg-[#f6f5f2] text-zinc-900 transition-colors duration-500 dark:bg-[#0b0c10] dark:text-zinc-100">
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-zinc-900 via-amber-700 to-zinc-900 dark:from-zinc-100 dark:via-amber-300 dark:to-zinc-100"
      />

      {/* Ambient refracted light fields */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-1/4 h-[34rem] w-[34rem] rounded-full bg-sky-200/40 blur-[120px] dark:bg-sky-900/20" />
        <div className="absolute -right-24 top-1/3 h-[32rem] w-[32rem] rounded-full bg-amber-100/55 blur-[120px] dark:bg-amber-900/15" />
        <div className="absolute bottom-0 left-1/3 h-[28rem] w-[38rem] rounded-full bg-slate-200/50 blur-[120px] dark:bg-indigo-950/25" />
      </div>

      {/* Floating Apple Liquid Glass Header */}
      <header className="fixed inset-x-0 top-5 z-40 flex justify-center px-4">
        <nav className="liquid-glass-pill flex w-full max-w-4xl items-center justify-between gap-4 rounded-full px-4 py-2 sm:px-6">
          <a
            href="#top"
            className="flex items-center gap-3 text-sm font-medium tracking-tight"
          >
            <Avatar className="size-8 border border-white/60 shadow-sm">
              <AvatarImage src="/PhotoProfile.png" alt="Rico Eriansyah" className="object-cover object-top" />
              <AvatarFallback>RE</AvatarFallback>
            </Avatar>
            <span className="font-editorial-serif text-lg font-medium tracking-wide">
              Rico Eriansyah
            </span>
          </a>

          <div className="hidden items-center gap-6 text-xs font-medium uppercase tracking-[0.18em] text-zinc-700 dark:text-zinc-300 md:flex">
            <a href="#about" className="transition-opacity hover:opacity-60">
              About
            </a>
            <a href="#experience" className="transition-opacity hover:opacity-60">
              Experience
            </a>
            <a href="#work" className="transition-opacity hover:opacity-60">
              Work
            </a>
            <a href="#contact" className="transition-opacity hover:opacity-60">
              Contact
            </a>
          </div>

          <Button
            asChild
            size="sm"
            className="h-8 rounded-full border border-zinc-900/10 bg-zinc-900 px-4 text-xs font-medium text-white shadow-none transition-transform hover:translate-x-0 hover:translate-y-0 hover:scale-[1.03] hover:bg-zinc-800 dark:border-white/20 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <a href="#contact">Inquire</a>
          </Button>
        </nav>
      </header>

      {/* Hero Section with Classical Greek Sculpture Parallax */}
      <section
        id="top"
        ref={heroRef}
        className="relative flex min-h-[100svh] w-full items-end overflow-hidden pb-16 pt-32 md:items-center md:pb-24"
      >
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 -z-0"
        >
          <Image
            src="/hero-portrait.jpg"
            alt="Rico Eriansyah editorial portrait"
            fill
            priority
            className="object-cover object-right opacity-90 dark:opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#f6f5f2] via-[#f6f5f2]/80 to-transparent dark:from-[#0b0c10] dark:via-[#0b0c10]/78 dark:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#f6f5f2] to-transparent dark:from-[#0b0c10]" />
        </motion.div>

        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <Badge className="liquid-glass-pill rounded-full border-white/60 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-800 dark:text-zinc-200">
              <MapPin className="mr-1.5 size-3" />
              Denpasar, Bali
            </Badge>
            <Badge className="liquid-glass-pill rounded-full border-white/60 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-800 dark:text-zinc-200">
              <Sparkles className="mr-1.5 size-3" />
              Full Stack &amp; Infrastructure
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: EASE_EDITORIAL }}
            className="font-editorial-serif max-w-4xl text-[clamp(3.75rem,10vw,9.2rem)] font-light leading-[0.88] tracking-[-0.03em] text-zinc-950 dark:text-white"
          >
            Rico <br />
            <span className="italic font-normal">Eriansyah</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: EASE_EDITORIAL }}
            className="mt-8 max-w-xl text-base leading-relaxed text-zinc-700 dark:text-zinc-300 md:text-lg"
          >
            Full Stack Web &amp; Mobile Developer crafting calm, resilient
            digital products and self-hosted infrastructure. Former Software
            Engineering Educator and Computer Laboratory Head.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease: EASE_EDITORIAL }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full border border-zinc-900/10 bg-zinc-900 px-8 text-sm font-medium text-white shadow-lg shadow-zinc-900/15 transition-all hover:translate-x-0 hover:translate-y-0 hover:scale-[1.02] hover:bg-zinc-800 dark:border-white/20 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <a href="#work">
                Explore Selected Work
                <ArrowUpRight className="ml-1 size-4" />
              </a>
            </Button>

            <Button
              asChild
              variant="neutral"
              size="lg"
              className="liquid-glass-pill h-12 rounded-full border-white/60 px-7 text-sm font-medium text-zinc-900 shadow-none transition-all hover:translate-x-0 hover:translate-y-0 hover:scale-[1.02] dark:text-zinc-100"
            >
              <a
                href="https://www.linkedin.com/in/rico-eriansyah-6729a8204/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin className="mr-1.5 size-4" />
                Connect on LinkedIn
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* About & Capabilities */}
      <section
        id="about"
        className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.26em] text-zinc-500 dark:text-zinc-400">
              01 · Philosophy
            </p>
            <h2 className="font-editorial-serif text-5xl font-light leading-[0.95] tracking-tight md:text-6xl">
              Precision in <span className="italic">engineering</span>, clarity
              in form.
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <Card className="liquid-glass gap-0 rounded-3xl border-0 p-8 md:p-10">
              <CardContent className="p-0">
                <p className="text-lg leading-relaxed text-zinc-800 dark:text-zinc-200 md:text-xl">
                  I am Rico Eriansyah (リコ　エリアンシャ), a software
                  engineer based in Denpasar, Bali. My work sits at the
                  intersection of modern web and mobile craftsmanship, scalable
                  backend architecture, and reliable bare-metal infrastructure.
                </p>
                <p className="mt-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Before joining Monolithic Design Bali (PT Timedoor Indonesia),
                  I spent over two years teaching Software Engineering and
                  leading the Computer Laboratory at SMK Purnawarman—guiding
                  emerging developers from fundamentals to real deployments.
                </p>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {CAPABILITIES.map((cap, idx) => (
            <Reveal key={cap.title} delay={idx * 0.08}>
              <Card className="liquid-glass h-full gap-4 rounded-3xl border-0 p-7 transition-transform duration-300 hover:-translate-y-1">
                <CardHeader className="p-0">
                  <div className="mb-3 flex size-10 items-center justify-center rounded-2xl bg-zinc-900/5 text-zinc-900 dark:bg-white/10 dark:text-white">
                    <Code2 className="size-4" />
                  </div>
                  <CardTitle className="font-editorial-serif text-2xl font-normal tracking-tight">
                    {cap.title}
                  </CardTitle>
                  <CardDescription className="pt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {cap.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto flex flex-wrap gap-2 p-0 pt-2">
                  {cap.items.map((item) => (
                    <Badge
                      key={item}
                      variant="neutral"
                      className="rounded-full border border-zinc-900/10 bg-white/55 px-3 py-1 text-[11px] font-medium text-zinc-800 dark:border-white/15 dark:bg-white/10 dark:text-zinc-200"
                    >
                      {item}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Experience Timeline */}
      <section
        id="experience"
        className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-28"
      >
        <Reveal className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.26em] text-zinc-500 dark:text-zinc-400">
              02 · Career
            </p>
            <h2 className="font-editorial-serif text-5xl font-light tracking-tight md:text-6xl">
              Selected <span className="italic">Experience</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
            Building software across agencies, education, and remote European
            engineering teams.
          </p>
        </Reveal>

        <div className="space-y-4">
          {EXPERIENCE.map((item, idx) => (
            <Reveal key={item.role} delay={idx * 0.08}>
              <Card className="liquid-glass gap-0 rounded-3xl border-0 p-7 transition-all duration-300 hover:-translate-y-0.5 md:p-8">
                <div className="grid gap-4 md:grid-cols-12 md:items-baseline">
                  <div className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400 md:col-span-3">
                    {item.period}
                  </div>
                  <div className="md:col-span-9">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-editorial-serif text-2xl font-normal md:text-3xl">
                        {item.role}
                      </h3>
                      <Badge
                        variant="neutral"
                        className="rounded-full border border-zinc-900/10 bg-white/50 px-3 py-1 text-[11px] font-medium dark:border-white/15 dark:bg-white/10"
                      >
                        <Briefcase className="mr-1 size-3" />
                        {item.location}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      {item.company}
                    </p>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {item.summary}
                    </p>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Work & Credentials Tabs (shadcn/ui Tabs + Dialog) */}
      <section
        id="work"
        className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-28"
      >
        <Reveal className="mb-10">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.26em] text-zinc-500 dark:text-zinc-400">
            03 · Archive
          </p>
          <h2 className="font-editorial-serif text-5xl font-light tracking-tight md:text-6xl">
            Projects &amp; <span className="italic">Credentials</span>
          </h2>
        </Reveal>

        <Tabs defaultValue="projects" className="w-full">
          <TabsList className="liquid-glass-pill mb-10 inline-flex h-auto rounded-full p-1.5">
            <TabsTrigger
              value="projects"
              className="rounded-full border-0 px-6 py-2 text-xs font-medium uppercase tracking-[0.16em] data-[state=active]:bg-zinc-900 data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-zinc-950"
            >
              Projects ({Projects.length})
            </TabsTrigger>
            <TabsTrigger
              value="certificates"
              className="rounded-full border-0 px-6 py-2 text-xs font-medium uppercase tracking-[0.16em] data-[state=active]:bg-zinc-900 data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-zinc-950"
            >
              Certificates ({Certificates.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="projects">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Projects.map((project, idx) => (
                <Reveal key={project.id} delay={(idx % 3) * 0.06}>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Card className="liquid-glass group h-full cursor-pointer gap-0 overflow-hidden rounded-3xl border-0 p-0 transition-all duration-300 hover:-translate-y-1">
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-200/60 dark:bg-zinc-800/60">
                          <Image
                            src={project.imageSrc}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        </div>
                        <CardHeader className="p-6 pb-2">
                          <CardTitle className="font-editorial-serif text-2xl font-normal leading-snug">
                            {project.title}
                          </CardTitle>
                          <CardDescription className="line-clamp-2 pt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {project.description}
                          </CardDescription>
                        </CardHeader>
                        <CardFooter className="mt-auto flex flex-wrap gap-1.5 p-6 pt-3">
                          {project.techStack
                            .split(",")
                            .slice(0, 3)
                            .map((t) => (
                              <Badge
                                key={t}
                                variant="neutral"
                                className="rounded-full border border-zinc-900/10 bg-white/55 px-2.5 py-0.5 text-[10px] font-medium dark:border-white/15 dark:bg-white/10"
                              >
                                {t.trim()}
                              </Badge>
                            ))}
                        </CardFooter>
                      </Card>
                    </DialogTrigger>

                    <DialogContent className="liquid-glass max-w-2xl rounded-3xl border-white/40 p-6 sm:p-8">
                      <DialogHeader>
                        <DialogTitle className="font-editorial-serif text-3xl font-normal">
                          {project.title}
                        </DialogTitle>
                        <DialogDescription className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                          {project.description}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="relative mt-2 aspect-[16/10] w-full overflow-hidden rounded-2xl">
                        <Image
                          src={project.imageSrc}
                          alt={project.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.techStack.split(",").map((t) => (
                          <Badge
                            key={t}
                            variant="neutral"
                            className="rounded-full border border-zinc-900/10 bg-white/60 px-3 py-1 text-xs font-medium dark:border-white/15 dark:bg-white/10"
                          >
                            {t.trim()}
                          </Badge>
                        ))}
                      </div>
                      <div className="mt-4 flex flex-wrap gap-3">
                        {project.liveDemoLink && project.liveDemoLink !== "#" && (
                          <Button
                            asChild
                            className="rounded-full border-0 bg-zinc-900 px-6 text-white shadow-none hover:translate-x-0 hover:translate-y-0 hover:bg-zinc-800 dark:bg-white dark:text-zinc-950"
                          >
                            <a
                              href={project.liveDemoLink}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Live Preview
                              <ExternalLink className="ml-1.5 size-3.5" />
                            </a>
                          </Button>
                        )}
                        {project.sourceCodeLink &&
                          project.sourceCodeLink !== "#" && (
                            <Button
                              asChild
                              variant="neutral"
                              className="liquid-glass-pill rounded-full border-white/60 px-6 shadow-none hover:translate-x-0 hover:translate-y-0"
                            >
                              <a
                                href={project.sourceCodeLink}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <FaGithub className="mr-1.5 size-3.5" />
                                Source / Contact
                              </a>
                            </Button>
                          )}
                      </div>
                    </DialogContent>
                  </Dialog>
                </Reveal>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="certificates">
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {Certificates.map((cert, idx) => (
                <Reveal key={cert.id} delay={(idx % 3) * 0.05}>
                  <a
                    href={cert.certificateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full"
                  >
                    <Card className="liquid-glass group h-full gap-3 rounded-3xl border-0 p-6 transition-all duration-300 hover:-translate-y-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-2xl bg-zinc-900/5 dark:bg-white/10">
                          <Award className="size-4" />
                        </div>
                        <ArrowUpRight className="size-4 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-900 dark:group-hover:text-white" />
                      </div>
                      <CardTitle className="font-editorial-serif text-xl font-normal leading-snug">
                        {cert.title}
                      </CardTitle>
                      <CardDescription className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {cert.description}
                      </CardDescription>
                    </Card>
                  </a>
                </Reveal>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="mx-auto max-w-6xl px-6 pb-32 pt-24 md:px-10"
      >
        <Reveal>
          <Card className="liquid-glass gap-0 rounded-[2rem] border-0 p-8 md:p-14">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.26em] text-zinc-500 dark:text-zinc-400">
                  04 · Contact
                </p>
                <h2 className="font-editorial-serif text-5xl font-light leading-[0.95] tracking-tight md:text-6xl">
                  Let&apos;s build something{" "}
                  <span className="italic">enduring.</span>
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Available for select full-stack engineering collaborations,
                  technical consulting, and infrastructure design.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {SOCIALS.map((social) => {
                    const Icon = social.icon;
                    return (
                      <Button
                        key={social.label}
                        asChild
                        variant="neutral"
                        className="liquid-glass-pill rounded-full border-white/60 px-5 text-xs font-medium shadow-none hover:translate-x-0 hover:translate-y-0"
                      >
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Icon className="mr-1.5 size-3.5" />
                          {social.label}
                        </a>
                      </Button>
                    );
                  })}
                </div>
              </div>

              <form
                onSubmit={handleContactSubmit}
                className="space-y-4 lg:col-span-7"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    id="contact-name"
                    name="name"
                    required
                    placeholder="Your name"
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm((p) => ({ ...p, name: e.target.value }))
                    }
                    className="h-12 rounded-2xl border border-zinc-900/10 bg-white/60 px-4 text-sm shadow-none focus-visible:ring-1 dark:border-white/15 dark:bg-white/5"
                  />
                  <Input
                    id="contact-email"
                    name="email"
                    required
                    type="email"
                    placeholder="Email address"
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className="h-12 rounded-2xl border border-zinc-900/10 bg-white/60 px-4 text-sm shadow-none focus-visible:ring-1 dark:border-white/15 dark:bg-white/5"
                  />
                </div>
                <Textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project or inquiry..."
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm((p) => ({ ...p, message: e.target.value }))
                  }
                  className="resize-none rounded-2xl border border-zinc-900/10 bg-white/60 p-4 text-sm shadow-none focus-visible:ring-1 dark:border-white/15 dark:bg-white/5"
                />
                <Button
                  type="submit"
                  size="lg"
                  className="h-12 w-full rounded-full border-0 bg-zinc-900 text-sm font-medium text-white shadow-none transition-transform hover:translate-x-0 hover:translate-y-0 hover:scale-[1.01] hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 sm:w-auto sm:px-10"
                >
                  Send Inquiry
                  <Send className="ml-2 size-3.5" />
                </Button>
              </form>
            </div>
          </Card>
        </Reveal>

        <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-zinc-900/10 pt-8 text-xs text-zinc-500 dark:border-white/10 dark:text-zinc-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Rico Eriansyah. Denpasar, Bali.</p>
          <p className="font-editorial-serif text-sm italic">
            Crafted with clarity &amp; restraint.
          </p>
        </footer>
      </section>
    </div>
  );
}
