# 🤖 AI Resume & Portfolio Builder

A modern, AI-powered web application that helps you create professional resumes and portfolio pages in minutes — just by filling out a simple form in plain English.

> **No sign-up. No API keys. 100% free & client-side.**

![AI Resume Builder](https://img.shields.io/badge/Status-Live-brightgreen) ![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## ✨ Core Features

- 🎨 **Modern Landing Page** — Stunning dark theme with particle animations, glassmorphism, and gradient effects.
- 📝 **7-Step Form Builder** — Guided step-by-step form for Personal Info, Education, Skills, Experience, Projects, Certifications & Achievements.
- 📄 **5 Resume Templates** — Modern, Classic, Minimal, Creative, and Executive designs.
- 🤖 **AI Text Enhancement** — Smart suggestions that transform casual text into professional resume language locally, without API keys.
- 📥 **PDF & Word Export** — One-click high-quality PDF generation and MS Word (.doc) export.
- 🌐 **Portfolio Generator** — Auto-creates a personal scrolling portfolio webpage from the same data.

## 🚀 Advanced Enhancements
- 🌙 **Light/Dark Theme** — Toggle between a glowing dark mode and clean light professional mode.
- 💾 **Auto-Save Progress** — Uses `localStorage` so you never lose your typed data on refresh.
- 🖼️ **Profile Photo Upload** — Easily add a circular avatar to your resume and portfolio.
- 🎨 **Custom Color Picker** — Dynamically change the accent colors of your resume templates.
- 🔗 **Shareable Link** — Generate a compressed URL to share your portfolio instantly.
- 🖨️ **Print-Friendly Mode** — Cleans the UI automatically when you decide to print physical copies.
- 📊 **Visual Skill Bars** — Automatically generates progress bars for your technical skills.
- 📧 **Working Contact Form** — Allows visitors to email you directly from your generated portfolio.
- ⚡ **100% Client-Side** — Runs entirely in the browser with complete privacy. No backend required!

---

## 💡 Why Use This Builder?

The primary use of this website is to solve one of the most frustrating problems people face when applying for jobs: creating a beautiful, professional resume and portfolio without pulling your hair out or paying money.

**1. The "I Don't Know How to Design" Problem**
Normally, if a student or professional wants a good-looking resume, they have to fight with Microsoft Word margins, mess around with Canva templates that break, or pay for a premium resume-builder subscription. 
*Your Website's Use:* A user simply types into a basic form. Your website automatically does 100% of the design, spacing, formatting, and coloring for them instantly.

**2. The "I Don't Know What to Say" Problem**
Many people know what they did at their job, but they don't know how to write it "professionally." They might write: "I made the website faster." 
*Your Website's Use:* They click the AI Enhance button, and your website magically rewrites it to: "Engineered and optimized web performance, significantly improving load times." It makes them sound like an expert so they get hired.

**3. The "Two-for-One" Problem**
Usually, you make a paper resume, and then if you want a personal website to show off your projects, you have to build one from scratch using code or pay for Wix/Squarespace. 
*Your Website's Use:* They fill out the form ONE time. When they hit generate, your website gives them both a PDF Resume to print/email, and a scrolling Personal Web Portfolio they can share with recruiters via a link.

**4. Complete Privacy and Freedom**
Most online resume builders force you to create an account, steal your email address, and then at the very end, demand $15 to download your own PDF without a watermark. 
*Your Website's Use:* It runs entirely offline in their browser. Nobody tracks their data, they don't need a login, and they can download their PDF or Word document completely free, instantly.

### 🎯 Who is this for?
- **College Students (like BCA students)**: Who need to quickly generate a resume for internships and want an impressive web portfolio to stand out.
- **Professionals**: Who want to quickly update their resume format to something more modern.
- **Freelancers**: Who need a quick, beautiful portfolio to send to clients via a link.
---

## 🚀 Live Demo

🔗 **[Try it Live](https://yourusername.github.io/ai-resume-builder/)** *(Update with your GitHub Pages URL)*

---

## 📸 Screenshots

### Landing Page
The hero section features animated particles, floating cards, and a gradient-styled introduction.

### Resume Builder
A clean 7-step form with progress tracking, dynamic entry management, and AI enhancement buttons.

### Resume Preview
Choose from 5 professionally designed templates and download as PDF.

### Portfolio Page
An auto-generated personal portfolio with sections for Skills, Experience, Projects, Education, and Contact.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **HTML5** | Structure & semantic markup |
| **CSS3** | Styling, animations, glassmorphism, responsive design |
| **Vanilla JavaScript** | Application logic, DOM manipulation, template rendering |
| **html2pdf.js** | Client-side PDF generation |
| **Font Awesome** | Icons |
| **Google Fonts** | Typography (Inter, JetBrains Mono) |

---

## 📁 Project Structure

```
ai-resume-builder/
├── index.html      # Main HTML file with all sections
├── styles.css      # Complete stylesheet (dark theme, 5 templates, responsive)
├── app.js          # Application logic (form, templates, AI, PDF)
└── README.md       # Project documentation
```

---

## 🏃‍♂️ Getting Started

### Option 1: Open Directly
Simply open `index.html` in your browser — that's it!

### Option 2: Local Server
```bash
# Using Node.js
npx serve .

# Using Python
python -m http.server 3000
```

Then visit `http://localhost:3000`

### Option 3: GitHub Pages (Recommended for sharing)
1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Set source to **main branch**
4. Your app will be live at `https://yourusername.github.io/repo-name/`

---

## 📋 How to Use

1. **Open the app** and click "Get Started"
2. **Fill the form** step by step — enter your details in plain English
3. **Use AI Enhance** buttons to improve your descriptions professionally
4. **Click "Generate Resume"** on the final step
5. **Choose a template** from 5 available designs
6. **Download as PDF** or **View your Portfolio** page

---

## 🎨 Available Templates

| Template | Style | Best For |
|----------|-------|----------|
| **Modern** | Purple gradient header, colored skill tags | Tech / Creative roles |
| **Classic** | Navy blue header, centered layout | Corporate / Traditional roles |
| **Minimal** | Clean black & white, typography-focused | Design / Minimalist preference |
| **Creative** | Sidebar layout with warm gradient | Freelancers / Designers |
| **Executive** | Dark navy split-header | Senior / Executive positions |

---

## 🤖 AI Enhancement

The AI enhancement feature uses intelligent text transformations to upgrade your writing:

- `"worked on"` → `"Engineered"`
- `"built"` → `"Architected and developed"`
- `"helped"` → `"Collaborated to"`
- `"made"` → `"Designed and implemented"`
- Adds professional action verbs and bullet point formatting
- Expands short descriptions with impactful language

> **Note:** All AI processing runs locally in the browser — no external API calls.

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) — Client-side PDF generation
- [Font Awesome](https://fontawesome.com/) — Icons
- [Google Fonts](https://fonts.google.com/) — Typography

---

<p align="center">
  Made with ❤️ | ⭐ Star this repo if you found it helpful!
</p>
