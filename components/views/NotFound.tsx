"use client";
import Link from "next/link";
export function NotFoundView() { return <section className="wrap py-28"><p className="text-7xl font-extrabold text-brand">404</p><h1 className="h2 mt-4">This page isn't here.</h1><p className="lead mt-3">The link may be old or mistyped.</p><div className="mt-8 flex flex-wrap gap-3"><Link href="/" className="btn-primary">Go to homepage</Link><button className="btn-ghost" onClick={() => window.dispatchEvent(new Event("open-search"))}>Search the site</button></div></section>; }
