# PhysioCare — Physiotherapy & Rehabilitation Website

A modern, responsive, and user-friendly physiotherapy and rehabilitation website developed as a frontend development assignment.

The project provides information about the physiotherapy center, its services, treatment approaches, professional expertise, facilities, and patient care through three dedicated pages.

## 1. Project Overview

PhysioCare is designed to help visitors explore physiotherapy services, understand available treatments, learn about the center, and contact the clinic for appointment enquiries.

The website focuses on professional UI/UX design, responsive layouts, reusable React components, smooth navigation, and interactive frontend functionality.

## 2. Technologies Used

### Frontend Technologies

- HTML5
- CSS3
- JavaScript (ES6+)
- React.js
- React Router DOM

### Styling and UI

- Tailwind CSS
- Custom CSS
- Lucide React Icons
- Google Fonts (Montserrat and Poppins)

### Development Tools

- Vite
- npm
- VS Code
- Git and GitHub (for version control)

## 3. Website Pages and Features

### Home Page (`/`)

- Attractive hero section with headline, description, and call-to-action buttons.
- Introduction to the physiotherapy center.
- Overview of physiotherapy services and treatments.
- Treatment approaches and specializations.
- Why Choose PhysioCare section.
- Meet Our Experts / Physiotherapists section.
- Patient testimonials and reviews.
- Facilities and infrastructure highlights.
- Appointment booking call-to-action.
- Contact information and footer.

### About Us Page (`/about`)

- Detailed introduction to the physiotherapy center.
- Mission and vision.
- Experience and expertise.
- Physiotherapy services and specializations.
- Treatment methods and rehabilitation approaches.
- Physiotherapist profiles and qualifications.
- Why patients should choose the center.
- Facilities and patient care approach.
- Patient care journey.
- Appointment and enquiry call-to-action.

### Contact Us Page (`/contact`)

- Contact form with name, email, phone number, and message fields.
- Form validation with appropriate error messages.
- Contact information and clinic address.
- Phone number and email details.
- Appointment enquiry option.
- Social media links.
- Embedded Google Map.

## 4. UI/UX Features

- Modern and professional website design.
- Consistent branding, colors, and typography.
- Responsive layouts for different screen sizes.
- Reusable UI components.
- Proper spacing and alignment.
- Interactive buttons and hover effects.
- Icon-based visual elements.
- Navigation between website pages.
- User-friendly page structure and navigation.

## 5. Functional Features

- Navigation using React Router DOM.
- Separate Home, About Us, and Contact Us pages.
- Reusable navigation bar and footer.
- Functional call-to-action links.
- Contact form input validation.
- Form validation feedback and demo success confirmation.
- Mobile navigation menu.
- Interactive service, therapist, and testimonial sections.

**Note:** The appointment buttons currently direct visitors to the contact/enquiry page. A complete appointment scheduling system with date and time slot selection is not implemented.

The contact form performs frontend validation and displays a demo confirmation. It does not send or store submissions because no backend or external form service is connected.

## 6. Project Structure

```text
physiocare-website/
│
├── public/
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
└── README.md
```

## 7. Installation and Setup

### Prerequisites

- Node.js 18 or newer
- npm

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal by Vite.

### Step 3: Create Production Build

```bash
npm run build
```

### Step 4: Preview Production Build

```bash
npm run preview
```

## 8. Website Routes

| Page       | Route      |
| ---------- | ---------- |
| Home       | `/`        |
| About Us   | `/about`   |
| Contact Us | `/contact` |

## 9. Important Notes

This project is developed as a frontend-only React application in accordance with the assignment's technical requirements.

The following content currently uses demonstration/sample information:

- Clinic address, phone number, email, and opening hours.
- Physiotherapist names, qualifications, experience, and images.
- Patient testimonials and reviews.
- Clinic map location.
- Social media profile links.

Before using the website for a real physiotherapy center, replace sample information with accurate, verified details and permissioned images and testimonials.

The service descriptions, treatment methods, medical information, and facility details should also be reviewed for accuracy.

### Images

Website images are loaded from Unsplash URLs and require an active internet connection. Replace demonstration images with appropriate licensed or clinic-owned images when required.

## 10. Project Objective

The objective of this project is to demonstrate frontend development skills using React.js, JavaScript, HTML5, CSS3, and responsive UI design.

The project demonstrates the use of reusable components, organized code structure, page routing, form validation, interactive elements, and a consistent user experience across a multi-page website.

---

**Project:** PhysioCare — Physiotherapy & Rehabilitation Website  
**Development Type:** Frontend Only  
**Framework:** React.js with Vite  
**Styling:** Tailwind CSS and Custom CSS
