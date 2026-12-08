# OMKAR FITNESS

> **Luxury One-to-One Personal Fitness Training at Clients' Homes in Mumbai**

A complete, production-ready React + Vite + Firebase + Cloudinary full-stack web application featuring a **Premium White + Champagne Gold + Subtle Olive-Green** public website and a completely separate, secure **Admin Dashboard**.

---

## ✨ Key Features

### Public Website (7 Main Sections)
1. **Home (`/`)**: Full-bleed responsive autoplay/muted/looping Hero background video with warm ivory readability overlay, trainer portrait, Mumbai location, Book a Session & WhatsApp CTAs, Services preview, Home training benefits, Client transformations & Athlete achievements preview, Gallery preview, Testimonials preview, and Final CTA.
2. **About (`/about`)**: Trainer introduction, portrait, editable Experience & Qualifications placeholders (no invented credentials), training philosophy, personal approach, and Why Choose Omkar Fitness.
3. **Services (`/services`)**: 6 core training services (*Strength Training*, *Weight Management*, *General Fitness*, *Sports Performance*, *Mobility & Flexibility*, *Women's Fitness*) with Learn More detail modals and direct booking links. Dynamically synced with Firestore.
4. **Results (`/results`)**: Admin-managed Client Transformations (Before/After) and Athlete Achievements / Sports Medals. Displays strictly real admin-uploaded results.
5. **Gallery (`/gallery`)**: Dynamic Firebase-powered photo & video gallery with **All / Photos / Videos** filters, play button & duration badges, full-screen image lightbox viewer, and video modal player.
6. **Testimonials (`/testimonials`)**: Admin-managed client reviews with profile photos, star ratings, location, and feedback.
7. **Contact (`/contact`)**: Live Contact Information (WhatsApp, Phone, Email, Mumbai Location) + Validated Enquiry Form saving directly to Firestore `enquiries` with duplicate-submission protection and WhatsApp follow-up.

### Secure Admin Dashboard (`/admin/login` & `/admin/dashboard`)
- **Firebase Authentication** (no public admin registration).
- **Dashboard Overview**: Total Enquiries, New Enquiries, Read Enquiries, Total Gallery Items, Total Testimonials, and Recent Enquiries.
- **Enquiry Management**: Search, Read/Unread & Status filters (`New`, `Contacted`, `In Progress`, `Converted`, `Rejected`), opening an enquiry automatically records `viewedAt` and marks it **Read** with a visible Read badge, plus internal follow-up notes & WhatsApp reply button.
- **Services Management**: Add, edit, upload images (Cloudinary), enable/disable services, or import the default 6 services into Firestore.
- **Results Management**: Upload Before/After transformation photos and Athlete Achievement photos via Cloudinary, edit, publish/unpublish, delete.
- **Gallery Management**: Upload photos & videos directly to Cloudinary with live progress bar and automatic video duration detection.
- **Testimonials Management**: Add/edit/delete reviews, upload client photos, set 1–5 star ratings, publish/unpublish toggle.
- **Website Settings**: Update Phone, WhatsApp, Email, Instagram, YouTube, Location, Hero background video, Hero heading & tagline, Trainer portrait, and About page placeholders.

---

## 🗂️ Project Structure

```text
OMKAR-FITNESS/
├── public/
│   ├── favicon.svg
│   └── images/                  # Generated sunlit ivory & champagne fitness photography
├── src/
│   ├── admin/                   # AdminLogin, AdminDashboard, ManageEnquiries, ManageServices,
│   │                            # ManageResults, ManageGallery, ManageTestimonials, AdminSettings
│   ├── components/
│   │   ├── auth/                # ProtectedRoute
│   │   ├── common/              # Navbar, Footer, Button, Badge, Card, Modal, Loader, MediaUploader
│   │   ├── gallery/             # MediaLightbox (image viewer + video player)
│   │   └── layout/              # PublicLayout, AdminLayout
│   ├── context/                 # AuthContext, SettingsContext, ToastContext
│   ├── firebase/                # firebaseConfig, authService, firestoreService
│   ├── hooks/                   # useSiteSettings, useToast, useAsyncData
│   ├── pages/                   # Home, About, Services, Results, Gallery, Testimonials, Contact, NotFound
│   ├── routes/                  # AppRoutes
│   ├── services/                # cloudinaryService, enquiryService, servicesService,
│   │                            # resultsService, galleryService, testimonialsService, settingsService
│   ├── styles/                  # variables.css, global.css, navbar.css, footer.css, admin.css, public.css
│   └── utils/                   # constants.js, formatters.js, validators.js, whatsapp.js
├── firestore.rules              # Production Firestore Security Rules
├── firebase.json                # Firebase CLI rules config
├── vercel.json                  # SPA routing configuration for Vercel
└── .env.example                 # Environment variable template
```

---

## 🔧 Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your credentials:
```bash
cp .env.example .env
```

Required variables:
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_CLOUDINARY_CLOUD_NAME`
- `VITE_CLOUDINARY_UPLOAD_PRESET` (Create an **Unsigned** upload preset in Cloudinary Dashboard → Settings → Upload; allow both images and videos)
- `VITE_ADMIN_EMAILS` (e.g. `admin@omkarfitness.com`)

### 3. Firebase Console Setup
1. Enable **Authentication → Email/Password** and manually create your Admin user account (disable self-registration).
2. Create a **Cloud Firestore** database.
3. Deploy `firestore.rules` (`firebase deploy --only firestore:rules` or paste into Firebase Console → Firestore → Rules).
4. Grant Admin authorization in Firestore by creating a document at `admins/{YOUR_ADMIN_UID}` with field `active: true` (matching your Firebase Auth user's UID).

### 4. Run Locally & Build
```bash
npm run dev
npm run build
```

### 5. Deploy to Vercel
Push to GitHub and import the repository in Vercel. Add all `VITE_*` environment variables in **Vercel Project Settings → Environment Variables**. `vercel.json` is already configured for client-side routing.
