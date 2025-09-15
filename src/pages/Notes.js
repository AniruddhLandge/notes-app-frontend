// frontend/src/pages/Notes.js
import React, { useEffect, useState } from "react";
import { fetchNotes, addNote, deleteNote, updateNote } from "../noteService.js";
import API from "../api.js";
import "../styles.css"; // ✅ import the CSS file we created

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tenantInfo, setTenantInfo] = useState(null);

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("member");

  const role = localStorage.getItem("role");
  const tenant = localStorage.getItem("tenant"); // tenant slug

  useEffect(() => {
    if (!tenant) {
      alert("No tenant found in localStorage!");
      return;
    }
    loadNotes();
    loadTenant();
    // eslint-disable-next-line
  }, []);

  const loadTenant = async () => {
    try {
      const res = await API.get(`/tenants/${tenant}`);
      setTenantInfo(res.data);
    } catch (err) {
      console.error("Tenant fetch error:", err);
      alert("Failed to fetch tenant: " + (err.response?.data?.message || err.message));
    }
  };

  const loadNotes = async () => {
    try {
      const data = await fetchNotes();
      setNotes(data);
    } catch (err) {
      console.error("Notes fetch error:", err);
      alert("Failed to load notes: " + (err.response?.data?.message || err.message));
    }
  };

  const handleAdd = async () => {
    try {
      const newOne = await addNote({ title, content });
      setNotes((prev) => [newOne, ...prev]);
      setTitle("");
      setContent("");
      loadTenant();
    } catch (err) {
      console.error("Add note error:", err);
      alert("Failed to add note: " + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (err) {
      console.error("Delete note error:", err);
      alert("Delete failed: " + (err.response?.data?.message || err.message));
    }
  };

  const handleUpdate = async (id) => {
    try {
      const updated = await updateNote(id, { title: editTitle, content: editContent });
      setNotes((prev) => prev.map((n) => (n._id === id ? updated : n)));
      setEditingId(null);
    } catch (err) {
      console.error("Update note error:", err);
      alert("Update failed: " + (err.response?.data?.message || err.message));
    }
  };

  const handleUpgrade = async () => {
    try {
      await API.post(`/tenants/${tenant}/upgrade`);
      alert("Upgraded to Pro");
      loadTenant();
    } catch (err) {
      console.error("Upgrade error:", err);
      alert("Upgrade failed: " + (err.response?.data?.message || err.message));
    }
  };

  const handleInvite = async () => {
    try {
      await API.post(`/tenants/${tenant}/users`, { email: inviteEmail, role: inviteRole });
      alert("User invited successfully");
      setInviteEmail("");
      setInviteRole("member");
    } catch (err) {
      console.error("Invite user error:", err);
      alert("Invite failed: " + (err.response?.data?.message || err.message));
    }
  };

  const noteCount = notes.length;
  const showUpgrade = tenantInfo && tenantInfo.plan === "free" && noteCount >= 3 && role === "admin";

  return (
    <div className="container">
      <h2 className="title">Notes (tenant: {tenant})</h2>
      <div className="info">Plan: {tenantInfo ? tenantInfo.plan : "loading..."}</div>
      <div className="info">Count: {noteCount}</div>

      {showUpgrade && (
        <div className="upgrade-section">
          <button className="btn-primary" onClick={handleUpgrade}>Upgrade to Pro</button>
        </div>
      )}

      {/* Admin-only Invite User */}
      {role === "admin" && (
        <div className="invite-card">
          <h3>Invite User</h3>
          <div className="form-inline">
            <input
              className="input-field"
              placeholder="User email"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
            />
            <select className="input-field" value={inviteRole} onChange={(e) => setInviteRole(e.target.value)}>
              <option value="member">Member</option>
              <option value="admin">Admin</option>
            </select>
            <button className="btn-primary" onClick={handleInvite}>Invite</button>
          </div>
        </div>
      )}

      {/* Add note */}
      <div className="note-form">
        <input className="input-field" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input className="input-field" placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} />
        <button className="btn-primary" onClick={handleAdd}>Add Note</button>
      </div>

      {/* Notes list */}
      <ul>
        {notes.map((n) => (
          <li key={n._id} className="note-card fade-in">
            {editingId === n._id ? (
              <>
                <input className="input-field" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
                <input className="input-field" value={editContent} onChange={(e) => setEditContent(e.target.value)} />
                <button className="btn-primary" onClick={() => handleUpdate(n._id)}>Save</button>
                <button className="btn-secondary" onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <b>{n.title}</b>: {n.content}
                <div className="note-actions">
                  <button className="btn-secondary" onClick={() => { setEditingId(n._id); setEditTitle(n.title); setEditContent(n.content); }}>Edit</button>
                  <button className="btn-danger" onClick={() => handleDelete(n._id)}>Delete</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
