"use client";

import { useEffect, useMemo, useState } from "react";
import AppShell from "../../components/AppShell";
import { apiGet, apiPost, apiPatch } from "../../lib/api";
import { Button, Card, Input, Table } from "../../components/ui";

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
      <div className="w-full max-w-md rounded-2xl border bg-white p-5 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-base font-bold text-slate-900">{title}</div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 text-lg leading-none">×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function InfrastructurePage() {
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const [buildings, setBuildings] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [rooms, setRooms] = useState([]);

  const [bldName, setBldName] = useState("");
  const [bldAddress, setBldAddress] = useState("");

  const [depBuildingId, setDepBuildingId] = useState("");
  const [depName, setDepName] = useState("");
  const [depHod, setDepHod] = useState("");

  const [roomBuildingId, setRoomBuildingId] = useState("");
  const [roomName, setRoomName] = useState("");
  const [roomLabel, setRoomLabel] = useState("");

  const [bldQ, setBldQ] = useState("");
  const [depQ, setDepQ] = useState("");
  const [roomQ, setRoomQ] = useState("");

  const [editBuilding, setEditBuilding] = useState(null);
  const [editDep, setEditDep] = useState(null);
  const [editRoom, setEditRoom] = useState(null);

  // KEY FIX: use /infra/* routes — they return { data: [] } which api.js unwraps correctly
  // /admin/* routes return plain arrays WITHOUT { data } wrapper, causing undefined
  async function load() {
    setLoading(true);
    try {
      const [blds, deps, rms] = await Promise.all([
        apiGet("/infra/buildings"),
        apiGet("/infra/departments"),
        apiGet("/infra/rooms"),
      ]);
      const safeB = Array.isArray(blds) ? blds : [];
      const safeD = Array.isArray(deps) ? deps : [];
      const safeR = Array.isArray(rms) ? rms : [];
      setBuildings(safeB);
      setDepartments(safeD);
      setRooms(safeR);
      if (!depBuildingId && safeB.length) setDepBuildingId(String(safeB[0].id));
      if (!roomBuildingId && safeB.length) setRoomBuildingId(String(safeB[0].id));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []); // eslint-disable-line

  const buildingMap = useMemo(() => {
    const m = new Map();
    for (const b of buildings) m.set(String(b.id), b.name);
    return m;
  }, [buildings]);

  async function createBuilding() {
    if (!bldName.trim()) return;
    setBusy(true);
    try {
      await apiPost("/admin/buildings", { name: bldName.trim(), address: bldAddress.trim() || null });
      setBldName(""); setBldAddress("");
      await load();
    } catch (e) { alert(e.message); } finally { setBusy(false); }
  }

  async function createDepartment() {
    if (!depName.trim() || !depBuildingId) return;
    setBusy(true);
    try {
      await apiPost("/admin/departments", { buildingId: depBuildingId, name: depName.trim(), hodName: depHod.trim() || null });
      setDepName(""); setDepHod("");
      await load();
    } catch (e) { alert(e.message); } finally { setBusy(false); }
  }

  async function createRoom() {
    if (!roomName.trim() || !roomBuildingId) return;
    setBusy(true);
    try {
      await apiPost("/admin/rooms", { buildingId: roomBuildingId, name: roomName.trim(), label: roomLabel.trim() || null });
      setRoomName(""); setRoomLabel("");
      await load();
    } catch (e) { alert(e.message); } finally { setBusy(false); }
  }

  async function saveBuilding() {
    if (!editBuilding) return;
    setBusy(true);
    try {
      await apiPatch(`/admin/buildings/${editBuilding.id}`, { name: editBuilding.name, address: editBuilding.address || null });
      setEditBuilding(null); await load();
    } catch (e) { alert(e.message); } finally { setBusy(false); }
  }

  async function saveDepartment() {
    if (!editDep) return;
    setBusy(true);
    try {
      await apiPatch(`/admin/departments/${editDep.id}`, { name: editDep.name, hodName: editDep.hodName || null, buildingId: editDep.buildingId });
      setEditDep(null); await load();
    } catch (e) { alert(e.message); } finally { setBusy(false); }
  }

  async function saveRoom() {
    if (!editRoom) return;
    setBusy(true);
    try {
      await apiPatch(`/admin/rooms/${editRoom.id}`, { name: editRoom.name, label: editRoom.label || null, buildingId: editRoom.buildingId || null });
      setEditRoom(null); await load();
    } catch (e) { alert(e.message); } finally { setBusy(false); }
  }

  const filteredBlds = buildings.filter((b) =>
    `${b.name} ${b.address || ""}`.toLowerCase().includes(bldQ.toLowerCase())
  );
  const filteredDeps = departments.filter((d) =>
    `${d.name} ${d.hodName || ""} ${buildingMap.get(String(d.buildingId)) || ""}`.toLowerCase().includes(depQ.toLowerCase())
  );
  const filteredRooms = rooms.filter((r) =>
    `${r.name} ${r.label || ""} ${buildingMap.get(String(r.buildingId)) || ""}`.toLowerCase().includes(roomQ.toLowerCase())
  );

  return (
    <AppShell title="Infrastructure">
      <div className="grid grid-cols-1 gap-6">

        {/* BUILDINGS */}
        <Card title="Buildings" description="Top-level campus buildings"
          right={<Button onClick={createBuilding} disabled={busy || !bldName.trim()}>Add Building</Button>}
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3 mb-4">
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">Name *</div>
              <Input value={bldName} onChange={(e) => setBldName(e.target.value)} placeholder="e.g., Block A" />
            </div>
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">Address / Notes</div>
              <Input value={bldAddress} onChange={(e) => setBldAddress(e.target.value)} placeholder="e.g., North Campus" />
            </div>
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">Search</div>
              <Input value={bldQ} onChange={(e) => setBldQ(e.target.value)} placeholder="Search buildings…" />
            </div>
          </div>
          <Table
            columns={[
              { key: "name", header: "Building Name" },
              { key: "address", header: "Address / Notes", render: (r) => r.address || "—" },
              { key: "actions", header: "", render: (r) => (
                <Button variant="secondary" onClick={() => setEditBuilding({ id: r.id, name: r.name, address: r.address || "" })}>Edit</Button>
              )}
            ]}
            rows={filteredBlds}
            emptyText={loading ? "Loading…" : "No buildings yet. Add one above."}
          />
        </Card>

        {/* DEPARTMENTS */}
        <Card title="Departments" description="Departments belong to a Building"
          right={<Button onClick={createDepartment} disabled={busy || !depName.trim() || !depBuildingId}>Add Department</Button>}
        >
          {buildings.length === 0 && !loading && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800 mb-3">
              Create a building first before adding departments.
            </div>
          )}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4 mb-4">
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">Building *</div>
              <select className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                value={depBuildingId} onChange={(e) => setDepBuildingId(e.target.value)}>
                <option value="">— select —</option>
                {buildings.map((b) => <option key={b.id} value={String(b.id)}>{b.name}</option>)}
              </select>
            </div>
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">Department Name *</div>
              <Input value={depName} onChange={(e) => setDepName(e.target.value)} placeholder="e.g., Computer Science" />
            </div>
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">HOD Name</div>
              <Input value={depHod} onChange={(e) => setDepHod(e.target.value)} placeholder="e.g., Prof. Marcus" />
            </div>
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">Search</div>
              <Input value={depQ} onChange={(e) => setDepQ(e.target.value)} placeholder="Search departments…" />
            </div>
          </div>
          <Table
            columns={[
              { key: "name", header: "Department" },
              { key: "building", header: "Building", render: (r) => buildingMap.get(String(r.buildingId)) || r.building?.name || "—" },
              { key: "hodName", header: "HOD", render: (r) => r.hodName || "—" },
              { key: "actions", header: "", render: (r) => (
                <Button variant="secondary" onClick={() => setEditDep({ id: r.id, name: r.name, hodName: r.hodName || "", buildingId: String(r.buildingId) })}>Edit</Button>
              )}
            ]}
            rows={filteredDeps}
            emptyText={loading ? "Loading…" : "No departments yet."}
          />
        </Card>

        {/* ROOMS */}
        <Card title="Rooms" description="Classrooms, labs, and other spaces"
          right={<Button onClick={createRoom} disabled={busy || !roomName.trim() || !roomBuildingId}>Add Room</Button>}
        >
          {buildings.length === 0 && !loading && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800 mb-3">
              Create a building first before adding rooms.
            </div>
          )}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4 mb-4">
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">Building *</div>
              <select className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                value={roomBuildingId} onChange={(e) => setRoomBuildingId(e.target.value)}>
                <option value="">— select —</option>
                {buildings.map((b) => <option key={b.id} value={String(b.id)}>{b.name}</option>)}
              </select>
            </div>
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">Room No. *</div>
              <Input value={roomName} onChange={(e) => setRoomName(e.target.value)} placeholder="e.g., 203" />
            </div>
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">Label</div>
              <Input value={roomLabel} onChange={(e) => setRoomLabel(e.target.value)} placeholder="e.g., CS Lab 1" />
            </div>
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">Search</div>
              <Input value={roomQ} onChange={(e) => setRoomQ(e.target.value)} placeholder="Search rooms…" />
            </div>
          </div>
          <Table
            columns={[
              { key: "name", header: "Room No." },
              { key: "label", header: "Label", render: (r) => r.label || "—" },
              { key: "building", header: "Building", render: (r) => buildingMap.get(String(r.buildingId)) || r.building?.name || "—" },
              { key: "actions", header: "", render: (r) => (
                <Button variant="secondary" onClick={() => setEditRoom({ id: r.id, name: r.name, label: r.label || "", buildingId: String(r.buildingId || "") })}>Edit</Button>
              )}
            ]}
            rows={filteredRooms}
            emptyText={loading ? "Loading…" : "No rooms yet."}
          />
        </Card>

      </div>

      {/* EDIT MODALS */}
      {editBuilding && (
        <Modal title="Edit Building" onClose={() => setEditBuilding(null)}>
          <div className="grid gap-3">
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">Name</div>
              <Input value={editBuilding.name} onChange={(e) => setEditBuilding({ ...editBuilding, name: e.target.value })} />
            </div>
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">Address / Notes</div>
              <Input value={editBuilding.address} onChange={(e) => setEditBuilding({ ...editBuilding, address: e.target.value })} />
            </div>
            <div className="flex gap-2 justify-end mt-1">
              <Button variant="secondary" onClick={() => setEditBuilding(null)}>Cancel</Button>
              <Button onClick={saveBuilding} disabled={busy || !editBuilding.name.trim()}>Save</Button>
            </div>
          </div>
        </Modal>
      )}

      {editDep && (
        <Modal title="Edit Department" onClose={() => setEditDep(null)}>
          <div className="grid gap-3">
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">Building</div>
              <select className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                value={editDep.buildingId} onChange={(e) => setEditDep({ ...editDep, buildingId: e.target.value })}>
                {buildings.map((b) => <option key={b.id} value={String(b.id)}>{b.name}</option>)}
              </select>
            </div>
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">Department Name</div>
              <Input value={editDep.name} onChange={(e) => setEditDep({ ...editDep, name: e.target.value })} />
            </div>
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">HOD Name</div>
              <Input value={editDep.hodName} onChange={(e) => setEditDep({ ...editDep, hodName: e.target.value })} placeholder="Optional" />
            </div>
            <div className="flex gap-2 justify-end mt-1">
              <Button variant="secondary" onClick={() => setEditDep(null)}>Cancel</Button>
              <Button onClick={saveDepartment} disabled={busy || !editDep.name.trim()}>Save</Button>
            </div>
          </div>
        </Modal>
      )}

      {editRoom && (
        <Modal title="Edit Room" onClose={() => setEditRoom(null)}>
          <div className="grid gap-3">
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">Building</div>
              <select className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                value={editRoom.buildingId} onChange={(e) => setEditRoom({ ...editRoom, buildingId: e.target.value })}>
                <option value="">— No building —</option>
                {buildings.map((b) => <option key={b.id} value={String(b.id)}>{b.name}</option>)}
              </select>
            </div>
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">Room No.</div>
              <Input value={editRoom.name} onChange={(e) => setEditRoom({ ...editRoom, name: e.target.value })} />
            </div>
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-600">Label</div>
              <Input value={editRoom.label} onChange={(e) => setEditRoom({ ...editRoom, label: e.target.value })} placeholder="Optional" />
            </div>
            <div className="flex gap-2 justify-end mt-1">
              <Button variant="secondary" onClick={() => setEditRoom(null)}>Cancel</Button>
              <Button onClick={saveRoom} disabled={busy || !editRoom.name.trim()}>Save</Button>
            </div>
          </div>
        </Modal>
      )}
    </AppShell>
  );
}