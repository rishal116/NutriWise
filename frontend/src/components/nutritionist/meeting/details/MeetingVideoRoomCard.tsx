
"use client";

import { ArrowUpRight, RefreshCw, Video } from "lucide-react";

import MeetingFinishedBadge from "./MeetingFinishedBadge";

interface MeetingVideoRoomCardProps {
  roomMessage: string;
  isFinished: boolean;
  isCompleted: boolean;
  canJoin: boolean;
  joining: boolean;
  onJoin: () => void;
}

export default function MeetingVideoRoomCard({
  roomMessage,
  isFinished,
  isCompleted,
  canJoin,
  joining,
  onJoin,
}: MeetingVideoRoomCardProps) {
  return (
    <>
      <section className="hidden rounded-3xl border border-emerald-100 bg-emerald-50/70 p-5 shadow-sm lg:block">
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800">
          <Video size={20} />
        </div>

        <h2 className="font-bold text-slate-900">Video room</h2>

        <p className="mb-4 mt-1 text-sm leading-6 text-slate-600">
          {roomMessage}
        </p>

        {isFinished ? (
          <MeetingFinishedBadge completed={isCompleted} />
        ) : (
          <button
            type="button"
            onClick={onJoin}
            disabled={!canJoin || joining}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {joining ? (
              <RefreshCw size={17} className="animate-spin" />
            ) : (
              <Video size={17} />
            )}
            {joining ? "Opening room..." : "Open video room"}
            {!joining && <ArrowUpRight size={16} />}
          </button>
        )}
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        {isFinished ? (
          <MeetingFinishedBadge completed={isCompleted} />
        ) : (
          <>
            <button
              type="button"
              onClick={onJoin}
              disabled={!canJoin || joining}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {joining ? (
                <RefreshCw size={17} className="animate-spin" />
              ) : (
                <Video size={17} />
              )}
              {joining ? "Opening room..." : "Open video room"}
              {!joining && <ArrowUpRight size={16} />}
            </button>

            {!canJoin && (
              <p className="mt-2 text-center text-xs text-slate-500">
                {roomMessage}
              </p>
            )}
          </>
        )}
      </div>
    </>
  );
}
