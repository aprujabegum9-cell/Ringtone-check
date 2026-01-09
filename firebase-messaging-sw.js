importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

// এখানে আপনার Firebase কনসোলের আসল তথ্যগুলো দিন
firebase.initializeApp({
  apiKey: "AIzaSyDsPnR7m8K1AA...", // আপনার পুরো API Key দিন
  projectId: "khida-lagsa",
  messagingSenderId: "352833727932",
  appId: "1:352833727932:web:4a..." // আপনার পুরো App ID দিন
});


const messaging = firebase.messaging();

// ব্যাকগ্রাউন্ডে নোটিফিকেশন আসলে কি হবে
messaging.onBackgroundMessage((payload) => {
    console.log('মেসেজ পাওয়া গেছে: ', payload);
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: '/firebase-logo.png'
    };
    self.registration.showNotification(notificationTitle, notificationOptions);
}); 