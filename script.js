// UNdoubtabally Bot Website - Interactive Features
// Modern Discord Bot Landing Page

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Initialize all website functionality
function initializeWebsite() {
    setupMobileMenu();
    setupCategoryFiltering();
    setupSearchFunctionality();
    setupScrollAnimations();
    setupSmoothScrolling();
    renderCommands();
}

// Mobile Menu Toggle
function setupMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileMenuButton.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.add('hidden');
            }
        });
    }
}

// Category Filtering System
function setupCategoryFiltering() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    const searchInput = document.getElementById('command-search');

    let currentCategory = 'all';

    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            categoryButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-discord-accent', 'text-white');
                btn.classList.add('bg-discord-gray', 'text-gray-300');
            });
            button.classList.add('active', 'bg-discord-accent', 'text-white');
            button.classList.remove('bg-discord-gray', 'text-gray-300');

            currentCategory = button.dataset.category;
            renderCommands();
        });
    });

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', renderCommands);
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                renderCommands();
            }
        });
    }
}

// Search Functionality
function setupSearchFunctionality() {
    const searchInput = document.getElementById('command-search');

    if (searchInput) {
        // Add search icon click functionality
        const searchIcon = searchInput.parentElement.querySelector('svg');
        if (searchIcon) {
            searchIcon.addEventListener('click', () => {
                renderCommands();
            });
        }

        // Real-time search with debouncing
        let searchTimeout;
        searchInput.addEventListener('input', () => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(renderCommands, 300);
        });
    }
}

// Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.command-card, .glass-effect, .fade-in-up').forEach(el => {
        observer.observe(el);
    });
}

// Smooth Scrolling for Navigation
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Close mobile menu if open
                const mobileMenu = document.getElementById('mobile-menu');
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    });
}

// Commands Data
const commands = [
    // Information Commands
    {
        name: 'botinfo',
        aliases: ['bi', 'info'],
        category: 'information',
        description: 'Display detailed information about the bot',
        usage: ',botinfo',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'ping',
        aliases: [],
        category: 'information',
        description: 'Check bot latency and response time',
        usage: ',ping',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'serverinfo',
        aliases: ['server', 'si'],
        category: 'information',
        description: 'Display information about the server',
        usage: ',serverinfo',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'uptime',
        aliases: [],
        category: 'information',
        description: 'Check how long the bot has been online',
        usage: ',uptime',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'userinfo',
        aliases: ['user', 'ui'],
        category: 'information',
        description: 'Display information about a user',
        usage: ',userinfo [@user]',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'messagestats',
        aliases: ['m', 'messages'],
        category: 'information',
        description: 'View detailed message statistics for users',
        usage: ',messagestats [@user]',
        permissions: 'Administrator',
        adminOnly: true
    },
    {
        name: 'messagetop',
        aliases: ['mtop'],
        category: 'information',
        description: 'View message and voice activity leaderboards',
        usage: ',messagetop [messages/voice] [timeframe]',
        permissions: 'Administrator',
        adminOnly: true
    },
    {
        name: 'servermessagestats',
        aliases: ['ms'],
        category: 'information',
        description: 'View comprehensive server-wide message statistics',
        usage: ',servermessagestats [timeframe]',
        permissions: 'Administrator',
        adminOnly: true
    },
    {
        name: 'voicestats',
        aliases: ['voicestatistics'],
        category: 'information',
        description: 'Display detailed voice channel statistics',
        usage: ',voicestats [channel]',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'memberstats',
        aliases: ['memberstatistics'],
        category: 'information',
        description: 'Display detailed member statistics for the server',
        usage: ',memberstats [timeframe]',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'channelstats',
        aliases: ['channelstatistics'],
        category: 'information',
        description: 'Display detailed channel statistics for the server',
        usage: ',channelstats [category]',
        permissions: 'None',
        adminOnly: false
    },

    // Moderation Commands
    {
        name: 'ban',
        aliases: ['b'],
        category: 'moderation',
        description: 'Ban a user from the server',
        usage: ',ban <user> [reason]',
        permissions: 'Ban Members',
        adminOnly: true
    },
    {
        name: 'kick',
        aliases: ['k'],
        category: 'moderation',
        description: 'Kick a user from the server',
        usage: ',kick <user> [reason]',
        permissions: 'Kick Members',
        adminOnly: true
    },
    {
        name: 'mute',
        aliases: [],
        category: 'moderation',
        description: 'Mute a user in voice channels',
        usage: ',mute <user> [duration] [reason]',
        permissions: 'Mute Members',
        adminOnly: true
    },
    {
        name: 'unmute',
        aliases: [],
        category: 'moderation',
        description: 'Unmute a user in voice channels',
        usage: ',unmute <user>',
        permissions: 'Mute Members',
        adminOnly: true
    },
    {
        name: 'clear',
        aliases: ['purge'],
        category: 'moderation',
        description: 'Clear messages from a channel',
        usage: ',clear [amount]',
        permissions: 'Manage Messages',
        adminOnly: true
    },
    {
        name: 'slowmode',
        aliases: ['slow'],
        category: 'moderation',
        description: 'Set slowmode for a channel',
        usage: ',slowmode [seconds]',
        permissions: 'Manage Channels',
        adminOnly: true
    },
    {
        name: 'lock',
        aliases: [],
        category: 'moderation',
        description: 'Lock a channel (prevent sending messages)',
        usage: ',lock [channel]',
        permissions: 'Manage Channels',
        adminOnly: true
    },
    {
        name: 'unlock',
        aliases: [],
        category: 'moderation',
        description: 'Unlock a channel (allow sending messages)',
        usage: ',unlock [channel]',
        permissions: 'Manage Channels',
        adminOnly: true
    },
    {
        name: 'warn',
        aliases: [],
        category: 'moderation',
        description: 'Issue a warning to a user',
        usage: ',warn <user> [reason]',
        permissions: 'Manage Messages',
        adminOnly: true
    },
    {
        name: 'role',
        aliases: ['r'],
        category: 'moderation',
        description: 'Add or remove roles from users (supports partial names)',
        usage: ',role <user> <role>',
        permissions: 'Manage Roles',
        adminOnly: true
    },
    {
        name: 'announce',
        aliases: ['announcement'],
        category: 'moderation',
        description: 'Make a server announcement with embeds and buttons',
        usage: ',announce <channel> <title> | <description>',
        permissions: 'Administrator',
        adminOnly: true
    },

    // Utility Commands
    {
        name: 'help',
        aliases: ['h'],
        category: 'utility',
        description: 'Display help information',
        usage: ',help [command]',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'invite',
        aliases: ['inv'],
        category: 'utility',
        description: 'Get bot invite link',
        usage: ',invite',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'vote',
        aliases: [],
        category: 'utility',
        description: 'Get voting links for the bot',
        usage: ',vote',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'suggest',
        aliases: ['suggestion'],
        category: 'utility',
        description: 'Submit a suggestion for the bot',
        usage: ',suggest <suggestion>',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'report',
        aliases: [],
        category: 'utility',
        description: 'Report a bug or issue with the bot',
        usage: ',report <issue>',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'remindme',
        aliases: ['remind', 'timer'],
        category: 'utility',
        description: 'Set a reminder for yourself',
        usage: ',remindme <time> <message>',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'setvanity',
        aliases: ['vanity'],
        category: 'utility',
        description: 'Configure vanity roles for automatic assignment',
        usage: ',setvanity <role> <phrase> [bio/status]',
        permissions: 'Manage Roles',
        adminOnly: true
    },
    {
        name: 'avatar',
        aliases: ['av'],
        category: 'utility',
        description: 'Display a user\'s avatar',
        usage: ',avatar [@user]',
        permissions: 'None',
        adminOnly: false
    },

    // Fun Commands
    {
        name: '8ball',
        aliases: ['eightball'],
        category: 'fun',
        description: 'Ask the magic 8-ball a question',
        usage: ',8ball <question>',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'joke',
        aliases: [],
        category: 'fun',
        description: 'Get a random joke',
        usage: ',joke',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'meme',
        aliases: [],
        category: 'fun',
        description: 'Get a random meme',
        usage: ',meme',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'coinflip',
        aliases: ['flip', 'coin'],
        category: 'fun',
        description: 'Flip a coin (heads or tails)',
        usage: ',coinflip',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'roll',
        aliases: ['dice'],
        category: 'fun',
        description: 'Roll dice with custom sides',
        usage: ',roll [sides]',
        permissions: 'None',
        adminOnly: false
    },

    // Economy Commands
    {
        name: 'balance',
        aliases: ['bal', 'money'],
        category: 'economy',
        description: 'Check your economy balance',
        usage: ',balance [@user]',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'daily',
        aliases: [],
        category: 'economy',
        description: 'Claim your daily economy reward',
        usage: ',daily',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'shop',
        aliases: [],
        category: 'economy',
        description: 'Browse the economy shop',
        usage: ',shop',
        permissions: 'None',
        adminOnly: false
    },

    // Additional Commands
    {
        name: 'afk',
        aliases: [],
        category: 'utility',
        description: 'Set yourself as away from keyboard',
        usage: ',afk [message]',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'weather',
        aliases: ['w'],
        category: 'utility',
        description: 'Get weather information for a location',
        usage: ',weather <location>',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'calculator',
        aliases: ['calc', 'math'],
        category: 'utility',
        description: 'Perform mathematical calculations',
        usage: ',calculator <expression>',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'qr',
        aliases: [],
        category: 'utility',
        description: 'Generate QR codes',
        usage: ',qr <text>',
        permissions: 'None',
        adminOnly: false
    },
    {
        name: 'embed',
        aliases: [],
        category: 'moderation',
        description: 'Create custom embed messages',
        usage: ',embed <title> | <description> | <color>',
        permissions: 'Manage Messages',
        adminOnly: true
    },
    {
        name: 'poll',
        aliases: [],
        category: 'moderation',
        description: 'Create interactive polls',
        usage: ',poll <question> | <option1> | <option2> [options...]',
        permissions: 'Manage Messages',
        adminOnly: true
    },
    {
        name: 'giveaway',
        aliases: ['gstart', 'gcreate'],
        category: 'moderation',
        description: 'Create giveaway events',
        usage: ',giveaway <duration> <winners> <prize>',
        permissions: 'Manage Messages',
        adminOnly: true
    },
    {
        name: 'backup',
        aliases: ['serverbackup'],
        category: 'moderation',
        description: 'Create server backups',
        usage: ',backup create/load',
        permissions: 'Administrator',
        adminOnly: true
    },
    {
        name: 'autorole',
        aliases: [],
        category: 'moderation',
        description: 'Configure automatic role assignment',
        usage: ',autorole <add/remove> <role> [delay]',
        permissions: 'Manage Roles',
        adminOnly: true
    },
    // Advanced Professional Commands
    {
        name: 'analytics',
        aliases: ['dashboard', 'stats'],
        category: 'information',
        description: 'Advanced server analytics and insights dashboard with comprehensive metrics',
        usage: ',analytics [timeframe] [type]',
        permissions: 'Administrator',
        adminOnly: true
    },
    {
        name: 'config',
        aliases: ['configuration', 'settings', 'setup'],
        category: 'moderation',
        description: 'Advanced server configuration management system with interactive menus',
        usage: ',config [section] [action] [value]',
        permissions: 'Administrator',
        adminOnly: true
    },
    {
        name: 'permissions',
        aliases: ['perms', 'perm', 'permission'],
        category: 'moderation',
        description: 'Advanced permission management and role hierarchy analysis system',
        usage: ',permissions [user/role] [action] [permission]',
        permissions: 'Administrator',
        adminOnly: true
    },
    {
        name: 'incident',
        aliases: ['incident', 'security', 'response', 'raid'],
        category: 'moderation',
        description: 'Advanced incident response and security management system',
        usage: ',incident [action] [target]',
        permissions: 'Administrator',
        adminOnly: true
    },
    {
        name: 'export',
        aliases: ['export', 'backup', 'data', 'extract'],
        category: 'utility',
        description: 'Advanced data export system for server information and analytics',
        usage: ',export [type] [format] [timeframe]',
        permissions: 'Administrator',
        adminOnly: true
    }
];

// Render Commands Function
function renderCommands() {
    const grid = document.getElementById('commands-grid');
    const filteredCommands = filterCommands();

    if (!grid) return;

    // Clear existing content
    grid.innerHTML = '';

    if (filteredCommands.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full text-center py-12">
                <div class="text-gray-500 text-lg mb-2">No commands found</div>
                <div class="text-gray-400 text-sm">Try adjusting your search or category filter</div>
            </div>
        `;
        return;
    }

    // Render command cards
    filteredCommands.forEach((command, index) => {
        const card = document.createElement('div');
        card.className = 'command-card glass-effect rounded-xl p-6 border border-white/10 hover:border-discord-accent/50 fade-in-up';
        card.style.animationDelay = `${index * 0.1}s`;

        // Generate aliases HTML
        let aliasesHtml = '';
        if (command.aliases.length > 0) {
            const aliasTags = command.aliases.map(alias => `<code class="bg-gray-200 px-1 py-0.5 rounded text-xs text-gray-700">${alias}</code>`).join(', ');
            aliasesHtml = `<div class="text-sm text-gray-600 mb-2">Aliases: ${aliasTags}</div>`;
        }

        card.innerHTML = `
            <div class="mb-4">
                <h3 class="text-xl font-semibold text-discord-accent mb-1">${command.name}</h3>
                ${aliasesHtml}
            </div>
            <p class="text-gray-700 mb-4 leading-relaxed">${command.description}</p>
            <div class="space-y-3">
                <div class="text-sm">
                    <span class="text-discord-accent font-medium">Usage:</span>
                    <div class="mt-1">
                        <code class="text-gray-600 bg-gray-100 px-3 py-2 rounded text-sm block font-mono">${command.usage}</code>
                    </div>
                </div>
                <div class="text-sm">
                    <span class="text-discord-green font-medium">Permissions:</span>
                    <span class="text-gray-600 ml-2">${command.permissions}</span>
                </div>
                <div class="text-sm">
                    <span class="text-discord-purple font-medium">Admin Only:</span>
                    <span class="text-gray-600 ml-2">${command.adminOnly ? 'Yes' : 'No'}</span>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

// Filter Commands Function
function filterCommands() {
    const searchInput = document.getElementById('command-search');
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';

    // Get current category from active button
    const activeButton = document.querySelector('.category-btn.active');
    const category = activeButton ? activeButton.dataset.category : 'all';

    return commands.filter(command => {
        // Search filter
        const matchesSearch = searchTerm === '' ||
                            command.name.toLowerCase().includes(searchTerm) ||
                            command.description.toLowerCase().includes(searchTerm) ||
                            command.aliases.some(alias => alias.toLowerCase().includes(searchTerm)) ||
                            command.category.toLowerCase().includes(searchTerm);

        // Category filter
        const matchesCategory = category === 'all' || command.category === category;

        return matchesSearch && matchesCategory;
    });
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Error Handling
window.addEventListener('error', function(e) {
    console.error('Website Error:', e.error);
});

// Performance Monitoring
window.addEventListener('load', function() {
    // Log performance metrics
    if ('performance' in window) {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`Website loaded in ${loadTime}ms`);
    }
});

// Accessibility Improvements
document.addEventListener('keydown', function(e) {
    // Escape key closes mobile menu
    if (e.key === 'Escape') {
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
        }
    }
});

// Export functions for potential external use
window.BotWebsite = {
    renderCommands,
    filterCommands,
    initializeWebsite
};
