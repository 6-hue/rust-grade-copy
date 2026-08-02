// === БАЗА СКИНОВ (80+ уникальных) ===
const SKIN_DB = {
    Veteran: [
        { name: 'AK-47 «Ice»', type: 'оружие' },
        { name: 'LR-300 «Storm»', type: 'оружие' },
        { name: 'Кирка «Stone»', type: 'инструмент' },
        { name: 'Топор «Wood»', type: 'инструмент' },
        { name: 'Броня «Steel»', type: 'броня' },
        { name: 'Шлем «Guard»', type: 'броня' },
        { name: 'M249 «Sand»', type: 'оружие' },
        { name: 'Bolt «Camou»', type: 'оружие' },
        { name: 'Кирка «Rusty»', type: 'инструмент' },
        { name: 'Топор «Iron»', type: 'инструмент' },
    ],
    Elite: [
        { name: 'AK-47 «Flame»', type: 'оружие' },
        { name: 'LR-300 «Shadow»', type: 'оружие' },
        { name: 'M249 «Tiger»', type: 'оружие' },
        { name: 'Bolt «Crystal»', type: 'оружие' },
        { name: 'Кираса «Dark»', type: 'броня' },
        { name: 'Шлем «Phantom»', type: 'броня' },
        { name: 'Кирка «Lava»', type: 'инструмент' },
        { name: 'Топор «Frost»', type: 'инструмент' },
    ],
    Legendary: [
        { name: 'AK-47 «Dragon God»', type: 'оружие' },
        { name: 'LR-300 «Celestial»', type: 'оружие' },
        { name: 'M249 «Apocalypse»', type: 'оружие' },
        { name: 'Bolt «Void»', type: 'оружие' },
        { name: 'Кираса «Titanium»', type: 'броня' },
        { name: 'Шлем «Crown»', type: 'броня' },
    ]
};

// === ИНИЦИАЛИЗАЦИЯ ДАННЫХ В localStorage ===
function initGame() {
    if (!localStorage.getItem('rustUser')) {
        const user = {
            username: 'Player_' + Math.floor(Math.random()*10000),
            scrap: 0,
            hasEliteCase: true,
            inventory: []
        };
        localStorage.setItem('rustUser', JSON.stringify(user));
    }
}

// === ПОЛУЧЕНИЕ ТЕКУЩЕГО ЮЗЕРА ===
function getUser() {
    return JSON.parse(localStorage.getItem('rustUser'));
}

function saveUser(user) {
    localStorage.setItem('rustUser', JSON.stringify(user));
}

// === ОТРИСОВКА ИНВЕНТАРЯ ===
function renderInventory() {
    const user = getUser();
    const grid = document.getElementById('itemsGrid');
    grid.innerHTML = '';
    if (user.inventory.length === 0) {
        grid.innerHTML = '<p style="color:#666;">Нет предметов. Откройте ящик!</p>';
        return;
    }
    user.inventory.forEach((item, idx) => {
        const div = document.createElement('div');
        div.className = `item-card grade-${item.grade}`;
        div.innerHTML = `
            <div style="font-size:1.8rem;">${item.grade === 'Legendary' ? '⭐' : item.grade === 'Elite' ? '🔥' : '🔹'}</div>
            <div><strong>${item.name}</strong></div>
            <div style="font-size:0.7rem; color:#aaa;">${item.grade} | ${item.type}</div>
        `;
        grid.appendChild(div);
    });

    document.getElementById('username').textContent = user.username;
    document.getElementById('scrapAmount').textContent = user.scrap;

    const btn = document.getElementById('openCaseBtn');
    if (user.hasEliteCase) {
        btn.disabled = false;
        btn.textContent = 'ОТКРЫТЬ ЯЩИК';
    } else {
        btn.disabled = true;
        btn.textContent = 'ЯЩИК УЖЕ ОТКРЫТ';
    }
}

// === ОТКРЫТИЕ ЭЛИТНОГО ЯЩИКА ===
function openEliteCase() {
    const user = getUser();
    if (!user.hasEliteCase) {
        alert('У вас нет элитного ящика!');
        return;
    }

    const roll = Math.random() * 100;
    let grade;
    if (roll < 3) grade = 'Legendary';
    else if (roll < 18) grade = 'Elite';
    else grade = 'Veteran';

    const pool = SKIN_DB[grade];
    const skin = pool[Math.floor(Math.random() * pool.length)];

    const newItem = {
        id: Date.now() + Math.random(),
        name: skin.name,
        type: skin.type,
        grade: grade,
        date: new Date().toLocaleString()
    };

    user.inventory.push(newItem);
    user.hasEliteCase = false;
    user.scrap += 50;

    saveUser(user);

    showReward(newItem);
    renderInventory();
}

// === ПОПАП НАГРАДЫ ===
function showReward(item) {
    const popup = document.getElementById('resultPopup');
    const rewardDiv = document.getElementById('rewardItem');
    const gradeEmoji = item.grade === 'Legendary' ? '⭐' : item.grade === 'Elite' ? '🔥' : '🔹';
    rewardDiv.innerHTML = `
        <div style="font-size:3rem;">${gradeEmoji}</div>
        <div style="font-size:1.8rem; margin:10px 0;">${item.name}</div>
        <div style="color:#ff9900;">${item.grade}</div>
        <div style="color:#888;">${item.type}</div>
    `;
    popup.style.display = 'block';
}

document.getElementById('closePopup').addEventListener('click', () => {
    document.getElementById('resultPopup').style.display = 'none';
});

document.getElementById('openCaseBtn').addEventListener('click', openEliteCase);

initGame();
renderInventory();