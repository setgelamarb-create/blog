"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  function toggle() {
    const el = document.documentElement;
    el.dataset.theme = el.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.theme = el.dataset.theme;
    } catch {}
  }
  return (
    <header
      className={open ? "open" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <Link href="/" className="brand" onClick={() => setOpen(false)}>
        Your Name
      </Link>
      <nav>
        {["Blog", "Projects", "About", "Newsletter"].map((label) => {
          const url = label === "Blog" ? "/" : "/" + label.toLowerCase();
          return (
            <Link
              key={url}
              href={url}
              aria-current={path === url ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          );
        })}
        <button
          className="switch"
          aria-label="Toggle color theme"
          onClick={toggle}
        >
          <span className="light">
            <img alt="" src="/731e3fd9acad4651.svg" />
            <img alt="" src="/30f84531705343b6.svg" />
          </span>
          <span className="dark">
            <img alt="" src="/1fb86f6626cbb684.svg" />
            <img alt="" src="/74b28fc29fe332d2.svg" />
          </span>
        </button>
      </nav>
      <button
        className="menu"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
      >
        <img
          src={open ? "/755dda0f9cb47db3.svg" : "/61fb8726e691af3e.svg"}
          alt=""
        />
      </button>
    </header>
  );
}
export function Footer() {
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(encodeURIComponent(location.origin)), []);
  return (
    <footer>
      <span>© 2023</span>
      <a href={"https://twitter.com/intent/tweet?url=" + url}>Twitter</a>
      <a href={"https://www.linkedin.com/sharing/share-offsite/?url=" + url}>
        LinkedIn
      </a>
      <a href={"mailto:?subject=The%20Blog&body=" + url}>Email</a>
      <a href="/feed">RSS feed</a>
      <a href={"https://feedly.com/i/subscription/feed/" + url + "%2Ffeed"}>
        Add to Feedly
      </a>
    </footer>
  );
}
