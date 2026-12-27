"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/content";
import { Close, Menu } from "./Icons";
import LiveCta from "./LiveCta";


export default function Header() {


  const [scrolled,setScrolled] = useState(false);
  const [open,setOpen] = useState(false);
  const [aboutOpen,setAboutOpen] = useState(false);
  const [active,setActive] = useState("home");
  const pathname = usePathname();
  const items = useRef({});
  const [bar,setBar] = useState(null);
  const current = pathname.startsWith("/roadmaps") ? "/roadmaps" : pathname === "/" ? `/#${active}` : "";



  useEffect(()=>{


    const handleScroll=()=>{

      setScrolled(window.scrollY>20);

    };


    handleScroll();


    window.addEventListener(
      "scroll",
      handleScroll,
      {passive:true}
    );


    return ()=>window.removeEventListener(
      "scroll",
      handleScroll
    );


  },[]);






  // Which nav item owns each section on the home page.
  useEffect(() => {
    if (pathname !== "/") return;
    const owner = {
      home: "home",
      about: "about", "bsac-sms": "about", "about-mnnit": "about", sms: "about", "faculty-insights": "about",
      pillars: "pillars", "what-we-do": "what-we-do", events: "events", roadmaps: "roadmaps", team: "team",
    };
    // A thin band a third of the way down, so tall sections count too.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(owner[e.target.id])),
      { rootMargin: "-33% 0px -66% 0px" }
    );
    Object.keys(owner).forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  // Slide the marker under the active item.
  useEffect(() => {
    const place = () => {
      // The Roadmaps section on the home page maps to the /roadmaps link.
      const el = items.current[current === "/#roadmaps" ? "/roadmaps" : current];
      setBar(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [current]);

  // Glide if the target is on this page; otherwise let Link navigate to it.
  const go = (e, href) => {
    setOpen(false);
    setAboutOpen(false);
    const el = pathname === "/" && document.getElementById(href.split("#")[1]);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ block: "start" });
    window.history.pushState(null, "", href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-paper/95 shadow-lg backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[var(--header-h)] max-w-[1320px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link href="/#home" onClick={(e) => go(e, "/#home")} className="shrink-0">
          <Image src="/brand/logo-ink.png" alt="BSAC MNNIT" width={471} height={254} priority className="h-10 w-auto" />
        </Link>

        <nav className="hidden lg:block">
          <ul className="relative flex items-center gap-8 font-cond text-[15px] font-semibold uppercase tracking-[0.14em]">
            {nav.map((item) => (
              <li
                key={item.href}
                ref={(el) => { items.current[item.href] = el; }}
                className="relative"
                onMouseEnter={() => setAboutOpen(Boolean(item.children))}
                onMouseLeave={() => setAboutOpen(false)}
                onFocus={() => setAboutOpen(Boolean(item.children))}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setAboutOpen(false)}
              >
                <Link href={item.href} onClick={(e) => go(e, item.href)} className="mark-hover text-ink">
                  {item.label}
                  {item.children && " +"}
                </Link>
                {item.children && aboutOpen && (
                  <div className="absolute left-0 top-full w-60 pt-3">
                    <div className="border-2 border-ink bg-paper shadow-xl">
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href} onClick={(e) => go(e, child.href)}
                          className="block border-b border-rule px-5 py-3 font-cond text-sm font-bold hover:bg-paper-2">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
            {bar && (
              <li aria-hidden className="pointer-events-none absolute -bottom-1.5 h-[3px] bg-marker transition-all duration-300"
                style={{ left: bar.left, width: bar.width }} />
            )}
          </ul>
        </nav>

<div className="flex items-center gap-3">


<LiveCta

className="
rounded-full
bg-ink
px-4
py-2
text-sm
font-semibold
text-white
"

dotClassName="bg-marker"

live={
<span>
Events live
</span>
}

over={
<span>
Follow BSAC
</span>
}

/>





<button

className="
lg:hidden
"

onClick={()=>setOpen(!open)}

>

{

open

?

<Close className="h-6 w-6"/>

:

<Menu className="h-6 w-6"/>

}


</button>


</div>



</div>









      {open && (
        <nav className="max-h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-rule bg-paper lg:hidden">
          <ul className="p-4">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={(e) => go(e, item.href)} className="block py-3 text-xl font-bold">
                  {item.label}
                </Link>
                {item.children?.map((child) => (
                  <Link key={child.href} href={child.href} onClick={(e) => go(e, child.href)} className="block py-2 pl-5 text-ink-2">
                    {child.label}
                  </Link>
                ))}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}