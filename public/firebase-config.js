// IrfanTalk – Firebase setting (ek hi baar bharni hai)
// Ye file GitHub mein  public/firebase-config.js  par rakho (index.html ke paas).
// Ye values Firebase Console → Project settings (⚙) → General → "Your apps" → Web app → "Config" se copy karo.
// (Ye web setting secret nahi hoti – har website ise browser ko bhejti hai. Asli suraksha Firebase rules karte hain.)
window.firebaseConfig = {
  apiKey: "YAHAN_APNI_API_KEY",
  authDomain: "irfantalk.firebaseapp.com",
  databaseURL: "https://irfantalk-default-rtdb.firebaseio.com",
  projectId: "irfantalk",
  storageBucket: "irfantalk.appspot.com",
  messagingSenderId: "YAHAN_SENDER_ID",
  appId: "YAHAN_APP_ID"
};
