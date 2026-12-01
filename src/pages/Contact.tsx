import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Check, Copy, Github, Linkedin, Mail, Phone } from "lucide-react";
import { contactIntro, socials } from "@/data/portfolio";
import PageHeader from "@/components/PageHeader";
import ShaderCanvas from "@/components/motion/ShaderCanvas";
import SpotlightCard from "@/components/motion/SpotlightCard";
import Magnetic from "@/components/motion/Magnetic";

const EASE = [0.16, 1, 0.3, 1] as const;

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // fallback to mailto if clipboard blocked
      window.location.href = `mailto:${socials.email}`;
    }
  };

  const channels = [
    {
      icon: Github,
      name: "GitHub",
      handle: socials.githubHandle,
      body: "Explore source code, notebooks and deployed projects.",
      foot: "Open source work",
      href: socials.github,
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      handle: "Professional network",
      body: "Connect professionally — endorsements, recommendations, portfolio context.",
      foot: "Let's connect",
      href: socials.linkedin,
    },
    {
      icon: Phone,
      name: "Phone",
      handle: socials.phone,
      body: "Prefer a quick call or a WhatsApp? Ring me directly.",
      foot: "Call now",
      href: socials.phoneHref,
    },
    {
      icon: BookOpen,
      name: "Medium",
      handle: "@pandeyaditya0088",
      body: "Long-form writing on building AI that holds up in production.",
      foot: "Read the articles",
      href: socials.medium,
    },
  ];

  return (
    <>
      <PageHeader eyebrow="Contact" title="Get In" accent="Touch.">
        <p className="text-xl leading-relaxed text-foreground/75 md:text-2xl">{contactIntro}</p>
      </PageHeader>

      <section data-island="Say hi" className="shell pb-28">
        {/* Email hero panel over the live shader */}
        <motion.div
          initial={{ opacity: 0, y: 60, clipPath: "inset(12% 6% 12% 6% round 32px)" }}
          whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 28px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.4, ease: EASE }}
          className="relative overflow-hidden rounded-[28px] border border-border"
        >
          <div className="absolute inset-0">
            <ShaderCanvas intensity={0.85} />
            <div className="absolute inset-0 bg-background/30" />
          </div>

          <div className="relative flex min-h-[26rem] flex-col justify-between gap-12 p-7 md:min-h-[32rem] md:p-14">
            <div className="flex items-center justify-between">
              <span className="label flex items-center gap-2 text-foreground/80">
                <Mail className="h-3.5 w-3.5" /> Email
              </span>
              <span className="label text-foreground/80">Fast replies</span>
            </div>

            <div>
              <p className="mb-4 max-w-md text-foreground/75">
                Prefer a direct email? Copy the address to your clipboard and send me a direct mail!
              </p>
              <a
                href={`mailto:${socials.email}`}
                data-cursor="Write"
                className="display block break-words text-[7.5vw] leading-[1.05] transition-colors duration-500 hover:text-primary md:text-[4.4vw] lg:text-[3.6rem]"
              >
                {socials.email.split("@")[0]}@<wbr />{socials.email.split("@")[1]}
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic>
                  <button
                    onClick={handleCopyEmail}
                    aria-label="Copy email"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copied ? "done" : "copy"}
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -12, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex items-center gap-2"
                      >
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        {copied ? "Copied email to clipboard ✓" : "Copy address"}
                      </motion.span>
                    </AnimatePresence>
                  </button>
                </Magnetic>
                <Magnetic>
                  <a
                    href={`mailto:${socials.email}`}
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-foreground/25 px-5 text-sm backdrop-blur-md transition-colors hover:border-foreground/60"
                  >
                    Send a mail <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Magnetic>
              </div>
              <span className="label text-foreground/80">Freelance • Full Time Work • Collaboration</span>
            </div>
          </div>
        </motion.div>

        <div className="focus-group mt-4 grid gap-4 md:grid-cols-2">
          {channels.map((c, i) => (
            <motion.a
              key={c.name}
              href={c.href}
              target={c.href.startsWith("tel:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              data-cursor={c.href.startsWith("tel:") ? "Call" : "Open"}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE, delay: i * 0.1 }}
            >
              <SpotlightCard className="focus-item group flex h-full min-h-[18rem] flex-col justify-between p-7 md:p-10">
                <div className="flex items-start justify-between">
                  <c.icon className="h-8 w-8 transition-colors duration-500 group-hover:text-primary" />
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
                <div>
                  <p className="display text-4xl md:text-5xl">{c.name}</p>
                  <p className="mt-1 font-mono text-sm text-primary">{c.handle}</p>
                  <p className="mt-5 max-w-sm text-foreground/60">{c.body}</p>
                  <p className="label mt-6">{c.foot}</p>
                </div>
              </SpotlightCard>
            </motion.a>
          ))}
        </div>
      </section>
    </>
  );
};

export default Contact;
