// Global Website Popup Modal System (Replaces Native Browser Alerts)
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

document.addEventListener('DOMContentLoaded', () => {

    // =============================
    // 0. Preloader
    // =============================
    const pageLoader = document.getElementById('pageLoader');
    if (pageLoader) {
        // Hide preloader after page load with fade-out
        window.addEventListener('load', () => {
            setTimeout(() => {
                pageLoader.classList.add('loader-hidden');
                setTimeout(() => {
                    pageLoader.style.display = 'none';
                }, 600);
            }, 1800); // Show for at least 1.8s
        });
    }

    // =============================
    // 1. Mobile Menu Toggle (Smooth + Modern)
    // =============================
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const mobileOverlay = document.getElementById('mobileOverlay');

    function openMenu() {
        navMenu.classList.add('active');
        mobileOverlay.classList.add('active');
        mobileToggle.classList.add('open');
        mobileToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        navMenu.classList.remove('active');
        mobileOverlay.classList.remove('active');
        mobileToggle.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });
    }

    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMenu);
    }

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });

    // =============================
    // 2. Travellers Dropdown Selector
    // =============================
    const travellersDropdown = document.getElementById('travellersDropdown');
    const travellersPopover = document.getElementById('travellersPopover');
    const travellersValue = document.getElementById('travellersValue');

    const countAdultsEl = document.getElementById('countAdults');
    const countChildrenEl = document.getElementById('countChildren');

    const incAdults = document.getElementById('incAdults');
    const decAdults = document.getElementById('decAdults');
    const incChildren = document.getElementById('incChildren');
    const decChildren = document.getElementById('decChildren');

    let adults = 2;
    let children = 0;

    function updateTravellersDisplay() {
        let total = adults + children;
        let text = `${total} Traveller${total > 1 ? 's' : ''}`;
        travellersValue.textContent = text;
        countAdultsEl.textContent = adults;
        countChildrenEl.textContent = children;
    }

    if (travellersDropdown && travellersPopover) {
        travellersDropdown.addEventListener('click', (e) => {
            if (e.target.closest('.dropdown-popover')) return;
            travellersPopover.classList.toggle('show');
        });

        document.addEventListener('click', (e) => {
            if (!travellersDropdown.contains(e.target)) {
                travellersPopover.classList.remove('show');
            }
        });
    }

    if (incAdults) incAdults.addEventListener('click', (e) => { e.stopPropagation(); adults++; updateTravellersDisplay(); });
    if (decAdults) decAdults.addEventListener('click', (e) => { e.stopPropagation(); if (adults > 1) { adults--; updateTravellersDisplay(); } });
    if (incChildren) incChildren.addEventListener('click', (e) => { e.stopPropagation(); children++; updateTravellersDisplay(); });
    if (decChildren) decChildren.addEventListener('click', (e) => { e.stopPropagation(); if (children > 0) { children--; updateTravellersDisplay(); } });

    // =============================
    // 3. Navigation Links Active State
    // =============================
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            closeMenu();
        });
    });

    // =============================
    // 4. Scroll-based Navbar styling
    // =============================
    const navbar = document.querySelector('.navbar-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // =============================
    // 5. Search Button Submission
    // =============================
    const destinationInput = document.getElementById('destinationInput');
    if (destinationInput) {
        destinationInput.addEventListener('input', () => {
            const sanitized = destinationInput.value.replace(/[^a-zA-Z\s]/g, '');
            if (destinationInput.value !== sanitized) {
                destinationInput.value = sanitized;
            }
            if (sanitized) {
                destinationInput.classList.remove('invalid');
            }
        });
    }

    const btnSearchSubmit = document.getElementById('btnSearchSubmit');
    if (btnSearchSubmit) {
        btnSearchSubmit.addEventListener('click', (e) => {
            e.preventDefault();
            const destInput = document.getElementById('destinationInput');
            const checkInInput = document.getElementById('checkInInput');
            const checkOutInput = document.getElementById('checkOutInput');
            const travellersValue = document.getElementById('travellersValue');

            const destVal = destInput ? destInput.value.trim() : '';
            const checkInVal = checkInInput ? checkInInput.value.trim() : '';
            const checkOutVal = checkOutInput ? checkOutInput.value.trim() : '';
            const travellersVal = travellersValue ? travellersValue.textContent.trim() : '';

            let isValid = true;

            // Validate Destination
            if (!destVal || /\d/.test(destVal)) {
                if (destInput) destInput.classList.add('invalid');
                isValid = false;
            } else {
                if (destInput) destInput.classList.remove('invalid');
            }

            // Validate Check-in
            if (!checkInVal) {
                if (checkInInput) checkInInput.classList.add('invalid');
                isValid = false;
            } else {
                if (checkInInput) checkInInput.classList.remove('invalid');
            }

            // Validate Check-out
            if (!checkOutVal) {
                if (checkOutInput) checkOutInput.classList.add('invalid');
                isValid = false;
            } else {
                if (checkOutInput) checkOutInput.classList.remove('invalid');
            }

            // Validate Travellers
            if (!travellersVal || travellersVal === '0 Travellers') {
                isValid = false;
            }

            if (!isValid) {
                showWebModal({
                    title: 'Incomplete Search ⚠️',
                    message: 'Please fill in all search fields (Destination, Check-in, Check-out, and Travellers) before searching.',
                    icon: '📍',
                    btnText: 'Fill Form Details'
                });
            } else {
                window.location.href = '404.html';
            }
        });
    }

    // =============================
    // 6. Destinations Page Filtering & Sorting
    // =============================
    const destinationsGrid = document.getElementById('destinationsGrid');
    if (destinationsGrid) {
        const destCards = Array.from(destinationsGrid.querySelectorAll('.dest-card-item'));
        const sidebarSearchInput = document.getElementById('sidebarSearchInput');
        const continentItems = document.querySelectorAll('#continentList .continent-item');
        const priceRange = document.getElementById('priceRange');
        const ratingCheckboxes = document.querySelectorAll('input[name="ratingFilter"]');
        const activityCheckboxes = document.querySelectorAll('input[name="activityFilter"]');
        const btnApplyFilters = document.getElementById('btnApplyFilters');
        const sortDestinations = document.getElementById('sortDestinations');
        const showingCountText = document.getElementById('showingCountText');

        let selectedContinent = 'all';

        // Continent item click handler
        continentItems.forEach(item => {
            item.addEventListener('click', () => {
                continentItems.forEach(c => c.classList.remove('active'));
                item.classList.add('active');
                selectedContinent = item.getAttribute('data-continent') || 'all';
                applyFilters();
            });
        });

        // Filter function
        function applyFilters() {
            const query = sidebarSearchInput ? sidebarSearchInput.value.toLowerCase().trim() : '';
            const maxPrice = priceRange ? parseFloat(priceRange.value) : 5000;
            
            const selectedRatings = Array.from(ratingCheckboxes)
                .filter(cb => cb.checked)
                .map(cb => parseFloat(cb.value));

            const selectedActivities = Array.from(activityCheckboxes)
                .filter(cb => cb.checked)
                .map(cb => cb.value);

            let visibleCount = 0;

            destCards.forEach(card => {
                const cardContinent = card.getAttribute('data-continent') || '';
                const cardPrice = parseFloat(card.getAttribute('data-price') || '0');
                const cardRating = parseFloat(card.getAttribute('data-rating') || '0');
                const cardActivities = (card.getAttribute('data-activities') || '').split(',');
                const textContent = card.textContent.toLowerCase();

                // 1. Continent match
                const matchContinent = (selectedContinent === 'all' || cardContinent === selectedContinent);

                // 2. Search query match
                const matchQuery = !query || textContent.includes(query);

                // 3. Price match
                const matchPrice = cardPrice <= maxPrice;

                // 4. Rating match (if any checked, must match floor rating)
                const matchRating = selectedRatings.length === 0 || selectedRatings.some(r => Math.floor(cardRating) === r);

                // 5. Activity match (if any checked, must have at least one)
                const matchActivity = selectedActivities.length === 0 || selectedActivities.some(act => cardActivities.includes(act));

                if (matchContinent && matchQuery && matchPrice && matchRating && matchActivity) {
                    card.style.display = 'flex';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });

            // Update showing text
            if (showingCountText) {
                showingCountText.textContent = `Showing 1 - ${visibleCount} of 36 Destinations`;
            }
        }

        // Sorting function
        function sortCards() {
            const sortVal = sortDestinations ? sortDestinations.value : 'popularity';
            const sortedCards = [...destCards].sort((a, b) => {
                const priceA = parseFloat(a.getAttribute('data-price') || '0');
                const priceB = parseFloat(b.getAttribute('data-price') || '0');
                const ratingA = parseFloat(a.getAttribute('data-rating') || '0');
                const ratingB = parseFloat(b.getAttribute('data-rating') || '0');

                if (sortVal === 'price-low') {
                    return priceA - priceB;
                } else if (sortVal === 'price-high') {
                    return priceB - priceA;
                } else if (sortVal === 'rating') {
                    return ratingB - ratingA;
                } else {
                    // Default / Popularity (original DOM order)
                    return 0;
                }
            });

            // Re-append sorted cards
            sortedCards.forEach(card => destinationsGrid.appendChild(card));
        }

        // Event Listeners
        if (sidebarSearchInput) sidebarSearchInput.addEventListener('input', applyFilters);
        if (priceRange) priceRange.addEventListener('input', applyFilters);
        if (btnApplyFilters) btnApplyFilters.addEventListener('click', () => {
            applyFilters();
            destinationsGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        if (sortDestinations) {
            sortDestinations.addEventListener('change', () => {
                sortCards();
                applyFilters();
            });
        }
    }

    // =============================
    // 7. Packages Page Filtering & Sorting
    // =============================
    const packagesGrid = document.getElementById('packagesGrid');
    if (packagesGrid) {
        const pkgCards = Array.from(packagesGrid.querySelectorAll('.dest-card-item'));
        const sidebarSearchInput = document.getElementById('sidebarSearchInput');
        const pkgTabs = document.querySelectorAll('.pkg-tab-btn');
        const priceRange = document.getElementById('priceRange');
        const btnApplyFilters = document.getElementById('btnApplyFilters');
        const sortPackages = document.getElementById('sortPackages');
        const showingCountText = document.getElementById('showingCountText');

        // Destination Checkboxes
        const chkAllDests = document.getElementById('chkAllDests');
        const destCbs = document.querySelectorAll('.dest-cb');

        // Duration Checkboxes
        const chkAllDurs = document.getElementById('chkAllDurs');
        const durCbs = document.querySelectorAll('.dur-cb');

        let selectedCategory = 'all';

        // Mutually exclusive behavior for Destination checkboxes
        if (chkAllDests) {
            chkAllDests.addEventListener('change', () => {
                if (chkAllDests.checked) {
                    destCbs.forEach(cb => cb.checked = false);
                }
                applyPkgFilters();
            });
        }

        destCbs.forEach(cb => {
            cb.addEventListener('change', () => {
                if (cb.checked && chkAllDests) {
                    chkAllDests.checked = false;
                }
                // If all unchecked, check the 'All Destinations' box
                const anyChecked = Array.from(destCbs).some(c => c.checked);
                if (!anyChecked && chkAllDests) {
                    chkAllDests.checked = true;
                }
                applyPkgFilters();
            });
        });

        // Mutually exclusive behavior for Duration checkboxes
        if (chkAllDurs) {
            chkAllDurs.addEventListener('change', () => {
                if (chkAllDurs.checked) {
                    durCbs.forEach(cb => cb.checked = false);
                }
                applyPkgFilters();
            });
        }

        durCbs.forEach(cb => {
            cb.addEventListener('change', () => {
                if (cb.checked && chkAllDurs) {
                    chkAllDurs.checked = false;
                }
                // If all unchecked, check the 'All Durations' box
                const anyChecked = Array.from(durCbs).some(c => c.checked);
                if (!anyChecked && chkAllDurs) {
                    chkAllDurs.checked = true;
                }
                applyPkgFilters();
            });
        });

        // Category Tab click handler
        pkgTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                pkgTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                selectedCategory = tab.getAttribute('data-category') || 'all';
                applyPkgFilters();
            });
        });

        // Main filter function
        function applyPkgFilters() {
            const query = sidebarSearchInput ? sidebarSearchInput.value.toLowerCase().trim() : '';
            const maxPrice = priceRange ? parseFloat(priceRange.value) : 5000;

            const selectedDests = Array.from(destCbs)
                .filter(cb => cb.checked)
                .map(cb => cb.value);

            const selectedDurs = Array.from(durCbs)
                .filter(cb => cb.checked)
                .map(cb => cb.value);

            let visibleCount = 0;

            pkgCards.forEach(card => {
                const cardDest = card.getAttribute('data-dest') || '';
                const cardDuration = parseFloat(card.getAttribute('data-duration') || '0');
                const cardPrice = parseFloat(card.getAttribute('data-price') || '0');
                const cardCategories = (card.getAttribute('data-categories') || '').split(',');
                const textContent = card.textContent.toLowerCase();

                // 1. Category Tab match
                const matchCategory = (selectedCategory === 'all' || cardCategories.includes(selectedCategory));

                // 2. Search query match
                const matchQuery = !query || textContent.includes(query);

                // 3. Price match
                const matchPrice = cardPrice <= maxPrice;

                // 4. Destination checkboxes match
                const matchDest = (selectedDests.length === 0 || selectedDests.includes(cardDest));

                // 5. Duration checkboxes match
                let matchDuration = true;
                if (selectedDurs.length > 0) {
                    matchDuration = selectedDurs.some(durRange => {
                        if (durRange === '1-3') return cardDuration >= 1 && cardDuration <= 3;
                        if (durRange === '4-6') return cardDuration >= 4 && cardDuration <= 6;
                        if (durRange === '7-10') return cardDuration >= 7 && cardDuration <= 10;
                        if (durRange === '11') return cardDuration >= 11;
                        return false;
                    });
                }

                if (matchCategory && matchQuery && matchPrice && matchDest && matchDuration) {
                    card.style.display = 'flex';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });

            // Update showing counter text
            if (showingCountText) {
                showingCountText.textContent = `Showing 1 - ${visibleCount} of ${pkgCards.length} Packages`;
            }
        }

        // Sort function
        function sortPkgCards() {
            const sortVal = sortPackages ? sortPackages.value : 'popularity';
            const sortedCards = [...pkgCards].sort((a, b) => {
                const priceA = parseFloat(a.getAttribute('data-price') || '0');
                const priceB = parseFloat(b.getAttribute('data-price') || '0');
                const ratingA = parseFloat(a.getAttribute('data-rating') || '0');
                const ratingB = parseFloat(b.getAttribute('data-rating') || '0');

                if (sortVal === 'price-low') {
                    return priceA - priceB;
                } else if (sortVal === 'price-high') {
                    return priceB - priceA;
                } else if (sortVal === 'rating') {
                    return ratingB - ratingA;
                } else {
                    return 0; // Default order
                }
            });

            sortedCards.forEach(card => packagesGrid.appendChild(card));
        }

        // Add events
        if (sidebarSearchInput) sidebarSearchInput.addEventListener('input', applyPkgFilters);
        if (priceRange) priceRange.addEventListener('input', applyPkgFilters);
        if (btnApplyFilters) {
            btnApplyFilters.addEventListener('click', () => {
                applyPkgFilters();
                packagesGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        }
        if (sortPackages) {
            sortPackages.addEventListener('change', () => {
                sortPkgCards();
                applyPkgFilters();
            });
        }

        // Initial apply
        applyPkgFilters();
    }

    // =============================
    // 8. Book Your Trip Page Logic
    // =============================
    const tripDetailsForm = document.getElementById('tripDetailsForm');
    if (tripDetailsForm) {
        const wizardSteps = document.querySelectorAll('.wizard-step');
        const wizardLines = document.querySelectorAll('.wizard-line');

        // Wizard Step Click
        wizardSteps.forEach((step, idx) => {
            step.addEventListener('click', () => {
                wizardSteps.forEach((s, i) => {
                    if (i <= idx) {
                        s.classList.add('active');
                    } else {
                        s.classList.remove('active');
                    }
                });
                wizardLines.forEach((line, i) => {
                    if (i < idx) {
                        line.classList.add('active');
                    } else {
                        line.classList.remove('active');
                    }
                });
            });
        });

        // Package Select buttons
        const selectPkgBtns = document.querySelectorAll('.btn-select-pkg');
        const availPkgCards = document.querySelectorAll('.avail-pkg-card');
        const summaryPkgName = document.getElementById('summaryPkgName');
        const summaryPkgDuration = document.getElementById('summaryPkgDuration');
        const summaryPkgImg = document.getElementById('summaryPkgImg');

        selectPkgBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const card = btn.closest('.avail-pkg-card');
                availPkgCards.forEach(c => {
                    c.classList.remove('selected');
                    const b = c.querySelector('.btn-select-pkg');
                    if (b) {
                        b.classList.remove('btn-navy-solid');
                        b.classList.add('btn-navy-outline');
                        b.textContent = 'Select Package';
                    }
                });

                card.classList.add('selected');
                btn.classList.remove('btn-navy-outline');
                btn.classList.add('btn-navy-solid');
                btn.textContent = 'Selected';

                const name = btn.getAttribute('data-name');
                const nights = btn.getAttribute('data-nights');
                const img = card.querySelector('.avail-pkg-img').getAttribute('src');

                if (summaryPkgName) summaryPkgName.textContent = name;
                if (summaryPkgDuration) summaryPkgDuration.textContent = nights;
                if (summaryPkgImg) summaryPkgImg.setAttribute('src', img);
            });
        });

        // Dropdown inputs live summary updates
        const travellersSelect = document.getElementById('bookTravellersSelect');
        const roomSelect = document.getElementById('bookRoomSelect');
        const summaryTravellers = document.getElementById('summaryTravellers');
        const summaryRoomType = document.getElementById('summaryRoomType');

        if (travellersSelect && summaryTravellers) {
            travellersSelect.addEventListener('change', () => {
                const optText = travellersSelect.options[travellersSelect.selectedIndex].text;
                summaryTravellers.textContent = optText;
            });
        }

        if (roomSelect && summaryRoomType) {
            roomSelect.addEventListener('change', () => {
                const optText = roomSelect.options[roomSelect.selectedIndex].text;
                summaryRoomType.textContent = optText;
            });
        }

        // Search Packages button click
        const btnSearchPackages = document.getElementById('btnSearchPackages');
        if (btnSearchPackages) {
            btnSearchPackages.addEventListener('click', () => {
                const availSection = document.querySelector('.available-pkgs-section');
                if (availSection) {
                    availSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        }
    }

    // =============================
    // 9. Auth Form Validation Logic
    // =============================

    // Helper functions
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    function setError(input, errorElement, message) {
        if (input) input.classList.add('invalid');
        if (errorElement) errorElement.textContent = message;
    }

    function clearError(input, errorElement) {
        if (input) input.classList.remove('invalid');
        if (errorElement) errorElement.textContent = '';
    }

    // 1. Name Input Restrictions (Alphabets & Spaces only)
    const nameInputs = document.querySelectorAll('#signupFullName, #contactName, #homeContactName');
    nameInputs.forEach(input => {
        input.addEventListener('input', () => {
            const sanitized = input.value.replace(/[^a-zA-Z\s]/g, '');
            const errId = input.id === 'signupFullName' ? 'signupNameError' : 
                          input.id === 'contactName' ? 'contactNameError' : 'homeContactNameError';
            const err = document.getElementById(errId);
            if (input.value !== sanitized) {
                input.value = sanitized;
                if (err) setError(input, err, 'Alphabets only (numbers/special chars not allowed)');
            } else {
                if (err) clearError(input, err);
            }
        });
    });

    // 2. Phone Input Restrictions (Numeric only, Max 10 digits)
    const phoneInputs = document.querySelectorAll('#signupPhone');
    phoneInputs.forEach(input => {
        input.addEventListener('input', () => {
            let digits = input.value.replace(/\D/g, '');
            if (digits.length > 10) {
                digits = digits.substring(0, 10);
            }
            input.value = digits;

            const err = document.getElementById('signupPhoneError');
            if (digits.length > 0 && digits.length < 10) {
                if (err) setError(input, err, 'Phone number must be exactly 10 digits');
            } else {
                if (err) clearError(input, err);
            }
        });
    });

    // 3. Login Form Submit Validation
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        const loginEmail = document.getElementById('loginEmail');
        const loginPassword = document.getElementById('loginPassword');
        const loginEmailError = document.getElementById('loginEmailError');
        const loginPasswordError = document.getElementById('loginPasswordError');

        loginEmail.addEventListener('input', () => {
            if (emailRegex.test(loginEmail.value.trim())) {
                clearError(loginEmail, loginEmailError);
            }
        });

        loginPassword.addEventListener('input', () => {
            if (loginPassword.value.length >= 6) {
                clearError(loginPassword, loginPasswordError);
            }
        });

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Email check
            const emailVal = loginEmail.value.trim();
            if (!emailVal) {
                setError(loginEmail, loginEmailError, 'Email address is required');
                isValid = false;
            } else if (!emailRegex.test(emailVal)) {
                setError(loginEmail, loginEmailError, 'Please enter a valid email address');
                isValid = false;
            } else {
                clearError(loginEmail, loginEmailError);
            }

            // Password check
            const passVal = loginPassword.value;
            if (!passVal) {
                setError(loginPassword, loginPasswordError, 'Password is required');
                isValid = false;
            } else if (passVal.length < 6) {
                setError(loginPassword, loginPasswordError, 'Password must be at least 6 characters');
                isValid = false;
            } else {
                clearError(loginPassword, loginPasswordError);
            }

            if (isValid) {
                const roleVal = document.getElementById('loginRole') ? document.getElementById('loginRole').value : 'user';
                localStorage.setItem('userEmail', emailVal);
                localStorage.setItem('userRole', roleVal);
                
                showWebModal({
                    title: 'Welcome Back! 👋',
                    message: `Login successful as ${roleVal === 'admin' ? 'Administrator' : 'Traveler User'}.`,
                    icon: '🔒',
                    btnText: 'Proceed to Dashboard',
                    onConfirm: () => {
                        if (roleVal === 'admin') {
                            window.location.href = 'admin-dashboard.html';
                        } else {
                            window.location.href = 'user-dashboard.html';
                        }
                    }
                });
            }
        });
    }

    // 4. Sign Up Form Submit Validation
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        const signupFullName = document.getElementById('signupFullName');
        const signupEmail = document.getElementById('signupEmail');
        const signupPhone = document.getElementById('signupPhone');
        const signupPassword = document.getElementById('signupPassword');
        const signupConfirmPassword = document.getElementById('signupConfirmPassword');
        const agreeTerms = document.getElementById('agreeTerms');

        const nameErr = document.getElementById('signupNameError');
        const emailErr = document.getElementById('signupEmailError');
        const phoneErr = document.getElementById('signupPhoneError');
        const passErr = document.getElementById('signupPasswordError');
        const confirmPassErr = document.getElementById('signupConfirmPasswordError');
        const termsErr = document.getElementById('termsError');

        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Name validation
            const nameVal = signupFullName.value.trim();
            if (!nameVal) {
                setError(signupFullName, nameErr, 'Full name is required');
                isValid = false;
            } else if (/\d/.test(nameVal)) {
                setError(signupFullName, nameErr, 'Alphabets only (numbers not allowed)');
                isValid = false;
            } else {
                clearError(signupFullName, nameErr);
            }

            // Email validation
            const emailVal = signupEmail.value.trim();
            if (!emailVal) {
                setError(signupEmail, emailErr, 'Email address is required');
                isValid = false;
            } else if (!emailRegex.test(emailVal)) {
                setError(signupEmail, emailErr, 'Please enter a valid email address');
                isValid = false;
            } else {
                clearError(signupEmail, emailErr);
            }

            // Phone validation
            const phoneVal = signupPhone ? signupPhone.value.trim() : '';
            if (!phoneVal) {
                setError(signupPhone, phoneErr, 'Phone number is required');
                isValid = false;
            } else if (!/^\d{10}$/.test(phoneVal)) {
                setError(signupPhone, phoneErr, 'Phone number must be exactly 10 digits (numbers only)');
                isValid = false;
            } else {
                clearError(signupPhone, phoneErr);
            }

            // Password validation
            const passVal = signupPassword.value;
            if (!passVal) {
                setError(signupPassword, passErr, 'Password is required');
                isValid = false;
            } else if (passVal.length < 6) {
                setError(signupPassword, passErr, 'Password must be at least 6 characters');
                isValid = false;
            } else {
                clearError(signupPassword, passErr);
            }

            // Confirm Password validation
            const confirmVal = signupConfirmPassword.value;
            if (!confirmVal) {
                setError(signupConfirmPassword, confirmPassErr, 'Please confirm your password');
                isValid = false;
            } else if (confirmVal !== passVal) {
                setError(signupConfirmPassword, confirmPassErr, 'Passwords do not match');
                isValid = false;
            } else {
                clearError(signupConfirmPassword, confirmPassErr);
            }

            // Terms check
            if (agreeTerms && !agreeTerms.checked) {
                if (termsErr) termsErr.textContent = 'You must agree to the Terms of Service';
                isValid = false;
            } else {
                if (termsErr) termsErr.textContent = '';
            }

            if (isValid) {
                showWebModal({
                    title: 'Account Created! 🎉',
                    message: 'Your Stackly Travels account has been created successfully. Please log in to continue.',
                    icon: '✅',
                    btnText: 'Go to Login',
                    onConfirm: () => {
                        window.location.href = 'login.html';
                    }
                });
            }
        });
    }

    // Helper functions to set validation errors
    const setValidationFieldError = (inputElement, errorElement, message) => {
        if (inputElement && errorElement) {
            inputElement.classList.add('invalid');
            errorElement.textContent = message;
        }
    };

    const clearValidationFieldError = (inputElement, errorElement) => {
        if (inputElement && errorElement) {
            inputElement.classList.remove('invalid');
            errorElement.textContent = '';
        }
    };

    // 5. Contact Form (Home Page) Validation
    const homeContactForm = document.getElementById('homeContactForm');
    if (homeContactForm) {
        const homeContactName = document.getElementById('homeContactName');
        const homeContactEmail = document.getElementById('homeContactEmail');
        const homeContactSubject = document.getElementById('homeContactSubject');
        const homeContactMessage = document.getElementById('homeContactMessage');

        const nameErr = document.getElementById('homeContactNameError');
        const emailErr = document.getElementById('homeContactEmailError');
        const subjErr = document.getElementById('homeContactSubjectError');
        const msgErr = document.getElementById('homeContactMessageError');

        homeContactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            if (homeContactName.value.trim().length < 3) {
                setValidationFieldError(homeContactName, nameErr, 'Name must be at least 3 characters');
                isValid = false;
            } else if (/\d/.test(homeContactName.value)) {
                setValidationFieldError(homeContactName, nameErr, 'Name must not contain numbers');
                isValid = false;
            } else {
                clearValidationFieldError(homeContactName, nameErr);
            }

            if (!emailRegex.test(homeContactEmail.value.trim())) {
                setValidationFieldError(homeContactEmail, emailErr, 'Please enter a valid email address');
                isValid = false;
            } else {
                clearValidationFieldError(homeContactEmail, emailErr);
            }

            if (homeContactSubject.value.trim().length < 5) {
                setValidationFieldError(homeContactSubject, subjErr, 'Subject must be at least 5 characters');
                isValid = false;
            } else {
                clearValidationFieldError(homeContactSubject, subjErr);
            }

            if (homeContactMessage.value.trim().length < 10) {
                setValidationFieldError(homeContactMessage, msgErr, 'Message must be at least 10 characters');
                isValid = false;
            } else {
                clearValidationFieldError(homeContactMessage, msgErr);
            }

            if (isValid) {
                showWebModal({
                    title: 'Message Sent! ✉️',
                    message: 'Thank you for reaching out! Our travel support team will get back to you shortly.',
                    icon: '📨',
                    btnText: 'Close',
                    onConfirm: () => {
                        homeContactForm.reset();
                    }
                });
            }
        });
    }

    // 6. Contact Form (Contact Page) Validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const contactName = document.getElementById('contactName');
        const contactEmail = document.getElementById('contactEmail');
        const contactSubject = document.getElementById('contactSubject');
        const contactMessage = document.getElementById('contactMessage');

        const nameErr = document.getElementById('contactNameError');
        const emailErr = document.getElementById('contactEmailError');
        const subjErr = document.getElementById('contactSubjectError');
        const msgErr = document.getElementById('contactMessageError');

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            if (contactName.value.trim().length < 3) {
                setValidationFieldError(contactName, nameErr, 'Name must be at least 3 characters');
                isValid = false;
            } else if (/\d/.test(contactName.value)) {
                setValidationFieldError(contactName, nameErr, 'Name must not contain numbers');
                isValid = false;
            } else {
                clearValidationFieldError(contactName, nameErr);
            }

            if (!emailRegex.test(contactEmail.value.trim())) {
                setValidationFieldError(contactEmail, emailErr, 'Please enter a valid email address');
                isValid = false;
            } else {
                clearValidationFieldError(contactEmail, emailErr);
            }

            if (contactSubject.value.trim().length < 5) {
                setValidationFieldError(contactSubject, subjErr, 'Subject must be at least 5 characters');
                isValid = false;
            } else {
                clearValidationFieldError(contactSubject, subjErr);
            }

            if (contactMessage.value.trim().length < 10) {
                setValidationFieldError(contactMessage, msgErr, 'Message must be at least 10 characters');
                isValid = false;
            } else {
                clearValidationFieldError(contactMessage, msgErr);
            }

            if (isValid) {
                showWebModal({
                    title: 'Message Sent! ✉️',
                    message: 'Thank you for reaching out! Our travel support team will get back to you shortly.',
                    icon: '📨',
                    btnText: 'Close',
                    onConfirm: () => {
                        contactForm.reset();
                    }
                });
            }
        });
    }

    // 7. Newsletter Forms Validation (Across all pages)
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        const emailInput = form.querySelector('input[type="email"]');
        if (emailInput) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const emailVal = emailInput.value.trim();
                if (!emailRegex.test(emailVal)) {
                    emailInput.classList.add('invalid');
                    showWebModal({
                        title: 'Invalid Email ⚠️',
                        message: 'Please enter a valid email address to subscribe to our newsletter.',
                        icon: '📩',
                        btnText: 'Try Again'
                    });
                } else {
                    emailInput.classList.remove('invalid');
                    showWebModal({
                        title: 'Subscribed! 🌟',
                        message: 'Thank you for subscribing to Stackly Travels weekly deal newsletter.',
                        icon: '🎁',
                        btnText: 'Awesome!',
                        onConfirm: () => {
                            form.reset();
                        }
                    });
                }
            });
        }
    });
});




