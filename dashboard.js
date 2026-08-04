/* ==========================================================================
   Stackly Travels - Dashboard Script (Admin & User Interactive Features)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons if available
    if (typeof lucide !== 'undefined' && lucide.createIcons) {
        lucide.createIcons();
    }

    // 2. Mobile Sidebar Drawer Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const sidebar = document.getElementById('dashSidebar');
    const overlay = document.getElementById('dashOverlay');

    if (mobileToggle && sidebar && overlay) {
        mobileToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
            overlay.classList.toggle('show');
        });

        overlay.addEventListener('click', () => {
            sidebar.classList.remove('open');
            overlay.classList.remove('show');
        });
    }

    // 3. Profile Dropdown Menu Toggle
    const userProfileBtn = document.getElementById('userProfileBtn');
    const profileDropdown = document.getElementById('profileDropdown');

    if (userProfileBtn && profileDropdown) {
        userProfileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            profileDropdown.classList.toggle('show');
        });

        document.addEventListener('click', (e) => {
            if (!userProfileBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
                profileDropdown.classList.remove('show');
            }
        });
    }

    // 4. Tab Switcher Logic
    const navItems = document.querySelectorAll('.dash-nav-item[data-target]');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            if (targetId) {
                switchTab(targetId);
            }
        });
    });

    // 5. Load Locally Saved Email from Login
    const savedEmail = localStorage.getItem('userEmail');
    const headerGreetingTitle = document.getElementById('headerGreetingTitle');
    const profileCardName = document.getElementById('profileCardName');
    const adminEmailInput = document.getElementById('adminEmail');
    const userEmailInput = document.getElementById('userEmail');

    if (savedEmail) {
        if (headerGreetingTitle) {
            headerGreetingTitle.innerText = `Hello, ${savedEmail}!`;
        }
        if (profileCardName) {
            profileCardName.innerText = savedEmail;
        }
        if (adminEmailInput) {
            adminEmailInput.value = savedEmail;
        }
        if (userEmailInput) {
            userEmailInput.value = savedEmail;
        }
    }

    // 6. Dynamic Name & Phone Input constraints for profiles
    const dashNameInputs = document.querySelectorAll('#adminFullName, #userFullName');
    dashNameInputs.forEach(input => {
        input.addEventListener('input', () => {
            const sanitized = input.value.replace(/[^a-zA-Z\s]/g, '');
            const errId = input.id === 'adminFullName' ? 'adminFullNameError' : 'userFullNameError';
            const err = document.getElementById(errId);
            if (input.value !== sanitized) {
                input.value = sanitized;
                if (err) setDashError(input, err, 'Alphabets only (numbers/special chars not allowed)');
            } else {
                if (err) clearDashError(input, err);
            }
        });
    });

    const dashPhoneInputs = document.querySelectorAll('#adminPhone, #userPhone');
    dashPhoneInputs.forEach(input => {
        input.addEventListener('input', () => {
            let digits = input.value.replace(/\D/g, '');
            if (digits.length > 10) {
                digits = digits.substring(0, 10);
            }
            input.value = digits;

            const errId = input.id === 'adminPhone' ? 'adminPhoneError' : 'userPhoneError';
            const err = document.getElementById(errId);
            if (digits.length > 0 && digits.length < 10) {
                if (err) setDashError(input, err, 'Phone number must be exactly 10 digits');
            } else {
                if (err) clearDashError(input, err);
            }
        });
    });
});

// Switch Tab View Function (Global)
function switchTab(tabId) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.dash-tab-content');
    tabs.forEach(tab => {
        tab.classList.remove('active-tab');
    });

    // Show target tab
    const targetTab = document.getElementById(tabId);
    if (targetTab) {
        targetTab.classList.add('active-tab');
    }

    // Update active nav item
    const navItems = document.querySelectorAll('.dash-nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-target') === tabId) {
            item.classList.add('active');
        }
    });

    // Close mobile drawer if open
    const sidebar = document.getElementById('dashSidebar');
    const overlay = document.getElementById('dashOverlay');
    if (sidebar && sidebar.classList.contains('open')) {
        sidebar.classList.remove('open');
        overlay.classList.remove('show');
    }

    // Scroll to top of dashboard content area
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 5. Booking Filter & Search Functions
function filterBookingsTable(query) {
    const table = document.getElementById('adminBookingsTable');
    if (!table) return;
    const rows = table.querySelectorAll('tbody tr');
    const lowerQuery = query.toLowerCase();

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        if (text.includes(lowerQuery)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function filterBookingsByStatus(status) {
    const table = document.getElementById('adminBookingsTable');
    if (!table) return;
    const rows = table.querySelectorAll('tbody tr');

    rows.forEach(row => {
        const rowStatus = row.getAttribute('data-status');
        if (status === 'all' || rowStatus === status) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// 6. User favorite heart toggle
function toggleFavorite(button) {
    const heartIcon = button.querySelector('i, svg');
    if (heartIcon) {
        button.classList.toggle('favorited');
        if (button.classList.contains('favorited')) {
            button.style.backgroundColor = '#ef4444';
            button.style.color = '#ffffff';
            showNotification('Added to saved destinations!');
        } else {
            button.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
            button.style.color = '#ef4444';
            showNotification('Removed from saved destinations.');
        }
    }
}



// 8. Profiles simulation save with validation constraints
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setDashError(inputElement, errorElement, message) {
    if (inputElement && errorElement) {
        inputElement.classList.add('invalid');
        errorElement.textContent = message;
    }
}

function clearDashError(inputElement, errorElement) {
    if (inputElement && errorElement) {
        inputElement.classList.remove('invalid');
        errorElement.textContent = '';
    }
}

function saveAdminProfile() {
    const adminFullName = document.getElementById('adminFullName');
    const adminEmail = document.getElementById('adminEmail');
    const adminPhone = document.getElementById('adminPhone');
    const adminLocation = document.getElementById('adminLocation');
    const adminBio = document.getElementById('adminBio');

    const nameErr = document.getElementById('adminFullNameError');
    const emailErr = document.getElementById('adminEmailError');
    const phoneErr = document.getElementById('adminPhoneError');
    const locErr = document.getElementById('adminLocationError');
    const bioErr = document.getElementById('adminBioError');

    let isValid = true;

    if (adminFullName.value.trim().length < 3) {
        setDashError(adminFullName, nameErr, 'Name must be at least 3 characters');
        isValid = false;
    } else if (/\d/.test(adminFullName.value)) {
        setDashError(adminFullName, nameErr, 'Name must not contain numbers');
        isValid = false;
    } else {
        clearDashError(adminFullName, nameErr);
    }

    if (!emailRegex.test(adminEmail.value.trim())) {
        setDashError(adminEmail, emailErr, 'Please enter a valid email address');
        isValid = false;
    } else {
        clearDashError(adminEmail, emailErr);
    }

    // Strip out common formatting if needed, but since it's validated strictly for pure 10 digits as requested:
    const purePhone = adminPhone.value.replace(/[^0-9]/g, '');
    if (!/^\d{10}$/.test(purePhone)) {
        setDashError(adminPhone, phoneErr, 'Phone number must be exactly 10 digits (numbers only)');
        isValid = false;
    } else {
        clearDashError(adminPhone, phoneErr);
    }

    if (adminLocation.value.trim().length < 5) {
        setDashError(adminLocation, locErr, 'Location must be at least 5 characters');
        isValid = false;
    } else {
        clearDashError(adminLocation, locErr);
    }

    if (adminBio.value.trim().length < 10) {
        setDashError(adminBio, bioErr, 'Bio must be at least 10 characters');
        isValid = false;
    } else {
        clearDashError(adminBio, bioErr);
    }

    if (isValid) {
        const nameVal = adminFullName.value.trim();
        const emailVal = adminEmail.value.trim();
        localStorage.setItem('userEmail', emailVal);
        document.getElementById('headerGreetingTitle').innerText = `Hello, ${nameVal}!`;
        document.getElementById('profileCardName').innerText = nameVal;
        showNotification('Admin Profile saved successfully!');
        showWebModal({
            title: 'Profile Updated! 👤',
            message: 'Your administrator profile details have been updated successfully.',
            icon: '🛡️',
            btnText: 'Great!'
        });
    }
}

function saveUserProfile() {
    const userFullName = document.getElementById('userFullName');
    const userEmail = document.getElementById('userEmail');
    const userPassport = document.getElementById('userPassport');
    const userPhone = document.getElementById('userPhone');
    const userBio = document.getElementById('userBio');

    const nameErr = document.getElementById('userFullNameError');
    const emailErr = document.getElementById('userEmailError');
    const passErr = document.getElementById('userPassportError');
    const phoneErr = document.getElementById('userPhoneError');
    const bioErr = document.getElementById('userBioError');

    let isValid = true;

    if (userFullName.value.trim().length < 3) {
        setDashError(userFullName, nameErr, 'Name must be at least 3 characters');
        isValid = false;
    } else if (/\d/.test(userFullName.value)) {
        setDashError(userFullName, nameErr, 'Name must not contain numbers');
        isValid = false;
    } else {
        clearDashError(userFullName, nameErr);
    }

    if (!emailRegex.test(userEmail.value.trim())) {
        setDashError(userEmail, emailErr, 'Please enter a valid email address');
        isValid = false;
    } else {
        clearDashError(userEmail, emailErr);
    }

    if (userPassport.value.trim().length < 6) {
        setDashError(userPassport, passErr, 'Passport must be at least 6 characters');
        isValid = false;
    } else {
        clearDashError(userPassport, passErr);
    }

    const purePhone = userPhone.value.replace(/[^0-9]/g, '');
    if (!/^\d{10}$/.test(purePhone)) {
        setDashError(userPhone, phoneErr, 'Contact number must be exactly 10 digits (numbers only)');
        isValid = false;
    } else {
        clearDashError(userPhone, phoneErr);
    }

    if (userBio.value.trim().length < 10) {
        setDashError(userBio, bioErr, 'Traveler bio must be at least 10 characters');
        isValid = false;
    } else {
        clearDashError(userBio, bioErr);
    }

    if (isValid) {
        const nameVal = userFullName.value.trim();
        const emailVal = userEmail.value.trim();
        localStorage.setItem('userEmail', emailVal);
        document.getElementById('headerGreetingTitle').innerText = `Hello, ${nameVal}!`;
        document.getElementById('profileCardName').innerText = nameVal;
        showNotification('Traveler Profile saved successfully!');
        showWebModal({
            title: 'Profile Updated! ✈️',
            message: 'Your traveler profile details have been updated successfully.',
            icon: '🌍',
            btnText: 'Great!'
        });
    }
}

// Global Website Popup Modal System
function showWebModal({ title = 'Notification', message = '', icon = '✨', btnText = 'OK', onConfirm = null }) {
    let overlay = document.getElementById('webPopupOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'webPopupOverlay';
        overlay.className = 'web-popup-overlay';
        overlay.innerHTML = `
            <div class="web-popup-card">
                <div class="web-popup-icon" id="webPopupIcon">✨</div>
                <h3 class="web-popup-title" id="webPopupTitle">Notification</h3>
                <div class="web-popup-message" id="webPopupMessage">Message goes here...</div>
                <button class="web-popup-btn" id="webPopupBtn">OK</button>
            </div>
        `;
        document.body.appendChild(overlay);
    }

    const iconEl = document.getElementById('webPopupIcon');
    const titleEl = document.getElementById('webPopupTitle');
    const msgEl = document.getElementById('webPopupMessage');
    const btnEl = document.getElementById('webPopupBtn');

    if (iconEl) iconEl.innerHTML = icon;
    if (titleEl) titleEl.innerText = title;
    if (msgEl) msgEl.innerText = message;
    if (btnEl) btnEl.innerText = btnText;

    overlay.classList.add('active');

    const handleConfirm = () => {
        overlay.classList.remove('active');
        if (typeof onConfirm === 'function') {
            onConfirm();
        }
    };

    btnEl.onclick = handleConfirm;
}

// Helper Toast Notification (Global)
function showNotification(message) {
    let toast = document.getElementById('dashToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'dashToast';
        toast.style.cssText = `
            position: fixed;
            bottom: 24px;
            right: 24px;
            background-color: #091057;
            color: #ffffff;
            padding: 12px 24px;
            border-radius: 50px;
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 0.85rem;
            font-weight: 700;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            z-index: 9999;
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        `;
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
    }, 2500);
}
