document.addEventListener('DOMContentLoaded', () => {
    const dailyGoal = 2000; // Denní cíl v ml (2 litry)
    let currentAmount = 0;
    let isGoalMet = false; // Příznak pro spuštění konfet pouze jednou

    const progressBar = document.getElementById('progress-bar');
    const waterAmountDisplay = document.getElementById('water-amount-display');
    const addButtons = document.querySelectorAll('.add-btn');
    const resetBtn = document.getElementById('reset-btn');
    const messageDisplay = document.getElementById('message');
    const imageDisplay = document.getElementById('image-display');

    // Funkce pro spuštění konfet
    function fireConfetti() {
        if (typeof confetti !== 'undefined') {
            confetti({
                particleCount: 150,
                spread: 90,
                origin: { y: 0.6 }
            });
        }
    }

    // Funkce pro aktualizaci zobrazení
    function updateDisplay() {
        // Vypočítá procento splněného cíle
        const percentage = (currentAmount / dailyGoal) * 100;
        
        // Nastaví šířku progress baru
        progressBar.style.width = `${Math.min(percentage, 100)}%`;
        
        // Aktualizuje text se zobrazeným množstvím
        waterAmountDisplay.textContent = `${currentAmount} ml / ${dailyGoal} ml`;

        // Změna barvy progress baru a spuštění konfet a zobrazení obrázku
        if (currentAmount >= dailyGoal) {
            progressBar.style.backgroundColor = '#4CAF50';
            messageDisplay.textContent = "Skvělá práce! Cíl splněn! 🎉";
            if (!isGoalMet) {
                fireConfetti();
                imageDisplay.classList.remove('hidden');
                isGoalMet = true;
            }
        } else {
            progressBar.style.backgroundColor = '#2196F3';
            messageDisplay.textContent = "";
            imageDisplay.classList.add('hidden');
            isGoalMet = false;
        }
    }

    // Prochází všechna tlačítka pro přidání vody
    addButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Získání množství z atributu data-amount
            const amountToAdd = parseInt(button.dataset.amount);
            
            // Přidání množství k aktuálnímu stavu
            currentAmount += amountToAdd;
            
            // Aktualizace zobrazení
            updateDisplay();
        });
    });

    // Tlačítko pro reset
    resetBtn.addEventListener('click', () => {
        currentAmount = 0;
        isGoalMet = false; // Resetuje příznak konfet
        updateDisplay();
    });

    // Počáteční zobrazení při načtení stránky
    updateDisplay();
});

