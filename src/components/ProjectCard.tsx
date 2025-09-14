// src/components/ProjectCard.tsx
import Image from "next/image";
export default function ProjectCard({ title, image, tags }:{
  title:string; image:string; tags:string[];
}) {
  return (
    <div className="rounded-2xl overflow-hidden border border-ink/10 bg-white">
      <div className="relative aspect-[4/3]">
        <Image src={image} alt={title} fill className="object-cover"/>
      </div>
      <div className="p-4">
        <h3 className="font-medium">{title}</h3>
        <div className="flex flex-wrap gap-2 mt-2">
          {tags.map(t => <span key={t} className="text-xs px-2 py-1 rounded-full bg-mint">{t}</span>)}
        </div>
      </div>
    </div>
  );
}