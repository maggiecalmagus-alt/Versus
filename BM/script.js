document.addEventListener('DOMContentLoaded', () => {

    // --- WEEK 1 DATA ---
    // Data populated from your 'Week 1.csv' file.
    // Update the daily scores and remarks for each player here.
    const playerData = [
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
        { name: 'KT', combatPower: 142000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Black', combatPower: 162000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Toxic', combatPower: 192000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Yokki', combatPower: 216000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'DSK', combatPower: 218000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Gini', combatPower: 129000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Bee', combatPower: 150000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'LuuLuu', combatPower: 123000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Altern', combatPower: 147000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Hechi', combatPower: 161000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Doplhin', combatPower: 120000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'enovia', combatPower: 137000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Ethan', combatPower: 132000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Monster D', combatPower: 120000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Piona', combatPower: 133000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Merce', combatPower: 109000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Elysium Nova', combatPower: 123000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
        { name: 'Pyo', combatPower: 100000000, day1: 0, day2: 0, day3: 0, day4: 0, day5: 0, enemyBuster: 0, remarks: "" },
    ];
    
    const tableBody = document.getElementById('stats-table-body');
    const loggedInUser = localStorage.getItem('bma_username');

    // 1. PERFORM CALCULATIONS
    let grandTotalScore = 0;
    playerData.forEach(player => {
        player.totalScore = player.day1 + player.day2 + player.day3 + player.day4 + player.day5 + player.enemyBuster;
        grandTotalScore += player.totalScore;
    });

    playerData.forEach(player => {
        player.contribution = grandTotalScore > 0 ? (player.totalScore / grandTotalScore) * 100 : 0;
    });

    // 2. SORT PLAYERS BY TOTAL SCORE (DESCENDING) FOR RANKING
    playerData.sort((a, b) => b.totalScore - a.totalScore);

    // 3. POPULATE THE TABLE
    tableBody.innerHTML = '';

    playerData.forEach((player, index) => {
        const rank = index + 1;
        const row = document.createElement('tr');

        // Apply conditional formatting for Top 3, only if they have a score > 0
        if (player.totalScore > 0) {
            if (rank === 1) row.classList.add('gold');
            else if (rank === 2) row.classList.add('silver');
            else if (rank === 3) row.classList.add('bronze');
        }

        // Highlight logged-in user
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
});