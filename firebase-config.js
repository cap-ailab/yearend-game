/**
 * =====================================================================
 *  Firebase 即時連線設定檔（host.html 與 player.html 共用）
 * =====================================================================
 *  請依照 SETUP_GUIDE.md 步驟，將 Firebase Console 產生的設定貼入下方。
 *  若尚未設定（保持 YOUR_... 預設值），player.html 會自動以「單機試玩模式」運作。
 */
window.SQUID_FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// 預設房間代碼（網址未帶 ?room= 時使用，可改成今年尾牙代號）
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
