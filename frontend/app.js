document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("analysis-form");
    const inputField = document.getElementById("decision-input");
    const submitBtn = document.getElementById("submit-btn");
    const btnText = submitBtn.querySelector(".btn-text");
    const loader = submitBtn.querySelector(".loader");
    
    const resultsContainer = document.getElementById("results-container");
    const biasGrid = document.getElementById("bias-grid");
    const rationalAnalysisText = document.getElementById("rational-analysis-text");
    const actionableAdviceText = document.getElementById("actionable-advice-text");

    // Initialize Mock Trending Data
    initTrendingSection();

    // Chart instances
    let radarChartInstance = null;
    let gaugeChartInstance = null;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const decisionText = inputField.value.trim();
        if (!decisionText) return;

        // UI State: Loading
        btnText.textContent = "Roasting your bags...";
        loader.classList.remove("hidden");
        submitBtn.disabled = true;
        resultsContainer.classList.add("hidden");

        try {
            // Send request to local backend
            const response = await fetch("http://localhost:3001/api/analyze", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ decision: decisionText })
            });

            if (!response.ok) {
                throw new Error("Server error - is the backend running?");
            }

            const data = await response.json();
            
            // Populate Results
            renderResults(data);
            
            // Generate charts
            generateCharts(data);

            // UI State: Show results
            resultsContainer.classList.remove("hidden");
            
            // Scroll to results smoothly
            setTimeout(() => {
                resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);

        } catch (error) {
            console.error(error);
            alert("Error: " + error.message + " Ensure you have started the backend server with 'npm start' in the backend folder.");
        } finally {
            // UI State: Restore button
            btnText.textContent = "Vibe Check My Trade";
            loader.classList.add("hidden");
            submitBtn.disabled = false;
        }
    });

    function initTrendingSection() {
        const trendingGrid = document.getElementById('trending-grid');
        const trendingData = [
            { ticker: "$AIAgent", potential: "+420%", sentiment: "Extreme Hype", color: "var(--neon-green)" },
            { ticker: "$NEURO", potential: "+150%", sentiment: "Bullish", color: "var(--neon-green)" },
            { ticker: "$PEPE", potential: "-40%", sentiment: "Dump Incoming", color: "var(--neon-pink)" },
            { ticker: "$NVDA", potential: "+15%", sentiment: "Steady", color: "var(--neon-blue)" },
            { ticker: "$DOGE", potential: "-10%", sentiment: "Stale", color: "var(--text-secondary)" }
        ];

        trendingData.forEach(item => {
            const card = document.createElement('div');
            card.className = 'trending-card glass';
            const changeColor = item.potential.startsWith('+') ? 'var(--neon-green)' : 'var(--neon-pink)';
            card.innerHTML = `
                <div class="ticker">${item.ticker}</div>
                <div class="potential" style="color: ${changeColor}">
                    ${item.potential.startsWith('+') ? '📈' : '📉'} ${item.potential} Return Prob
                </div>
                <div class="sentiment">Vibe: ${item.sentiment}</div>
            `;
            trendingGrid.appendChild(card);
        });
    }

    function renderResults(data) {
        // Clear old biases
        biasGrid.innerHTML = "";

        // Handle Biases array
        if (data.detected_biases && Array.isArray(data.detected_biases) && data.detected_biases.length > 0) {
            data.detected_biases.forEach(biasItem => {
                const card = document.createElement("div");
                card.className = "bias-card";
                card.innerHTML = `
                    <h4>${escapeHTML(biasItem.bias)}</h4>
                    <span class="severity">${escapeHTML(biasItem.severity)} Risk</span>
                    <p>${escapeHTML(biasItem.explanation)}</p>
                `;
                biasGrid.appendChild(card);
            });
        } else {
            biasGrid.innerHTML = `<div class="bias-card" style="border-color: var(--neon-green); background: rgba(57, 255, 20, 0.05)">
                <h4 style="color: var(--neon-green);">No Cap, Good Trade</h4>
                <p>Wow, your decision seems relatively rational and well thought out!</p>
            </div>`;
        }

        // Set Text
        rationalAnalysisText.textContent = data.rational_analysis || "No analysis provided.";
        actionableAdviceText.textContent = data.actionable_advice || "No advice provided.";
    }

    function generateCharts(data) {
        // Destroy existing
        if(radarChartInstance) radarChartInstance.destroy();
        if(gaugeChartInstance) gaugeChartInstance.destroy();

        // Chart defaults
        Chart.defaults.color = '#888899';
        Chart.defaults.font.family = "'Space Grotesk', sans-serif";

        // Radar Chart (Mocking data based on bias count)
        const biasCount = data.detected_biases ? data.detected_biases.length : 0;
        const hypeScore = Math.min(100, 40 + (biasCount * 15) + Math.floor(Math.random() * 20));
        const riskScore = Math.min(100, 30 + (biasCount * 20) + Math.floor(Math.random() * 10));
        const fundScore = Math.max(10, 80 - (biasCount * 15) - Math.floor(Math.random() * 20));
        const logicScore = Math.max(10, 90 - (biasCount * 20));
        const emotionScore = Math.min(100, 20 + (biasCount * 25));

        const ctxRadar = document.getElementById('radarChart').getContext('2d');
        radarChartInstance = new Chart(ctxRadar, {
            type: 'radar',
            data: {
                labels: ['Hype', 'Risk', 'Emotion', 'Fundamentals', 'Logic'],
                datasets: [{
                    label: 'Trade Profile',
                    data: [hypeScore, riskScore, emotionScore, fundScore, logicScore],
                    backgroundColor: 'rgba(0, 240, 255, 0.2)',
                    borderColor: '#00f0ff',
                    pointBackgroundColor: '#bd00ff',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#bd00ff',
                    borderWidth: 2,
                }]
            },
            options: {
                scales: {
                    r: {
                        angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        pointLabels: { color: '#f0f0f0', font: { size: 12, weight: 'bold' } },
                        ticks: { display: false, min: 0, max: 100 }
                    }
                },
                plugins: {
                    legend: { display: false }
                }
            }
        });

        // Gauge Chart (Doughnut)
        const fomoScore = Math.min(99, 30 + (biasCount * 20) + Math.floor(Math.random() * 20));
        
        // Update number animation
        animateValue("fomo-score", 0, fomoScore, 1500);

        let gaugeColor = '#39ff14'; // Green
        if(fomoScore > 50) gaugeColor = '#00f0ff'; // Blue
        if(fomoScore > 75) gaugeColor = '#ff007f'; // Pink

        const ctxGauge = document.getElementById('gaugeChart').getContext('2d');
        gaugeChartInstance = new Chart(ctxGauge, {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [fomoScore, 100 - fomoScore],
                    backgroundColor: [gaugeColor, 'rgba(255,255,255,0.05)'],
                    borderWidth: 0,
                    circumference: 270,
                    rotation: 225,
                    borderRadius: 10
                }]
            },
            options: {
                cutout: '85%',
                plugins: { tooltip: { enabled: false }, legend: { display: false } }
            }
        });
    }

    // Number animation helper
    function animateValue(id, start, end, duration) {
        if (start === end) return;
        var range = end - start;
        var current = start;
        var increment = end > start ? 1 : -1;
        var stepTime = Math.abs(Math.floor(duration / range));
        var obj = document.getElementById(id);
        var timer = setInterval(function() {
            current += increment;
            obj.innerHTML = current;
            if (current == end) {
                clearInterval(timer);
            }
        }, stepTime);
    }

    // Helper to prevent XSS
    function escapeHTML(str) {
        if (!str) return "";
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }
});
