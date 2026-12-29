/**
 * =====================================================================
 *  Firebase 即時連線設定檔（host.html 與 player.html 共用）
 * =====================================================================
 */
window.SQUID_FIREBASE_CONFIG = {
  apiKey: "AIzaSyA6_m0Wv6u1-DTe4Jtw37Qe-HSGZowQQck",
  authDomain: "yearend-game.firebaseapp.com",
  databaseURL: "https://yearend-game-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "yearend-game",
  storageBucket: "yearend-game.firebasestorage.app",
  messagingSenderId: "261535612129",
  appId: "1:261535612129:web:7d0de6c5de92e6de1e0ba0"
};

// 預設房間代碼（網址未帶 ?room= 時使用）
window.SQUID_DEFAULT_ROOM = "VIP2026";

window.isSquidFirebaseConfigured = function () {
  const c = window.SQUID_FIREBASE_CONFIG;
  return Boolean(
    c &&
    c.databaseURL &&
    !String(c.databaseURL).includes("YOUR_PROJECT_ID") &&
    c.apiKey &&
    !String(c.apiKey).includes("YOUR_API_KEY")
  );
};
