# 🎬 Netflix Clone

A feature-rich Netflix-inspired movie streaming web app built using **HTML**, **CSS**, **JavaScript**, **Firebase Authentication**, and **TMDb API**.



---

## 🛠️ Features

### 🔐 Authentication
- **Sign Up / Sign In** with Email & Password.
- **Firebase Authentication** integrated with secure sessions.
- **Password reset** via email.
- **"Remember Me"** checkbox support for easier logins.

### 🔍 Movie Discovery
- **TMDb API** integration to fetch **Popular** and **Top Rated** movies.
- Movie posters with **title** and **release year**.
- **Live Search** to filter movies by name.

### 🎥 Trailer Preview
- On **hovering** over a movie card, the **YouTube trailer** auto-plays in the card.
- Smooth hover experience with graceful fallback when trailer is not available.

### ❤️ My List Feature
- Add or remove movies to/from **My List**.
- Uses **localStorage** to persist user list across sessions.
- Toggle between viewing **all movies** or just **My List**.

### 🎨 Responsive UI
- Clean, modern, and responsive Netflix-style design.
- **CSS animations** and **hover effects** for a polished look.

### 🧾 Error Handling & Feedback
- Friendly alerts and toasts for login/signup errors, actions like "Added to My List".
- Fallback to **offline movie data** when API requests fail.

---

## 🔧 Tech Stack

| Technology | Description |
|------------|-------------|
| **HTML5 / CSS3** | Structure and styling of pages |
| **JavaScript (ES6)** | Logic for authentication, API calls, and interactivity |
| **Firebase** | Auth module for Sign In/Up and session management |
| **TMDb API** | Movie database and trailer video data |
| **YouTube Embeds** | To show video trailers |

---

## 📁 Project Structure

```plaintext
├── index.html          # Sign In page
├── signup.html         # Sign Up page
├── home.html           # Home/dashboard for browsing movies
├── script.js           # Core app logic, Firebase + TMDb API integration
├── firebase.js         # Firebase configuration and auth module
├── style.css           # All styles including responsive and animation
