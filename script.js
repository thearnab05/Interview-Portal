 // Show page function
        function showPage(pageId) {
            // Hide all pages
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => {
                page.classList.remove('active');
            });
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Update active tab
            const tabs = document.querySelectorAll('.tab');
            tabs.forEach(tab => {
                tab.classList.remove('active');
            });
            event.target.classList.add('active');
        }
        
        // Show notification
        function showNotification(message, isError = false) {
            const notification = document.getElementById('notification');
            notification.textContent = message;
            notification.style.display = 'block';
            
            if (isError) {
                notification.classList.add('error');
            } else {
                notification.classList.remove('error');
            }
            
            // Hide notification after 3 seconds
            setTimeout(() => {
                notification.style.display = 'none';
            }, 3000);
        }
        
        // Login function
        function login() {
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            if (!email || !password) {
                showNotification('Please enter both email and password', true);
                return;
            }
            
            // Simulate login process
            showNotification('Login successful! Redirecting to dashboard...');
            setTimeout(() => {
                showPage('dashboard');
                document.querySelector('.tab:nth-child(3)').classList.add('active');
                document.querySelector('.tab:nth-child(1)').classList.remove('active');
            }, 1500);
        }
        
        // Register function
        function register() {
            const name = document.getElementById('register-name').value;
            const email = document.getElementById('register-email').value;
            const password = document.getElementById('register-password').value;
            const role = document.getElementById('register-role').value;
            
            if (!name || !email || !password) {
                showNotification('Please fill in all fields', true);
                return;
            }
            
            // Simulate registration process
            showNotification('Registration successful! Please login.');
            setTimeout(() => {
                showPage('login');
                document.querySelector('.tab:nth-child(1)').classList.add('active');
                document.querySelector('.tab:nth-child(2)').classList.remove('active');
            }, 1500);
        }
        
        // Schedule interview function
        function scheduleInterview() {
            const candidateName = document.getElementById('candidate-name').value;
            const candidateEmail = document.getElementById('candidate-email').value;
            const interviewDate = document.getElementById('interview-date').value;
            const interviewTime = document.getElementById('interview-time').value;
            const jobPosition = document.getElementById('job-position').value;
            const interviewer = document.getElementById('interviewer').value;
            
            if (!candidateName || !candidateEmail || !interviewDate || !interviewTime || !jobPosition) {
                showNotification('Please fill in all fields', true);
                return;
            }
            
            // Simulate scheduling process
            showNotification('Interview scheduled successfully!');
            
            // Clear form
            document.getElementById('candidate-name').value = '';
            document.getElementById('candidate-email').value = '';
            document.getElementById('interview-date').value = '';
            document.getElementById('interview-time').value = '';
            document.getElementById('job-position').value = '';
        }
        
        // End interview function
        function endInterview() {
            showNotification('Interview ended. Redirecting to evaluation...');
            setTimeout(() => {
                showPage('evaluate');
                document.querySelector('.tab:nth-child(6)').classList.add('active');
                document.querySelector('.tab:nth-child(5)').classList.remove('active');
            }, 1500);
        }
        
        // Submit evaluation function
        function submitEvaluation() {
            const candidate = document.getElementById('candidate-select').value;
            const comments = document.getElementById('overall-comments').value;
            const recommendation = document.getElementById('recommendation').value;
            
            if (!comments) {
                showNotification('Please provide your comments', true);
                return;
            }
            
            // Simulate evaluation submission
            showNotification('Evaluation submitted successfully!');
            
            // Clear form
            document.getElementById('overall-comments').value = '';
            document.getElementById('recommendation').value = 'hire';
        }
    