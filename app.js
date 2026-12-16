import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// Replace placeholder values with your actual web app config from Firebase Console
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "itu-lms-d354e.firebaseapp.com",
  projectId: "itu-lms-d354e",
  storageBucket: "itu-lms-d354e.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// --- DOM Elements ---
const navButtons = document.querySelectorAll(".nav-btn");
const views = document.querySelectorAll(".view");

const authForm = document.getElementById("authForm");
const authStatus = document.getElementById("authStatus");
const userBadge = document.getElementById("userBadge");
const courseCountEl = document.getElementById("courseCount");
const assignmentCountEl = document.getElementById("assignmentCount");
const courseListEl = document.getElementById("courseList");
const assignmentListEl = document.getElementById("assignmentList");
const addCourseForm = document.getElementById("addCourseForm");

// --- Navigation View Switching ---
function showView(viewName) {
  views.forEach((view) => {
    view.classList.toggle("hidden", view.id !== `${viewName}-view`);
  });

  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetView = btn.dataset.view;
    if (targetView) {
      showView(targetView);
    }
  });
});

// --- Firestore Load & Render ---
async function loadUserData(user) {
  if (!user) {
    if (userBadge) userBadge.textContent = "Guest Mode";
    if (courseListEl) courseListEl.innerHTML = "";
    if (assignmentListEl) assignmentListEl.innerHTML = "";
    return;
  }

  if (userBadge) userBadge.textContent = user.email;

  try {
    const coursesSnap = await getDocs(
      query(collection(db, "courses"), where("uid", "==", user.uid))
    );

    if (courseListEl) {
      courseListEl.innerHTML = "";
      coursesSnap.forEach((docSnap) => {
        const data = docSnap.data();
        const card = document.createElement("div");
        card.className = "card";

        const codeEl = document.createElement("h3");
        codeEl.textContent = data.code || "";

        const titleEl = document.createElement("p");
        titleEl.textContent = data.title || "";

        card.append(codeEl, titleEl);
        courseListEl.appendChild(card);
      });
      
