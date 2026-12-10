import Link from "next/link";
import Image from "next/image";
import { Eye, FileText, Image as ImageIcon, PlayCircle } from "lucide-react";

import type { PublicResourceDTO } from "@/dtos/public/resource/public-resource-response.dto";
import type { PublicResourceType } from "@/dtos/public/resource/public-resource-list-query.dto";

interface ResourceCardProps {
  resource: PublicResourceDTO;
}

function getResourceIcon(type: PublicResourceType) {
  switch (type) {
    case "video":
      return <PlayCircle size={48} />;
    case "infographic":
      return <ImageIcon size={48} />;
    case "pdf":
    case "article":
    default:
      return <FileText size={48} />;
  }
}

export default function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <Link
      href={`/communities/resources/${resource.resourceId}`}
      className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        {resource.fileUrl &&
        (resource.type === "infographic" || resource.type === "video") ? (
          <Image
            src={resource.fileUrl}
            alt={resource.title}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-400">
            {getResourceIcon(resource.type)}
          </div>
        )}

        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium capitalize text-slate-700">
          {resource.type.replace("_", " ")}
        </span>
      </div>

      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
          {resource.category}
        </p>

        <h3 className="mt-2 line-clamp-2 text-lg font-semibold text-slate-900">
          {resource.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm text-slate-500">
          {resource.description}
        </p>

        <p className="mt-3 text-xs text-slate-500">
          By {resource.createdBy.fullName}
        </p>

        <div className="mt-5 flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Eye size={14} />
            {resource.viewCount}
          </span>

          <span className="flex items-center gap-1">
            <span
              className={
                resource.isLikedByMe ? "font-semibold text-rose-600" : ""
              }
            >
              ♥
            </span>
            {resource.likeCount}
          </span>
        </div>
      </div>
    </Link>
  );
}
