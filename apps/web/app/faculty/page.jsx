"use client";

import { useEffect, useState } from "react";

import AppShell from "../components/AppShell";

import { apiGet } from "../lib/api";

import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Users,
  Bot,
  Clock3,
  Sparkles
} from "lucide-react";

export default function FacultyDashboard() {

  const [classes, setClasses] = useState([]);

  const [events, setEvents] = useState([]);

  const [sections, setSections] = useState([]);

  const [pendingAttendance, setPendingAttendance] = useState(0);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    load();

  }, []);

  async function load() {

    try {

      const [
        classData,
        eventData,
        sectionData,
        pendingData
      ] = await Promise.all([

        apiGet("/faculty/dashboard/classes"),

        apiGet("/events"),

        apiGet("/faculty/dashboard/sections"),

        apiGet("/faculty/dashboard/pending-attendance")

      ]);

      setClasses(classData || []);

      setEvents(eventData || []);

      setSections(sectionData || []);

      setPendingAttendance(
        pendingData?.count || 0
      );

    } catch (e) {

      console.error(e);

    } finally {

      setLoading(false);

    }

  }

  return (

    <AppShell title="Faculty Overview">

      <div className="space-y-6">

        {/* TOP STATS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

          {/* CLASSES */}

          <div className="rounded-3xl border bg-white p-6">

            <div className="flex items-center justify-between mb-4">

              <div>

                <div className="text-sm text-slate-500">
                  Today's Classes
                </div>

                <div className="text-3xl font-bold mt-2">
                  {classes.length}
                </div>

              </div>

              <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">

                <BookOpen size={24} />

              </div>

            </div>

            <div className="text-sm text-slate-500">

              Scheduled lectures today.

            </div>

          </div>

          {/* SECTIONS */}

          <div className="rounded-3xl border bg-white p-6">

            <div className="flex items-center justify-between mb-4">

              <div>

                <div className="text-sm text-slate-500">
                  Assigned Sections
                </div>

                <div className="text-3xl font-bold mt-2">
                  {sections.length}
                </div>

              </div>

              <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">

                <Users size={24} />

              </div>

            </div>

            <div className="text-sm text-slate-500">

              Active assigned sections.

            </div>

          </div>

          {/* ATTENDANCE */}

          <div className="rounded-3xl border bg-white p-6">

            <div className="flex items-center justify-between mb-4">

              <div>

                <div className="text-sm text-slate-500">
                  Pending Attendance
                </div>

                <div className="text-3xl font-bold mt-2">
                  {pendingAttendance}
                </div>

              </div>

              <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">

                <ClipboardCheck size={24} />

              </div>

            </div>

            <div className="text-sm text-slate-500">

              Classes pending attendance.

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

        </div>

        {/* MIDDLE SECTION */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          {/* TODAY'S CLASSES */}

          <div className="rounded-3xl border bg-white p-6">

            <div className="flex items-center justify-between mb-5">

              <div className="text-xl font-bold">
                Today's Schedule
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-500">

                <Clock3 size={16} />

                Live Timetable

              </div>

            </div>

            <div className="space-y-4">

              {classes.length === 0 ? (

                <div className="text-sm text-slate-500">

                  No classes scheduled today.

                </div>

              ) : (

                classes.map((c) => (

                  <div
                    key={c.id}
                    className="rounded-2xl border p-4"
                  >

                    <div className="font-semibold text-lg">

                      {c.subject?.name}

                    </div>

                    <div className="text-sm text-slate-500 mt-2 leading-7">

                      Section: {c.section?.name}

                      <br />

                      Room: {c.room?.name}

                      <br />

                      Time: {c.startTime} - {c.endTime}

                    </div>

                  </div>

                ))

              )}

            </div>

          </div>

          {/* EVENTS */}

          <div className="rounded-3xl border bg-white p-6">

            <div className="flex items-center justify-between mb-5">

              <div className="text-xl font-bold">
                Upcoming Events
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-500">

                <Sparkles size={16} />

                Campus Updates

              </div>

            </div>

            <div className="space-y-4">

              {events.length === 0 ? (

                <div className="text-sm text-slate-500">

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

                      {new Date(
                        e.startsAt
                      ).toLocaleString()}

                    </div>

                  </div>

                ))

              )}

            </div>

          </div>

        </div>

        {/* ASSIGNED SECTIONS */}

        <div className="rounded-3xl border bg-white p-6">

          <div className="text-xl font-bold mb-5">

            Assigned Sections

          </div>

          {sections.length === 0 ? (

            <div className="text-sm text-slate-500">

              No sections assigned.

            </div>

          ) : (

            <div className="flex flex-wrap gap-4">

              {sections.map((s) => (

                <div
                  key={s.id}
                  className="px-5 py-3 rounded-2xl border bg-slate-50 font-medium"
                >

                  {s.name}

                </div>

              ))}

            </div>

          )}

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
        label: "Show Timetable",
        query: "Show my timetable"
      },
      {
        label: "Attendance Help",
        query: "Show pending attendance"
      },
      {
        label: "Classroom Help",
        query: "Show classroom controls"
      },
      {
        label: "Campus Support",
        query: "Campus support"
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
            "/faculty/help-support";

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