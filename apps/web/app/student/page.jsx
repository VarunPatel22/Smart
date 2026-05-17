"use client";

import { useEffect, useState } from "react";

import AppShell from "../components/AppShell";

import { apiGet } from "../lib/api";

import {
  CalendarDays,
  ClipboardCheck,
  NotebookTabs,
  Clock3,
  Sparkles,
  Bot
} from "lucide-react";

export default function StudentDashboard() {

  const [attendance, setAttendance] = useState(null);

  const [timetable, setTimetable] = useState([]);

  const [events, setEvents] = useState([]);

  const [leaves, setLeaves] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    load();

  }, []);

  async function load() {

    try {

      const [
        attendanceData,
        timetableData,
        eventData,
        leaveData
      ] = await Promise.all([

        apiGet("/student/dashboard/attendance"),

        apiGet("/student/dashboard/timetable"),

        apiGet("/events"),

        apiGet("/student/leaves")

      ]);

      setAttendance(attendanceData);

      setTimetable(timetableData || []);

      setEvents(eventData || []);

      setLeaves(leaveData || []);

    } catch (e) {

      console.error(e);

    } finally {

      setLoading(false);

    }

  }

  const approvedLeaves =
    leaves.filter(
      (l) => l.status === "APPROVED"
    ).length;

  const pendingLeaves =
    leaves.filter(
      (l) => l.status === "PENDING"
    ).length;

  const rejectedLeaves =
    leaves.filter(
      (l) => l.status === "REJECTED"
    ).length;

  return (

    <AppShell title="Student Overview">

      <div className="space-y-6">

        {/* TOP CARDS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

          {/* ATTENDANCE */}

          <div className="rounded-3xl border bg-white p-6">

            <div className="flex items-center justify-between mb-4">

              <div>
                <div className="text-sm text-slate-500">
                  Attendance
                </div>

                <div className="text-3xl font-bold mt-2">
                  {attendance?.percentage || 0}%
                </div>
                              </div>

              <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">
                <ClipboardCheck size={24} />
              </div>

            </div>

            <div className="text-sm text-slate-500 leading-7">
              Present: {attendance?.present || 0}
              <br />
              Total Classes: {attendance?.total || 0}
            </div>

          </div>

          {/* TODAY LECTURES */}

          <div className="rounded-3xl border bg-white p-6">

            <div className="flex items-center justify-between mb-4">

              <div>
                <div className="text-sm text-slate-500">
                  Today's Lectures
                </div>

                <div className="text-3xl font-bold mt-2">
                  {timetable.length}
                </div>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">
                <NotebookTabs size={24} />
              </div>

            </div>

            <div className="text-sm text-slate-500">
              Scheduled lectures today.
            </div>

          </div>

          {/* EVENTS */}

          <div className="rounded-3xl border bg-white p-6">

            <div className="flex items-center justify-between mb-4">

              <div>
                <div className="text-sm text-slate-500">
                  Upcoming Events
                </div>

                <div className="text-3xl font-bold mt-2">
                  {events.length}
                </div>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">
                <CalendarDays size={24} />
              </div>

            </div>

            <div className="text-sm text-slate-500">
              Latest campus activities.
            </div>

          </div>

          {/* LEAVES */}

          <div className="rounded-3xl border bg-white p-6">

            <div className="flex items-center justify-between mb-4">

              <div>
                <div className="text-sm text-slate-500">
                  Leave Requests
                </div>

                <div className="text-3xl font-bold mt-2">
                  {leaves.length}
                </div>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">
                <Clock3 size={24} />
              </div>

            </div>

            <div className="text-sm text-slate-500 leading-7">
              Pending: {pendingLeaves}
              <br />
              Approved: {approvedLeaves}
              <br />
              Rejected: {rejectedLeaves}
            </div>

          </div>

        </div>

        {/* MIDDLE */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          {/* TIMETABLE */}

          <div className="rounded-3xl border bg-white p-6">

            <div className="text-xl font-bold mb-5">
              Today's Timetable
            </div>

            <div className="space-y-4">

              {timetable.length === 0 ? (

                <div className="text-slate-500 text-sm">
                  No lectures scheduled today.
                </div>

              ) : (

                timetable.map((t) => (

                  <div
                    key={t.id}
                    className="rounded-2xl border p-4"
                  >

                    <div className="font-semibold text-lg">
                      {t.subject?.name}
                    </div>

                    <div className="text-sm text-slate-500 mt-2 leading-7">
                      Faculty: {t.faculty?.name}
                      <br />
                      Room: {t.room?.name}
                      <br />
                      Time: {t.startTime} - {t.endTime}
                    </div>

                  </div>

                ))

              )}

            </div>

          </div>

          {/* EVENTS */}

          <div className="rounded-3xl border bg-white p-6">

            <div className="text-xl font-bold mb-5">
              Upcoming Events
            </div>

            <div className="space-y-4">

              {events.length === 0 ? (

                <div className="text-slate-500 text-sm">
                  No upcoming events.
                </div>

              ) : (

                events.slice(0, 5).map((e) => (

                  <div
                    key={e.id}
                    className="rounded-2xl border p-4"
                  >

                    <div className="font-semibold text-lg">
                      {e.title}
                    </div>

                    <div className="text-sm text-slate-500 mt-2 leading-7">
                      {new Date(e.startsAt).toLocaleString()}
                    </div>

                  </div>

                ))

              )}

            </div>

          </div>

        </div>

{/* AI QUICK ACTIONS */}

<div className="rounded-3xl border bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6">

  <div className="flex items-center gap-3 mb-5">

    <Bot size={24} />

    <div className="text-xl font-bold">
      AI Assistant Quick Actions
    </div>

  </div>

  <div className="flex flex-wrap gap-4">

{[
  {
    label: "Ask Timetable",
    query: "Show my timetable"
  },
  {
    label: "Ask Attendance",
    query: "Show my attendance"
  },
  {
    label: "Campus Info",
    query: "Show campus information"
  },
  {
    label: "Events",
    query: "Show upcoming events"
  }
].map((item) => (

      <button
        key={item.label}
        onClick={() => {

          localStorage.setItem(
            "assistant_prompt",
            item.query
          );

          window.location.href =
            "/student/help-support";

        }}
        className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 transition"
      >

        {item.label}

      </button>

    ))}

  </div>

</div>
      </div>

    </AppShell>

  );
}