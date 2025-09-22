// Enhanced Main JavaScript for Student Balance Checker
document.addEventListener('DOMContentLoaded', function() {
    const studentIdInput = document.getElementById('studentIdInput');
    const tapCircle = document.getElementById('tapCircle');
    const results = document.getElementById('results');
    const studentName = document.getElementById('studentName');
    const studentId = document.getElementById('studentId');
    const balance = document.getElementById('balance');

    // Enhanced visual feedback
    function showLoadingState() {
        if (tapCircle) {
            tapCircle.style.transform = 'scale(0.95)';
            tapCircle.style.opacity = '0.7';
            const icon = tapCircle.querySelector('.tap-icon');
            if (icon) {
                icon.textContent = '⏳';
            }
        }
    }

    function hideLoadingState() {
        if (tapCircle) {
            tapCircle.style.transform = 'scale(1)';
            tapCircle.style.opacity = '1';
            const icon = tapCircle.querySelector('.tap-icon');
            if (icon) {
                icon.textContent = '📱';
            }
        }
    }

    // Enhanced notification system
    function showNotification(message, type = 'info', duration = 5000) {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <div class="notification-icon">
                    ${type === 'success' ? '✅' : type === 'error' ? '❌' : type === 'warning' ? '⚠️' : 'ℹ️'}
                </div>
                <div class="notification-message">${message}</div>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            background: white;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
            border-left: 4px solid ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : type === 'warning' ? '#f59e0b' : '#3b82f6'};
            max-width: 400px;
            animation: slideInRight 0.3s ease-out;
        `;

        const content = notification.querySelector('.notification-content');
        content.style.cssText = `
            display: flex;
            align-items: center;
            padding: 16px;
            gap: 12px;
        `;

        const icon = notification.querySelector('.notification-icon');
        icon.style.cssText = `
            font-size: 20px;
            flex-shrink: 0;
        `;

        const messageEl = notification.querySelector('.notification-message');
        messageEl.style.cssText = `
            flex: 1;
            font-weight: 500;
            color: #1f2937;
        `;

        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            font-size: 20px;
            cursor: pointer;
            color: #6b7280;
            padding: 0;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.2s ease;
        `;

        closeBtn.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#f3f4f6';
        });

        closeBtn.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'transparent';
        });

        document.body.appendChild(notification);

        // Auto remove after duration
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOutRight 0.3s ease-in';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 300);
            }
        }, duration);
    }

    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        @keyframes pulse {
            0%, 100% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.05);
            }
        }
        
        .pulse-animation {
            animation: pulse 1s infinite;
        }
    `;
    document.head.appendChild(style);

    // Enhanced balance checking function
    async function checkBalance(studentIdValue) {
        if (!studentIdValue.trim()) {
            showNotification('Please enter a Student ID', 'warning');
            return;
        }

        showLoadingState();

        try {
            const response = await fetch('/api/check-balance/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': getCookie('csrftoken')
                },
                body: JSON.stringify({
                    student_id: studentIdValue
                })
            });

            const data = await response.json();

            if (data.success) {
                // Display student information with enhanced animation
                studentName.textContent = data.student.name;
                studentId.textContent = `ID: ${data.student.id}`;
                
                // Format balance with Peso symbol and commas
                const formattedBalance = data.student.balance.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                });
                balance.textContent = `₱${formattedBalance}`;
                
                // Show results with animation
                results.style.display = 'block';
                results.style.animation = 'fadeIn 0.5s ease-out';
                
                // Clear input
                studentIdInput.value = '';
                
                // Show success notification
                showNotification('Balance retrieved successfully!', 'success');
                
                // Hide results after 8 seconds
                setTimeout(() => {
                    if (results.style.display !== 'none') {
                        results.style.animation = 'fadeOut 0.3s ease-in';
                        setTimeout(() => {
                            results.style.display = 'none';
                        }, 300);
                    }
                }, 8000);
            } else {
                showNotification(data.error || 'Student not found', 'error');
            }
        } catch (error) {
            console.error('Error:', error);
            showNotification('Error checking balance. Please try again.', 'error');
        } finally {
            hideLoadingState();
        }
    }

    // Enhanced input handling
    if (studentIdInput) {
        // Real-time input validation
        studentIdInput.addEventListener('input', function() {
            const value = this.value.trim();
            if (value.length > 0) {
                this.style.borderColor = '#3b82f6';
                this.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
            } else {
                this.style.borderColor = '#e5e7eb';
                this.style.boxShadow = 'none';
            }
        });

        // Enhanced Enter key handling
        studentIdInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                checkBalance(this.value);
            }
        });

        // Clear on Escape
        studentIdInput.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                this.value = '';
                this.style.borderColor = '#e5e7eb';
                this.style.boxShadow = 'none';
                if (results) {
                    results.style.display = 'none';
                }
            }
        });

        // Focus effects
        studentIdInput.addEventListener('focus', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 0 0 4px rgba(59, 130, 246, 0.1)';
        });

        studentIdInput.addEventListener('blur', function() {
            this.style.transform = 'translateY(0)';
            if (this.value.trim() === '') {
                this.style.boxShadow = 'none';
            }
        });
    }

    // Enhanced tap circle interactions
    if (tapCircle) {
        tapCircle.addEventListener('click', function() {
            const studentIdValue = studentIdInput ? studentIdInput.value : '';
            if (studentIdValue) {
                checkBalance(studentIdValue);
            } else {
                // Focus on input if no ID entered
                if (studentIdInput) {
                    studentIdInput.focus();
                    showNotification('Please enter a Student ID first', 'info');
                }
            }
        });

        // Enhanced double-click for demo
        tapCircle.addEventListener('dblclick', function() {
            const demoIds = ['STU001', 'STU002', 'STU003', 'STU004', 'STU005'];
            const randomId = demoIds[Math.floor(Math.random() * demoIds.length)];
            if (studentIdInput) {
                studentIdInput.value = randomId;
                studentIdInput.style.borderColor = '#3b82f6';
                studentIdInput.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                checkBalance(randomId);
            }
        });

        // Enhanced visual feedback
        tapCircle.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.95)';
        });

        tapCircle.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1)';
        });

        tapCircle.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });

        // Hover effects
        tapCircle.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px) scale(1.05)';
            this.style.boxShadow = '0 15px 35px rgba(37, 99, 235, 0.4)';
        });

        tapCircle.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 10px 25px rgba(37, 99, 235, 0.3)';
        });
    }

    // Auto-focus on input when page loads
    if (studentIdInput) {
        setTimeout(() => {
            studentIdInput.focus();
        }, 500);
    }

    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            if (studentIdInput) {
                studentIdInput.focus();
                studentIdInput.select();
            }
        }
        
        // Escape to clear
        if (e.key === 'Escape') {
            if (studentIdInput) {
                studentIdInput.value = '';
                studentIdInput.blur();
            }
            if (results) {
                results.style.display = 'none';
            }
        }
    });

    // Add loading animation to results
    if (results) {
        results.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    }
});

// Enhanced CSRF token helper
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

// Add fadeIn and fadeOut animations
const additionalStyle = document.createElement('style');
additionalStyle.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
`;
document.head.appendChild(additionalStyle);
