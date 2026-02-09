       document.getElementById('temperature').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                convertTemperature();
            }
        });

        function convertTemperature() {
            // Get input values
            const tempInput = document.getElementById('temperature').value;
            const fromUnit = document.querySelector('input[name="unit"]:checked').value;
            const errorElement = document.getElementById('error');
            const resultContainer = document.getElementById('resultContainer');
            const resultsDiv = document.getElementById('results');

            // Reset error
            errorElement.style.display = 'none';

            // Validate input
            const temp = parseFloat(tempInput);
            if (isNaN(temp) || tempInput.trim() === '') {
                errorElement.style.display = 'block';
                resultContainer.classList.remove('show');
                return;
            }

            // Convert to Celsius first as intermediate
            let celsius;
            switch (fromUnit) {
                case 'celsius':
                    celsius = temp;
                    break;
                case 'fahrenheit':
                    celsius = (temp - 32) * 5 / 9;
                    break;
                case 'kelvin':
                    celsius = temp - 273.15;
                    break;
            }

            // Convert to all units
            const fahrenheit = (celsius * 9 / 5) + 32;
            const kelvin = celsius + 273.15;

            // Build results HTML
            let resultsHTML = '';

            if (fromUnit !== 'celsius') {
                resultsHTML += `
                    <div class="result-item">
                        <span class="result-label">Celsius:</span>
                        <span class="result-value">${celsius.toFixed(2)}°C</span>
                    </div>
                `;
            }

            if (fromUnit !== 'fahrenheit') {
                resultsHTML += `
                    <div class="result-item">
                        <span class="result-label">Fahrenheit:</span>
                        <span class="result-value">${fahrenheit.toFixed(2)}°F</span>
                    </div>
                `;
            }

            if (fromUnit !== 'kelvin') {
                resultsHTML += `
                    <div class="result-item">
                        <span class="result-label">Kelvin:</span>
                        <span class="result-value">${kelvin.toFixed(2)}K</span>
                    </div>
                `;
            }

            // Display results
            resultsDiv.innerHTML = resultsHTML;
            resultContainer.classList.add('show');
        }