# 📄 Resume & CV Builder

A modern, feature-rich resume and CV builder application with multiple professional templates, built with React and Vite.

![Resume Builder](https://img.shields.io/badge/React-18.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-5.0.8-purple)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 🎨 Multiple Templates
- **Modern Template**: Clean sidebar layout with gradient header
- **Classic Template**: Traditional business format for conservative industries
- **Creative Template**: Bold, eye-catching design with visual elements

### 📝 Comprehensive Editor
- Personal Information (name, contact, summary)
- Work Experience (multiple positions)
- Education (multiple degrees)
- Skills (unlimited entries)
- Projects (portfolio section)
- Certifications & Awards
- Languages Spoken

### 💾 Export & Save Options
- **PDF Export**: High-quality PDF download
- **JSON Save**: Backup your resume data
- **JSON Import**: Load and continue editing saved resumes

### 🎯 Real-time Preview
- See changes instantly as you type
- Switch between templates to compare styles
- Print-ready formatting

### 🖥️ Modern UI/UX
- Beautiful gradient interface
- Responsive design (mobile-friendly)
- Tab-based navigation
- Intuitive form controls
- Smooth animations

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn installed
- Modern web browser

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd Public2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

---

## 🛠️ Available Scripts

```bash
# Development
npm run dev          # Start dev server at localhost:5173

# Production
npm run build        # Build optimized production bundle
npm run preview      # Preview production build locally
```

---

## 📦 Project Structure

```
Public2/
├── src/
│   ├── components/
│   │   └── editors/           # Form components for each section
│   │       ├── PersonalInfoEditor.jsx
│   │       ├── ExperienceEditor.jsx
│   │       ├── EducationEditor.jsx
│   │       ├── SkillsEditor.jsx
│   │       ├── ProjectsEditor.jsx
│   │       └── AdditionalEditor.jsx
│   ├── templates/             # Resume template components
│   │   ├── ModernTemplate.jsx
│   │   ├── ClassicTemplate.jsx
│   │   ├── CreativeTemplate.jsx
│   │   └── TemplateStyles.css
│   ├── data/                  # Data models and constants
│   │   └── resumeData.js
│   ├── utils/                 # Helper functions
│   │   └── helpers.js
│   ├── App.jsx                # Main application component
│   ├── App.css                # Global styles
│   └── main.jsx               # Entry point
├── dist/                      # Production build output
├── vercel.json                # Vercel deployment config
├── package.json
└── vite.config.js
```

---

## 🌐 Deployment to Vercel

### Method 1: Vercel Dashboard (Recommended for beginners)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/resume-cv-app.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Visit [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Click "Deploy"
   - Done! 🎉

### Method 2: Vercel CLI

1. **Login to Vercel**
   ```bash
   vercel login
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

3. **Follow prompts**
   - Accept defaults
   - Your app will be live at `https://your-project.vercel.app`

### Method 3: Manual Upload

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Upload `dist` folder** to any static hosting service

---

## 📖 How to Use

1. **Fill in Personal Information**
   - Start with your name and contact details
   - Write a compelling professional summary

2. **Add Work Experience**
   - List positions in reverse chronological order
   - Include achievements and responsibilities

3. **Enter Education**
   - Add degrees, certifications, and institutions
   - Include graduation years

4. **List Your Skills**
   - Technical skills (programming languages, tools)
   - Soft skills (leadership, communication)

5. **Showcase Projects**
   - Highlight relevant portfolio pieces
   - Brief descriptions of each project

6. **Preview & Customize**
   - Switch between templates using the dropdown
   - See changes in real-time

7. **Export**
   - Download as PDF for job applications
   - Save as JSON to edit later

---

## 🎨 Customization

### Change Colors
Edit `src/App.css` to modify the gradient background and theme colors.

### Modify Templates
Each template is a separate component:
- `src/templates/ModernTemplate.jsx`
- `src/templates/ClassicTemplate.jsx`
- `src/templates/CreativeTemplate.jsx`

Styles are in `src/templates/TemplateStyles.css`

### Add New Sections
1. Create new editor component in `src/components/editors/`
2. Add corresponding template rendering logic
3. Update `initialResumeState` in `src/data/resumeData.js`

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- Built with [React](https://react.dev/)
- Powered by [Vite](https://vitejs.dev/)
- PDF generation by [html2pdf.js](https://github.com/eKoopmans/html2pdf.js)
- Deployed on [Vercel](https://vercel.com/)

---

## 📞 Support

For issues or questions:
- Open an issue on GitHub
- Check the documentation above

---

**Happy Resume Building! 🎉**

Made with ❤️ for job seekers worldwide
