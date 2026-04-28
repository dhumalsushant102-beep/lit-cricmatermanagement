/**
 * CricMaster - Premium Cricket Management
 * Vanilla JS SPA Engine
 */

// --- Mock Database ---
const db = {
    tournaments: [
        { id: 1, name: 'ICC T20 World Cup', host: 'India', start: '2026-02-10', end: '2026-03-20', status: 'Active' },
        { id: 2, name: 'Ashes Series 2026', host: 'Australia', start: '2026-11-15', end: '2027-01-05', status: 'Upcoming' },
        { id: 3, name: 'IPL 2026', host: 'India', start: '2026-03-25', end: '2026-05-24', status: 'Upcoming' }
    ],
    teams: [
        { id: 1, name: 'India', coach: 'Rahul Dravid', captain: 'Rohit Sharma', color: '#004ba0', ground: 'Wankhede Stadium' },
        { id: 2, name: 'Australia', coach: 'Andrew McDonald', captain: 'Pat Cummins', color: '#ffd700', ground: 'MCG' },
        { id: 3, name: 'England', coach: 'Brendon McCullum', captain: 'Jos Buttler', color: '#ce1126', ground: 'Lord\'s' },
        { id: 4, name: 'South Africa', coach: 'Rob Walter', captain: 'Temba Bavuma', color: '#006a4e', ground: 'Newlands' }
    ],
    matches: [
        { id: 101, team1: 'India', team2: 'Australia', venue: 'Wankhede Stadium', date: '2026-02-15 19:30', status: 'Completed', result: 'India won by 6 wickets' },
        { id: 102, team1: 'South Africa', team2: 'England', venue: 'Newlands', date: 'Tonight, 18:00', status: 'Live', result: 'Live Coverage' }
    ],
    players: [
        { id: 1, name: 'Rohit Sharma', role: 'Batsman', teamId: 1, matches: 151, runs: 3974, hs: 121, avg: 31.79 },
        { id: 2, name: 'Jasprit Bumrah', role: 'Bowler', teamId: 1, matches: 62, wickets: 74, hs: 14, avg: 12.0 },
        { id: 3, name: 'Pat Cummins', role: 'Bowler', teamId: 2, matches: 50, wickets: 55, hs: 28, avg: 15.2 },
        { id: 4, name: 'Glenn Maxwell', role: 'All-Rounder', teamId: 2, matches: 100, runs: 2400, hs: 145, avg: 29.5 }
    ]
};

// --- View Rendering Logic ---
const Views = {
    dashboard: () => `
        <div class="fade-in">
            <h1 style="margin-bottom: 24px;">Tournament Dashboard</h1>
            
            <div class="dashboard-grid">
                <div class="glass-card stat-card">
                    <div class="stat-icon green"><i data-lucide="trophy"></i></div>
                    <div class="stat-info">
                        <h3>${db.tournaments.length}</h3>
                        <p>Active Tournaments</p>
                    </div>
                </div>
                <div class="glass-card stat-card">
                    <div class="stat-icon gold"><i data-lucide="users"></i></div>
                    <div class="stat-info">
                        <h3>${db.teams.length}</h3>
                        <p>Registered Teams</p>
                    </div>
                </div>
                <div class="glass-card stat-card">
                    <div class="stat-icon blue"><i data-lucide="swords"></i></div>
                    <div class="stat-info">
                        <h3>${db.matches.length}</h3>
                        <p>Total Matches</p>
                    </div>
                </div>
            </div>

            <div class="section-header">
                <h2>Upcoming Matches</h2>
                <a href="#">View Schedule</a>
            </div>

            <div class="match-list">
                ${db.matches.map(m => `
                    <div class="glass-card match-card">
                        <div class="team">
                            <div class="team-logo" style="color: ${db.teams.find(t => t.name === m.team1)?.color}">${m.team1[0]}</div>
                            <span class="team-name">${m.team1}</span>
                        </div>
                        <div class="vs-badge">VS</div>
                        <div class="team" style="justify-content: flex-end;">
                            <span class="team-name">${m.team2}</span>
                            <div class="team-logo" style="color: ${db.teams.find(t => t.name === m.team2)?.color}">${m.team2[0]}</div>
                        </div>
                        <div class="match-meta">
                            <span class="match-status">${m.status}</span>
                            <span class="match-venue">${m.venue}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `,

    tournaments: () => `
        <div class="fade-in">
            <div class="section-header" style="margin-top: 0">
                <h1>Tournaments</h1>
                <button class="primary-btn"><i data-lucide="plus"></i> Add Tournament</button>
            </div>
            <div class="match-list">
                ${db.tournaments.map(t => `
                    <div class="glass-card" style="margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <h3 style="color: var(--primary); margin-bottom: 4px;">${t.name}</h3>
                            <p style="color: var(--text-muted); font-size: 0.9rem;">Host: ${t.host} | ${t.start} to ${t.end}</p>
                        </div>
                        <div style="background: rgba(192, 255, 0, 0.1); color: var(--primary); padding: 6px 12px; border-radius: 6px; font-size: 0.8rem; font-weight: 600;">
                            ${t.status}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `,

    teams: () => `
        <div class="fade-in">
            <h1>Teams & Roster</h1>
            <div class="dashboard-grid" style="margin-top: 24px;">
                ${db.teams.map(t => `
                    <div class="glass-card">
                        <div style="width: 60px; height: 60px; background: ${t.color}; border-radius: 12px; margin-bottom: 16px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; color: #fff; font-weight: 800;">
                            ${t.name[0]}
                        </div>
                        <h3 style="margin-bottom: 8px;">${t.name}</h3>
                        <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 4px;">Coach: ${t.coach}</p>
                        <p style="color: var(--text-muted); font-size: 0.85rem;">Captain: ${t.captain}</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `,

    matches: () => `
        <div class="fade-in">
            <h1>Match Center</h1>
            <p style="color: var(--text-muted); margin-top: 12px;">Live and upcoming match results across all tournaments.</p>
            <div class="match-list" style="margin-top: 32px;">
                <!-- Reusing match list from dashboard for demo -->
                ${db.matches.map(m => `
                    <div class="glass-card match-card">
                        <div class="team">
                            <div class="team-logo">${m.team1[0]}</div>
                            <span class="team-name">${m.team1}</span>
                        </div>
                        <div class="vs-badge">VS</div>
                        <div class="team" style="justify-content: flex-end;">
                            <span class="team-name">${m.team2}</span>
                            <div class="team-logo">${m.team2[0]}</div>
                        </div>
                        <div class="match-meta">
                            <span class="match-status">${m.status}</span>
                            <span class="match-venue">${m.venue}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `,

    stats: () => `
        <div class="fade-in">
            <h1>Leaderboards</h1>
            <div class="glass-card" style="margin-top: 24px;">
                <table style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr style="text-align: left; color: var(--text-muted); font-size: 0.85rem; border-bottom: 1px solid var(--border);">
                            <th style="padding: 16px;">Player</th>
                            <th style="padding: 16px;">Role</th>
                            <th style="padding: 16px;">Matches</th>
                            <th style="padding: 16px;">Runs/Wkts</th>
                            <th style="padding: 16px;">HS</th>
                            <th style="padding: 16px;">Avg</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${db.players.map(p => `
                            <tr style="border-bottom: 1px solid var(--border);">
                                <td style="padding: 16px; font-weight: 600;">${p.name}</td>
                                <td style="padding: 16px;">${p.role}</td>
                                <td style="padding: 16px;">${p.matches}</td>
                                <td style="padding: 16px; color: var(--primary); font-weight: 700;">${p.role === 'Bowler' ? p.wickets : p.runs}</td>
                                <td style="padding: 16px;">${p.hs}</td>
                                <td style="padding: 16px;">${p.avg}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `
};

// --- App Controller ---
const App = {
    container: document.getElementById('view-container'),
    navItems: document.querySelectorAll('.nav-item'),
    sidebar: document.querySelector('.sidebar'),
    openBtn: document.getElementById('open-sidebar'),
    closeBtn: document.getElementById('close-sidebar'),

    init() {
        this.navItems.forEach(item => {
            item.addEventListener('click', () => {
                const view = item.getAttribute('data-view');
                this.navigate(view);
                
                // Close sidebar on mobile after navigation
                if (window.innerWidth <= 768) {
                    this.sidebar.classList.remove('open');
                }
            });
        });

        // Sidebar toggles
        if (this.openBtn) {
            this.openBtn.addEventListener('click', () => {
                this.sidebar.classList.add('open');
            });
        }

        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => {
                this.sidebar.classList.remove('open');
            });
        }

        // Default view
        this.navigate('dashboard');
    },

    navigate(viewName) {
        // Update UI
        this.navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-view') === viewName) {
                item.classList.add('active');
            }
        });

        // Render view
        if (Views[viewName]) {
            this.container.innerHTML = Views[viewName]();
            lucide.createIcons();
        } else {
            this.container.innerHTML = '<h1>404 - View Not Found</h1>';
        }
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
