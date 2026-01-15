// Mock Data
const mockData = {
    upcomingMatches: [
        {
            id: 1,
            league: '⚽ Copa Mundial 2026',
            homeTeam: { name: 'España', flag: '🇪🇸', score: null },
            awayTeam: { name: 'Francia', flag: '🇫🇷', score: null },
            time: 'Hoy, 20:00',
            status: 'upcoming'
        },
        {
            id: 2,
            league: '⚽ Copa Mundial 2026',
            homeTeam: { name: 'Alemania', flag: '🇩🇪', score: null },
            awayTeam: { name: 'Italia', flag: '🇮🇹', score: null },
            time: 'Mañana, 15:30',
            status: 'upcoming'
        },
        {
            id: 3,
            league: '⚽ Copa Mundial 2026',
            homeTeam: { name: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', score: null },
            awayTeam: { name: 'Portugal', flag: '🇵🇹', score: null },
            time: 'Mañana, 18:00',
            status: 'upcoming'
        },
        {
            id: 4,
            league: '⚽ Copa Mundial 2026',
            homeTeam: { name: 'México', flag: '🇲🇽', score: null },
            awayTeam: { name: 'Uruguay', flag: '🇺🇾', score: null },
            time: '16 Ene, 16:00',
            status: 'upcoming'
        }
    ],
    predictions: [
        {
            id: 1,
            match: 'Argentina 🇦🇷 vs Brasil 🇧🇷',
            prediction: 'Argentina',
            result: 'correct',
            points: 15,
            status: 'completed',
            date: 'Hoy'
        },
        {
            id: 2,
            match: 'España 🇪🇸 vs Francia 🇫🇷',
            prediction: 'España',
            result: 'pending',
            points: 0,
            status: 'pending',
            date: 'Hoy, 20:00'
        },
        {
            id: 3,
            match: 'Alemania 🇩🇪 vs Italia 🇮🇹',
            prediction: 'Empate',
            result: 'pending',
            points: 0,
            status: 'pending',
            date: 'Mañana'
        },
        {
            id: 4,
            match: 'Colombia 🇨🇴 vs Chile 🇨🇱',
            prediction: 'Colombia',
            result: 'correct',
            points: 12,
            status: 'completed',
            date: 'Ayer'
        },
        {
            id: 5,
            match: 'Holanda 🇳🇱 vs Bélgica 🇧🇪',
            prediction: 'Bélgica',
            result: 'incorrect',
            points: 0,
            status: 'completed',
            date: '13 Ene'
        }
    ],
    groups: [
        {
            id: 1,
            name: 'Amigos del Fútbol',
            members: 12,
            rank: 3,
            badge: 'Admin',
            bet: 10,
            rules: 'El ganador se lleva el pozo total. Predicciones cerradas 1 hora antes del partido.'
        },
        {
            id: 2,
            name: 'Oficina',
            members: 8,
            rank: 5,
            badge: null,
            bet: 5,
            rules: 'Competencia amistosa entre compañeros de trabajo.'
        },
        {
            id: 3,
            name: 'Mundial 2026',
            members: 45,
            rank: 18,
            badge: null,
            bet: 0,
            rules: 'Grupo abierto para todos los fanáticos del mundial.'
        },
        {
            id: 4,
            name: 'Familia',
            members: 6,
            rank: 1,
            badge: '👑',
            bet: 20,
            rules: 'Solo familia. El que gane paga la cena de navidad.'
        }
    ],
    ranking: [
        { rank: 1, name: 'Carlos Ruiz', username: '@carlos_r', points: 234, avatar: 'CR' },
        { rank: 2, name: 'María García', username: '@mariag', points: 198, avatar: 'MG' },
        { rank: 3, name: 'Pedro López', username: '@pedrol', points: 187, avatar: 'PL' },
        { rank: 4, name: 'Ana Martínez', username: '@anam', points: 176, avatar: 'AM' },
        { rank: 5, name: 'Luis Fernández', username: '@luisf', points: 165, avatar: 'LF' },
        { rank: 24, name: 'Juan Pérez', username: '@juanperez', points: 156, avatar: 'JD', currentUser: true },
        { rank: 25, name: 'Carmen Silva', username: '@carmens', points: 154, avatar: 'CS' },
        { rank: 26, name: 'Roberto Díaz', username: '@robertod', points: 151, avatar: 'RD' }
    ],
    events: [
        {
            id: 1,
            title: 'Copa Mundial 2026',
            description: 'Predice todos los partidos del mundial',
            status: 'active',
            participants: 1234,
            matches: 64
        },
        {
            id: 2,
            title: 'Eurocopa 2024',
            description: 'Campeonato Europeo de Fútbol',
            status: 'finished',
            participants: 856,
            matches: 51
        },
        {
            id: 3,
            title: 'Copa América 2024',
            description: 'Torneo de selecciones de América',
            status: 'finished',
            participants: 623,
            matches: 32
        }
    ],
    matchesByPhase: {
        'Grupos': [
            { home: { name: 'Argentina', flag: '🇦🇷' }, away: { name: 'México', flag: '🇲🇽' }, time: 'Jun 11, 15:00' },
            { home: { name: 'Brasil', flag: '🇧🇷' }, away: { name: 'Colombia', flag: '🇨🇴' }, time: 'Jun 11, 18:00' },
            { home: { name: 'España', flag: '🇪🇸' }, away: { name: 'Italia', flag: '🇮🇹' }, time: 'Jun 12, 15:00' },
            { home: { name: 'Francia', flag: '🇫🇷' }, away: { name: 'Alemania', flag: '🇩🇪' }, time: 'Jun 12, 18:00' }
        ],
        'Octavos': [
            { home: { name: 'Argentina', flag: '🇦🇷' }, away: { name: 'Uruguay', flag: '🇺🇾' }, time: 'Jun 24, 15:00' },
            { home: { name: 'Brasil', flag: '🇧🇷' }, away: { name: 'Chile', flag: '🇨🇱' }, time: 'Jun 24, 18:00' },
            { home: { name: 'España', flag: '🇪🇸' }, away: { name: 'Portugal', flag: '🇵🇹' }, time: 'Jun 25, 15:00' },
            { home: { name: 'Francia', flag: '🇫🇷' }, away: { name: 'Bélgica', flag: '🇧🇪' }, time: 'Jun 25, 18:00' }
        ],
        'Cuartos': [
            { home: { name: 'Argentina', flag: '🇦🇷' }, away: { name: 'Brasil', flag: '🇧🇷' }, time: 'Jun 29, 15:00' },
            { home: { name: 'España', flag: '🇪🇸' }, away: { name: 'Francia', flag: '🇫🇷' }, time: 'Jun 29, 18:00' }
        ],
        'Semifinales': [
            { home: { name: 'Argentina', flag: '🇦🇷' }, away: { name: 'España', flag: '🇪🇸' }, time: 'Jul 3, 18:00' }
        ],
        'Final': [
            { home: { name: 'TBD', flag: '❓' }, away: { name: 'TBD', flag: '❓' }, time: 'Jul 7, 18:00' }
        ]
    },
    notifications: [
        { id: 1, icon: '🎯', title: '¡Predicción acertada!', text: 'Ganaste 15 puntos en Argentina vs Brasil', time: 'Hace 5 min', unread: true },
        { id: 2, icon: '👥', title: 'Nuevo miembro en grupo', text: 'Pedro se unió a "Amigos del Fútbol"', time: 'Hace 1 hora', unread: true },
        { id: 3, icon: '🏆', title: '¡Subiste de ranking!', text: 'Ahora eres #24 en el ranking global', time: 'Hace 2 horas', unread: true },
        { id: 4, icon: '⚽', title: 'Partido por comenzar', text: 'España vs Francia inicia en 30 minutos', time: 'Hace 3 horas', unread: false },
        { id: 5, icon: '🔔', title: 'Recordatorio', text: 'No olvides hacer tus predicciones', time: 'Ayer', unread: false }
    ]
};

// DOM Elements
let currentView = 'home';
let sideMenu, menuOverlay, predictionModal;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    // Hide splash screen after 2 seconds
    setTimeout(() => {
        document.getElementById('splash').classList.add('hidden');
        document.getElementById('app').classList.remove('hidden');
        initializeApp();
    }, 2000);
});

function initializeApp() {
    // Get DOM elements
    sideMenu = document.getElementById('sideMenu');
    menuOverlay = document.getElementById('menuOverlay');
    predictionModal = document.getElementById('predictionModal');

    // Setup event listeners
    setupNavigation();
    setupMenu();
    setupModal();

    // Render initial data
    renderUpcomingMatches();
    renderPredictions();
    renderGroups();
    renderRanking();
    renderEvents();
    renderNotifications();
    renderMatchPredictions();
}

// Navigation
function setupNavigation() {
    // Bottom navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const view = item.dataset.view;
            switchView(view);
            updateActiveNavItem(item);
        });
    });

    // Menu navigation
    const menuItems = document.querySelectorAll('.menu-item[data-view]');
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const view = item.dataset.view;
            switchView(view);
            updateActiveMenuItem(item);
            closeMenu();
        });
    });

    // Tab filters
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const parent = tab.parentElement;
            parent.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });
}

function switchView(viewName) {
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });

    // Show selected view
    const targetView = document.getElementById(`${viewName}View`);
    if (targetView) {
        targetView.classList.add('active');
        currentView = viewName;
    }
}

function updateActiveNavItem(activeItem) {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    activeItem.classList.add('active');
}

function updateActiveMenuItem(activeItem) {
    document.querySelectorAll('.menu-item[data-view]').forEach(item => {
        item.classList.remove('active');
    });
    activeItem.classList.add('active');
}

// Menu
function setupMenu() {
    const menuBtn = document.getElementById('menuBtn');
    const closeMenuBtn = document.getElementById('closeMenu');

    menuBtn.addEventListener('click', openMenu);
    closeMenuBtn.addEventListener('click', closeMenu);
    menuOverlay.addEventListener('click', closeMenu);
}

function openMenu() {
    sideMenu.classList.add('active');
    menuOverlay.classList.add('active');
}

function closeMenu() {
    sideMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
}

// Modal
function setupModal() {
    const closeModalBtn = document.getElementById('closeModal');
    const confirmBtn = document.getElementById('confirmPrediction');

    closeModalBtn.addEventListener('click', closeModal);
    
    predictionModal.addEventListener('click', (e) => {
        if (e.target === predictionModal) {
            closeModal();
        }
    });

    // Prediction buttons
    document.querySelectorAll('.prediction-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.prediction-btn').forEach(b => {
                b.classList.remove('selected');
            });
            btn.classList.add('selected');
        });
    });

    confirmBtn.addEventListener('click', () => {
        const selected = document.querySelector('.prediction-btn.selected');
        if (selected) {
            showNotification('✅ Predicción guardada exitosamente');
            closeModal();
        } else {
            showNotification('⚠️ Selecciona una opción primero');
        }
    });
}

function openModal() {
    predictionModal.classList.add('active');
}

function closeModal() {
    predictionModal.classList.remove('active');
    document.querySelectorAll('.prediction-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
}

// Render Functions
function renderUpcomingMatches() {
    const container = document.getElementById('upcomingMatches');
    container.innerHTML = mockData.upcomingMatches.map(match => `
        <div class="match-card" onclick="openModal()">
            <div class="match-header">
                <span class="match-league">${match.league}</span>
                <span class="match-time">${match.time}</span>
            </div>
            <div class="match-teams">
                <div class="team">
                    <div class="team-flag">${match.homeTeam.flag}</div>
                    <div class="team-name">${match.homeTeam.name}</div>
                </div>
                <div class="vs">VS</div>
                <div class="team">
                    <div class="team-flag">${match.awayTeam.flag}</div>
                    <div class="team-name">${match.awayTeam.name}</div>
                </div>
            </div>
            <div class="prediction-status pending">
                <span class="status-icon">⏳</span>
                <span>Haz tu predicción</span>
            </div>
        </div>
    `).join('');
}

function renderPredictions() {
    const container = document.getElementById('predictionsList');
    container.innerHTML = mockData.predictions.map(pred => {
        const statusClass = pred.result === 'correct' ? 'correct' : pred.result === 'incorrect' ? 'incorrect' : 'pending';
        const statusIcon = pred.result === 'correct' ? '✓' : pred.result === 'incorrect' ? '✗' : '⏳';
        const statusText = pred.result === 'correct' ? `+${pred.points} pts` : pred.result === 'incorrect' ? '0 pts' : 'Pendiente';
        
        return `
            <div class="match-card">
                <div class="match-header">
                    <span class="match-league">${pred.match}</span>
                    <span class="match-time">${pred.date}</span>
                </div>
                <div style="padding: 12px 0;">
                    <strong>Tu predicción:</strong> ${pred.prediction}
                </div>
                <div class="prediction-status ${statusClass}">
                    <span class="status-icon">${statusIcon}</span>
                    <span>${statusText}</span>
                </div>
            </div>
        `;
    }).join('');
}

function renderGroups() {
    const container = document.getElementById('groupsList');
    container.innerHTML = `
        <button class="btn-primary full-width" onclick="switchView('createGroup')" style="margin-bottom: 20px;">+ Crear Nuevo Grupo</button>
        ${mockData.groups.map(group => `
            <div class="group-card" onclick="openGroupDetail(${group.id})">
                <div class="group-header">
                    <div class="group-name">${group.name}</div>
                    ${group.badge ? `<div class="group-badge">${group.badge}</div>` : ''}
                </div>
                <div class="group-stats">
                    <span>👥 ${group.members} miembros</span>
                    <span>🏆 #${group.rank} en ranking</span>
                </div>
            </div>
        `).join('')}
    `;
}

function renderRanking() {
    const container = document.getElementById('rankingList');
    container.innerHTML = mockData.ranking.map(user => {
        const rankClass = user.rank === 1 ? 'gold' : user.rank === 2 ? 'silver' : user.rank === 3 ? 'bronze' : '';
        const userClass = user.currentUser ? 'current-user' : '';
        
        return `
            <div class="ranking-item ${userClass}">
                <div class="rank-number ${rankClass}">${user.rank}</div>
                <div class="rank-avatar">${user.avatar}</div>
                <div class="rank-info">
                    <div class="rank-name">${user.name}</div>
                    <div class="rank-username">${user.username}</div>
                </div>
                <div class="rank-points">${user.points}</div>
            </div>
        `;
    }).join('');
}

// Render Events
function renderEvents() {
    const container = document.getElementById('eventsList');
    container.innerHTML = mockData.events.map(event => {
        const badgeClass = event.status === 'active' ? 'event-badge' : 'event-badge-inactive';
        const badgeText = event.status === 'active' ? 'Activo' : 'Finalizado';
        
        return `
            <div class="event-card-demo" onclick="openEventHub(${event.id})">
                <div class="event-card-header">
                    <div class="event-title">${event.title}</div>
                    <div class="${badgeClass}">${badgeText}</div>
                </div>
                <div class="event-desc">${event.description}</div>
                <div class="event-stats">
                    <span>👥 ${event.participants} participantes</span>
                    <span>⚽ ${event.matches} partidos</span>
                </div>
            </div>
        `;
    }).join('');
}

// Render Notifications
function renderNotifications() {
    const container = document.getElementById('notificationsList');
    container.innerHTML = mockData.notifications.map(notif => {
        const unreadClass = notif.unread ? 'unread' : '';
        
        return `
            <div class="notification-item ${unreadClass}">
                <div class="notification-icon">${notif.icon}</div>
                <div class="notification-content">
                    <div class="notification-title">${notif.title}</div>
                    <div class="notification-text">${notif.text}</div>
                    <div class="notification-time">${notif.time}</div>
                </div>
            </div>
        `;
    }).join('');
}

// Render Match Predictions
function renderMatchPredictions() {
    const phaseTabs = document.getElementById('phaseTabs');
    const phases = Object.keys(mockData.matchesByPhase);
    
    phaseTabs.innerHTML = phases.map((phase, index) => `
        <button class="phase-tab ${index === 0 ? 'active' : ''}" onclick="selectPhase('${phase}')">${phase}</button>
    `).join('');
    
    selectPhase(phases[0]);
}

// Select Phase
function selectPhase(phase) {
    // Update active tab
    document.querySelectorAll('.phase-tab').forEach(tab => {
        tab.classList.toggle('active', tab.textContent === phase);
    });
    
    // Render matches for phase
    const container = document.getElementById('matchesByPhase');
    const matches = mockData.matchesByPhase[phase] || [];
    
    container.innerHTML = matches.map(match => `
        <div class="match-pred-card">
            <div class="match-pred-teams">
                <div class="match-pred-team">
                    <div class="match-pred-flag">${match.home.flag}</div>
                    <div class="match-pred-name">${match.home.name}</div>
                </div>
                <div class="match-pred-score">
                    <input type="number" class="score-input" min="0" max="99" placeholder="0">
                    <span>:</span>
                    <input type="number" class="score-input" min="0" max="99" placeholder="0">
                </div>
                <div class="match-pred-team">
                    <div class="match-pred-flag">${match.away.flag}</div>
                    <div class="match-pred-name">${match.away.name}</div>
                </div>
            </div>
            <div class="match-pred-time">${match.time}</div>
        </div>
    `).join('');
}

// Open Event Hub
function openEventHub(eventId) {
    const event = mockData.events.find(e => e.id === eventId);
    if (event) {
        document.getElementById('eventHubTitle').textContent = event.title;
        document.getElementById('eventHubDesc').textContent = event.description;
        switchView('eventHub');
    }
}

// Save Global Predictions
function saveGlobalPredictions() {
    showNotification('✅ Predicciones globales guardadas exitosamente');
}

// Create Group
function createGroup() {
    const name = document.getElementById('groupName').value;
    if (!name) {
        showNotification('⚠️ Ingresa un nombre para el grupo');
        return;
    }
    showNotification('✅ Grupo "' + name + '" creado exitosamente');
    switchView('groups');
}

// Share Group
function shareGroup() {
    showNotification('📤 Código de invitación: GRUPO-ABC123');
}

// Open Group Detail
function openGroupDetail(groupId) {
    const group = mockData.groups.find(g => g.id === groupId);
    if (group) {
        document.getElementById('groupDetailName').textContent = group.name;
        
        // Render group ranking
        const rankingContainer = document.getElementById('groupDetailRanking');
        const groupRanking = mockData.ranking.slice(0, 8);
        
        rankingContainer.innerHTML = groupRanking.map(user => {
            const rankClass = user.rank === 1 ? 'gold' : user.rank === 2 ? 'silver' : user.rank === 3 ? 'bronze' : '';
            
            return `
                <div class="ranking-item">
                    <div class="rank-number ${rankClass}">${user.rank}</div>
                    <div class="rank-avatar">${user.avatar}</div>
                    <div class="rank-info">
                        <div class="rank-name">${user.name}</div>
                        <div class="rank-username">${user.username}</div>
                    </div>
                    <div class="rank-points">${user.points}</div>
                </div>
            `;
        }).join('');
        
        switchView('groupDetail');
    }
}

// Notifications
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--surface);
        color: var(--text-primary);
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
        z-index: 9999;
        animation: slideInUp 0.3s ease-out;
        max-width: 90%;
        text-align: center;
        font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Interactive features for demo
document.addEventListener('click', (e) => {
    // Make match cards clickable
    if (e.target.closest('.match-card:not(.featured)')) {
        const card = e.target.closest('.match-card');
        if (!card.classList.contains('featured')) {
            openModal();
        }
    }

    // Make buttons interactive
    if (e.target.closest('.btn-primary') && !e.target.id) {
        e.preventDefault();
        showNotification('✨ Funcionalidad en desarrollo');
    }

    if (e.target.closest('.btn-secondary') && !e.target.id) {
        e.preventDefault();
        showNotification('⚙️ Esta función estará disponible pronto');
    }
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
    });
});

// Add touch feedback
document.addEventListener('touchstart', () => {}, { passive: true });

// Simulate real-time updates
setInterval(() => {
    const liveMatch = document.querySelector('.match-card.featured');
    if (liveMatch && Math.random() > 0.7) {
        const scores = liveMatch.querySelectorAll('.team-score');
        if (scores.length === 2 && Math.random() > 0.5) {
            // Simulate score update animation
            const scoreElement = scores[Math.random() > 0.5 ? 0 : 1];
            scoreElement.style.transform = 'scale(1.2)';
            scoreElement.style.color = 'var(--warning)';
            setTimeout(() => {
                scoreElement.style.transform = 'scale(1)';
                scoreElement.style.color = 'var(--primary)';
            }, 500);
        }
    }
}, 5000);

console.log('🎉 Oddsy Demo MVP loaded successfully!');
console.log('📱 Optimized for mobile viewing');
console.log('🎯 All data is mocked for presentation purposes');
