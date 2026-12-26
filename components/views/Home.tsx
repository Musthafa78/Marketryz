"use client";
import { Hero, Marquee } from "@/components/home/Hero";
import { Intro, Services, IndustriesSection, Methodology, TechPreview, Why, Engagement, ContactSection } from "@/components/home/Sections";
import { Experience } from "@/components/home/Experience";
import { LeadForm } from "@/components/forms/LeadForm";
export function HomeView() {
  return <><Hero /><Marquee /><Intro /><Services /><Experience /><IndustriesSection /><Methodology /><TechPreview /><Why /><Engagement /><ContactSection form={<LeadForm />} /></>;
}
