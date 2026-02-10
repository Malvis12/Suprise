# Birthday Letter Submission Website

A beautiful, elegant form for collecting heartfelt birthday letters for Adesuwa. Features a stunning folding paper animation, Firebase integration, and mobile-responsive design.

## ✨ Features

- 🎨 **Elegant Design**: Minimalist aesthetic with soft blue color scheme
- 📱 **Mobile Responsive**: Works perfectly on phones, tablets, and desktops
- ✉️ **Letter Folding Animation**: Smooth 2-3 second animation showing the letter folding, transforming into an envelope, and flying away off-screen
- 🔥 **Firebase Integration**: All letters are securely stored in Firestore with timestamp
- ✅ **Form Validation**: Ensures both name and letter fields are properly filled
- ⚡ **Loading Indicator**: Shows loading state during submission
- 🎉 **Success Message**: Beautiful success confirmation after submission
- 🛡️ **Error Handling**: Graceful error messages if submission fails

## 📋 Form Fields

- **Your Name** (required text input)
- **Your Letter** (required textarea - minimum 10 characters)
- **Submit Button** (styled with gradient blue theme)

## 🚀 Setup Instructions

### Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create a new project"
3. Enter project name: "Adesuwa Birthday Letters" (or your choice)
4. Accept the terms and click "Create project"
5. Wait for the project to be created

### Step 2: Set Up Firestore Database

1. In Firebase Console, click on your project
2. Go to "Build" → "Firestore Database"
3. Click "Create database"
4. Select "Start in production mode"
5. Choose a region closest to you (or `us-central1`)
6. Click "Create"

### Step 3: Configure Security Rules for Firestore

1. In Firestore, go to the "Rules" tab
2. Replace the existing rules with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow anyone to read and write to the birthday_letters collection
    // In production, you might want to restrict this further
    match /birthday_letters/{document=**} {
      allow read, write;
    }
  }
}
```

3. Click "Publish"

### Step 4: Get Your Firebase Configuration

1. In Firebase Console, go to "Project Settings" (gear icon)
2. Scroll down to "Your apps" section
3. If you don't see a web app, click "</> Web" to add one
4. Register the app with a nickname like "Birthday Letters Website"
5. Copy the Firebase config object that appears
6. It will look like:

```javascript
{
  apiKey: "AIza...",
  authDomain: "project.firebaseapp.com",
  projectId: "project-id",
  storageBucket: "project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
}
```

### Step 5: Update config.js

1. Open the `config.js` file in this project
2. Replace the placeholder values with your Firebase configuration from Step 4
3. Save the file

Example:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyBx...",
  authDomain: "adesuwa-birthday.firebaseapp.com",
  projectId: "adesuwa-birthday-2026",
  storageBucket: "adesuwa-birthday-2026.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456",
};
```

## 📂 File Structure

```
Adesuwa/
├── index.html          # Main HTML file
├── styles.css          # All styling and animations
├── script.js           # Form logic and animations
├── config.js           # Firebase configuration (UPDATE THIS!)
└── README.md           # This file
```

## 🌐 How to Run

### Option 1: Simple Local File Opening

1. Open `index.html` in your web browser by double-clicking it
2. The form should load and work locally
3. **Note**: Firestore data will only save if Firebase is properly configured

### Option 2: Using a Local Server (Recommended)

**Using Python (if installed):**

```bash
# Navigate to the Adesuwa folder
cd "c:\Users\HomePC\Desktop\Adesuwa"

# Python 3.x
python -m http.server 8000

# Or Python 2.x
python -m SimpleHTTPServer 8000
```

Then open `http://localhost:8000` in your browser.

**Using Node.js with http-server:**

```bash
# Install http-server globally (one time)
npm install -g http-server

# Navigate to the Adesuwa folder
cd "c:\Users\HomePC\Desktop\Adesuwa"

# Start the server
http-server
```

### Option 3: Deploy to Free Hosting

**Firebase Hosting (Recommended - integrates perfectly!):**

1. Install Firebase CLI: `npm install -g firebase-tools`
2. Run `firebase login`
3. Run `firebase init` and select "Hosting"
4. Run `firebase deploy`
5. Your site will be live at a `.web.app` URL

**Other free options:**

- Netlify (drag & drop deploy)
- Vercel (git-connected)
- GitHub Pages (static hosting)
- Replit (instant online IDE)

## 🎨 Color Scheme

- **Primary Blue**: `#4872d1` (main buttons and accents)
- **Light Blue**: `#6b94ed` (gradient and highlights)
- **Light Blue Background**: `#e8eef9` (form inputs)
- **Softest Blue**: `#f0f4fa` (page background)
- **Dark Blue**: `#2c5aa0` (hover states)

## 📊 Firestore Collection Structure

Letters are stored in the `birthday_letters` collection with the following structure:

```json
{
  "name": "String - Person's name",
  "letter": "String - The birthday letter content",
  "timestamp": "Timestamp - When the letter was submitted"
}
```

## 🎬 Animation Details

The submission animation consists of three phases:

1. **Folding Phase** (0-0.8s): The paper letter folds up using rotateX transformation
2. **Transformation Phase** (0.8s): The paper morphs into envelope shape
3. **Flight Phase** (0.8-2.5s): The envelope flies away with arc motion using cubic-bezier easing

The animation uses CSS keyframes for smooth performance and includes:

- Upward and rightward trajectory
- Rotation for natural movement
- Scale reduction for perspective
- Opacity fade for elegant disappearance

## 🔒 Security Notes

- The current Firestore rules allow public read/write access
- For production, consider:
  - Enabling authentication
  - Using stricter validation rules
  - Rate limiting submissions
  - Sanitizing content server-side

## 🐛 Troubleshooting

**Letters not saving?**

1. Check browser console (F12 → Console tab) for errors
2. Verify `config.js` has correct Firebase credentials
3. Make sure Firestore and Security Rules are published
4. Check Firestore quota hasn't been exceeded

**Animations not playing?**

1. Check browser compatibility (modern browsers recommended)
2. Try disabling browser extensions
3. Check for JavaScript errors in console

**Firebase initialization error?**

1. Verify Firebase CDN links in `index.html` are accessible
2. Check firebaseConfig values in `config.js`
3. Ensure no mixed content issues (http vs https)

## 📱 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Customization

### Change the Color Scheme

Update the CSS variables in `styles.css`:

```css
:root {
  --primary-blue: #your-color;
  --light-blue: #your-color;
  /* ... other variables ... */
}
```

### Change the Header Text

Edit the `h1` text in `index.html`:

```html
<h1 class="title">Your Custom Text 💙</h1>
```

### Change Success Message

Edit the success message in `index.html`:

```html
<p>Your custom success message! 🎉</p>
```

## 🎯 Next Steps

1. Update `config.js` with your Firebase credentials
2. Test the form by submitting a letter
3. Check Firebase Console → Firestore to verify data is saved
4. Deploy to your chosen hosting platform
5. Share the URL with friends and family!

---

**Created with 💙 for Adesuwa's Birthday**
