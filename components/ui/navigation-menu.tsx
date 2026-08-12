"use client";

import * as React from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  type Variants,
} from "motion/react";
import { Menu, Navigation } from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { site } from "@/config/site";

const EXPAND_SCROLL_THRESHOLD = 80;

const navVariants: Variants = {
  expanded: {
    y: 0,
    opacity: 1,
    width: "auto",
    transition: {
      type: "spring",
      damping: 20,
      stiffness: 300,
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
  collapsed: {
    y: 0,
    opacity: 1,
    width: "3rem",
    transition: {
      type: "spring",
      damping: 20,
      stiffness: 300,
      when: "afterChildren",
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

const logoVariants: Variants = {
  expanded: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { type: "spring", damping: 15 },
  },
  collapsed: {
    opacity: 0,
    x: -25,
    rotate: -180,
    transition: { duration: 0.3 },
  },
};

const itemVariants: Variants = {
  expanded: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { type: "spring", damping: 15 },
  },
  collapsed: {
    opacity: 0,
    x: -20,
    scale: 0.95,
    transition: { duration: 0.2 },
  },
};

const collapsedIconVariants: Variants = {
  expanded: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } },
  collapsed: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", damping: 15, stiffness: 300, delay: 0.15 },
  },
};

function MobileNavMenu({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>{site.name}</SheetTitle>
          <SheetDescription className="sr-only">
            Menu navigasi
          </SheetDescription>
        </SheetHeader>
        <nav className="flex flex-col gap-1 p-4">
          {site.navLinks.map((link) => (
            <SheetClose asChild key={link.href}>
              <a
                href={link.href}
                className="rounded-lg px-3 py-2.5 text-sm hover:bg-muted"
              >
                {link.label}
              </a>
            </SheetClose>
          ))}
          <SheetClose asChild>
            <Button asChild className="mt-2 rounded-full">
              <a href={site.navCtaHref}>{site.navCtaLabel}</a>
            </Button>
          </SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

export function AnimatedNavFramer() {
  const [isExpanded, setExpanded] = React.useState(true);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const reduce = useReducedMotion();

  const { scrollY } = useScroll();
  const lastScrollY = React.useRef(0);
  const scrollPositionOnCollapse = React.useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY.current;

    setExpanded((expanded) => {
      if (expanded && latest > previous && latest > 150) {
        scrollPositionOnCollapse.current = latest;
        return false;
      }
      if (
        !expanded &&
        latest < previous &&
        scrollPositionOnCollapse.current - latest > EXPAND_SCROLL_THRESHOLD
      ) {
        return true;
      }
      return expanded;
    });

    lastScrollY.current = latest;
  });

  const openCollapsed = () => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setExpanded(true);
    } else {
      setMenuOpen(true);
    }
  };

  if (reduce) {
    return (
      <>
        <div className="fixed top-6 left-1/2 z-50 w-max -translate-x-1/2">
          <nav
            aria-label="Navigasi utama"
            className="flex h-12 items-center overflow-hidden rounded-full border border-border bg-background/80 pr-1 shadow-lg backdrop-blur-sm"
          >
            <a
              href="#beranda"
              className="flex shrink-0 items-center gap-2 pl-4 pr-2 font-heading font-semibold"
            >
              <Navigation className="size-6" />
              <span className="hidden sm:inline">{site.name}</span>
            </a>
            <div className="hidden items-center gap-1 md:flex">
              {site.navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="hidden md:block">
              <Button asChild size="sm" className="rounded-full">
                <a href={site.navCtaHref}>{site.navCtaLabel}</a>
              </Button>
            </div>
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon-lg"
                className="rounded-full"
                onClick={() => setMenuOpen(true)}
                aria-label="Buka menu"
              >
                <Menu className="size-5" />
              </Button>
            </div>
            <ThemeToggle />
          </nav>
        </div>
        <MobileNavMenu open={menuOpen} onOpenChange={setMenuOpen} />
      </>
    );
  }

  return (
    <>
      <div className="fixed top-6 left-1/2 z-50 w-max -translate-x-1/2">
        <motion.nav
          aria-label="Navigasi utama"
          initial={{ y: -80, opacity: 0 }}
          animate={isExpanded ? "expanded" : "collapsed"}
          variants={navVariants}
          whileHover={!isExpanded ? { scale: 1.05 } : {}}
          whileTap={!isExpanded ? { scale: 0.95 } : {}}
          className={cn(
            "flex h-12 items-center overflow-hidden rounded-full border border-border bg-background/80 shadow-lg backdrop-blur-sm",
            isExpanded ? "pr-1 sm:pr-2" : "cursor-pointer justify-center"
          )}
        >
          <motion.a
            href="#beranda"
            variants={logoVariants}
            inert={!isExpanded}
            className="flex shrink-0 items-center gap-2 pl-4 pr-2 font-heading font-semibold"
          >
            <Navigation className="size-6" />
            <span className="hidden sm:inline">{site.name}</span>
          </motion.a>

          <motion.div
            variants={itemVariants}
            inert={!isExpanded}
            className="hidden items-center gap-1 md:flex"
          >
            {site.navLinks.map((item) => (
              <motion.a
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            variants={itemVariants}
            inert={!isExpanded}
            className="hidden md:block"
          >
            <Button asChild size="sm" className="rounded-full">
              <a href={site.navCtaHref}>{site.navCtaLabel}</a>
            </Button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            inert={!isExpanded}
            className="md:hidden"
          >
            <Button
              variant="ghost"
              size="icon-lg"
              className="rounded-full"
              onClick={() => setMenuOpen(true)}
              aria-label="Buka menu"
            >
              <Menu className="size-5" />
            </Button>
          </motion.div>

          <motion.div variants={itemVariants} inert={!isExpanded}>
            <ThemeToggle />
          </motion.div>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <motion.button
              type="button"
              variants={collapsedIconVariants}
              animate={isExpanded ? "expanded" : "collapsed"}
              onClick={isExpanded ? undefined : openCollapsed}
              tabIndex={isExpanded ? -1 : 0}
              aria-label={isExpanded ? undefined : "Buka menu navigasi"}
              aria-expanded={isExpanded}
              aria-hidden={isExpanded}
              className={cn(
                "absolute inset-0 flex items-center justify-center",
                isExpanded && "pointer-events-none"
              )}
            >
              <Menu className="size-5" />
            </motion.button>
          </div>
        </motion.nav>
      </div>
      <MobileNavMenu open={menuOpen} onOpenChange={setMenuOpen} />
    </>
  );
}
