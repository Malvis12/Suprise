# 🚀 Quick Start Guide

## 5-Minute Setup

### 1️⃣ Create Firebase Project

- Go to https://console.firebase.google.com
- Click "Create a new project"
- Name it and create it

### 2️⃣ Set Up Firestore

- Click "Build" → "Firestore Database"
- Click "Create database"
- Select "Production mode" and your region
- Click "Create"

### 3️⃣ Update Security Rules

- Go to "Rules" tab in Firestore
- Paste this:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /birthday_letters/{document=**} {
      allow read, write;
    }
  }
}
```

- Click "Publish"

### 4️⃣ Get Firebase Config

- Click gear icon → "Project Settings"
- Scroll to "Your apps" → Click "</>" (Web)
- Copy the config object

### 5️⃣ Update config.js

- Open `config.js` in this folder
- Paste your config values
- Save file

### 6️⃣ Open in Browser

- Double-click `index.html` to open in browser
- Or run local server:
  ```
  python -m http.server 8000
  ```
  Then visit `http://localhost:8000`

### 7️⃣ Test It!

- Fill out the form
- Click "Submit Letter"
- Watch the animation! 🎉
- Check Firebase Console to see the saved letter

---

## Your Firebase Config Should Look Like This:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyDxxxxxxxxxxxxxxxxxxxxx",
  authDomain: "your-project-123.firebaseapp.com",
  projectId: "your-project-123",
  storageBucket: "your-project-123.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890abcd",
};
```

---

## Files You Have:

- ✅ `index.html` - Website structure (done!)
- ✅ `styles.css` - Beautiful styling (done!)
- ✅ `script.js` - Form logic & animations (done!)
- ⚠️ `config.js` - **YOU NEED TO EDIT THIS** with your Firebase credentials
- ✅ `README.md` - Full documentation
- ✅ `QUICKSTART.md` - This file

---

## Verify It's Working:

1. After filling and submitting a form...
2. Open Firebase Console
3. Go to Firestore Database
4. Click on `birthday_letters` collection
5. You should see your entry with name, letter, and timestamp!

---

## Need Help?

- Browser console errors: Press F12 → Console tab
- No animation: Check browser compatibility
- Letters not saving: Check `config.js` is updated correctly
- Read full `README.md` for detailed troubleshooting

---

**Good luck! 💙**
