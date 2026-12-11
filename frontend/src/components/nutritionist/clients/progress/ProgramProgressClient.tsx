"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Flame,
  LoaderCircle,
  RefreshCw,
  Target,
} from "lucide-react";

import { nutriProgramProgressService } from "@/services/nutritionist/nutri-program-progress.service";
import { nutriClientService } from "@/services/nutritionist/nutri-client.service";

import type { ProgramProgressResponseDTO } from "@/dtos/nutritionist/program-progress/program-progress-response.dto";
import type { ProgramDaySummaryResponseDTO } from "@/dtos/nutritionist/program-progress/program-day-summary-response.dto";
import type { DayActivityResultResponseDTO } from "@/dtos/nutritionist/program-progress/day-activity-result-response.dto";
import type { GetProgramDaysQueryDTO } from "@/dtos/nutritionist/program-progress/program-progress-request.dto";
import type { ClientHealthDetailsDTO } from "@/dtos/nutritionist/client/client-health-details.dto";

import { ProgressHeader } from "./ProgressHeader";
import { ProgramOverviewCard } from "./ProgramOverviewCard";
import { ProgressStatCard } from "./ProgressStatCard";
import { ProgramDaysPanel } from "./ProgramDaysPanel";
import { DayActivitiesPanel } from "./DayActivitiesPanel";
import ClientHealthCard from "./ClientHealthCard";

const PAGE_SIZE = 10;

interface ProgramProgressClientProps {
  clientId: string;
  userProgramId: string;
}

export function ProgramProgressClient({
  clientId,
  userProgramId,
}: ProgramProgressClientProps) {
  const [overview, setOverview] = useState<ProgramProgressResponseDTO | null>(
    null,
  );

  const [days, setDays] = useState<ProgramDaySummaryResponseDTO[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);

  const [health, setHealth] = useState<ClientHealthDetailsDTO | null>(null);

  const [selectedDay, setSelectedDay] =
    useState<ProgramDaySummaryResponseDTO | null>(null);

  const [activities, setActivities] = useState<DayActivityResultResponseDTO[]>(
    [],
  );

  const [overviewLoading, setOverviewLoading] = useState(true);
  const [daysLoading, setDaysLoading] = useState(true);
  const [moreDaysLoading, setMoreDaysLoading] = useState(false);
  const [activitiesLoading, setActivitiesLoading] = useState(false);
  const [healthLoading, setHealthLoading] = useState(true);

  const [overviewError, setOverviewError] = useState<string | null>(null);
  const [daysError, setDaysError] = useState<string | null>(null);
  const [activitiesError, setActivitiesError] = useState<string | null>(null);
  const [healthError, setHealthError] = useState<string | null>(null);

  const activityRequestIdRef = useRef(0);
  const daysRequestIdRef = useRef(0);
  const loadingMoreRef = useRef(false);

  const loadOverview = useCallback(async () => {
    setOverviewLoading(true);
    setOverviewError(null);

    try {
      const result = await nutriProgramProgressService.getProgramOverview(
        clientId,
        userProgramId,
      );

      setOverview(result);
    } catch (error) {
      setOverviewError(
        error instanceof Error
          ? error.message
          : "Failed to load program progress.",
      );
    } finally {
      setOverviewLoading(false);
    }
  }, [clientId, userProgramId]);

  const loadDays = useCallback(async () => {
    const requestId = ++daysRequestIdRef.current;

    setDaysLoading(true);
    setDaysError(null);
    setDays([]);
    setNextCursor(null);
    setHasMore(false);
    loadingMoreRef.current = false;
    setMoreDaysLoading(false);

    try {
      const query: GetProgramDaysQueryDTO = {
        limit: PAGE_SIZE,
      };

      const result = await nutriProgramProgressService.getProgramDays(
        clientId,
        userProgramId,
        query,
      );

      if (requestId !== daysRequestIdRef.current) return;

      setDays(result.items);
      setNextCursor(result.nextCursor);
      setHasMore(result.hasMore);
    } catch (error) {
      if (requestId !== daysRequestIdRef.current) return;

      setDaysError(
        error instanceof Error ? error.message : "Failed to load program days.",
      );
    } finally {
      if (requestId === daysRequestIdRef.current) {
        setDaysLoading(false);
      }
    }
  }, [clientId, userProgramId]);

  const loadHealth = useCallback(async () => {
    setHealthLoading(true);
    setHealthError(null);

    try {
      const result = await nutriClientService.getClientProgramHealth(
        clientId,
        userProgramId,
      );

      setHealth(result);
    } catch (error) {
      setHealthError(
        error instanceof Error
          ? error.message
          : "Failed to load client health information.",
      );
    } finally {
      setHealthLoading(false);
    }
  }, [clientId, userProgramId]);

  const loadDayActivities = useCallback(
    async (day: ProgramDaySummaryResponseDTO) => {
      const requestId = ++activityRequestIdRef.current;

      setSelectedDay(day);
      setActivities([]);
      setActivitiesError(null);
      setActivitiesLoading(true);

      try {
        const result = await nutriProgramProgressService.getDayActivityResults(
          clientId,
          userProgramId,
          day.dayNumber,
        );

        if (requestId !== activityRequestIdRef.current) return;

        setActivities(result);
      } catch (error) {
        if (requestId !== activityRequestIdRef.current) return;

        setActivitiesError(
          error instanceof Error
            ? error.message
            : "Failed to load day activities.",
        );
      } finally {
        if (requestId === activityRequestIdRef.current) {
          setActivitiesLoading(false);
        }
      }
    },
    [clientId, userProgramId],
  );

  const loadMoreDays = useCallback(async () => {
    if (!hasMore || loadingMoreRef.current || !nextCursor || daysLoading) {
      return;
    }

    loadingMoreRef.current = true;
    setMoreDaysLoading(true);
    setDaysError(null);

    const requestId = daysRequestIdRef.current;

    try {
      const query: GetProgramDaysQueryDTO = {
        limit: PAGE_SIZE,
        cursor: nextCursor,
      };

      const result = await nutriProgramProgressService.getProgramDays(
        clientId,
        userProgramId,
        query,
      );

      if (requestId !== daysRequestIdRef.current) return;

      setDays((currentDays) => [...currentDays, ...result.items]);
      setNextCursor(result.nextCursor);
      setHasMore(result.hasMore);
    } catch (error) {
      if (requestId !== daysRequestIdRef.current) return;

      setDaysError(
        error instanceof Error
          ? error.message
          : "Failed to load more program days.",
      );
    } finally {
      if (requestId === daysRequestIdRef.current) {
        loadingMoreRef.current = false;
        setMoreDaysLoading(false);
      }
    }
  }, [clientId, userProgramId, hasMore, nextCursor, daysLoading]);

  const refreshProgress = useCallback(() => {
    void loadOverview();
    void loadDays();
    void loadHealth();

    if (selectedDay) {
      void loadDayActivities(selectedDay);
    }
  }, [loadOverview, loadDays, loadHealth, loadDayActivities, selectedDay]);

  useEffect(() => {
    void loadOverview();
    void loadDays();
    void loadHealth();
  }, [loadOverview, loadDays, loadHealth]);

  if (overviewLoading && !overview) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <LoaderCircle className="h-7 w-7 animate-spin text-emerald-600" />
        <span className="ml-3 text-sm text-slate-500">
          Loading program progress...
        </span>
      </div>
    );
  }

  if (overviewError && !overview) {
    return (
      <main className="mx-auto max-w-7xl p-5 sm:p-8">
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 text-rose-600" />

            <div className="flex-1">
              <h2 className="font-semibold text-rose-900">
                Unable to load program progress
              </h2>

              <p className="mt-1 text-sm text-rose-700">{overviewError}</p>

              <button
                type="button"
                onClick={() => void loadOverview()}
                className="mt-3 inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-rose-700 ring-1 ring-rose-200 hover:bg-rose-100"
              >
                <RefreshCw className="h-4 w-4" />
                Try again
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!overview) return null;

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      <ProgressHeader onRefresh={refreshProgress} />

      <ProgramOverviewCard overview={overview} />

      {/* Client Health Information */}
      {healthLoading ? (
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-6">
          <LoaderCircle className="h-5 w-5 animate-spin text-emerald-600" />
          <p className="text-sm text-slate-500">
            Loading health information...
          </p>
        </div>
      ) : healthError ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
          <p className="text-sm text-rose-700">{healthError}</p>

          <button
            type="button"
            onClick={() => void loadHealth()}
            className="mt-2 text-sm font-semibold text-rose-700 underline"
          >
            Try again
          </button>
        </div>
      ) : health ? (
        <ClientHealthCard health={health} />
      ) : null}

      {/* Program Progress Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ProgressStatCard
          label="Current day"
          value={`${overview.currentDay} / ${overview.durationDays}`}
          icon={<CalendarDays className="h-5 w-5" />}
          description="Current program position"
        />

        <ProgressStatCard
          label="Activities completed"
          value={`${overview.completedActivities} / ${overview.totalActivities}`}
          icon={<CheckCircle2 className="h-5 w-5" />}
          description={`${overview.skippedActivities} skipped activities`}
        />

        <ProgressStatCard
          label="Current streak"
          value={`${overview.currentStreak} days`}
          icon={<Flame className="h-5 w-5" />}
          description="Consecutive-day streak"
        />

        <ProgressStatCard
          label="Longest streak"
          value={`${overview.longestStreak} days`}
          icon={<Target className="h-5 w-5" />}
          description={`Last completed day: ${overview.lastCompletedDay || "—"}`}
        />
      </section>

      {/* Program Days and Selected Day Activities */}
      <section className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <ProgramDaysPanel
          days={days}
          selectedDay={selectedDay}
          loading={daysLoading}
          loadingMore={moreDaysLoading}
          hasMore={hasMore}
          error={daysError}
          onSelectDay={loadDayActivities}
          onLoadMore={() => void loadMoreDays()}
          onRetry={() => void loadDays()}
        />

        <DayActivitiesPanel
          selectedDay={selectedDay}
          activities={activities}
          loading={activitiesLoading}
          error={activitiesError}
          onRetry={() => {
            if (selectedDay) {
              void loadDayActivities(selectedDay);
            }
          }}
        />
      </section>
    </main>
  );
}
