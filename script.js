import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail  // Add this import
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyDKsuHHeYyRWfTGrEeOHsAEMgSj0ZHlIYE",
  authDomain: "netflix-af8c6.firebaseapp.com",
  projectId: "netflix-af8c6",
  storageBucket: "netflix-af8c6.appspot.com",
  messagingSenderId: "556688783122",
  appId: "1:556688783122:web:1f85ccb653ed4b99ef65cb",
  measurementId: "G-QBBQDLYTDE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// DOM Elements
const elements = {
  // Login Page
  loginForm: document.getElementById('loginForm'),
  loginEmail: document.getElementById('loginEmail'),
  loginPassword: document.getElementById('loginPassword'),
  loginBtn: document.getElementById('loginBtn'),
  forgotPassword: document.getElementById('forgotPassword'),
  googleLogin: document.getElementById('googleLogin'),

  // Signup Page
  signupForm: document.getElementById('signupForm'),
  signupName: document.getElementById('signupName'),
  signupEmail: document.getElementById('signupEmail'),
  signupPassword: document.getElementById('signupPassword'),
  signupConfirmPassword: document.getElementById('signupConfirmPassword'),
  signupBtn: document.getElementById('signupBtn'),
  googleSignup: document.getElementById('googleSignup'),

  // Common
  errorMessage: document.getElementById('errorMessage'),
  resetModal: document.getElementById('resetModal'),
  resetEmail: document.getElementById('resetEmail'),
  resetBtn: document.getElementById('resetBtn'),
  resetStatus: document.getElementById('resetStatus'),
  closeModal: document.querySelector('.close-modal'),

  // Home Page
  logoutBtn: document.getElementById('logoutBtn'),
  searchBar: document.getElementById('searchBar'),
  continueWatching: document.getElementById('continueWatching'),
  myList: document.getElementById('myList'),
  popularMovies: document.getElementById('popularMovies'),
  movieModal: document.getElementById('movieModal'),
  movieModalContent: document.getElementById('movieModalContent')
};

// TMDb API integration
const TMDB_API_KEY = '4f9c2bbc774d2926ee2ddddb85aafe2b';
const BACKUP_API_KEY = '8c247ea0b4b56ed2ff7d41c9a833aa77';
const IMG_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

// Make API key available globally for advanced features
window.TMDB_API_KEY = TMDB_API_KEY;

// Simple fallback movies if API fails
const FALLBACK_MOVIES = [
  {
    id: 1,
    title: "The Shawshank Redemption",
    poster_path: "/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    release_date: "1994-09-23",
    genre_ids: [18, 80] // Drama, Crime
  },
  {
    id: 2,
    title: "The Godfather",
    poster_path: "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    release_date: "1972-03-14",
    genre_ids: [18, 80] // Drama, Crime
  },
  {
    id: 3,
    title: "Pulp Fiction",
    poster_path: "/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    release_date: "1994-09-10",
    genre_ids: [18, 80, 53] // Drama, Crime, Thriller
  },
  {
    id: 4,
    title: "The Dark Knight",
    poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    release_date: "2008-07-18",
    genre_ids: [28, 80, 18, 53] // Action, Crime, Drama, Thriller
  },
  {
    id: 5,
    title: "Fight Club",
    poster_path: "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    release_date: "1999-10-15",
    genre_ids: [18, 53] // Drama, Thriller
  },
  {
    id: 6,
    title: "Inception",
    poster_path: "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    release_date: "2010-07-16",
    genre_ids: [28, 878, 53] // Action, Science Fiction, Thriller
  },
  {
    id: 7,
    title: "The Matrix",
    poster_path: "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    release_date: "1999-03-31",
    genre_ids: [28, 878] // Action, Science Fiction
  },
  {
    id: 8,
    title: "Goodfellas",
    poster_path: "/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg",
    release_date: "1990-09-19",
    genre_ids: [18, 80] // Drama, Crime
  },
  {
    id: 9,
    title: "Forrest Gump",
    poster_path: "/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
    release_date: "1994-07-06",
    genre_ids: [35, 18, 10749] // Comedy, Drama, Romance
  },
  {
    id: 10,
    title: "The Silence of the Lambs",
    poster_path: "/rplLJ2hPcOQmkFhTqUte0MkEaO2.jpg",
    release_date: "1991-02-14",
    genre_ids: [80, 18, 53] // Crime, Drama, Thriller
  },
  {
    id: 11,
    title: "Interstellar",
    poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    release_date: "2014-11-07",
    genre_ids: [12, 18, 878] // Adventure, Drama, Science Fiction
  },
  {
    id: 12,
    title: "The Lion King",
    poster_path: "/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
    release_date: "1994-06-24",
    genre_ids: [16, 10751, 18] // Animation, Family, Drama
  },
  {
    id: 13,
    title: "Spirited Away",
    poster_path: "/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    release_date: "2001-07-20",
    genre_ids: [16, 10751, 14] // Animation, Family, Fantasy
  },
  {
    id: 14,
    title: "Parasite",
    poster_path: "/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    release_date: "2019-05-30",
    genre_ids: [35, 53, 18] // Comedy, Thriller, Drama
  },
  {
    id: 15,
    title: "The Green Mile",
    poster_path: "/o0lO84i7ZqQnjjpk0n4tQeRleV9.jpg",
    release_date: "1999-12-10",
    genre_ids: [80, 18, 14] // Crime, Drama, Fantasy
  },
  {
    id: 16,
    title: "The Lord of the Rings: The Fellowship of the Ring",
    poster_path: "/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
    release_date: "2001-12-19",
    genre_ids: [12, 18, 14] // Adventure, Drama, Fantasy
  },
  {
    id: 17,
    title: "The Avengers",
    poster_path: "/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
    release_date: "2012-05-04"
  },
  {
    id: 18,
    title: "Titanic",
    poster_path: "/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    release_date: "1997-12-19"
  },
  {
    id: 19,
    title: "The Wolf of Wall Street",
    poster_path: "/34m2tygAYBGqA9MXKhRDtzYd4MR.jpg",
    release_date: "2013-12-25"
  },
  {
    id: 20,
    title: "The Grand Budapest Hotel",
    poster_path: "/eWdyYQreja6QW6asrVa2DFTmqQ.jpg",
    release_date: "2014-03-07"
  },
  {
    id: 21,
    title: "La La Land",
    poster_path: "/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",
    release_date: "2016-12-09"
  },
  {
    id: 22,
    title: "Get Out",
    poster_path: "/1SwAVYpuLj8KsHxllTF8Dt9dSSX.jpg",
    release_date: "2017-02-24"
  },
  {
    id: 23,
    title: "Black Panther",
    poster_path: "/uxzzxijgPIY7slzFvMotPv8wjKA.jpg",
    release_date: "2018-02-16"
  },
  {
    id: 24,
    title: "Joker",
    poster_path: "/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    release_date: "2019-10-04"
  },
  {
    id: 25,
    title: "Spider-Man: Into the Spider-Verse",
    poster_path: "/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
    release_date: "2018-12-14"
  },
  {
    id: 26,
    title: "Avengers: Endgame",
    poster_path: "/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    release_date: "2019-04-26"
  },
  {
    id: 27,
    title: "The Irishman",
    poster_path: "/mbm8k3GFhZp0Y6jRbGsXynXaeAp.jpg",
    release_date: "2019-11-27"
  },
  {
    id: 28,
    title: "Marriage Story",
    poster_path: "/kf456ZqeC45XTvo6W9pW5clYKfQ.jpg",
    release_date: "2019-12-06"
  },
  {
    id: 29,
    title: "Once Upon a Time in Hollywood",
    poster_path: "/8j58ZewfJIUNghVxVqk9tyRDUFd.jpg",
    release_date: "2019-07-26"
  },
  {
    id: 30,
    title: "The Social Network",
    poster_path: "/n0ybibhJtQseOQDJwZJ6rZExUpZ.jpg",
    release_date: "2010-10-01"
  }
];

// Add after the TMDB constants
const GENRES = {
    28: 'Action',
    12: 'Adventure',
    16: 'Animation',
    35: 'Comedy',
    80: 'Crime',
    99: 'Documentary',
    18: 'Drama',
    10751: 'Family',
    14: 'Fantasy',
    36: 'History',
    27: 'Horror',
    10402: 'Music',
    9648: 'Mystery',
    10749: 'Romance',
    878: 'Science Fiction',
    10770: 'TV Movie',
    53: 'Thriller',
    10752: 'War',
    37: 'Western'
};

// Make GENRES available globally for advanced features
window.GENRES = GENRES;

// Initialize App
function init() {
  setupEventListeners();
  checkAuthState();
  setupMyList();
}

// Event Listeners
function setupEventListeners() {
  // Login Form
  if (elements.loginForm) {
    elements.loginForm.addEventListener('submit', handleLogin);
  }

  // Signup Form
  if (elements.signupForm) {
    elements.signupForm.addEventListener('submit', handleSignup);
  }

  // Forgot Password
  if (elements.forgotPassword) {
    elements.forgotPassword.addEventListener('click', showResetModal);
  }

  // Reset Password
  if (elements.resetBtn) {
    elements.resetBtn.addEventListener('click', handlePasswordReset);
  }

  // Google Login
  if (elements.googleLogin) {
    elements.googleLogin.addEventListener('click', handleGoogleAuth);
  }

  // Google Signup
  if (elements.googleSignup) {
    elements.googleSignup.addEventListener('click', handleGoogleAuth);
  }

  // Logout
  if (elements.logoutBtn) {
    elements.logoutBtn.addEventListener('click', handleLogout);
  }

  // Close Modal
  if (elements.closeModal) {
    elements.closeModal.addEventListener('click', () => {
      elements.resetModal.style.display = 'none';
    });
  }

  // Close modal when clicking outside
  window.addEventListener('click', (e) => {
    if (e.target === elements.resetModal || e.target === elements.movieModal) {
      elements.resetModal.style.display = 'none';
      elements.movieModal.style.display = 'none';
    }
  });

  // Mobile Menu
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileNav = document.querySelector('.mobile-nav');
  const closeMenu = document.querySelector('.close-menu');

  if (mobileMenuBtn && mobileNav && closeMenu) {
      mobileMenuBtn.addEventListener('click', () => {
          mobileNav.classList.add('active');
      });

      closeMenu.addEventListener('click', () => {
          mobileNav.classList.remove('active');
      });

      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
          if (!mobileNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
              mobileNav.classList.remove('active');
          }
      });
  }

  const myListNav = document.getElementById('myListNav');
  const myListMobileNav = document.getElementById('myListMobileNav');
  const allMoviesNav = document.getElementById('allMoviesNav');

  myListNav?.addEventListener('click', (e) => {
      e.preventDefault();
      displayMyList();
  });

  myListMobileNav?.addEventListener('click', (e) => {
      e.preventDefault();
      displayMyList();
      document.querySelector('.mobile-nav').classList.remove('active');
  });

  allMoviesNav?.addEventListener('click', (e) => {
      e.preventDefault();
      displayAllMovies();
  });
}

// Auth State Check
function checkAuthState() {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      // User is signed in
      if (window.location.pathname.includes('index.html') || 
          window.location.pathname.includes('signup.html')) {
        window.location.href = 'home.html';
      }
      loadUserData(user);
    } else {
      // User is signed out
      if (window.location.pathname.includes('home.html') || 
          window.location.pathname.includes('my-list.html')) {
        window.location.href = 'index.html';
      }
    }
  });
}

// Handle Login
async function handleLogin(e) {
  e.preventDefault();
  const email = elements.loginEmail.value;
  const password = elements.loginPassword.value;

  try {
    toggleLoading(elements.loginBtn, true);
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = 'home.html';
  } catch (error) {
    showError(error.message);
    toggleLoading(elements.loginBtn, false);
  }
}

// Handle Signup
async function handleSignup(e) {
  e.preventDefault();
  const name = elements.signupName.value;
  const email = elements.signupEmail.value;
  const password = elements.signupPassword.value;
  const confirmPassword = elements.signupConfirmPassword.value;

  if (password !== confirmPassword) {
    showError("Passwords don't match");
    return;
  }

  try {
    toggleLoading(elements.signupBtn, true);
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    // In a real app, you would save the user's name to Firestore here
    window.location.href = 'home.html';
  } catch (error) {
    showError(error.message);
    toggleLoading(elements.signupBtn, false);
  }
}

// Handle Google Auth
async function handleGoogleAuth() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    window.location.href = 'home.html';
  } catch (error) {
    showError(error.message);
  }
}

// Function to handle password reset
async function handlePasswordReset() {
    try {
        const resetEmail = document.getElementById('resetEmail').value.trim();
        const resetBtn = document.getElementById('resetBtn');
        const resetStatus = document.getElementById('resetStatus');

        if (!resetEmail) {
            throw new Error('Please enter your email address');
        }

        // Show loading state
        resetBtn.disabled = true;
        resetBtn.innerHTML = 'Sending...';
        resetStatus.textContent = '';

        // Send password reset email using Firebase (simplified without custom settings)
        await sendPasswordResetEmail(auth, resetEmail);

        // Show enhanced success message with professional styling
        resetStatus.innerHTML = `
            <div style="
                color: #46d369; 
                line-height: 1.6; 
                background: rgba(70, 211, 105, 0.1); 
                padding: 15px; 
                border-radius: 8px; 
                border-left: 4px solid #46d369;
                margin-top: 15px;
            ">
                <div style="display: flex; align-items: center; margin-bottom: 8px;">
                    <span style="font-size: 18px; margin-right: 8px;">✅</span>
                    <strong style="font-size: 16px;">Password reset email sent successfully!</strong>
                </div>
                <div style="color: #b3b3b3; font-size: 14px; line-height: 1.5;">
                    <p style="margin: 5px 0;">  Check your inbox for the reset link</p>
                    <p style="margin: 5px 0;">The link will expire in 1 hour</p>
                    <p style="margin: 5px 0;">If not found, check your spam/junk folder</p>
                    <p style="margin: 5px 0; padding-top: 8px; border-top: 1px solid rgba(179, 179, 179, 0.2);">
             
                    </p>
                </div>
            </div>
        `;
        
        // Close modal after 7 seconds (more time to read the enhanced message)
        setTimeout(() => {
            document.getElementById('resetModal').style.display = 'none';
            resetBtn.disabled = false;
            resetBtn.innerHTML = 'Send Reset Link';
            document.getElementById('resetEmail').value = '';
            resetStatus.innerHTML = '';
        }, 7000);

    } catch (error) {
        const resetStatus = document.getElementById('resetStatus');
        
        // Enhanced error message with professional styling
        resetStatus.innerHTML = `
            <div style="
                color: #ff6b6b; 
                line-height: 1.6; 
                background: rgba(255, 107, 107, 0.1); 
                padding: 15px; 
                border-radius: 8px; 
                border-left: 4px solid #ff6b6b;
                margin-top: 15px;
            ">
                <div style="display: flex; align-items: center; margin-bottom: 8px;">
                    <span style="font-size: 18px; margin-right: 8px;">❌</span>
                    <strong style="font-size: 16px;">Failed to send reset email</strong>
                </div>
                <div style="color: #b3b3b3; font-size: 14px; line-height: 1.5;">
                    <p style="margin: 5px 0;">${error.message || 'Please try again later'}</p>
                    <p style="margin: 5px 0; padding-top: 8px; border-top: 1px solid rgba(179, 179, 179, 0.2);">
                        💡 Make sure the email address is correct and try again
                    </p>
                </div>
            </div>
        `;
        
        document.getElementById('resetBtn').disabled = false;
        document.getElementById('resetBtn').innerHTML = 'Send Reset Link';
    }
}

// Event listeners for password reset
document.addEventListener('DOMContentLoaded', () => {
    const forgotPasswordLink = document.getElementById('forgotPassword');
    const resetModal = document.getElementById('resetModal');
    const closeModal = document.querySelector('.close-modal');
    const resetBtn = document.getElementById('resetBtn');

    forgotPasswordLink.addEventListener('click', (e) => {
        e.preventDefault();
        resetModal.style.display = 'block';
    });

    closeModal.addEventListener('click', () => {
        resetModal.style.display = 'none';
    });

    resetBtn.addEventListener('click', handlePasswordReset);

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === resetModal) {
            resetModal.style.display = 'none';
        }
    });
});

// Handle Logout
async function handleLogout() {
  try {
    await signOut(auth);
    window.location.href = 'index.html';
  } catch (error) {
    showError(error.message);
  }
}

// Show Reset Modal
function showResetModal(e) {
  e.preventDefault();
  elements.resetModal.style.display = 'flex';
  elements.resetEmail.value = elements.loginEmail?.value || '';
}

// Load User Data
function loadUserData(user) {
  displayMovies();
}

let allFetchedMovies = [];
let showingMyList = false;
let isLoading = false;
let currentPage = 1;
const moviesPerPage = 20;

// Make movies available globally for advanced features
window.allFetchedMovies = allFetchedMovies;

function getMyList() {
    const myList = localStorage.getItem('myList');
    return myList ? JSON.parse(myList) : [];
}

function saveToMyList(movie) {
    const myList = getMyList();
    if (!myList.some(item => item.id === movie.id)) {
        myList.push(movie);
        localStorage.setItem('myList', JSON.stringify(myList));
        return true;
    }
    return false;
}

function removeFromMyList(movieId) {
    const myList = getMyList();
    const updatedList = myList.filter(movie => movie.id !== movieId);
    localStorage.setItem('myList', JSON.stringify(updatedList));
}

function isInMyList(movieId) {
  return getMyList().includes(movieId);
}

function toggleMyList(movieId, button) {
  let list = getMyList();
  const isAdded = list.includes(movieId);
  
  if (isAdded) {
    list = list.filter(id => id !== movieId);
    localStorage.setItem('myList', JSON.stringify(list));
    button.classList.remove('added');
    button.textContent = 'Add to My List';
    showToast('Removed from My List');
    
    // Track removal from list
    if (window.advancedFeatures) {
      window.advancedFeatures.analytics.trackMovieInteraction(movieId, 'remove_from_list');
    }
  } else {
    list.push(movieId);
    localStorage.setItem('myList', JSON.stringify(list));
    button.classList.add('added');
    button.textContent = 'Remove from My List';
    showToast('Added to My List');
    
    // Track addition to list
    if (window.advancedFeatures) {
      window.advancedFeatures.analytics.trackMovieInteraction(movieId, 'add_to_list');
    }
  }
  
  // Update My List view if active
  if (showingMyList) {
    displayMyList();
  }
}

async function displayMyList() {
  const movieGrid = document.getElementById('movieGrid');
  const sectionTitle = document.querySelector('.section-header h2');
  showingMyList = true;
  
  if (!movieGrid) return;
  
  const myList = getMyList();
  const myListMovies = allFetchedMovies.filter(movie => myList.includes(movie.id));
  
  // Update section title
  if (sectionTitle) {
    sectionTitle.textContent = 'My List';
  }
  
  if (myListMovies.length === 0) {
    movieGrid.innerHTML = `
      <div class="no-movies">
        <h3>Your list is empty</h3>
        <p>Add some movies to watch later!</p>
      </div>`;
    return;
  }
  
  renderMovies(myListMovies);
  
  // Update active navigation state
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.remove('active');
  });
  document.getElementById('myListNav')?.classList.add('active');
  document.getElementById('myListMobileNav')?.classList.add('active');
  
  // Reset genre filters
  document.querySelectorAll('.genre-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector('[data-genre="all"]')?.classList.add('active');
}

function displayAllMovies() {
  const movieGrid = document.getElementById('movieGrid');
  const sectionTitle = document.querySelector('.section-header h2');
  showingMyList = false;
  
  if (!movieGrid || !allFetchedMovies.length) return;
  
  // Update section title
  if (sectionTitle) {
    sectionTitle.textContent = 'Popular Movies';
  }
  
  renderMovies(allFetchedMovies);
  
  // Update active navigation state
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.remove('active');
  });
  document.getElementById('allMoviesNav')?.classList.add('active');
  
  // Reset genre filters
  document.querySelectorAll('.genre-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector('[data-genre="all"]')?.classList.add('active');
}

// Display Recommendations
function displayRecommendations() {
  const movieGrid = document.getElementById('movieGrid');
  const sectionTitle = document.querySelector('.section-header h2');
  
  if (!movieGrid || !window.smartRecommendations) return;
  
  const recommendations = window.smartRecommendations.getRecommendations(allFetchedMovies, 20);
  
  // Update section title
  if (sectionTitle) {
    sectionTitle.textContent = 'Recommended For You';
  }
  
  if (recommendations.length === 0) {
    movieGrid.innerHTML = `
      <div class="no-movies">
        <h3>No recommendations yet</h3>
        <p>Watch some movies to get personalized recommendations!</p>
      </div>`;
    return;
  }
  
  renderMovies(recommendations);
  
  // Reset genre filters
  document.querySelectorAll('.genre-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector('[data-genre="all"]')?.classList.add('active');
}

// Display Watch History
function displayWatchHistory() {
  const movieGrid = document.getElementById('movieGrid');
  const sectionTitle = document.querySelector('.section-header h2');
  
  if (!movieGrid || !window.watchHistory) return;
  
  const history = window.watchHistory.getHistory();
  
  // Update section title
  if (sectionTitle) {
    sectionTitle.textContent = 'Recently Watched';
  }
  
  if (history.length === 0) {
    movieGrid.innerHTML = `
      <div class="no-movies">
        <h3>No watch history</h3>
        <p>Start watching movies to see your history here!</p>
      </div>`;
    return;
  }
  
  renderMovies(history);
  
  // Reset genre filters
  document.querySelectorAll('.genre-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector('[data-genre="all"]')?.classList.add('active');
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 2000);
  }, 100);
}

function createMovieCard(movie) {
    const inList = isInMyList(movie.id);
    const genres = movie.genre_ids
        ?.map(id => GENRES[id])
        .slice(0, 2)
        .join(', ') || 'N/A';
    
    const userRating = window.movieRating ? window.movieRating.getRating(movie.id) : 0;
    const ratingDisplay = userRating > 0 ? `Your Rating: ${'★'.repeat(userRating)}${'☆'.repeat(5-userRating)}` : '';
        
    return `
        <div class="movie-card-wrapper" data-genres="${movie.genre_ids ? movie.genre_ids.join(',') : ''}">
            <div class="movie-card" data-movie-id="${movie.id}">
                <img src="${IMG_BASE_URL}${movie.poster_path}" 
                     data-src="${IMG_BASE_URL}${movie.poster_path}" 
                     alt="${movie.title}" 
                     class="lazy" 
                     loading="lazy">
                <div class="movie-info">
                    <h3>${movie.title}</h3>
                    <p class="year">${movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}</p>
                    <p class="genres">${genres}</p>
                    ${ratingDisplay ? `<p class="user-rating">${ratingDisplay}</p>` : ''}
                </div>
                <div class="movie-actions">
                    <div class="rating-stars">
                        ${[1,2,3,4,5].map(star => 
                            `<span class="star ${star <= userRating ? 'filled' : ''}" 
                                   data-rating="${star}" 
                                   onclick="rateMovie(${movie.id}, ${star})">★</span>`
                        ).join('')}
                    </div>
                </div>
                <div class="trailer-preview"></div>
            </div>
            <div class="card-buttons">
                <button class="my-list-btn${inList ? ' added' : ''}" data-movie-id="${movie.id}">
                    <i class="fas fa-${inList ? 'check' : 'plus'}"></i>
                    ${inList ? 'In List' : 'Add to List'}
                </button>
                <button class="info-btn" onclick="showMovieInfo(${movie.id})">
                    <i class="fas fa-info-circle"></i> Info
                </button>
            </div>
        </div>
    `;
}

function renderMovies(movies) {
  const movieGrid = document.getElementById('movieGrid');
  if (!movieGrid) return;
  
  movieGrid.innerHTML = movies.map(createMovieCard).join('');
  
  // Add event listeners for my-list buttons
  document.querySelectorAll('.my-list-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const movieId = parseInt(btn.getAttribute('data-movie-id'));
      toggleMyList(movieId, btn);
    });
  });

  // Add trailer hover events
  addTrailerHoverEvents();
}

async function displayMovies() {
  if (isLoading) return;
  isLoading = true;
  
  const loadingContainer = document.getElementById('loadingContainer');
  const movieGrid = document.getElementById('movieGrid');
  
  try {
    // Show loading state
    if (loadingContainer) loadingContainer.classList.remove('hidden');
    if (movieGrid) movieGrid.classList.add('loading');
    
    const movies = await fetchAllMovies();
    
    if (movies.length === 0) {
      throw new Error('No movies available. Please try again later.');
    }
    
    allFetchedMovies = movies;
    
    // Update global reference for advanced features
    window.allFetchedMovies = allFetchedMovies;
    renderMovies(movies);
    
    // Show message if using fallback data
    if (movies === FALLBACK_MOVIES) {
      showError('Using offline movie data. Some features may be limited.');
    }
  } catch (error) {
    console.error('Error displaying movies:', error);
    showError(error.message);
  } finally {
    isLoading = false;
    // Hide loading state
    if (loadingContainer) loadingContainer.classList.add('hidden');
    if (movieGrid) movieGrid.classList.remove('loading');
  }
}

async function fetchFromEndpoint(endpoint) {
  try {
    console.log(`Fetching from endpoint: ${endpoint}`);
    const url = `https://api.themoviedb.org/3${endpoint}?api_key=${TMDB_API_KEY}&language=en-US&page=1`;
    console.log('Request URL:', url);
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }
    
    const data = await response.json();
    console.log(`Successfully fetched ${data.results?.length || 0} movies from ${endpoint}`);
    return data.results || [];
  } catch (error) {
    console.error(`Error fetching from ${endpoint}:`, error);
    
    // Try backup API key
    try {
      console.log('Trying backup API key...');
      const backupUrl = `https://api.themoviedb.org/3${endpoint}?api_key=${BACKUP_API_KEY}&language=en-US&page=1`;
      const backupResponse = await fetch(backupUrl);
      
      if (!backupResponse.ok) {
        throw new Error('Backup API request also failed');
      }
      
      const backupData = await backupResponse.json();
      console.log(`Successfully fetched ${backupData.results?.length || 0} movies with backup key`);
      return backupData.results || [];
    } catch (backupError) {
      console.error('Backup API request failed:', backupError);
      console.log('Using fallback movie data');
      return FALLBACK_MOVIES;
    }
  }
}

async function fetchAllMovies() {
  try {
    const [popular, topRated] = await Promise.all([
      fetchFromEndpoint('/movie/popular'),
      fetchFromEndpoint('/movie/top_rated')
    ]);
    
    // Combine and remove duplicates
    const allMovies = [...popular, ...topRated];
    const uniqueMovies = Array.from(new Map(allMovies.map(movie => [movie.id, movie])).values());
    return uniqueMovies;
  } catch (error) {
    console.error('Error fetching movies:', error);
    return FALLBACK_MOVIES;
  }
}

async function checkApiConnectivity() {
  try {
    const response = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=1`);
    if (response.ok) {
      console.log('API connectivity check successful');
      return true;
    }
    return false;
  } catch (error) {
    console.error('API connectivity check failed:', error);
    // Try backup key
    try {
      const backupResponse = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${BACKUP_API_KEY}&language=en-US&page=1`);
      if (backupResponse.ok) {
        console.log('Backup API connectivity check successful');
        return true;
      }
    } catch (backupError) {
      console.error('Backup API connectivity check failed:', backupError);
    }
    return true; // Return true because we have fallback data
  }
}

function addTrailerHoverEvents() {
  document.querySelectorAll('.movie-card').forEach(card => {
    card.addEventListener('mouseenter', async () => {
      const movieId = card.getAttribute('data-movie-id');
      const previewDiv = card.querySelector('.trailer-preview');
      
      try {
        const response = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${TMDB_API_KEY}`);
        const data = await response.json();
        const trailer = data.results.find(v => v.type === 'Trailer' && v.site === 'YouTube');
        
        if (trailer) {
          previewDiv.innerHTML = `
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=1&controls=0&showinfo=0&loop=1&playlist=${trailer.key}"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          `;
        } else {
          previewDiv.innerHTML = '<div class="no-trailer">No trailer available</div>';
        }
      } catch (error) {
        console.error('Error fetching trailer:', error);
        previewDiv.innerHTML = '<div class="no-trailer">Error loading trailer</div>';
      }
    });

    card.addEventListener('mouseleave', () => {
      const previewDiv = card.querySelector('.trailer-preview');
      previewDiv.innerHTML = '';
    });
  });
}

// Initialize movies when on home page
if (window.location.pathname.includes('home.html')) {
  displayMovies().then(() => {
    // Setup genre filters after movies are loaded
    setupGenreFilters();
    // Setup navigation functionality
    setupNavigation();
  });
  
  // Add search functionality
  const searchBar = document.getElementById('searchBar');
  if (searchBar) {
    searchBar.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      const movieCards = document.querySelectorAll('.movie-card-wrapper');
      
      movieCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        card.style.display = title.includes(query) ? 'flex' : 'none';
      });
    });
  }
}

// Setup Navigation Functionality
function setupNavigation() {
  const allMoviesNav = document.getElementById('allMoviesNav');
  const myListNav = document.getElementById('myListNav');
  const recommendationsNav = document.getElementById('recommendationsNav');
  const historyNav = document.getElementById('historyNav');
  
  if (allMoviesNav) {
    allMoviesNav.addEventListener('click', (e) => {
      e.preventDefault();
      displayAllMovies();
      updateActiveNavigation('allMoviesNav');
    });
  }
  
  if (myListNav) {
    myListNav.addEventListener('click', (e) => {
      e.preventDefault();
      displayMyList();
      updateActiveNavigation('myListNav');
    });
  }

  if (recommendationsNav) {
    recommendationsNav.addEventListener('click', (e) => {
      e.preventDefault();
      displayRecommendations();
      updateActiveNavigation('recommendationsNav');
    });
  }

  if (historyNav) {
    historyNav.addEventListener('click', (e) => {
      e.preventDefault();
      displayWatchHistory();
      updateActiveNavigation('historyNav');
    });
  }
}

function updateActiveNavigation(activeId) {
  // Remove active class from all nav links
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.remove('active');
  });
  
  // Add active class to the clicked nav
  const activeElement = document.getElementById(activeId);
  if (activeElement) {
    activeElement.classList.add('active');
  }
}

// Genre Filters
function setupGenreFilters() {
    const genreButtons = document.querySelectorAll('.genre-btn');
    
    genreButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            genreButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const selectedGenre = button.dataset.genre;
            filterMoviesByGenre(selectedGenre);
        });
    });
}

function filterMoviesByGenre(selectedGenre) {
    console.log('Filtering by genre:', selectedGenre);
    const movieGrid = document.getElementById('movieGrid');
    if (!movieGrid) return;

    // Get current movies based on view
    const myList = getMyList();
    const baseMovies = showingMyList ? 
        allFetchedMovies.filter(movie => myList.includes(movie.id)) : 
        allFetchedMovies;

    console.log('Base movies count:', baseMovies.length);

    if (selectedGenre === 'all') {
        renderMovies(baseMovies);
        return;
    }

    // Find genre ID from the GENRES object
    const genreId = Object.entries(GENRES).find(([id, name]) => 
        name.toLowerCase() === selectedGenre.toLowerCase()
    )?.[0];

    console.log('Found genre ID:', genreId, 'for genre:', selectedGenre);

    if (!genreId) {
        console.log('No genre ID found for:', selectedGenre);
        return;
    }

    const filteredMovies = baseMovies.filter(movie => 
        movie.genre_ids && movie.genre_ids.includes(Number(genreId))
    );

    console.log('Filtered movies count:', filteredMovies.length);

    if (filteredMovies.length === 0) {
        movieGrid.innerHTML = `
            <div class="no-movies">
                <h3>No ${selectedGenre} movies found</h3>
                <p>Try selecting a different genre</p>
            </div>`;
        return;
    }

    renderMovies(filteredMovies);
}

// My List Setup
function setupMyList() {
  const myListBtn = document.getElementById('myListNav');
  let showingMyList = false;
  
  function getMyList() {
    const list = localStorage.getItem('myList');
    return list ? JSON.parse(list) : [];
  }

  function toggleMyList() {
    showingMyList = !showingMyList;
    myListBtn.classList.toggle('active', showingMyList);
    
    if (showingMyList) {
      const myList = getMyList();
      const myListMovies = allFetchedMovies.filter(movie => 
        myList.includes(movie.id)
      );
      renderMovies(myListMovies);
    } else {
      renderMovies(allFetchedMovies);
    }
  }

  myListBtn.addEventListener('click', (e) => {
    e.preventDefault();
    toggleMyList();
  });
}

// Helper Functions
function toggleLoading(button, isLoading) {
  const spinner = button.querySelector('.spinner');
  const text = button.querySelector('.btn-text');
  
  if (isLoading) {
    spinner.style.display = 'block';
    text.style.display = 'none';
    button.disabled = true;
  } else {
    spinner.style.display = 'none';
    text.style.display = 'block';
    button.disabled = false;
  }
}

function showError(message, element = null) {
  const target = element || document.getElementById('errorMessage');
  if (!target) {
    console.error('Error message element not found:', message);
    return;
  }
  target.textContent = message;
  target.style.display = 'block';
  setTimeout(() => {
    target.style.display = 'none';
  }, 5000);
}

// New utility functions for unique features
function playMovie(movieId) {
  const movie = allFetchedMovies.find(m => m.id === movieId);
  if (movie && window.watchHistory) {
    window.watchHistory.addToHistory(movie);
    showToast(`Playing ${movie.title}`);
    
    // Simulate movie playback
    setTimeout(() => {
      showToast('Movie added to watch history');
    }, 2000);
  }
}

function rateMovie(movieId, rating) {
  if (window.movieRating) {
    window.movieRating.rateMovie(movieId, rating);
    const movie = allFetchedMovies.find(m => m.id === movieId);
    showToast(`Rated ${movie?.title}: ${rating} stars`);
    
    // Track movie rating in analytics
    if (window.advancedFeatures) {
      window.advancedFeatures.trackMovieRating(movieId, rating);
    }
    
    // Update the star display
    const movieCard = document.querySelector(`[data-movie-id="${movieId}"]`);
    if (movieCard) {
      const stars = movieCard.querySelectorAll('.star');
      stars.forEach((star, index) => {
        star.classList.toggle('filled', index < rating);
      });
    }
  }
}

async function showMovieInfo(movieId) {
  const movie = allFetchedMovies.find(m => m.id === movieId);
  if (!movie) return;

  // Track movie view in analytics
  if (window.advancedFeatures) {
    window.advancedFeatures.trackMovieView(movieId);
  }

  // Show loading modal first
  const loadingModal = document.createElement('div');
  loadingModal.className = 'movie-info-modal';
  loadingModal.innerHTML = `
    <div class="modal-content">
      <span class="close-modal" onclick="this.parentElement.parentElement.remove()">&times;</span>
      <div class="loading-info">
        <i class="fas fa-spinner fa-spin"></i>
        <p>Loading movie details...</p>
      </div>
    </div>
  `;
  document.body.appendChild(loadingModal);

  try {
    // Fetch detailed movie information including cast and crew
    const [movieDetails, credits] = await Promise.all([
      fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${TMDB_API_KEY}&language=en-US`),
      fetch(`https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${TMDB_API_KEY}`)
    ]);

    let detailedMovie = movie;
    let cast = [];
    let director = null;
    let producers = [];
    let writer = null;

    if (movieDetails.ok) {
      detailedMovie = await movieDetails.json();
    }

    if (credits.ok) {
      const creditsData = await credits.json();
      cast = creditsData.cast ? creditsData.cast.slice(0, 6) : []; // Get top 6 actors
      director = creditsData.crew ? creditsData.crew.find(person => person.job === 'Director') : null;
      
      // Get producers
      const producers = creditsData.crew ? 
        creditsData.crew.filter(person => person.job === 'Producer' || person.job === 'Executive Producer').slice(0, 3) : [];
      
      // Get writer
      const writer = creditsData.crew ? 
        creditsData.crew.find(person => person.job === 'Writer' || person.job === 'Screenplay') : null;
    }

    const genres = detailedMovie.genres 
      ? detailedMovie.genres.map(g => g.name).join(', ')
      : (movie.genre_ids?.map(id => GENRES[id]).join(', ') || 'N/A');
    
    const userRating = window.movieRating ? window.movieRating.getRating(movie.id) : 0;
    const overview = detailedMovie.overview || 'No description available for this movie.';
    const runtime = detailedMovie.runtime ? `${detailedMovie.runtime} min` : 'N/A';
    const budget = detailedMovie.budget ? `$${(detailedMovie.budget / 1000000).toFixed(1)}M` : 'N/A';
    const revenue = detailedMovie.revenue ? `$${(detailedMovie.revenue / 1000000).toFixed(1)}M` : 'N/A';
    const rating = detailedMovie.vote_average ? detailedMovie.vote_average.toFixed(1) : 'N/A';
    const voteCount = detailedMovie.vote_count || 0;

    // Remove loading modal and show detailed modal
    loadingModal.remove();

    const modal = document.createElement('div');
    modal.className = 'movie-info-modal';
    modal.innerHTML = `
      <div class="modal-content enhanced">
        <span class="close-modal" onclick="this.parentElement.parentElement.remove()">&times;</span>
        <div class="movie-details-enhanced">
          <div class="movie-poster">
            <img src="${IMG_BASE_URL}${detailedMovie.poster_path}" alt="${detailedMovie.title}">
            <div class="rating-badge">
              <i class="fas fa-star"></i>
              <span>${rating}</span>
            </div>
          </div>
          
          <div class="movie-info-content">
            <h2>${detailedMovie.title}</h2>
            
            <div class="movie-meta">
              <span class="year">${detailedMovie.release_date ? detailedMovie.release_date.split('-')[0] : 'N/A'}</span>
              <span class="runtime">${runtime}</span>
              <span class="rating-count">${voteCount} votes</span>
            </div>

            <div class="genres-tags">
              ${genres.split(', ').map(genre => `<span class="genre-tag">${genre}</span>`).join('')}
            </div>

            <div class="overview">
              <h3>Overview</h3>
              <p>${overview}</p>
            </div>

            <div class="movie-crew">
              ${director ? `
                <div class="crew-info">
                  <h4>Director</h4>
                  <p>${director.name}</p>
                </div>
              ` : ''}

              ${writer ? `
                <div class="crew-info">
                  <h4>Writer</h4>
                  <p>${writer.name}</p>
                </div>
              ` : ''}

              ${producers.length > 0 ? `
                <div class="crew-info">
                  <h4>Producers</h4>
                  <p>${producers.map(p => p.name).join(', ')}</p>
                </div>
              ` : ''}
            </div>

            ${cast.length > 0 ? `
              <div class="cast-info">
                <h3>Cast</h3>
                <div class="cast-grid">
                  ${cast.map(actor => `
                    <div class="cast-member">
                      <img src="${actor.profile_path ? IMG_BASE_URL + actor.profile_path : 'https://via.placeholder.com/100x150?text=No+Image'}" 
                           alt="${actor.name}" 
                           onerror="this.src='https://via.placeholder.com/100x150?text=No+Image'">
                      <div class="actor-info">
                        <p class="actor-name">${actor.name}</p>
                        <p class="character-name">${actor.character || 'Character name not available'}</p>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <div class="movie-stats">
              <div class="stat">
                <span class="stat-label">Budget:</span>
                <span class="stat-value">${budget}</span>
              </div>
              <div class="stat">
                <span class="stat-label">Revenue:</span>
                <span class="stat-value">${revenue}</span>
              </div>
            </div>

            ${userRating > 0 ? `
              <div class="user-rating-display">
                <h3>Your Rating</h3>
                <p>${'★'.repeat(userRating)}${'☆'.repeat(5-userRating)}</p>
              </div>
            ` : ''}
            
            <div class="modal-actions">
              <button class="play-action-btn" onclick="playMovie(${movie.id}); this.closest('.movie-info-modal').remove();">
                <i class="fas fa-play"></i> Play Movie
              </button>
              <button class="list-action-btn ${isInMyList(movie.id) ? 'added' : ''}" onclick="toggleMyListFromModal(${movie.id}, this)">
                <i class="fas fa-${isInMyList(movie.id) ? 'check' : 'plus'}"></i>
                ${isInMyList(movie.id) ? 'In My List' : 'Add to My List'}
              </button>
              <button class="rate-action-btn" onclick="showRatingInterface(${movie.id})">
                <i class="fas fa-star"></i> Rate Movie
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);

    // Add click outside to close
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });

  } catch (error) {
    console.error('Error fetching movie details:', error);
    
    // Remove loading modal and show basic info
    loadingModal.remove();
    
    const genres = movie.genre_ids?.map(id => GENRES[id]).join(', ') || 'N/A';
    const userRating = window.movieRating ? window.movieRating.getRating(movie.id) : 0;
    
    const modal = document.createElement('div');
    modal.className = 'movie-info-modal';
    modal.innerHTML = `
      <div class="modal-content">
        <span class="close-modal" onclick="this.parentElement.parentElement.remove()">&times;</span>
        <div class="movie-details">
          <img src="${IMG_BASE_URL}${movie.poster_path}" alt="${movie.title}">
          <div class="movie-text">
            <h2>${movie.title}</h2>
            <p><strong>Release Date:</strong> ${movie.release_date || 'N/A'}</p>
            <p><strong>Genres:</strong> ${genres}</p>
            <p><strong>Overview:</strong> ${movie.overview || 'No overview available.'}</p>
            ${userRating > 0 ? `<p><strong>Your Rating:</strong> ${'★'.repeat(userRating)}${'☆'.repeat(5-userRating)}</p>` : ''}
            <div class="modal-actions">
              <button onclick="playMovie(${movie.id}); this.parentElement.parentElement.parentElement.parentElement.remove();">
                <i class="fas fa-play"></i> Play
              </button>
              <button onclick="toggleMyList(${movie.id}, this)">
                ${isInMyList(movie.id) ? 'Remove from List' : 'Add to List'}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
  }
}

// Initialize the app
document.addEventListener('DOMContentLoaded', init);

// Make functions globally accessible for onclick handlers
window.showMovieInfo = showMovieInfo;
window.playMovie = playMovie;
window.rateMovie = rateMovie;
window.toggleMyListFromModal = toggleMyListFromModal;
window.submitRating = submitRating;

// Helper functions for enhanced movie info modal
function toggleMyListFromModal(movieId, button) {
  let list = getMyList();
  const isAdded = list.includes(movieId);
  
  if (isAdded) {
    list = list.filter(id => id !== movieId);
    localStorage.setItem('myList', JSON.stringify(list));
    button.classList.remove('added');
    button.innerHTML = '<i class="fas fa-plus"></i> Add to My List';
    showToast('Removed from My List');
    
    // Track removal from list
    if (window.advancedFeatures) {
      window.advancedFeatures.analytics.trackMovieInteraction(movieId, 'remove_from_list');
    }
  } else {
    list.push(movieId);
    localStorage.setItem('myList', JSON.stringify(list));
    button.classList.add('added');
    button.innerHTML = '<i class="fas fa-check"></i> In My List';
    showToast('Added to My List');
    
    // Track addition to list
    if (window.advancedFeatures) {
      window.advancedFeatures.analytics.trackMovieInteraction(movieId, 'add_to_list');
    }
  }
  
  // Update My List view if active
  if (showingMyList) {
    displayMyList();
  }
}

function showRatingInterface(movieId) {
  const existingInterface = document.querySelector('.rating-interface-modal');
  if (existingInterface) existingInterface.remove();

  const modal = document.createElement('div');
  modal.className = 'rating-interface-modal';
  modal.innerHTML = `
    <div class="rating-modal-content">
      <h3>Rate this movie</h3>
      <div class="rating-stars-large">
        ${[1,2,3,4,5].map(star => 
          `<span class="star-large" data-rating="${star}" onclick="submitRating(${movieId}, ${star})">☆</span>`
        ).join('')}
      </div>
      <p>Click a star to rate</p>
      <button onclick="this.parentElement.parentElement.remove()">Cancel</button>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Add hover effects
  const stars = modal.querySelectorAll('.star-large');
  stars.forEach((star, index) => {
    star.addEventListener('mouseenter', () => {
      stars.forEach((s, i) => {
        s.style.color = i <= index ? '#ffd700' : '#666';
      });
    });
    
    star.addEventListener('mouseleave', () => {
      stars.forEach(s => s.style.color = '#666');
    });
  });
}

function submitRating(movieId, rating) {
  if (window.movieRating) {
    window.movieRating.rateMovie(movieId, rating);
    const movie = allFetchedMovies.find(m => m.id === movieId);
    showToast(`Rated ${movie?.title}: ${rating} stars`);
    
    // Track movie rating in analytics
    if (window.advancedFeatures) {
      window.advancedFeatures.trackMovieRating(movieId, rating);
    }
    
    // Close rating interface
    document.querySelector('.rating-interface-modal')?.remove();
    
    // Update the main movie info modal if open
    const movieModal = document.querySelector('.movie-info-modal');
    if (movieModal) {
      const userRatingDiv = movieModal.querySelector('.user-rating-display');
      if (userRatingDiv) {
        userRatingDiv.innerHTML = `
          <h3>Your Rating</h3>
          <p>${'★'.repeat(rating)}${'☆'.repeat(5-rating)}</p>
        `;
      } else {
        // Add user rating section if it doesn't exist
        const movieContent = movieModal.querySelector('.movie-info-content');
        const ratingDiv = document.createElement('div');
        ratingDiv.className = 'user-rating-display';
        ratingDiv.innerHTML = `
          <h3>Your Rating</h3>
          <p>${'★'.repeat(rating)}${'☆'.repeat(5-rating)}</p>
        `;
        movieContent.insertBefore(ratingDiv, movieContent.querySelector('.modal-actions'));
      }
    }
  }
}

// Add this CSS to your style.css file
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  .toast {
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%) translateY(100px);
    background-color: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 12px 24px;
    border-radius: 4px;
    z-index: 1000;
    opacity: 0;
    transition: all 0.3s ease;
  }

  .toast.show {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }

  .my-list-btn {
    transition: all 0.3s ease;
  }

  .my-list-btn.added {
    background-color: #e50914;
    color: white;
  }

  .movie-card img {
    transition: transform 0.3s ease;
  }

  .movie-card:hover img {
    transform: scale(1.05);
  }

  .no-movies {
    grid-column: 1 / -1;
    text-align: center;
    color: #999;
    padding: 40px 20px;
  }

  .movie-crew {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 15px;
    margin: 20px 0;
    padding: 15px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 8px;
  }

  .crew-info h4 {
    color: #e50914;
    font-size: 14px;
    font-weight: 600;
    margin: 0 0 5px 0;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .crew-info p {
    color: #b3b3b3;
    font-size: 14px;
    margin: 0;
    line-height: 1.4;
  }

  .movie-details-enhanced .movie-info-content h3 {
    color: #ffffff;
    font-size: 18px;
    margin: 20px 0 10px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    padding-bottom: 5px;
  }
`;
document.head.appendChild(styleSheet);

// ===== ADVANCED FEATURES INTEGRATION =====

// Function to demonstrate advanced features usage
function demonstrateAdvancedFeatures() {
  if (!window.advancedFeatures) {
    console.log('Advanced features not loaded yet');
    return;
  }

  console.log('🎬 Netflix Clone Advanced Features Demo:');
  console.log('==========================================');
  
  // Get user analytics insights
  const insights = window.advancedFeatures.getAnalyticsInsights();
  console.log('📊 User Analytics:', insights);
  
  // Get user preferences
  console.log('👤 User Preferences:', window.advancedFeatures.analytics.preferences);
  
  // Get trending movies (example usage)
  window.advancedFeatures.getTrendingMovies().then(trending => {
    console.log('🔥 Trending Movies:', trending.slice(0, 5).map(m => m.title));
  });
  
  // Create a watch party room
  const roomId = window.advancedFeatures.createWatchParty();
  console.log('🎉 Watch Party Room Created:', roomId);
  
  console.log('==========================================');
  console.log('💡 How to use in your code:');
  console.log('window.advancedFeatures.trackMovieView(movieId);');
  console.log('window.advancedFeatures.trackMovieRating(movieId, rating);');
  console.log('const trending = await window.advancedFeatures.getTrendingMovies();');
  console.log('const insights = window.advancedFeatures.getAnalyticsInsights();');
  console.log('const roomId = window.advancedFeatures.createWatchParty();');
}

// Wait for advanced features to load and then demonstrate
setTimeout(() => {
  if (window.advancedFeatures) {
    demonstrateAdvancedFeatures();
  }
}, 2000);

// Make demo function available globally
window.demonstrateAdvancedFeatures = demonstrateAdvancedFeatures;