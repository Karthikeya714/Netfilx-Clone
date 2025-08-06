// ===== ADVANCED NETFLIX CLONE FEATURES =====

// ===== Image Lazy Loading and Performance Optimization =====
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
        }
    });
});

// Initialize lazy loading for movie posters
function initializeLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ===== Service Worker for Offline Functionality =====
if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js')
        .then(registration => {
            console.log('SW Registered');
        })
        .catch(error => {
            console.log('SW Registration Failed:', error);
        });
}

// ===== Watch Party Functionality =====
class WatchParty {
    constructor() {
        this.socket = null;
        this.participants = [];
        this.roomId = null;
        this.isHost = false;
    }
    
    // Initialize WebSocket connection
    connect() {
        try {
            this.socket = new WebSocket('ws://localhost:8080');
            this.setupSocketListeners();
        } catch (error) {
            console.log('WebSocket connection failed - running in demo mode');
            this.simulateWatchParty();
        }
    }
    
    setupSocketListeners() {
        this.socket.onopen = () => {
            console.log('Watch party connected');
        };
        
        this.socket.onmessage = (event) => {
            const data = JSON.parse(event.data);
            this.handleMessage(data);
        };
        
        this.socket.onclose = () => {
            console.log('Watch party disconnected');
        };
    }
    
    syncPlayback(currentTime, action) {
        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify({
                type: 'sync',
                time: currentTime,
                action: action,
                roomId: this.roomId
            }));
        }
    }
    
    handleMessage(data) {
        switch(data.type) {
            case 'sync':
                this.applySyncAction(data);
                break;
            case 'participant_joined':
                this.addParticipant(data.user);
                break;
            case 'participant_left':
                this.removeParticipant(data.user);
                break;
        }
    }
    
    applySyncAction(data) {
        // Apply synchronization actions
        console.log(`Sync action: ${data.action} at ${data.time}`);
    }
    
    simulateWatchParty() {
        // Demo mode for watch party
        console.log('Watch party running in demo mode');
    }
    
    createRoom() {
        this.roomId = this.generateRoomId();
        this.isHost = true;
        return this.roomId;
    }
    
    joinRoom(roomId) {
        this.roomId = roomId;
        this.isHost = false;
    }
    
    generateRoomId() {
        return Math.random().toString(36).substring(2, 15);
    }
    
    addParticipant(user) {
        this.participants.push(user);
        this.updateParticipantsList();
    }
    
    removeParticipant(user) {
        this.participants = this.participants.filter(p => p.id !== user.id);
        this.updateParticipantsList();
    }
    
    updateParticipantsList() {
        // Update UI with current participants
        console.log('Participants:', this.participants);
    }
}

// ===== User Analytics and Behavior Tracking =====
class UserAnalytics {
    constructor() {
        this.sessionData = [];
        this.preferences = this.loadPreferences();
    }
    
    trackMovieInteraction(movieId, action, duration = 0) {
        const data = {
            movieId,
            action, // 'view', 'like', 'watch', 'skip', 'rate', 'add_to_list'
            duration,
            timestamp: Date.now(),
            sessionId: this.getSessionId()
        };
        
        this.sessionData.push(data);
        this.saveAnalytics(data);
        this.updateUserPreferences(data);
    }
    
    saveAnalytics(data) {
        // Store in localStorage
        const analytics = this.getStoredAnalytics();
        analytics.push(data);
        localStorage.setItem('userAnalytics', JSON.stringify(analytics));
    }
    
    getStoredAnalytics() {
        const stored = localStorage.getItem('userAnalytics');
        return stored ? JSON.parse(stored) : [];
    }
    
    updateUserPreferences(data) {
        if (data.action === 'like' || data.action === 'rate' || data.duration > 300000) {
            // User engaged with content - update preferences
            this.analyzeAndUpdatePreferences(data.movieId);
        }
    }
    
    analyzeAndUpdatePreferences(movieId) {
        // Analyze user behavior and update genre preferences
        const movie = window.allFetchedMovies?.find(m => m.id === movieId);
        if (movie && movie.genre_ids) {
            movie.genre_ids.forEach(genreId => {
                this.preferences.genres[genreId] = (this.preferences.genres[genreId] || 0) + 1;
            });
            this.savePreferences();
        }
    }
    
    getRecommendations(movies, count = 10) {
        // Generate recommendations based on user preferences
        const scored = movies.map(movie => ({
            ...movie,
            score: this.calculateRecommendationScore(movie)
        }));
        
        return scored
            .sort((a, b) => b.score - a.score)
            .slice(0, count);
    }
    
    calculateRecommendationScore(movie) {
        let score = 0;
        
        if (movie.genre_ids) {
            movie.genre_ids.forEach(genreId => {
                score += this.preferences.genres[genreId] || 0;
            });
        }
        
        // Add other factors
        score += movie.vote_average * 0.5;
        score += Math.random() * 2; // Add some randomness
        
        return score;
    }
    
    loadPreferences() {
        const stored = localStorage.getItem('userPreferences');
        return stored ? JSON.parse(stored) : {
            genres: {},
            actors: {},
            directors: {},
            watchTime: {}
        };
    }
    
    savePreferences() {
        localStorage.setItem('userPreferences', JSON.stringify(this.preferences));
    }
    
    getSessionId() {
        let sessionId = sessionStorage.getItem('sessionId');
        if (!sessionId) {
            sessionId = Date.now().toString(36) + Math.random().toString(36);
            sessionStorage.setItem('sessionId', sessionId);
        }
        return sessionId;
    }
    
    generateInsights() {
        const analytics = this.getStoredAnalytics();
        const insights = {
            totalMoviesViewed: analytics.filter(a => a.action === 'view').length,
            totalWatchTime: analytics.reduce((sum, a) => sum + (a.duration || 0), 0),
            favoriteGenres: this.getFavoriteGenres(),
            viewingPattern: this.getViewingPattern(analytics)
        };
        
        return insights;
    }
    
    getFavoriteGenres() {
        const genreScores = Object.entries(this.preferences.genres)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5);
        
        return genreScores.map(([genreId, score]) => ({
            genre: window.GENRES?.[genreId] || 'Unknown',
            score
        }));
    }
    
    getViewingPattern(analytics) {
        const hourlyViews = {};
        analytics.forEach(item => {
            const hour = new Date(item.timestamp).getHours();
            hourlyViews[hour] = (hourlyViews[hour] || 0) + 1;
        });
        
        return hourlyViews;
    }
}

// ===== Enhanced Data Persistence (Firebase Firestore Integration) =====
class DataPersistence {
    constructor() {
        this.isFirebaseAvailable = false;
        this.initializeFirestore();
    }
    
    async initializeFirestore() {
        try {
            // This would require Firebase Firestore to be properly configured
            // For now, we'll use localStorage as fallback
            console.log('Firestore integration ready (demo mode)');
            this.isFirebaseAvailable = false; // Set to true when Firebase is configured
        } catch (error) {
            console.log('Firestore not available, using localStorage');
            this.isFirebaseAvailable = false;
        }
    }
    
    async saveUserPreferences(userId, preferences) {
        if (this.isFirebaseAvailable) {
            // await setDoc(doc(db, 'users', userId), preferences, { merge: true });
            console.log('Saving to Firestore:', preferences);
        } else {
            // Fallback to localStorage
            localStorage.setItem(`userPreferences_${userId}`, JSON.stringify(preferences));
        }
    }
    
    async getUserPreferences(userId) {
        if (this.isFirebaseAvailable) {
            // const docSnap = await getDoc(doc(db, 'users', userId));
            // return docSnap.exists() ? docSnap.data() : null;
            return null;
        } else {
            // Fallback to localStorage
            const stored = localStorage.getItem(`userPreferences_${userId}`);
            return stored ? JSON.parse(stored) : null;
        }
    }
    
    async saveWatchHistory(userId, history) {
        if (this.isFirebaseAvailable) {
            // await setDoc(doc(db, 'watchHistory', userId), { history }, { merge: true });
            console.log('Saving watch history to Firestore');
        } else {
            localStorage.setItem(`watchHistory_${userId}`, JSON.stringify(history));
        }
    }
    
    async getWatchHistory(userId) {
        if (this.isFirebaseAvailable) {
            // const docSnap = await getDoc(doc(db, 'watchHistory', userId));
            // return docSnap.exists() ? docSnap.data().history : [];
            return [];
        } else {
            const stored = localStorage.getItem(`watchHistory_${userId}`);
            return stored ? JSON.parse(stored) : [];
        }
    }
    
    async syncData(userId) {
        // Sync local data with cloud when connection is available
        const localPreferences = localStorage.getItem(`userPreferences_${userId}`);
        const localHistory = localStorage.getItem(`watchHistory_${userId}`);
        
        if (localPreferences) {
            await this.saveUserPreferences(userId, JSON.parse(localPreferences));
        }
        
        if (localHistory) {
            await this.saveWatchHistory(userId, JSON.parse(localHistory));
        }
    }
}

// ===== Advanced Movie Discovery Engine =====
class MovieDiscovery {
    constructor() {
        this.trendingCache = null;
        this.cacheExpiry = 60 * 60 * 1000; // 1 hour
    }
    
    async fetchTrendingMovies() {
        if (this.trendingCache && Date.now() - this.trendingCache.timestamp < this.cacheExpiry) {
            return this.trendingCache.data;
        }
        
        try {
            const response = await fetch(`https://api.themoviedb.org/3/trending/movie/week?api_key=${window.TMDB_API_KEY}`);
            const data = await response.json();
            
            this.trendingCache = {
                data: data.results,
                timestamp: Date.now()
            };
            
            return data.results;
        } catch (error) {
            console.error('Error fetching trending movies:', error);
            return [];
        }
    }
    
    async fetchMoviesByGenre(genreId, page = 1) {
        try {
            const response = await fetch(
                `https://api.themoviedb.org/3/discover/movie?api_key=${window.TMDB_API_KEY}&with_genres=${genreId}&page=${page}&sort_by=popularity.desc`
            );
            const data = await response.json();
            return data.results;
        } catch (error) {
            console.error('Error fetching movies by genre:', error);
            return [];
        }
    }
    
    async searchMoviesAdvanced(query, filters = {}) {
        const params = new URLSearchParams({
            api_key: window.TMDB_API_KEY,
            query: query,
            page: filters.page || 1
        });
        
        if (filters.year) params.append('year', filters.year);
        if (filters.genre) params.append('with_genres', filters.genre);
        
        try {
            const response = await fetch(`https://api.themoviedb.org/3/search/movie?${params}`);
            const data = await response.json();
            return data.results;
        } catch (error) {
            console.error('Error in advanced search:', error);
            return [];
        }
    }
    
    getPersonalizedRecommendations(userAnalytics, allMovies, count = 20) {
        if (!userAnalytics || !allMovies.length) return [];
        
        return userAnalytics.getRecommendations(allMovies, count);
    }
}

// ===== Initialize All Advanced Features =====
class AdvancedFeatures {
    constructor() {
        this.analytics = new UserAnalytics();
        this.watchParty = new WatchParty();
        this.dataPersistence = new DataPersistence();
        this.movieDiscovery = new MovieDiscovery();
        
        this.initialize();
    }
    
    initialize() {
        // Initialize lazy loading
        document.addEventListener('DOMContentLoaded', () => {
            initializeLazyLoading();
        });
        
        // Initialize analytics tracking
        this.setupAnalyticsTracking();
        
        // Initialize periodic data sync
        this.setupDataSync();
        
        console.log('🚀 Advanced Netflix features initialized!');
    }
    
    setupAnalyticsTracking() {
        // Track page views
        this.analytics.trackMovieInteraction('app', 'page_view');
        
        // Track movie card clicks
        document.addEventListener('click', (e) => {
            if (e.target.closest('.movie-card')) {
                const movieId = e.target.closest('.movie-card').dataset.movieId;
                if (movieId) {
                    this.analytics.trackMovieInteraction(movieId, 'card_click');
                }
            }
        });
    }
    
    setupDataSync() {
        // Sync data every 5 minutes if user is active
        setInterval(() => {
            if (document.visibilityState === 'visible') {
                const userId = this.getCurrentUserId();
                if (userId) {
                    this.dataPersistence.syncData(userId);
                }
            }
        }, 5 * 60 * 1000);
    }
    
    getCurrentUserId() {
        // Get current user ID from Firebase Auth or generate session ID
        return sessionStorage.getItem('sessionId') || 'anonymous';
    }
    
    // Public methods for integration with main app
    trackMovieView(movieId) {
        this.analytics.trackMovieInteraction(movieId, 'view');
    }
    
    trackMovieRating(movieId, rating) {
        this.analytics.trackMovieInteraction(movieId, 'rate', rating);
    }
    
    trackMovieWatch(movieId, duration) {
        this.analytics.trackMovieInteraction(movieId, 'watch', duration);
    }
    
    async getTrendingMovies() {
        return await this.movieDiscovery.fetchTrendingMovies();
    }
    
    getAnalyticsInsights() {
        return this.analytics.generateInsights();
    }
    
    createWatchParty() {
        return this.watchParty.createRoom();
    }
    
    joinWatchParty(roomId) {
        this.watchParty.joinRoom(roomId);
    }
}

// ===== Initialize and Export =====
window.advancedFeatures = new AdvancedFeatures();

// Export classes for global access
window.UserAnalytics = UserAnalytics;
window.WatchParty = WatchParty;
window.DataPersistence = DataPersistence;
window.MovieDiscovery = MovieDiscovery;

console.log('🎬 Netflix Clone Advanced Features Loaded Successfully!');