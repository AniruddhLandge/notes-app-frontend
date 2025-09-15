import API from "./api.js";

// ✅ Fetch all notes
export const fetchNotes = async () => {
  try {
    const res = await API.get("/notes");
    return res.data;
  } catch (err) {
    console.error("Fetch notes error:", err.response?.data || err.message);
    throw err.response?.data || { message: "Failed to fetch notes" };
  }
};

// ✅ Add a new note
export const addNote = async (note) => {
  try {
    const res = await API.post("/notes", note);
    return res.data;
  } catch (err) {
    console.error("Add note error:", err.response?.data || err.message);
    throw err.response?.data || { message: "Failed to add note" };
  }
};

// ✅ Delete a note
export const deleteNote = async (id) => {
  try {
    const res = await API.delete(`/notes/${id}`);
    return res.data;
  } catch (err) {
    console.error("Delete note error:", err.response?.data || err.message);
    throw err.response?.data || { message: "Failed to delete note" };
  }
};

// ✅ Update a note
export const updateNote = async (id, body) => {
  try {
    const res = await API.put(`/notes/${id}`, body);
    return res.data;
  } catch (err) {
    console.error("Update note error:", err.response?.data || err.message);
    throw err.response?.data || { message: "Failed to update note" };
  }
};
