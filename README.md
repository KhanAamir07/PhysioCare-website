
# 🏥 PhysioCare — Physiotherapy & Rehabilitation Website

<p align="center">
  <strong>A Modern, Responsive & User-Friendly Physiotherapy Website</strong>
</p>

<p align="center">
  Built with ❤️ using React.js, JavaScript, Tailwind CSS and Vite.
</p>

---

## 🌐 Project Overview

**PhysioCare** is a modern and responsive physiotherapy and rehabilitation website developed as a frontend development assignment.

The website is designed to help visitors explore physiotherapy services, understand treatment approaches, learn about the clinic, discover professional expertise, and contact the center for appointment enquiries.

It focuses on clean UI/UX design, responsive layouts, reusable React components, smooth navigation, and interactive frontend functionality.

## ✨ Key Highlights

- 🎨 Modern and professional user interface.
- 📱 Fully responsive design for desktop, tablet, and mobile.
- ⚛️ Component-based architecture using React.js.
- 🧭 Smooth page navigation with React Router DOM.
- 💬 Interactive contact form with frontend validation.
- 🏥 Dedicated Home, About Us, and Contact Us pages.
- 🎯 Reusable UI components and organized project structure.
- ✨ Hover effects and interactive visual elements.
- 🔗 Functional navigation and call-to-action links.

---

## 🛠️ Technologies Used

### 💻 Frontend Technologies
- HTML5
- CSS3
- JavaScript (ES6+)
- React.js
- React Router DOM

### 🎨 Styling & UI
- Tailwind CSS
- Custom CSS
- Lucide React Icons
- Google Fonts (Poppins & Montserrat)

### ⚙️ Development Tools
- Vite
- Node.js
- npm
- Visual Studio Code
- Git
- GitHub

---

## 📄 Website Pages & Features

### 🏠 1. Home Page (`/`)

The Home page introduces the physiotherapy center and highlights its services and patient care approach.

**Features:**
- Attractive hero section with headline and call-to-action buttons.
- Introduction to the physiotherapy center.
- Physiotherapy services and treatment overview.
- Treatment approaches and specializations.
- Why Choose PhysioCare section.
- Physiotherapist profiles.
- Patient testimonials and reviews.
- Clinic facilities and infrastructure highlights.
- Appointment enquiry call-to-action.
- Contact information and footer.

### 👨‍⚕️ 2. About Us Page (`/about`)

The About page provides information about the clinic, its vision, expertise, and patient care approach.

**Features:**
- Introduction to the physiotherapy center.
- Mission and vision.
- Experience and professional expertise.
- Physiotherapy services and specializations.
- Treatment methods and rehabilitation approaches.
- Physiotherapist profiles and qualifications.
- Why patients should choose the center.
- Facilities and patient care approach.
- Patient care journey.
- Appointment and enquiry call-to-action.

### 📞 3. Contact Us Page (`/contact`)

The Contact page allows visitors to find clinic information and submit appointment enquiries.

**Features:**
- Contact form with name, email, phone, and message fields.
- Frontend form validation.
- Appropriate validation error messages.
- Clinic address and contact information.
- Clickable phone and email links.
- Appointment enquiry option.
- Social media links.
- Embedded Google Map.

---

## 🎨 UI/UX Design Features

- Clean and modern healthcare-inspired design.
- Consistent branding, colors, and typography.
- Responsive layouts across different screen sizes.
- Well-structured sections and visual hierarchy.
- Reusable React components.
- Interactive buttons and hover effects.
- Lucide icon integration.
- Smooth navigation between pages.
- User-friendly content presentation.
- Mobile-friendly navigation menu.

---

## ⚡ Functional Features

| Feature | Description |
|---|---|
| Navigation | React Router DOM based page navigation |
| Home Page | Clinic introduction and service overview |
| About Page | Clinic information and expertise |
| Contact Page | Contact information and enquiry form |
| Form Validation | Frontend input validation and error messages |
| Success Feedback | Demo confirmation after form submission |
| Mobile Menu | Responsive navigation for smaller screens |
| CTA Buttons | Navigation to relevant pages |
| Reusable Components | Shared Navbar, Footer, cards and other components |

---

## 📁 Project Structure

```text
PhysioCare-website/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── TherapistCard.jsx
│   │   ├── TestimonialCard.jsx
│   │   ├── ContactForm.jsx
│   │   ├── AppointmentCTA.jsx
│   │   └── ScrollToTop.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   │
│   ├── data/
│   │   ├── services.js
│   │   ├── therapists.js
│   │   └── testimonials.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
└── README.md
```

---

## 🚀 Installation & Setup

Follow these steps to run the project locally.

### 📌 Prerequisites

Make sure you have installed:

- Node.js (version 18 or newer)
- npm
- Git

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/KhanAamir07/PhysioCare-website.git
```

### 2️⃣ Navigate to Project Folder

```bash
cd PhysioCare-website
```

### 3️⃣ Install Dependencies

```bash
npm install
```

### 4️⃣ Start Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal by Vite.

### 5️⃣ Create Production Build

```bash
npm run build
```

### 6️⃣ Preview Production Build

```bash
npm run preview
```

---

## 🔗 Website Routes

| Page | Route |
|---|---|
| 🏠 Home | `/` |
| 👨‍⚕️ About Us | `/about` |
| 📞 Contact Us | `/contact` |

---

## 📝 Project Limitations & Notes

This project is developed as a **frontend-only React application**.

The following functionalities are currently demonstration-based:

- 📅 Appointment buttons navigate visitors to the Contact/Enquiry page. A complete appointment scheduling system with date and time slot selection is not implemented.
- 📩 The contact form performs frontend validation and displays a demo success message. It does not send or store submissions because no backend or external form service is connected.
- 📍 Clinic address and map location use sample information.
- 👨‍⚕️ Physiotherapist names, qualifications, experience, and images are demonstration content.
- ⭐ Patient testimonials and reviews are sample content.
- 🔗 Social media links are placeholder links.
- 🖼️ Website images are loaded from Unsplash URLs and require an active internet connection.

Before using the website for a real physiotherapy center, replace sample information with accurate, verified details and use appropriate licensed or clinic-owned images and testimonials.

Medical and treatment-related information should also be reviewed for accuracy before publication.

---

## 🎯 Project Objective

The main objective of this project is to demonstrate practical frontend development skills through the development of a modern, responsive, multi-page healthcare website.

This project demonstrates:

- React.js component-based development.
- JavaScript ES6+ concepts.
- React Router DOM implementation.
- Responsive web design.
- Tailwind CSS and custom styling.
- Form handling and frontend validation.
- Reusable components and organized code.
- Git and GitHub version control.

---

## 👨‍💻 Project Information

| Detail | Information |
|---|---|
| Project Name | PhysioCare |
| Project Type | Frontend Development |
| Category | Healthcare / Physiotherapy |
| Framework | React.js |
| Build Tool | Vite |
| Styling | Tailwind CSS & Custom CSS |
| Version Control | Git & GitHub |

---

## 🔗 GitHub Repository

**Explore the complete source code:**

👉 [PhysioCare — GitHub Repository](https://github.com/KhanAamir07/PhysioCare-website)

---

<p align="center">
  <strong>💚 PhysioCare — Supporting Your Journey Towards Better Movement & Recovery.</strong>
</p>

<p align="center">
  Made with ❤️ using React.js
</p>
