"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, RefreshCw, Users } from "lucide-react";

import type { MeetingClientOptionDTO } from "@/dtos/nutritionist/client/client-response.dto";
import { getInitial } from "./meeting-date.util";

interface MeetingClientPickerProps {
  clients: MeetingClientOptionDTO[];
  selectedClientId: string;
  clientsLoading: boolean;
  clientsLoadingMore: boolean;
  clientsError: boolean;
  hasMore: boolean;
  onSelect: (clientId: string) => void;
  onRetry: () => void;
  onLoadMore: () => void;
  hasError: boolean;
}

export default function MeetingClientPicker({
  clients,
  selectedClientId,
  clientsLoading,
  clientsLoadingMore,
  clientsError,
  hasMore,
  onSelect,
  onRetry,
  onLoadMore,
  hasError,
}: MeetingClientPickerProps) {
  const [brokenImageIds, setBrokenImageIds] = useState<Set<string>>(
    () => new Set(),
  );

  const markImageBroken = (id: string) => {
    setBrokenImageIds((previous) => {
      if (previous.has(id)) {
        return previous;
      }

      const next = new Set(previous);
      next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-1.5">
      <p className="ml-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        Client
      </p>

      {clientsLoading ? (
        <div
          aria-label="Loading clients"
          aria-busy="true"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="flex animate-pulse items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5"
            >
              <div className="h-10 w-10 shrink-0 rounded-full bg-slate-200" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-2/3 rounded bg-slate-200" />
                <div className="h-2.5 w-4/5 rounded bg-slate-200" />
              </div>
            </div>
          ))}
        </div>
      ) : clientsError ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-rose-200 bg-rose-50/50 px-4 py-8 text-center">
          <p className="text-xs font-semibold text-rose-600">
            We couldn&apos;t load your client list.
          </p>

          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
          >
            <RefreshCw size={12} />
            Try again
          </button>
        </div>
      ) : clients.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-10 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50">
            <Users className="text-emerald-600" size={18} />
          </div>

          <p className="text-sm font-bold text-slate-600">
            No eligible clients yet
          </p>

          <p className="text-xs text-slate-400">
            Clients appear here once they&apos;re ready for a session.
          </p>
        </div>
      ) : (
        <>
          <div
            role="radiogroup"
            aria-label="Select client"
            aria-invalid={hasError}
            aria-describedby={hasError ? "meeting-client-error" : undefined}
            className={`grid max-h-80 grid-cols-1 gap-3 overflow-y-auto rounded-xl pr-1 ${
              hasError ? "ring-1 ring-rose-300" : ""
            } sm:grid-cols-2`}
          >
            {clients.map((client) => {
              const isSelected = selectedClientId === client.id;
              const showImage =
                Boolean(client.profileImage) &&
                !brokenImageIds.has(client.id);

              return (
                <button
                  key={client.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelect(client.id)}
                  className={`relative flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    isSelected
                      ? "border-emerald-500 bg-emerald-50/60 ring-2 ring-emerald-500/20"
                      : "border-slate-200 bg-slate-50 hover:border-emerald-300 hover:bg-white"
                  }`}
                >
                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-emerald-100 bg-emerald-100/80">
                    {showImage && client.profileImage ? (
                      <Image
                        src={client.profileImage}
                        alt={`${client.fullName} profile`}
                        fill
                        sizes="40px"
                        className="object-cover"
                        onError={() => markImageBroken(client.id)}
                      />
                    ) : (
                      <span className="text-sm font-bold text-emerald-700">
                        {getInitial(client.fullName)}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-slate-800">
                      {client.fullName}
                    </p>
                    <p className="truncate text-xs text-slate-400">
                      {client.email}
                    </p>
                  </div>

                  {isSelected && (
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600">
                      <Check
                        size={12}
                        className="text-white"
                        strokeWidth={3}
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {hasMore && (
            <button
              type="button"
              onClick={onLoadMore}
              disabled={clientsLoadingMore}
              className="w-full rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {clientsLoadingMore ? "Loading clients..." : "Load more clients"}
            </button>
          )}
        </>
      )}
    </div>
  );
}