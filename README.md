# BIOL 2401 Section 1101 (M/W) Progress Tracker

An interactive student progress tracking application for Anatomy & Physiology I (BIOL 2401 Section 1101, Monday/Wednesday schedule).

## 🚀 Features
- **Interactive Daily Timeline**: Track classes, quizzes, lecture exams, lab practicals, and Notebook LM due dates.
- **Notebook LM Due Dates**: Submissions aligned with Lecture Exam target dates.
- **Live Countdown Timer**: Dynamic clock counting down to course start and final exam.
- **Local Storage State Persistence**: Mark activities as `future`, `pending`, `in-progress`, or `done`.
- **Search & Filters**: Instant search by keyword and filter by activity type or completion status.

## 📦 Deployment to Vercel
This repository is pre-configured for 1-click static deployment on [Vercel](https://vercel.com).

### Option A: Via GitHub & Vercel Dashboard
1. Push this folder to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit for BIOL 2401 1101 tracker"
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/biol-2401-1101-tracker.git
   git push -u origin main
   ```
2. Log in to [Vercel](https://vercel.com), click **Add New Project**, and import your repository.
3. Click **Deploy**.

### Option B: Via Vercel CLI
```bash
npx vercel
```

---
*Developed by Dr. Victor Garcia M*
