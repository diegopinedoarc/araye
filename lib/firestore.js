import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

// ─── EVENTS ──────────────────────────────────────────────────
export async function getEvents() {
  const q = query(collection(db, "events"), orderBy("date", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function createEvent(data) {
  const ref = await addDoc(collection(db, "events"), {
    ...data,
    assignments: {},
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateEvent(id, data) {
  await updateDoc(doc(db, "events", id), data);
}

export async function deleteEvent(id) {
  await deleteDoc(doc(db, "events", id));
}

// ─── ASSIGNMENTS ─────────────────────────────────────────────
export async function assignPercToEvent(eventId, percUid, drumLine) {
  const ref = doc(db, "events", eventId);
  const snap = await getDoc(ref);
  if (!snap.exists()) return;
  const assignments = snap.data().assignments || {};
  if (drumLine) {
    assignments[percUid] = drumLine;
  } else {
    delete assignments[percUid];
  }
  await updateDoc(ref, { assignments });
}

// ─── USERS ───────────────────────────────────────────────────
export async function getPercusionistas() {
  const q = query(
    collection(db, "users"),
    where("role", "==", "percusionista")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ uid: d.id, ...d.data() }));
}

export async function getAllUsers() {
  const snap = await getDocs(collection(db, "users"));
  return snap.docs.map((d) => ({ uid: d.id, ...d.data() }));
}

export async function getUserData(uid) {
  const snap = await getDoc(doc(db, "users", uid));
  if (snap.exists()) return { uid, ...snap.data() };
  return null;
}

export async function getEventsForPerc(uid) {
  const allEvents = await getEvents();
  return allEvents.filter((e) => e.assignments && e.assignments[uid]);
}
