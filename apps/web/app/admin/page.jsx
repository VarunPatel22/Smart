"use client";

import { useEffect, useMemo, useState } from "react";
import AppShell from "../components/AppShell";
import { apiGet } from "../lib/api";
import { Card } from "../components/ui";

export default function AdminHome() {
  const [loading, setLoading] = useState(true);
  const [buildings, setBuildings] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [sections, setSections] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [timetable, setTimetable] = useState([]);

  useEffect(() => {
    let ok = true;
    (async () => {
      try {
        const [b, d, r, se, su, u, t] = await Promise.all([
          apiGet("/admin/buildings"),
          apiGet("/admin/departments"),
          apiGet("/admin/rooms"),
          apiGet("/admin/sections"),
          apiGet("/admin/subjects"),
          apiGet("/admin/users"),
          apiGet("/admin/timetable")
        ]);
        if (!ok) return;
        setBuildings(b || []);
        setDepartments(d || []);
        setRooms(r || []);
        setSections(se || []);
        setSubjects(su || []);
        setUsers(u || []);
        setTimetable(t || []);
      } finally {
        if (ok) setLoading(false);
      }
    })();
    return () => {
      ok = false;
    };
  }, []);

  const stats = useMemo(
    () => [
      { label: "Buildings", value: buildings.length, link: "/admin/infrastructure" },
      { label: "Departments", value: departments.length, link: "/admin/infrastructure" },
      { label: "Rooms", value: rooms.length, link: "/admin/infrastructure" },
      { label: "Sections", value: sections.length, link: "/admin/sections" },
      { label: "Subjects", value: subjects.length, link: "/admin/subjects" },
      { label: "Users", value: users.length, link: "/admin/users" },
      { label: "Timetable Entries", value: timetable.length, link: "/admin/timetable" }
    ],
    [buildings, departments, rooms, sections, subjects, users, timetable]
  );

  return (
    <AppShell title="Admin Overview">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {stats.map((s) => (
          <a key={s.label} href={s.link} className="block hover:opacity-80 transition">
            <Card
              title={s.label}
              description={loading ? "Loading…" : "Click to manage"}
              right={<div className="text-2xl font-bold text-slate-900">{loading ? "—" : s.value}</div>}
            >
              <div className="text-xs text-slate-500">Manage from the sidebar or click to open.</div>
            </Card>
          </a>
        ))}
      </div>
    </AppShell>
  );
}