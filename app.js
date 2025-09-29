function solveQuadratic() {
            const a = parseFloat(document.getElementById('a').value);
            const b = parseFloat(document.getElementById('b').value);
            const c = parseFloat(document.getElementById('c').value);
            const resultDiv = document.getElementById('result');
            
            // Validation
            if (isNaN(a) || isNaN(b) || isNaN(c)) {
                resultDiv.innerHTML = '<p class="error">Please enter valid numbers for all coefficients.</p>';
                resultDiv.classList.add('show');
                return;
            }
            
            if (a === 0) {
                resultDiv.innerHTML = '<p class="error">Coefficient "a" cannot be zero. This would not be a quadratic equation.</p>';
                resultDiv.classList.add('show');
                return;
            }
            
            // Calculate discriminant
            const discriminant = b * b - 4 * a * c;
            
            let html = '<h3>Solution:</h3>';
            html += `<p><strong>Discriminant (Δ):</strong> ${discriminant.toFixed(4)}</p>`;
            
            if (discriminant > 0) {
                // Two real and distinct roots
                const root1 = (-b + Math.sqrt(discriminant)) / (2 * a);
                const root2 = (-b - Math.sqrt(discriminant)) / (2 * a);
                
                html += '<p><strong>Nature:</strong> Two real and distinct roots</p>';
                html += `<div class="root">x₁ = ${root1.toFixed(4)}</div>`;
                html += `<div class="root">x₂ = ${root2.toFixed(4)}</div>`;
            } else if (discriminant === 0) {
                // One real root (repeated)
                const root = -b / (2 * a);
                
                html += '<p><strong>Nature:</strong> One real root (repeated)</p>';
                html += `<div class="root">x = ${root.toFixed(4)}</div>`;
            } else {
                // Complex roots
                const realPart = -b / (2 * a);
                const imaginaryPart = Math.sqrt(-discriminant) / (2 * a);
                
                html += '<p><strong>Nature:</strong> Two complex (imaginary) roots</p>';
                html += `<div class="root">x₁ = ${realPart.toFixed(4)} + ${imaginaryPart.toFixed(4)}i</div>`;
                html += `<div class="root">x₂ = ${realPart.toFixed(4)} - ${imaginaryPart.toFixed(4)}i</div>`;
            }
            
            resultDiv.innerHTML = html;
            resultDiv.classList.add('show');
        }
        
        // Allow Enter key to solve
        document.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                solveQuadratic();
            }
        });