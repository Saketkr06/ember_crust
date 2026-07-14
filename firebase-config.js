/* ────────────────────────────────────────────────────────────────
   OPTIONAL — cross-device realtime sync via Firebase Firestore.

   Leave as null  → apps sync across tabs/windows of the SAME browser.
   Paste config   → Customer app and Restaurant app connect in realtime
                    across ANY devices (customer's phone ↔ your console).

   Setup (5 min, free Spark plan):
   1. console.firebase.google.com → Add project
   2. Build → Firestore Database → Create (test mode)
   3. Project settings → Your apps → Web app → copy the config object
   4. Paste it below, redeploy. Done.
   ──────────────────────────────────────────────────────────────── */
window.CE_FIREBASE = {
  apiKey: "AIzaSyCPUKpHevw08V-wr_3P-kbggbaDtpxdTbM",
  authDomain: "crust-7e567.firebaseapp.com",
  projectId: "crust-7e567",
  storageBucket: "crust-7e567.firebasestorage.app",
  messagingSenderId: "765094047928",
  appId: "1:765094047928:web:f195e765af65a11656044d",
  measurementId: "G-93KXMML9J1"
};
