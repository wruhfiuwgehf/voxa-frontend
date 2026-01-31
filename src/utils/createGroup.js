import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";

export async function createGroup(name, currentUser, memberUids) {
  return await addDoc(collection(db, "groups"), {
    name,
    owner: currentUser.uid,
    members: [currentUser.uid, ...memberUids],
    createdAt: serverTimestamp()
  });
}
