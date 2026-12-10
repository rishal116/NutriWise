"use client";

import { memo, useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Eye, Heart, MessageCircle } from "lucide-react";
import { useRouter } from "next/navigation";

import type { PublicPostResponseDTO } from "@/dtos/post/public-post-response.dto";
import { postLikeService } from "@/services/post/post-like.service";

import {
  countFormatter,
  formatRelativeTime,
  getErrorMessage,
} from "./post.utils";

function PostMedia({
  media,
}: {
  media: NonNullable<PublicPostResponseDTO["media"]>;
}) {
  const isVideo = media.type.toLowerCase() === "video";

  return (
    <div className="mt-3 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
      {isVideo ? (
        <video
          src={media.url}
          controls
          playsInline
          preload="metadata"
          className="aspect-video max-h-[560px] w-full bg-black object-contain"
        >
          Your browser does not support video playback.
        </video>
      ) : (
        <div className="relative aspect-[4/3] w-full sm:aspect-[16/10]">
          <Image
            src={media.url}
            alt="Community post media"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 640px"
            className="object-cover"
          />
        </div>
      )}
    </div>
  );
}

const PostCard = memo(function PostCard({
  post,
}: {
  post: PublicPostResponseDTO;
}) {
  const [isLikedByMe, setIsLikedByMe] = useState(post.isLikedByMe);
  const [likeCount, setLikeCount] = useState(post.likeCount);
  const [isLiking, setIsLiking] = useState(false);
  const [likeError, setLikeError] = useState<string | null>(null);

  const router = useRouter();

  useEffect(() => {
    setIsLikedByMe(post.isLikedByMe);
    setLikeCount(post.likeCount);
  }, [post.isLikedByMe, post.likeCount]);

  const openPostDetails = useCallback(() => {
    router.push(`/communities/posts/${post._id}`);
  }, [post._id, router]);

  const handleLike = useCallback(async () => {
    if (isLiking) {
      return;
    }

    const previousIsLikedByMe = isLikedByMe;
    const previousLikeCount = likeCount;
    const nextIsLikedByMe = !previousIsLikedByMe;

    setIsLiking(true);
    setLikeError(null);
    setIsLikedByMe(nextIsLikedByMe);
    setLikeCount((count) =>
      Math.max(0, count + (nextIsLikedByMe ? 1 : -1)),
    );

    try {
      const response = nextIsLikedByMe
        ? await postLikeService.likePost(post._id)
        : await postLikeService.unlikePost(post._id);

      if (!response.success) {
        throw new Error(response.message || "Unable to update like.");
      }
    } catch (error: unknown) {
      setIsLikedByMe(previousIsLikedByMe);
      setLikeCount(previousLikeCount);
      setLikeError(getErrorMessage(error));
    } finally {
      setIsLiking(false);
    }
  }, [isLikedByMe, isLiking, likeCount, post._id]);

  return (
    <article className="flex gap-3 px-4 py-4 transition-colors hover:bg-gray-50/60 sm:gap-4 sm:px-5">
      <div className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-emerald-100 text-sm font-semibold text-emerald-800 sm:size-11">
        {post.author.profileImage ? (
          <Image
            src={post.author.profileImage}
            alt={`${post.author.name}'s profile`}
            fill
            sizes="44px"
            className="object-cover"
          />
        ) : (
          <span aria-hidden>
            {post.author.name.trim().charAt(0).toUpperCase() || "U"}
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <header className="flex min-w-0 flex-wrap items-baseline gap-x-2">
          <h3 className="truncate text-sm font-semibold text-gray-900 sm:text-base">
            {post.author.name}
          </h3>

          <span className="shrink-0 text-xs text-gray-400 sm:text-sm">
            · {formatRelativeTime(post.createdAt)}
          </span>
        </header>

        {post.content && (
          <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-gray-800 sm:text-[15px]">
            {post.content}
          </p>
        )}

        {post.media && <PostMedia media={post.media} />}

        <footer className="mt-3 flex items-center gap-6 text-gray-500">
          <button
            type="button"
            onClick={() => void handleLike()}
            disabled={isLiking}
            aria-pressed={isLikedByMe}
            aria-label={`${likeCount} likes`}
            title={likeError ?? (isLikedByMe ? "Unlike post" : "Like post")}
            className={`inline-flex items-center gap-1.5 text-sm transition-colors disabled:cursor-wait disabled:opacity-60 ${
              isLikedByMe
                ? "text-rose-600"
                : "text-gray-500 hover:text-rose-600"
            }`}
          >
            <Heart size={18} className={isLikedByMe ? "fill-current" : ""} />
            {countFormatter.format(likeCount)}
          </button>

          <button
            type="button"
            onClick={openPostDetails}
            aria-label={`View ${post.commentCount} comments`}
            className="inline-flex items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-emerald-700"
          >
            <MessageCircle size={18} />
            {countFormatter.format(post.commentCount)}
          </button>

          <span
            className={`ml-auto inline-flex items-center gap-1.5 text-sm ${
              post.isViewedByMe ? "text-emerald-700" : "text-gray-500"
            }`}
            aria-label={`${post.viewCount} views${
              post.isViewedByMe ? ", already viewed by you" : ""
            }`}
            title={post.isViewedByMe ? "You have viewed this post" : "Views"}
          >
            <Eye size={18} />
            {countFormatter.format(post.viewCount)}
          </span>
        </footer>

        {likeError && (
          <p className="mt-2 text-xs text-red-600" role="alert">
            {likeError}
          </p>
        )}
      </div>
    </article>
  );
});

export default PostCard;