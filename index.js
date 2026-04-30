// Loading animation management
        document.addEventListener('DOMContentLoaded', function() {
            const loadingScreen = document.getElementById('loadingScreen');
            const mainContainer = document.getElementById('mainContainer');
            
            // Hide content initially
            mainContainer.style.opacity = '0';
            mainContainer.style.visibility = 'hidden';
            
            // Simulate loading time (2 seconds minimum for better UX)
            let minLoadingTime = 2000; // 2 seconds
            let startTime = Date.now();
            
            // Check when everything is loaded
            function checkLoadComplete() {
                const elapsedTime = Date.now() - startTime;
                const remainingTime = Math.max(0, minLoadingTime - elapsedTime);
                
                setTimeout(() => {
                    // Hide loading screen
                    loadingScreen.classList.add('hidden');
                    
                    // Show main content with delay
                    setTimeout(() => {
                        mainContainer.style.opacity = '1';
                        mainContainer.style.visibility = 'visible';
                        mainContainer.classList.add('show');
                        
                        // Ensure body allows scrolling
                        document.body.style.overflow = 'auto';
                        document.body.style.height = 'auto';
                    }, 300);
                    
                }, remainingTime);
            }
            
            // Check if fonts are loaded (optional)
            document.fonts.ready.then(() => {
                checkLoadComplete();
            });
            
            // Fallback if fonts load quickly
            setTimeout(checkLoadComplete, minLoadingTime);
            
            // Button interactions
            const buttons = document.querySelectorAll('.action-btn');
            
            buttons.forEach(btn => {
                btn.addEventListener('click', function(e) {
                    const type = this.classList[1];
                    console.log(`Clicked: ${type}`);
                    
                    // Add click animation
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 200);
                });
            });
            
            // Keyboard shortcuts
            document.addEventListener('keydown', (e) => {
                if (e.key === '1') document.querySelector('.call').click();
                if (e.key === '2') document.querySelector('.whatsapp').click();
                if (e.key === '3') document.querySelector('.instagram').click();
                if (e.key === '4') document.querySelector('.facebook').click();
            });
            
            // Smooth scroll to top on refresh
            window.onbeforeunload = function() {
                window.scrollTo(0, 0);
            };
            
            // Ensure scrolling works after load
            window.addEventListener('load', function() {
                document.body.style.overflow = 'auto';
                document.body.style.minHeight = '100vh';
            });
        });
        
        // Prevent right-click on loading screen
        document.addEventListener('contextmenu', function(e) {
            if (e.target.closest('.loading-screen')) {
                e.preventDefault();
            }
        });