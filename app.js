// --- Data Structure --- //

const categories = [
    { 
        id: 'writing', 
        name: 'Writing & Text', 
        icon: 'fa-solid fa-pen-nib', 
        color: 'from-pink-500 to-rose-500',
        description: 'Tools for drafting, editing, SEO optimization, and generating highly engaging text content.' 
    },
    { 
        id: 'image', 
        name: 'Image Generation', 
        icon: 'fa-solid fa-image', 
        color: 'from-purple-500 to-indigo-500',
        description: 'Create stunning visuals, marketing assets, and art from simple text descriptions.' 
    },
    { 
        id: 'video', 
        name: 'Video Creation', 
        icon: 'fa-solid fa-video', 
        color: 'from-red-500 to-orange-500',
        description: 'Generate, edit, and enhance video content using AI avatars and scene generation.' 
    },
    { 
        id: 'coding', 
        name: 'Coding & Dev', 
        icon: 'fa-solid fa-code', 
        color: 'from-blue-500 to-cyan-500',
        description: 'Assistants to autocomplete code, find bugs, and explain complex architectures.' 
    },
    { 
        id: 'audio', 
        name: 'Voice & Audio', 
        icon: 'fa-solid fa-microphone-lines', 
        color: 'from-emerald-500 to-teal-500',
        description: 'Realistic text-to-speech, voice cloning, and AI-driven music generation.' 
    },
    { 
        id: 'productivity', 
        name: 'Productivity', 
        icon: 'fa-solid fa-bolt', 
        color: 'from-amber-500 to-yellow-500',
        description: 'Automate workflows, summarize meetings, and organize your daily tasks.' 
    }
];

const tools = [
    // Writing
    { 
        id: 'chatgpt', name: 'ChatGPT', category: 'writing', 
        url: 'https://chat.openai.com', logo: 'fa-solid fa-comment-dots',
        description: 'Leading conversational AI model by OpenAI for text generation, analysis, and general assistance.', 
        useCase: 'Best used for drafting emails, brainstorming ideas, summarizing long documents, code explanation, and general research.' 
    },
    { 
        id: 'jasper', name: 'Jasper AI', category: 'writing', 
        url: 'https://jasper.ai', logo: 'fa-solid fa-j',
        description: 'Enterprise-grade AI copywriting tool designed specifically for marketing and business content.', 
        useCase: 'Ideal for marketing teams needing high-volume blog posts, ad copy, social media content, and maintaining brand voice.' 
    },
    { 
        id: 'copyai', name: 'Copy.ai', category: 'writing', 
        url: 'https://copy.ai', logo: 'fa-solid fa-c',
        description: 'Fast and intuitive AI content generator focusing on sales and marketing workflows.', 
        useCase: 'Perfect for overcoming writer\'s block, instantly generating variations of product descriptions, and sales outreach emails.' 
    },

    // Image
    { 
        id: 'midjourney', name: 'Midjourney', category: 'image', 
        url: 'https://midjourney.com', logo: 'fa-solid fa-ship',
        description: 'Highly artistic and photorealistic text-to-image AI accessible via Discord.', 
        useCase: 'Best for concept art, highly stylized illustrations, game assets, and photorealistic portraits.' 
    },
    { 
        id: 'dalle3', name: 'DALL-E 3', category: 'image', 
        url: 'https://openai.com/dall-e-3', logo: 'fa-solid fa-palette',
        description: 'OpenAI\'s image generator that strictly adheres to complex prompts and integrates into ChatGPT.', 
        useCase: 'Ideal for users needing images that exactly match specific multi-element text prompts, including rendering legible text in images.' 
    },
    { 
        id: 'canvama', name: 'Canva Magic Studio', category: 'image', 
        url: 'https://canva.com', logo: 'fa-solid fa-object-group',
        description: 'Suite of AI design tools integrated directly into Canva\'s popular design platform.', 
        useCase: 'Best for non-designers needing quick social media graphics, presentation slides, and easy image editing (magic erase/expand).' 
    },

    // Video
    { 
        id: 'runway', name: 'Runway Gen-2', category: 'video', 
        url: 'https://runwayml.com', logo: 'fa-solid fa-film',
        description: 'Pioneering multimodal AI systems to generate video from text, images, or other videos.', 
        useCase: 'Used by filmmakers and creators for b-roll generation, VFX, stylistic video-to-video transformations, and storyboarding.' 
    },
    { 
        id: 'synthesia', name: 'Synthesia', category: 'video', 
        url: 'https://synthesia.io', logo: 'fa-solid fa-user-tie',
        description: 'AI video generation platform using photorealistic human avatars and synthetic voices.', 
        useCase: 'Perfect for corporate training videos, product tutorials, and marketing videos without needing a camera, actor, or studio.' 
    },

    // Coding
    { 
        id: 'githubcopilot', name: 'GitHub Copilot', category: 'coding', 
        url: 'https://github.com/features/copilot', logo: 'fa-brands fa-github',
        description: 'AI pair programmer that sits inside your IDE and autocompletes code blocks and functions.', 
        useCase: 'Accelerates software development by writing boilerplate code, writing tests, and suggesting complete functions based on comments.' 
    },
    { 
        id: 'cursor', name: 'Cursor AI', category: 'coding', 
        url: 'https://cursor.sh', logo: 'fa-solid fa-terminal',
        description: 'A powerful AI-first code editor built on VS Code with deeply integrated chat, codebase context, and codebase-wide edits.', 
        useCase: 'Best for developers who want AI to understand their entire project context to debug issues, perform large refactors, or write features from scratch.' 
    },

    // Audio
    { 
        id: 'elevenlabs', name: 'ElevenLabs', category: 'audio', 
        url: 'https://elevenlabs.io', logo: 'fa-solid fa-wave-square',
        description: 'The most realistic text-to-speech software with advanced voice cloning capabilities.', 
        useCase: 'Ideal for narrating audiobooks, generating realistic dialogue for indie games, podcast intro generation, and dubbing videos.' 
    },
    { 
        id: 'suno', name: 'Suno AI', category: 'audio', 
        url: 'https://suno.ai', logo: 'fa-solid fa-music',
        description: 'Incredible AI model capable of generating full songs with vocals and instrumentation from text descriptions.', 
        useCase: 'Used for creating custom background music, jingles, parody songs, and rapid musical prototyping.' 
    },

    // Productivity
    { 
        id: 'notion', name: 'Notion AI', category: 'productivity', 
        url: 'https://notion.so/product/ai', logo: 'fa-solid fa-book',
        description: 'AI partner deeply integrated into your Notion workspace to read, write, and think alongside your docs.', 
        useCase: 'Best for summarizing meeting notes, instantly surfacing information buried in wikis, and drafting project plans.' 
    },
    { 
        id: 'otter', name: 'Otter.ai', category: 'productivity', 
        url: 'https://otter.ai', logo: 'fa-solid fa-otter',
        description: 'AI meeting assistant that records audio, writes notes, captures slides, and generates summaries.', 
        useCase: 'Perfect for busy professionals who attend back-to-back meetings, need searchable meeting transcripts, and action item extraction.' 
    }
];

// --- App State --- //
let currentView = 'categories'; // 'categories', 'tools-list', 'search'
let selectedCategory = null;

// --- DOM Elements --- //
const contentArea = document.getElementById('content-area');
const viewHeader = document.getElementById('view-header');
const viewTitle = document.getElementById('view-title');
const viewSubtitle = document.getElementById('view-subtitle');
const backBtn = document.getElementById('back-btn');
const globalSearch = document.getElementById('global-search');
const noResults = document.getElementById('no-results');
const heroSection = document.getElementById('hero-section');
const logoBtn = document.getElementById('logo-btn');
const navCategories = document.getElementById('nav-categories');
const clearSearchBtn = document.getElementById('clear-search-btn');

// --- Initialization --- //
document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    
    // Event Listeners
    backBtn.addEventListener('click', () => {
        globalSearch.value = '';
        renderCategories();
    });

    logoBtn.addEventListener('click', (e) => {
        e.preventDefault();
        globalSearch.value = '';
        renderCategories();
    });

    navCategories.addEventListener('click', (e) => {
        e.preventDefault();
        globalSearch.value = '';
        renderCategories();
    });

    clearSearchBtn.addEventListener('click', () => {
        globalSearch.value = '';
        renderCategories();
    });

    globalSearch.addEventListener('input', debounce((e) => {
        const query = e.target.value.trim().toLowerCase();
        if (query.length > 0) {
            handleSearch(query);
        } else {
            renderCategories();
        }
    }, 300));
});

// --- Render Functions --- //

function renderCategories() {
    currentView = 'categories';
    selectedCategory = null;
    
    // UI state
    viewHeader.classList.add('hidden');
    noResults.classList.add('hidden');
    heroSection.style.display = 'block';
    
    contentArea.innerHTML = '';
    contentArea.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';

    categories.forEach((cat, index) => {
        const delayClass = `delay-${(index % 5 + 1) * 100}`;
        
        const catCard = document.createElement('div');
        catCard.className = `glass-card category-card rounded-2xl p-6 cursor-pointer tool-card ${delayClass}`;
        catCard.innerHTML = `
            <div class="flex items-start gap-5">
                <div class="category-icon-wrapper w-14 h-14 rounded-2xl bg-slate-800/50 flex items-center justify-center shrink-0 border border-slate-700/50">
                    <i class="${cat.icon} text-2xl bg-clip-text text-transparent bg-gradient-to-br ${cat.color}"></i>
                </div>
                <div>
                    <h3 class="text-xl font-bold text-white mb-2">${cat.name}</h3>
                    <p class="text-slate-400 text-sm leading-relaxed">${cat.description}</p>
                </div>
            </div>
            <div class="mt-6 flex items-center text-brand-400 text-sm font-medium group">
                <span>Explore ${getToolsCount(cat.id)} Tools</span>
                <i class="fa-solid fa-arrow-right ml-2 transform group-hover:translate-x-1 transition-transform"></i>
            </div>
        `;
        
        catCard.addEventListener('click', () => {
            renderCategoryTools(cat);
        });
        
        contentArea.appendChild(catCard);
    });
}

function renderCategoryTools(category) {
    currentView = 'tools-list';
    selectedCategory = category;
    
    // UI state
    heroSection.style.display = 'none';
    viewHeader.classList.remove('hidden');
    noResults.classList.add('hidden');
    
    // Update Header
    viewTitle.innerHTML = `<i class="${category.icon} text-brand-400 mr-2"></i> ${category.name}`;
    viewSubtitle.innerText = category.description;
    
    const categoryTools = tools.filter(t => t.category === category.id);
    renderToolsGrid(categoryTools);
}

function handleSearch(query) {
    currentView = 'search';
    
    // UI state
    if(heroSection.style.display !== 'none') {
       // keep visual flow, maybe shrink hero? For now leave it.
    }
    viewHeader.classList.remove('hidden');
    viewTitle.innerHTML = `<i class="fa-solid fa-magnifying-glass text-brand-400 mr-2"></i> Search Results`;
    viewSubtitle.innerText = `Showing results for "${query}"`;
    
    const searchResults = tools.filter(t => {
        return t.name.toLowerCase().includes(query) || 
               t.description.toLowerCase().includes(query) ||
               t.useCase.toLowerCase().includes(query) ||
               getCategoryName(t.category).toLowerCase().includes(query);
    });
    
    if (searchResults.length === 0) {
        contentArea.innerHTML = '';
        noResults.classList.remove('hidden');
    } else {
        noResults.classList.add('hidden');
        renderToolsGrid(searchResults, true);
    }
}

function renderToolsGrid(toolsList, showCategoryBadge = false) {
    contentArea.innerHTML = '';
    contentArea.className = 'grid grid-cols-1 xl:grid-cols-2 gap-8'; // Wider cards for detailed view
    
    toolsList.forEach((tool, index) => {
        const delayClass = `delay-${(index % 5 + 1) * 100}`;
        const cat = categories.find(c => c.id === tool.category);
        
        const toolEl = document.createElement('div');
        toolEl.className = `glass-card tool-card rounded-2xl overflow-hidden flex flex-col ${delayClass}`;
        
        let badgeHtml = '';
        if (showCategoryBadge && cat) {
            badgeHtml = `<span class="bg-slate-800 text-slate-300 text-xs px-2 py-1 rounded-md border border-slate-700 ml-auto flex items-center gap-1"><i class="${cat.icon}"></i> ${cat.name}</span>`;
        }
        
        toolEl.innerHTML = `
            <div class="p-6 md:p-8 flex-grow">
                <div class="flex items-start justify-between mb-4">
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center border border-slate-700 shadow-inner">
                            <i class="${tool.logo} text-2xl text-white"></i>
                        </div>
                        <div>
                            <h3 class="text-2xl font-bold text-white">${tool.name}</h3>
                            <a href="${tool.url}" target="_blank" rel="noopener noreferrer" class="text-brand-400 text-sm hover:underline flex items-center gap-1 mt-1">
                                Visit Website <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                            </a>
                        </div>
                    </div>
                    ${badgeHtml}
                </div>
                
                <p class="text-slate-300 mb-6 leading-relaxed">${tool.description}</p>
                
                <div class="use-case-badge p-4 rounded-xl mt-auto">
                    <h4 class="text-brand-400 text-sm font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                        <i class="fa-solid fa-lightbulb"></i> Best Use Case
                    </h4>
                    <p class="text-slate-300 text-sm italic">"${tool.useCase}"</p>
                </div>
            </div>
            <div class="bg-slate-900/50 px-6 md:px-8 py-4 border-t border-white/5 flex justify-end">
                <a href="${tool.url}" target="_blank" class="bg-slate-800 hover:bg-brand-500 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors border border-slate-700 hover:border-brand-400">
                    Try ${tool.name}
                </a>
            </div>
        `;
        
        contentArea.appendChild(toolEl);
    });
}

// --- Utility Functions --- //

function getToolsCount(categoryId) {
    return tools.filter(t => t.category === categoryId).length;
}

function getCategoryName(categoryId) {
    const cat = categories.find(c => c.id === categoryId);
    return cat ? cat.name : '';
}

// Debounce function to limit rapid firing of search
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
