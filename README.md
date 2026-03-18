# FitCoach AI - Project Documentation

## 1. Project Overview

FitCoach AI is a full-stack web application that allows users to: - Log
daily workouts - View real-time fitness stats - Get AI-generated
motivational messages - Ask fitness-related questions via chatbot

------------------------------------------------------------------------

## 2. Tech Stack

-   Frontend: Next.js (React)
-   Backend: Next.js API Routes
-   Database: Firebase Firestore
-   AI Integration: (Mocked / Extendable to Gemini/OpenAI)
-   Deployment: Vercel

------------------------------------------------------------------------

## 3. Folder Structure

-   pages/
    -   index.js → Main UI
    -   api/
        -   motivation.js → AI motivation API
        -   chat.js → Chatbot API
-   lib/
    -   firebase.js → Firebase config
-   utils/
    -   stats.js → Stats calculations

------------------------------------------------------------------------

## 4. Features Explained

### 4.1 Workout Logging

Users can: - Select activity type - Enter duration - Store workout in
Firestore

Real-time updates: - Uses Firebase `onSnapshot()` to auto-update UI

------------------------------------------------------------------------

### 4.2 Stats Dashboard

Calculated dynamically: - Total workout minutes - Most frequent activity

Logic: - Uses reduce() for totals - Uses object frequency count for
activity tracking

------------------------------------------------------------------------

### 4.3 AI Motivation

Flow: 1. Collect stats 2. Send to API route 3. Generate personalized
message

Current: - Mocked AI response

Extendable: - Can integrate Gemini/OpenAI easily

------------------------------------------------------------------------

### 4.4 Chatbot

-   Accepts user query
-   Sends to backend API
-   Returns AI response

Currently: - Mocked response

Design: - Structured for context-based AI

------------------------------------------------------------------------

## 5. Firebase Integration

-   Firestore used for storing workouts
-   Real-time listener with `onSnapshot`
-   No manual refresh needed

------------------------------------------------------------------------

## 6. Deployment

Steps: 1. Upload project to GitHub 2. Import repo in Vercel 3. Deploy

------------------------------------------------------------------------

## 7. Design Decisions

-   Firebase chosen for easy mobile setup
-   Next.js API routes for simplicity
-   Modular structure for scalability

------------------------------------------------------------------------

## 8. Future Improvements

-   Add streak calculation
-   Weekly stats
-   Persistent chat history
-   Full AI integration
-   Tailwind UI improvements

------------------------------------------------------------------------

## 9. Conclusion

This project demonstrates: - Full-stack development - Real-time database
usage - AI-ready architecture - Clean and scalable code structure
