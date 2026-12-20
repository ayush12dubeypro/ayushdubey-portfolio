"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["Work", "#work"], ["Research", "#research"], ["Skills", "#skills"],
  ["Experience", "#experience"], ["Recognition", "#achievements"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="header-inner"><a href="#home" className="brand" aria-label="Ayush Dubey, home"><span>AD</span> Ayush Dubey</a><nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav><a className="header-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a><button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"}>{open ? <X size={20}/> : <Menu size={20}/>}</button></div>{open && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a href="#contact" onClick={() => setOpen(false)}>Contact</a></nav>}</header>;
}
