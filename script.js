 function createParticles() {
            const container = document.getElementById('particles');
            for (let i = 0; i < 40; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.width = particle.style.height = (Math.random() * 5 + 2) + 'px';
                particle.style.animationDelay = Math.random() * 6 + 's';
                particle.style.animationDuration = (Math.random() * 3 + 4) + 's';
                container.appendChild(particle);
            }
        }

        // Form handling
        const form = document.getElementById('loginForm');
        const btn = document.getElementById('loginBtn');
        const successMsg = document.getElementById('successMsg');

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const loadingText = `
                <span class="spinner"></span>
                Signing In...
                <span class="btn-shine"></span>
            `;
            
            btn.innerHTML = loadingText;
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = 'Sign In<span class="btn-shine"></span>';
                btn.disabled = false;
                successMsg.style.display = 'block';
                
                setTimeout(() => {
                    successMsg.style.display = 'none';
                }, 2500);
            }, 1500);
        });

        // Initialize
        document.addEventListener('DOMContentLoaded', createParticles);