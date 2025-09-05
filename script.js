// API URLs
const API_BASE_URL = 'https://westream.su';
const MATCHES_ENDPOINT = '/matches/live';
const STREAM_ENDPOINT = '/stream';

// Sports categories mapping
const sportsCategories = [
    { id: "basketball", name: "Basketball" },
    { id: "football", name: "Football" },
    { id: "american-football", name: "American Football" },
    { id: "hockey", name: "Hockey" },
    { id: "baseball", name: "Baseball" },
    { id: "motor-sports", name: "Motor Sports" },
    { id: "fight", name: "Fight (UFC, Boxing)" },
    { id: "tennis", name: "Tennis" },
    { id: "rugby", name: "Rugby" },
    { id: "golf", name: "Golf" },
    { id: "billiards", name: "Billiards" },
    { id: "afl", name: "AFL" },
    { id: "darts", name: "Darts" },
    { id: "cricket", name: "Cricket" },
    { id: "other", name: "Other" }
];

// Sports data with provided images and text
const sportsData = [
    { 
        id: 1, 
        title: 'American Football', 
        category: 'Live Matches', 
        categoryId: 'american-football',
        image: 'https://cdn.builder.io/api/v1/image/assets/56c5f10b3f75431a8aefea2392d7e413/9b8cfe7ad707a0ab814b0f75e4db17289f8ad21d?placeholderIfAbsent=true' 
    },
    { 
        id: 2, 
        title: 'Basketball', 
        category: 'Live Games', 
        categoryId: 'basketball',
        image: 'https://cdn.builder.io/api/v1/image/assets/56c5f10b3f75431a8aefea2392d7e413/da5ca9b2fed8667d70a4bb3f51d425a200819f3f?placeholderIfAbsent=true' 
    },
    { 
        id: 3, 
        title: 'Football', 
        category: 'Live Matches', 
        categoryId: 'football',
        image: 'https://cdn.builder.io/api/v1/image/assets/56c5f10b3f75431a8aefea2392d7e413/cb4b85c2dc508d74bab690d5a734c2ea4ae46dac?placeholderIfAbsent=true' 
    },
    { 
        id: 4, 
        title: 'Baseball', 
        category: 'Live Games', 
        categoryId: 'baseball',
        image: 'https://cdn.builder.io/api/v1/image/assets/56c5f10b3f75431a8aefea2392d7e413/6bface20ba777c476bad501c991ba3865a87962f?placeholderIfAbsent=true' 
    },
    { 
        id: 5, 
        title: 'Hockey', 
        category: 'Live Games', 
        categoryId: 'hockey',
        image: 'https://cdn.builder.io/api/v1/image/assets/56c5f10b3f75431a8aefea2392d7e413/18a383080280b3b0adb445e9b02c1931f57f8a8b?placeholderIfAbsent=true' 
    },
    { 
        id: 6, 
        title: 'Fight', 
        category: 'Live Events', 
        categoryId: 'fight',
        image: 'https://cdn.builder.io/api/v1/image/assets/56c5f10b3f75431a8aefea2392d7e413/14ef8f5727698c246b4741c97cea250778422d8a?placeholderIfAbsent=true' 
    },
    { 
        id: 7, 
        title: 'Racing', 
        category: 'Live Events', 
        categoryId: 'motor-sports',
        image: 'https://cdn.builder.io/api/v1/image/assets/56c5f10b3f75431a8aefea2392d7e413/c8e72e63dca9fcf380b060f66012153de79898bb?placeholderIfAbsent=true' 
    },
    { 
        id: 8, 
        title: 'Tennis', 
        category: 'Live Matches', 
        categoryId: 'tennis',
        image: 'https://cdn.builder.io/api/v1/image/assets/56c5f10b3f75431a8aefea2392d7e413/c1a170173978abc3fe42e2bea4186b67fb96a817?placeholderIfAbsent=true' 
    },
    { 
        id: 9, 
        title: 'Golf', 
        category: 'Live Tournaments', 
        categoryId: 'golf',
        image: 'https://cdn.builder.io/api/v1/image/assets/56c5f10b3f75431a8aefea2392d7e413/34e5b48e96ec3b1191d7d8d7097d31a78d32d88e?placeholderIfAbsent=true' 
    },
    { 
        id: 10, 
        title: 'Cricket', 
        category: 'Live Matches', 
        categoryId: 'cricket',
        image: 'https://cdn.builder.io/api/v1/image/assets/56c5f10b3f75431a8aefea2392d7e413/7b8df17a1f30f1d2363ef1005d1bbd9d23a3ec0f?placeholderIfAbsent=true' 
    },
    { 
        id: 11, 
        title: 'Rugby', 
        category: 'Live Matches', 
        categoryId: 'rugby',
        image: 'https://cdn.builder.io/api/v1/image/assets/56c5f10b3f75431a8aefea2392d7e413/c04422927bbbe03078306e964b0d315cbbfa9ddf?placeholderIfAbsent=true' 
    },
    { 
        id: 12, 
        title: 'AFL', 
        category: 'Live Games', 
        categoryId: 'afl',
        image: 'https://cdn.builder.io/api/v1/image/assets/56c5f10b3f75431a8aefea2392d7e413/36f9865ab77be72babc157eae5266e2d4918e676?placeholderIfAbsent=true' 
    },
    { 
        id: 13, 
        title: 'Billiards', 
        category: 'Live Matches', 
        categoryId: 'billiards',
        image: 'https://cdn.builder.io/api/v1/image/assets/56c5f10b3f75431a8aefea2392d7e413/b3f73a5d08f56e983d700640a7192535453ea070?placeholderIfAbsent=true' 
    },
    { 
        id: 14, 
        title: 'Darts', 
        category: 'Live Events', 
        categoryId: 'darts',
        image: 'https://cdn.builder.io/api/v1/image/assets/56c5f10b3f75431a8aefea2392d7e413/2b0ffe6c5317ef8a9577a27a299dfac576815658?placeholderIfAbsent=true' 
    },
    { 
        id: 15, 
        title: 'Other', 
        category: 'Live Events', 
        categoryId: 'other',
        image: 'https://cdn.builder.io/api/v1/image/assets/56c5f10b3f75431a8aefea2392d7e413/9e8d778b4817699015a08483a03118b5727aea08?placeholderIfAbsent=true' 
    }
];

// State management
let currentView = 'categories';
let currentCategory = null;
let currentMatch = null;
let currentStream = null;
let matchesData = [];
let streamsData = [];

// Routing functions
function navigateTo(route) {
    history.pushState(null, null, route);
    parseRoute();
}

function parseRoute() {
    const path = window.location.pathname.substring(1) || '';
    const parts = path.split('/').filter(part => part !== '');
    
    if (parts.length === 0 || path === '') {
        currentView = 'categories';
        currentCategory = null;
        currentMatch = null;
        currentStream = null;
        initGrid();
        updatePageTitle('Stream All Sports Events for Free');
        return;
    }
    
    if (parts[0] === 'category' && parts[1]) {
        loadMatchesByCategory(parts[1]);
        return;
    }
    
    if (parts[0] === 'match' && parts[1]) {
        const matchId = parts[1];
        if (!matchesData.length && parts[2]) {
            loadMatchesByCategory(parts[2], matchId);
        } else {
            const match = matchesData.find(m => m.id.toString() === matchId);
            if (match) {
                loadStreamsForMatch(match);
            } else {
                navigateTo('/');
            }
        }
        return;
    }
    
    navigateTo('/');
}

// DOMContentLoaded setup
document.addEventListener('DOMContentLoaded', () => {
    window.addEventListener('popstate', parseRoute);
    
    document.addEventListener('click', function(e) {
        const link = e.target.closest('a[href]');
        if (link && link.getAttribute('href').startsWith('/')) {
            e.preventDefault();
            navigateTo(link.getAttribute('href'));
        }
    });
    
    // Hamburger menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.querySelector('i').classList.toggle('fa-bars');
            hamburger.querySelector('i').classList.toggle('fa-times');
        });
    }
    
    parseRoute();
});

// Load matches by category
async function loadMatchesByCategory(categoryId, selectedMatchId = null) {
    currentView = 'matches';
    currentCategory = categoryId;
    const grid = document.getElementById('sportsGrid');
    grid.innerHTML = '<div class="loading">Loading matches...</div>';
    
    try {
        const res = await fetch(`${API_BASE_URL}${MATCHES_ENDPOINT}?category=${categoryId}`);
        matchesData = await res.json();
        displayMatches(matchesData, categoryId);
        if (selectedMatchId) {
            const match = matchesData.find(m => m.id.toString() === selectedMatchId);
            if (match) {
                loadStreamsForMatch(match);
            }
        }
    } catch (error) {
        console.error('Error loading matches:', error);
        grid.innerHTML = '<div class="error">Error loading matches. Please try again.</div>';
    }
}

// Display matches
function displayMatches(matches, categoryId) {
    const grid = document.getElementById('sportsGrid');
    grid.className = 'content-host';
    
    const backButton = document.createElement('div');
    backButton.className = 'back-button';
    backButton.innerHTML = '<i class="fas fa-arrow-left"></i> Back to Categories';
    backButton.addEventListener('click', () => navigateTo('/'));
    
    const header = document.createElement('div');
    header.className = 'section-header';
    header.appendChild(backButton);
    
    const categoryName = sportsCategories.find(c => c.id === categoryId)?.name || categoryId;
    const matchTitle = document.createElement('div');
    matchTitle.className = 'match-title-header';
    matchTitle.textContent = `${categoryName} Matches`;
    header.appendChild(matchTitle);
    
    const container = document.createElement('div');
    container.className = 'matches-container';
    container.appendChild(header);
    
    if (matches.length === 0) {
        container.innerHTML += '<div class="no-matches">No matches available for this category.</div>';
    } else {
        matches.forEach(match => {
            const matchCard = document.createElement('div');
            matchCard.className = 'match-card';
            matchCard.dataset.id = match.id;
            matchCard.innerHTML = `
                <div class="match-title">${match.title}</div>
                <div class="match-date">${new Date(match.date).toLocaleString()}</div>
            `;
            matchCard.addEventListener('click', () => {
                navigateTo(`/match/${match.id}/${categoryId}`);
            });
            container.appendChild(matchCard);
        });
    }
    
    grid.innerHTML = '';
    grid.appendChild(container);
    updatePageTitle(`${categoryName} - Free Live Sports`);
}

// Load streams for a match
async function loadStreamsForMatch(match) {
    currentView = 'streams';
    currentMatch = match;
    const grid = document.getElementById('sportsGrid');
    grid.innerHTML = '<div class="loading">Loading streams...</div>';
    
    try {
        const res = await fetch(`${API_BASE_URL}${STREAM_ENDPOINT}?matchId=${match.id}`);
        streamsData = await res.json();
        displayStreams(streamsData, match);
    } catch (error) {
        console.error('Error loading streams:', error);
        grid.innerHTML = '<div class="error">Error loading streams. Please try again.</div>';
    }
}

// Display streams
function displayStreams(streams, match) {
    const grid = document.getElementById('sportsGrid');
    grid.className = 'content-host';
    
    const backButton = document.createElement('div');
    backButton.className = 'back-button';
    backButton.innerHTML = '<i class="fas fa-arrow-left"></i> Back to Matches';
    backButton.addEventListener('click', () => navigateTo(`/category/${currentCategory}`));
    
    const header = document.createElement('div');
    header.className = 'section-header';
    header.appendChild(backButton);
    
    const matchTitle = document.createElement('div');
    matchTitle.className = 'match-title-header';
    matchTitle.textContent = match.title;
    header.appendChild(matchTitle);
    
    const container = document.createElement('div');
    container.className = 'streams-container';
    container.appendChild(header);
    
    const playerArea = document.createElement('div');
    playerArea.className = 'player-area';
    playerArea.style.display = 'none';
    container.appendChild(playerArea);
    
    if (streams.length === 0) {
        container.innerHTML += '<div class="no-streams">No streams available for this match.</div>';
    } else {
        const streamsBySource = {};
        streams.forEach(stream => {
            if (!streamsBySource[stream.source]) {
                streamsBySource[stream.source] = [];
            }
            streamsBySource[stream.source].push(stream);
        });
        
        Object.entries(streamsBySource).forEach(([source, sourceStreams]) => {
            const sourceSection = document.createElement('div');
            sourceSection.className = 'stream-source-section';
            
            const sourceTitle = document.createElement('div');
            sourceTitle.className = 'source-title';
            sourceTitle.textContent = `Source: ${source}`;
            sourceSection.appendChild(sourceTitle);
            
            const streamsList = document.createElement('div');
            streamsList.className = 'streams-list';
            
            sourceStreams.forEach(stream => {
                const streamItem = createStreamItem(stream);
                streamsList.appendChild(streamItem);
            });
            
            sourceSection.appendChild(streamsList);
            container.appendChild(sourceSection);
        });
    }
    
    grid.innerHTML = '';
    grid.appendChild(container);
}

// Create a stream item
function createStreamItem(stream) {
    const streamItem = document.createElement('div');
    streamItem.className = 'stream-item';
    streamItem.dataset.id = stream.id;
    
    const qualityBadge = stream.hd ? 
        '<span class="quality-badge hd">HD</span>' : 
        '<span class="quality-badge sd">SD</span>';
    
    streamItem.innerHTML = `
        <div class="stream-info">
            <div class="stream-number">Stream #${stream.streamNo}</div>
            ${qualityBadge}
            <div class="stream-language">${stream.language}</div>
        </div>
    `;
    
    streamItem.addEventListener('click', () => loadStream(stream));
    
    return streamItem;
}

// Load and display a stream
function loadStream(stream) {
    currentStream = stream;
    currentView = 'player';
    
    const playerArea = document.querySelector('.player-area');
    playerArea.style.display = 'block';
    playerArea.innerHTML = '';
    
    const playerHeader = document.createElement('div');
    playerHeader.className = 'player-header';
    
    const streamInfo = document.createElement('div');
    streamInfo.className = 'stream-info-header';
    streamInfo.innerHTML = `
        <div>Stream #${stream.streamNo} | Source: ${stream.source}</div>
        <div>${stream.hd ? 'HD' : 'SD'} | ${stream.language}</div>
    `;
    playerHeader.appendChild(streamInfo);
    
    const closeButton = document.createElement('div');
    closeButton.className = 'close-player';
    closeButton.innerHTML = '<i class="fas fa-times"></i>';
    closeButton.addEventListener('click', () => {
        playerArea.style.display = 'none';
        currentView = 'streams';
    });
    playerHeader.appendChild(closeButton);
    
    playerArea.appendChild(playerHeader);
    
    const iframe = document.createElement('iframe');
    iframe.src = stream.embedUrl;
    iframe.allowFullscreen = true;
    iframe.frameBorder = '0';
    iframe.scrolling = 'no';
    iframe.allow = 'autoplay; encrypted-media';
    
    playerArea.appendChild(iframe);
    
    playerArea.scrollIntoView({ behavior: 'smooth' });
}

// Update page title
function updatePageTitle(title) {
    document.title = `CrackStream - ${title}`;
}

// Initialize grid
async function initGrid() {
    const grid = document.getElementById('sportsGrid');
    
    if (!grid) return;
    
    grid.className = 'grid-container';
    
    currentView = 'categories';
    currentCategory = null;
    currentMatch = null;
    currentStream = null;
    
    grid.innerHTML = '';
    
    let liveByCategory = {};
    try {
        const res = await fetch(API_BASE_URL + MATCHES_ENDPOINT);
        const matches = await res.json();
        matches.forEach(m => {
            const cid = m.categoryId || m.category.toLowerCase().replace(/\s+/g, '-');
            if (!liveByCategory[cid]) liveByCategory[cid] = [];
            liveByCategory[cid].push(m);
        });
    } catch (e) {
        console.error('Error fetching live matches:', e);
    }
    
    sportsData.forEach(sport => {
        const hasLive = (liveByCategory[sport.categoryId] || []).length > 0;
        const card = createCard(sport, hasLive);
        grid.appendChild(card);
    });
    
    updatePageTitle('Stream All Sports Events for Free');
}

// Create a card element
function createCard(sport, hasLive = false) {
    const card = document.createElement('div');
    card.className = 'sport-card';
    card.dataset.category = sport.categoryId;
    
    card.innerHTML = `
        ${hasLive ? '<div class="live-indicator">LIVE</div>' : ''}
        <img src="${sport.image}" alt="${sport.title} live sports streaming" class="sport-image" loading="lazy">
        <div class="sport-info">
            <h2 class="sport-title">${sport.title}</h2>
            <p class="sport-category">${sport.category}</p>
        </div>
    `;
    
    card.addEventListener('click', () => {
        navigateTo(`/category/${sport.categoryId}`);
        
        document.querySelectorAll('.nav-links a, .footer-links a').forEach(link => {
            if (link.textContent.trim() === sport.title) {
                document.querySelectorAll('.nav-links a, .footer-links a').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });
    
    return card;
}

// Make CONFIG available globally
if (typeof CONFIG !== 'undefined') {
    window.CONFIG = CONFIG;
}