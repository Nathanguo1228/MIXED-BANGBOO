// Game state
let selectedTypes = [];
let collection = [];
let stats = {
    totalMixed: 0,
    uniqueTypes: new Set()
};

// Bangboo data
const bangbooTypes = {
    combat: {
        name: 'Combat',
        icon: '⚔️',
        description: 'Specialized in battle operations'
    },
    support: {
        name: 'Support',
        icon: '💚',
        description: 'Helps the team with utilities'
    },
    tech: {
        name: 'Tech',
        icon: '🔧',
        description: 'Technical and mechanical expert'
    },
    speed: {
        name: 'Speed',
        icon: '⚡',
        description: 'Fast and agile in action'
    }
};

// Bangboo name generators
const prefixes = [
    'Robo', 'Mech', 'Cyber', 'Nano', 'Astro', 'Electro', 'Turbo', 'Ultra',
    'Mega', 'Super', 'Alpha', 'Beta', 'Delta', 'Omega', 'Quantum', 'Plasma'
];

const suffixes = [
    'Boo', 'Bot', 'Droid', 'Tron', 'Core', 'Unit', 'Dash', 'Flash',
    'Blitz', 'Bolt', 'Spark', 'Byte', 'Link', 'Sync', 'Prime', 'Max'
];

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    loadCollection();
    updateStats();
});

function initializeEventListeners() {
    // Type card selection
    document.querySelectorAll('.type-card').forEach(card => {
        card.addEventListener('click', () => toggleTypeSelection(card));
    });

    // Mix button
    document.getElementById('mixButton').addEventListener('click', mixBangboo);

    // Clear button
    document.getElementById('clearButton').addEventListener('click', clearSelection);
}

function toggleTypeSelection(card) {
    const type = card.dataset.type;
    
    if (selectedTypes.includes(type)) {
        // Deselect
        selectedTypes = selectedTypes.filter(t => t !== type);
        card.classList.remove('selected');
    } else {
        // Select (max 3 types)
        if (selectedTypes.length < 3) {
            selectedTypes.push(type);
            card.classList.add('selected');
        }
    }
    
    updateMixingSlot();
}

function updateMixingSlot() {
    const mixingSlot = document.getElementById('mixingSlot');
    const selectedTypesContainer = document.getElementById('selectedTypes');
    const mixButton = document.getElementById('mixButton');
    
    if (selectedTypes.length > 0) {
        mixingSlot.classList.add('has-content');
        mixingSlot.querySelector('p').style.display = 'none';
        
        selectedTypesContainer.innerHTML = selectedTypes.map(type => {
            const typeData = bangbooTypes[type];
            return `
                <div class="selected-type-badge">
                    <span>${typeData.icon}</span>
                    <span>${typeData.name}</span>
                </div>
            `;
        }).join('');
        
        mixButton.disabled = false;
    } else {
        mixingSlot.classList.remove('has-content');
        mixingSlot.querySelector('p').style.display = 'block';
        selectedTypesContainer.innerHTML = '';
        mixButton.disabled = true;
    }
}

function mixBangboo() {
    if (selectedTypes.length === 0) return;
    
    // Generate bangboo
    const bangboo = generateBangboo(selectedTypes);
    
    // Display result
    displayBangboo(bangboo);
    
    // Update stats
    stats.totalMixed++;
    selectedTypes.forEach(type => stats.uniqueTypes.add(type));
    updateStats();
}

function generateBangboo(types) {
    // Generate unique name
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
    const name = `${prefix}-${suffix}`;
    
    // Determine primary type (first selected)
    const primaryType = types[0];
    const typeData = bangbooTypes[primaryType];
    
    // Generate combined type name
    const typeName = types.length > 1 
        ? types.map(t => bangbooTypes[t].name).join('-') + ' Hybrid'
        : typeData.name;
    
    // Generate stats based on types
    const baseStats = {
        attack: 50,
        defense: 50,
        speed: 50,
        support: 50
    };
    
    types.forEach(type => {
        switch(type) {
            case 'combat':
                baseStats.attack += 30;
                baseStats.defense += 20;
                break;
            case 'support':
                baseStats.support += 40;
                baseStats.defense += 15;
                break;
            case 'tech':
                baseStats.attack += 15;
                baseStats.support += 25;
                break;
            case 'speed':
                baseStats.speed += 40;
                baseStats.attack += 10;
                break;
        }
    });
    
    // Normalize stats to 0-100
    Object.keys(baseStats).forEach(key => {
        baseStats[key] = Math.min(100, baseStats[key]);
    });
    
    // Generate description
    const descriptions = [
        `A powerful ${typeName} Bangboo with exceptional capabilities.`,
        `This ${typeName} Bangboo excels in its designated role.`,
        `A unique ${typeName} creation with balanced attributes.`,
        `An experimental ${typeName} model with enhanced features.`
    ];
    
    const description = descriptions[Math.floor(Math.random() * descriptions.length)];
    
    // Create icon based on types
    const icons = types.map(t => bangbooTypes[t].icon).join('');
    
    return {
        id: Date.now(),
        name,
        type: typeName,
        types: [...types],
        icon: icons,
        description,
        stats: baseStats
    };
}

function displayBangboo(bangboo) {
    const resultDisplay = document.getElementById('resultDisplay');
    
    resultDisplay.innerHTML = `
        <div class="bangboo-result">
            <div class="bangboo-icon">${bangboo.icon}</div>
            <h3>${bangboo.name}</h3>
            <div class="bangboo-type">${bangboo.type}</div>
            <div class="bangboo-description">${bangboo.description}</div>
            <div class="bangboo-stats">
                <div class="stat-bar">
                    <div class="stat-bar-label">Attack</div>
                    <div class="stat-bar-fill" style="width: ${bangboo.stats.attack}%"></div>
                </div>
                <div class="stat-bar">
                    <div class="stat-bar-label">Defense</div>
                    <div class="stat-bar-fill" style="width: ${bangboo.stats.defense}%"></div>
                </div>
                <div class="stat-bar">
                    <div class="stat-bar-label">Speed</div>
                    <div class="stat-bar-fill" style="width: ${bangboo.stats.speed}%"></div>
                </div>
                <div class="stat-bar">
                    <div class="stat-bar-label">Support</div>
                    <div class="stat-bar-fill" style="width: ${bangboo.stats.support}%"></div>
                </div>
            </div>
            <button class="btn-save" data-bangboo-id="${bangboo.id}">💾 Save to Collection</button>
        </div>
    `;
    
    // Store temporarily for save function
    window.currentBangboo = bangboo;
    
    // Add event listener for save button
    setTimeout(() => {
        const saveBtn = resultDisplay.querySelector('.btn-save');
        if (saveBtn) {
            saveBtn.addEventListener('click', function() {
                saveBangboo(bangboo.id, this);
            });
        }
    }, 0);
}

function saveBangboo(id, btnElement) {
    if (window.currentBangboo && window.currentBangboo.id === id) {
        collection.push(window.currentBangboo);
        saveCollection();
        updateCollection();
        
        // Show feedback
        btnElement.textContent = '✅ Saved!';
        btnElement.disabled = true;
    }
}

function clearSelection() {
    selectedTypes = [];
    document.querySelectorAll('.type-card').forEach(card => {
        card.classList.remove('selected');
    });
    updateMixingSlot();
}

function updateCollection() {
    const collectionGrid = document.getElementById('collectionGrid');
    
    if (collection.length === 0) {
        collectionGrid.innerHTML = '<p class="placeholder">Your collected Bangboos will appear here</p>';
        return;
    }
    
    collectionGrid.innerHTML = collection.map(bangboo => `
        <div class="collection-item">
            <div class="bangboo-icon">${bangboo.icon}</div>
            <h4>${bangboo.name}</h4>
            <div class="type">${bangboo.type}</div>
        </div>
    `).join('');
}

function updateStats() {
    document.getElementById('totalMixed').textContent = stats.totalMixed;
    document.getElementById('uniqueTypes').textContent = stats.uniqueTypes.size;
}

function saveCollection() {
    localStorage.setItem('bangboo-collection', JSON.stringify(collection));
    localStorage.setItem('bangboo-stats', JSON.stringify({
        totalMixed: stats.totalMixed,
        uniqueTypes: Array.from(stats.uniqueTypes)
    }));
}

function loadCollection() {
    const savedCollection = localStorage.getItem('bangboo-collection');
    const savedStats = localStorage.getItem('bangboo-stats');
    
    if (savedCollection) {
        collection = JSON.parse(savedCollection);
        updateCollection();
    }
    
    if (savedStats) {
        const loadedStats = JSON.parse(savedStats);
        stats.totalMixed = loadedStats.totalMixed;
        stats.uniqueTypes = new Set(loadedStats.uniqueTypes);
        updateStats();
    }
}
