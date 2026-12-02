"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ExternalLink, Code2, BookOpen } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  tags: string[];
  images: string[];
  liveLink: string;
  sourceLink?: string;
  caseStudyLink?: string;
  large: boolean;
}

const projects: Project[] = [
  {
    title: "OrganicHaat: AI-Driven Multivendor Agrotech Platform",
    description: "OrganicHaat is a multivendor e-commerce platform bridging farmers and consumers to deliver fresh produce directly from the field. Built with NestJS, Prisma, PostgreSQL, and Next.js, it features independent AI assistants for each shop that leverage smart database querying to handle customer chats automatically. The platform integrates PostGIS for localized, location-aware purchases, provides farmers with deep business analytics, and is fully optimized as a PWA for a seamless, app-like experience across all devices.",
    tags: ["TypeScript", "NestJs", "Next.Js", "Postgresql", "Redis", "Generative AI", "llama3", "NeonDB", "PostGIS", "Firebase Push Notification"],
    images: ['/image1.png', '/img2.png', '/img3.png'], 
    liveLink: "https://organichaat.netlify.app/",
    caseStudyLink: "https://drive.google.com/file/d/1XQI33r8M3LYeoUPMpqVQ5RrK_sY1-5Ip/view?usp=drive_link",
    large: true
  },
  {
    title: "Toolq: An AI-Powered Tools Website",
    description: "A tool website for daily tasks like social post generator,resume creator,seo checker,secure file sharer, pdf merge/split, image compressor, Qr generator. Built with Nestjs, NextJs, and PostgreSQL, it offers a user-friendly interface and both english and bangla language support for efficient accessibility.",
    tags: ["TypeScript", "NestJs", "Next.Js", "Tailwind CSS", "PostgreSQL", "Generative AI", "llama3"],
    images: ['/toolq1.JPG', '/toolq2.JPG', '/toolq3.JPG'],
    liveLink: "https://toolq.netlify.app/",
    sourceLink: "https://github.com/hridoy667/toolq", // Example using caseStudyLink instead
    large: false
  },
  {
    title: "Signal-A local community app",
    description: "Signal is a neighborhood-focused community app built with a Next.js frontend and NestJS backend, designed to surface local posts, conversations, and real-time chat without the noise of broad social platforms.",
    tags: ["NextJs", "Nestjs", "PostgreSQL", "Redis"],
    images: ["/signal.png"],
    liveLink: "#",
    sourceLink: "https://github.com/hridoy667/signal",
    large: false
  },
];

// Sub-component to handle automatic carousel logic per project
const ProjectCarousel = ({ images, title, isLarge }: { images: string[]; title: string; isLarge: boolean }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images]);

  return (
    <div className="absolute inset-0 w-full h-full">
      {images.map((src, index) => (
        <div
          key={src}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100 z-0' : 'opacity-0 -z-10'
          }`}
        >
          <Image
            src={src}
            alt={`${title} snapshot ${index + 1}`}
            fill
            sizes={isLarge ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
            className="object-contain transition-transform duration-700 ease-in-out hover:scale-[1.03]"
          />
        </div>
      ))}
      
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-1.5 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full">
          {images.map((_, index) => (
            <div
              key={index}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'w-4 bg-[#00E5FF]' : 'w-1.5 bg-white/40'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const ProjectCard = ({ project }: { project: Project }) => (
  <div className={`bg-[#0a0a0a] border border-white/10 overflow-hidden rounded-[4px] flex flex-col ${project.large ? 'md:flex-row' : ''}`.trim()}>
    <div className={`relative ${project.large ? 'md:w-1/2 h-[300px] md:h-auto' : 'h-[240px]'} overflow-hidden`}>
      <div className="absolute inset-0 bg-[#00E5FF]/5 z-10 pointer-events-none" />
      
      <ProjectCarousel images={project.images} title={project.title} isLarge={project.large} />
    </div>

    <div className={`p-8 flex flex-col gap-5 ${project.large ? 'md:w-1/2' : ''}`.trim()}>
      <div className="flex flex-wrap gap-2">
        {project.tags.map(tag => (
          <span key={tag} className="text-[10px] font-mono text-gray-500 bg-white/5 px-2 py-1 rounded">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-2xl font-bold text-[#ededed] font-grotesk tracking-tight">
          {project.title}
        </h3>
        <p className="text-sm text-gray-400 leading-relaxed">
          {project.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-4 mt-2">
        {project.liveLink && (
          <a 
            href={project.liveLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-2 bg-[#00E5FF] text-black px-4 py-2 rounded-sm text-xs font-bold hover:bg-[#00c2d9] transition-colors"
          >
            Live Demo <ExternalLink size={14} />
          </a>
        )}

        {/* Dynamic Link Rendering: Source Code vs Case Study */}
        {project.sourceLink && (
          <a 
            href={project.sourceLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-2 border border-white/10 text-[#ededed] px-4 py-2 rounded-sm text-xs font-bold hover:bg-white/5 transition-colors"
          >
            View Source <Code2 size={14} />
          </a>
        )}

        {project.caseStudyLink && (
          <a 
            href={project.caseStudyLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-2 border border-white/10 text-[#ededed] px-4 py-2 rounded-sm text-xs font-bold hover:bg-white/5 transition-colors"
          >
            Case Study <BookOpen size={14} />
          </a>
        )}
      </div>
    </div>
  </div>
);

export default function ProjectShowcase() {
  return (
    <section className="bg-primary py-10">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-12">

        <div className="flex flex-col gap-2">
          <span className="text-[10px] uppercase tracking-[0.3em] text-center text-[#00E5FF] font-bold">Selected Works</span>
          <h2 className="text-4xl text-center md:text-5xl font-bold text-white font-grotesk">
            Crafting Digital Solutions.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <ProjectCard project={projects[0]} />
          </div>

          <ProjectCard project={projects[1]} />
          <ProjectCard project={projects[2]} />
        </div>
      </div>
    </section>
  );
}