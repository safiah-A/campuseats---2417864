import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  writeBatch,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase.js";

export const STATUSES = ["Received", "Preparing", "Ready", "Collected"];

export async function placeOrders(user, cart, { pickupTime, notes = "" }) {
  const byVendor = new Map();
  for (const line of cart) {
    const vid = line.item.vendorId;
    if (!byVendor.has(vid)) byVendor.set(vid, []);
    byVendor.get(vid).push(line);
  }

  const batch = writeBatch(db);
  for (const [vendorId, lines] of byVendor.entries()) {
    const ref = doc(collection(db, "orders"));
    const total = lines.reduce(
      (sum, l) => sum + Number(l.item.price) * l.qty,
      0,
    );
    batch.set(ref, {
      studentUid: user.uid,
      studentName: user.displayName || user.email,
      vendorId,
      vendorName: lines[0].item.vendorName,
      vendorOwnerUid: lines[0].item.vendorOwnerUid ?? null,
      items: lines.map((l) => ({
        id: l.item.id,
        name: l.item.name,
        price: Number(l.item.price),
        qty: l.qty,
      })),
      total,
      pickupTime,
      notes,
      status: "Received",
      createdAt: serverTimestamp(),
    });
  }
  await batch.commit();
}

export function subscribeToMyOrders(uid, onData, onError) {
  const q = query(collection(db, "orders"), where("studentUid", "==", uid));
  return onSnapshot(
    q,
    (s) => {
      const rows = s.docs.map((d) => ({ id: d.id, ...d.data() }));
      rows.sort(
        (a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0),
      );
      onData(rows);
    },
    onError,
  );
}

export function subscribeToVendorOrders(ownerUid, onData, onError) {
  const q = query(
    collection(db, "orders"),
    where("vendorOwnerUid", "==", ownerUid),
  );
  return onSnapshot(
    q,
    (s) => onData(s.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  );
}

export const updateOrderStatus = (orderId, status) =>
  updateDoc(doc(db, "orders", orderId), { status });

export const changePickupTime = (orderId, pickupTime) =>
  updateDoc(doc(db, "orders", orderId), { pickupTime });

export const cancelOrder = (orderId) => deleteDoc(doc(db, "orders", orderId));
