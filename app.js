document.addEventListener('DOMContentLoaded', () => {
    let userProfile = JSON.parse(localStorage.getItem('nutriPlan_profile'));
    let dailyLog = { calories: 0, protein: 0, carbs: 0, fats: 0, water: 0 };

    const modal = document.getElementById('onboarding-modal');
    if (!userProfile) { modal.classList.add('active'); } else { modal.classList.remove('active'); updateDashboard(); }

    document.getElementById('onboarding-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const data = Object.fromEntries(fd.entries());
        
        let bmr = (10 * data.weight) + (6.25 * data.height) - (5 * data.age);
        bmr = (data.gender === 'male') ? bmr + 5 : bmr - 161;
        
        const target = Math.round(bmr * data.activity);
        userProfile = { targetCalories: target, macros: { protein: 150, carbs: 200, fats: 60 } };
        localStorage.setItem('nutriPlan_profile', JSON.stringify(userProfile));
        modal.classList.remove('active');
        updateDashboard();
    });

    document.getElementById('add-water').addEventListener('click', () => {
        dailyLog.water++;
        document.getElementById('water-count').textContent = `${dailyLog.water} כוסות`;
    });

    function updateDashboard() {
        document.getElementById('calories-left').textContent = userProfile.targetCalories;
    }
});