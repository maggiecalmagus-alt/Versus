document.addEventListener('DOMContentLoaded', () => {
    const DATA_KEY = 'playerData_week1';
    const defaultPlayerData = [
        // This is the default data used ONLY on the first visit.
        // After that, data is loaded from the browser's local storage.
        { name: 'Bond', combatPower: 472000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Luxie', combatPower: 243000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'BattleBeaver', combatPower: 190000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Yorr', combatPower: 143000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Largo', combatPower: 233000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Exuz', combatPower: 186000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Maha', combatPower: 130000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'eatme', combatPower: 137000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Arong', combatPower: 199000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Ciro Marzio', combatPower: 118000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
    ];

    const tableBody = document.getElementById('stats-table-body');
    const isAdmin = sessionStorage.getItem('isAdmin') === 'true';

    // --- DATA HANDLING ---
    function getPlayerData() {
        const storedData = localStorage.getItem(DATA_KEY);
        if (storedData) {
            return JSON.parse(storedData);
        } else {
            // If no data, seed localStorage with default data
            localStorage.setItem(DATA_KEY, JSON.stringify(defaultPlayerData));
            return defaultPlayerData;
        }
    }

    let playerData = getPlayerData();

    // --- RENDER FUNCTIONS ---
    function renderPlayerView() {
        const loggedInUser = localStorage.getItem('bma_username');
        
        let grandTotalScore = 0;
        playerData.forEach(p => {
            p.totalScore = p.day1 + p.day2 + p.day3 + p.day4 + p.day5 + p.enemyBuster;
            grandTotalScore += p.totalScore;
        });
        playerData.forEach(p => p.contribution = grandTotalScore > 0 ? (p.totalScore / grandTotalScore) * 100 : 0);
        playerData.sort((a, b) => b.totalScore - a.totalScore);

        tableBody.innerHTML = '';
        playerData.forEach((player, index) => {
            const rank = index + 1;
            const row = document.createElement('tr');
            if (player.totalScore > 0) {
                if (rank === 1) row.classList.add('gold');
                else if (rank === 2) row.classList.add('silver');
                else if (rank === 3) row.classList.add('bronze');
            }
            if (loggedInUser && player.name.toLowerCase() === loggedInUser.toLowerCase()) {
                row.classList.add('highlight');
            }
            row.innerHTML = `
                <td class="p-3 font-bold">${rank}</td>
                <td class="p-3 font-semibold">${player.name}</td>
                <td class="p-3">${player.combatPower.toLocaleString()}</td>
                <td class="p-3">${player.day1.toLocaleString()}</td>
                <td class="p-3">${player.day2.toLocaleString()}</td>
                <td class="p-3">${player.day3.toLocaleString()}</td>
                <td class="p-3">${player.day4.toLocaleString()}</td>
                <td class="p-3">${player.day5.toLocaleString()}</td>
                <td class="p-3">${player.enemyBuster.toLocaleString()}</td>
                <td class="p-3 font-bold text-lg text-white">${player.totalScore.toLocaleString()}</td>
                <td class="p-3">${player.contribution.toFixed(2)}%</td>
                <td class="p-3 text-gray-400 italic">${player.remarks}</td>
            `;
            tableBody.appendChild(row);
        });
    }

    function renderAdminView() {
        tableBody.innerHTML = '';
        playerData.forEach(player => {
            const row = document.createElement('tr');
            row.classList.add('no-hover'); // Prevent hover effect on admin rows
            row.innerHTML = `
                <td class="p-2 font-semibold">${player.name}</td>
                <td class="p-2"><input type="number" class="editable-input" value="${player.combatPower}" data-name="${player.name}" data-field="combatPower"></td>
                <td class="p-2"><input type="number" class="editable-input" value="${player.day1}" data-name="${player.name}" data-field="day1"></td>
                <td class="p-2"><input type="number" class="editable-input" value="${player.day2}" data-name="${player.name}" data-field="day2"></td>
                <td class="p-2"><input type="number" class="editable-input" value="${player.day3}" data-name="${player.name}" data-field="day3"></td>
                <td class="p-2"><input type="number" class="editable-input" value="${player.day4}" data-name="${player.name}" data-field="day4"></td>
                <td class="p-2"><input type="number" class="editable-input" value="${player.day5}" data-name="${player.name}" data-field="day5"></td>
                <td class="p-2"><input type="number" class="editable-input" value="${player.enemyBuster}" data-name="${player.name}" data-field="enemyBuster"></td>
                <td class="p-2"><input type="text" class="editable-input" value="${player.remarks}" data-name="${player.name}" data-field="remarks"></td>
            `;
            tableBody.appendChild(row);
        });

        // Admin-specific event listeners
        const saveButton = document.getElementById('save-button');
        const saveConfirm = document.getElementById('save-confirm');
        if(saveButton) {
            saveButton.addEventListener('click', () => {
                const inputs = tableBody.querySelectorAll('input');
                inputs.forEach(input => {
                    const playerName = input.dataset.name;
                    const field = input.dataset.field;
                    const player = playerData.find(p => p.name === playerName);
                    if(player) {
                        // Use Number() for numeric fields, direct value for text
                        const value = input.type === 'number' ? Number(input.value) : input.value;
                        player[field] = value;
                    }
                });
                localStorage.setItem(DATA_KEY, JSON.stringify(playerData));
                
                // Show confirmation message
                saveConfirm.textContent = 'Changes saved successfully!';
                setTimeout(() => { saveConfirm.textContent = ''; }, 3000);
            });
        }
    }

    // --- INITIALIZATION ---
    // Check if the current page is the admin page
    if (window.location.pathname.includes('admin.html')) {
        if (isAdmin) {
            renderAdminView();
        } else {
            // If not an admin, redirect to login
            window.location.href = 'index.html';
        }
    } else {
        // Otherwise, render the normal player view
        renderPlayerView();
    }
});