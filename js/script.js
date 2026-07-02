document.addEventListener('DOMContentLoaded', () => {
    // State management
    let students = [
        {
            id: '1',
            name: 'Alex Johnson',
            email: 'alex.johnson@example.com',
            phone: '5551234567',
            course: 'Computer Science & Engineering'
        },
        {
            id: '2',
            name: 'Sarah Miller',
            email: 'sarah.m@example.com',
            phone: '5559876543',
            course: 'Digital Product Design'
        }
    ];
    let editingId = null;

    // DOM Elements
    const form = document.getElementById('registrationForm');
    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phoneNumber');
    const courseInput = document.getElementById('courseName');

    const nameError = document.getElementById('fullNameError');
    const emailError = document.getElementById('emailError');
    const phoneError = document.getElementById('phoneNumberError');
    const courseError = document.getElementById('courseNameError');

    const btnSubmit = document.getElementById('btnSubmit');
    const btnSubmitText = document.getElementById('btnSubmitText');
    const btnSubmitIcon = document.getElementById('btnSubmitIcon');
    const btnCancelEdit = document.getElementById('btnCancelEdit');
    const formCardTitle = document.getElementById('form-card-title');
    
    const studentTableBody = document.getElementById('studentTableBody');
    const recordCount = document.getElementById('recordCount');

    // Toast Elements
    const toastEl = document.getElementById('liveToast');
    const bootstrapToast = new bootstrap.Toast(toastEl, { delay: 4000 });
    const toastIcon = document.getElementById('toastIcon');
    const toastTitle = document.getElementById('toastTitle');
    const toastMessage = document.getElementById('toastMessage');

    // Regex constants for validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    // Supports 10-15 digits, optional leading plus, spaces, or hyphens
    const phoneRegex = /^\+?[0-9\s-]{10,15}$/;
    const nameRegex = /^[a-zA-Z\s]{3,50}$/;

    // Initial render
    renderTable();

    // Validation Functions
    function validateName() {
        const value = nameInput.value.trim();
        if (!value) {
            showError(nameInput, nameError, 'Full Name is required.');
            return false;
        }
        if (value.length < 3) {
            showError(nameInput, nameError, 'Name must be at least 3 characters.');
            return false;
        }
        if (!nameRegex.test(value)) {
            showError(nameInput, nameError, 'Name must contain only alphabetic characters and spaces.');
            return false;
        }
        showSuccess(nameInput, nameError);
        return true;
    }

    function validateEmail() {
        const value = emailInput.value.trim();
        if (!value) {
            showError(emailInput, emailError, 'Email address is required.');
            return false;
        }
        if (!emailRegex.test(value)) {
            showError(emailInput, emailError, 'Please enter a valid email address.');
            return false;
        }
        showSuccess(emailInput, emailError);
        return true;
    }

    function validatePhone() {
        const value = phoneInput.value.trim();
        if (!value) {
            showError(phoneInput, phoneError, 'Phone number is required.');
            return false;
        }
        // Count actual digits to ensure they fall within standard 10-15 range
        const digits = value.replace(/\D/g, '');
        if (digits.length < 10 || digits.length > 15) {
            showError(phoneInput, phoneError, 'Phone number must contain between 10 and 15 digits.');
            return false;
        }
        if (!phoneRegex.test(value)) {
            showError(phoneInput, phoneError, 'Please enter a valid phone number (e.g. +1234567890).');
            return false;
        }
        showSuccess(phoneInput, phoneError);
        return true;
    }

    function validateCourse() {
        const value = courseInput.value;
        if (!value) {
            showError(courseInput, courseError, 'Please select an academic course.');
            return false;
        }
        showSuccess(courseInput, courseError);
        return true;
    }

    // Helper to display validation errors
    function showError(inputElement, errorElement, message) {
        inputElement.classList.add('is-invalid-custom');
        inputElement.classList.remove('is-valid-custom');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    // Helper to display validation success
    function showSuccess(inputElement, errorElement) {
        inputElement.classList.add('is-valid-custom');
        inputElement.classList.remove('is-invalid-custom');
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }

    // Clear validation borders/messages
    function clearValidationStyles() {
        [nameInput, emailInput, phoneInput, courseInput].forEach(input => {
            input.classList.remove('is-invalid-custom', 'is-valid-custom');
        });
        [nameError, emailError, phoneError, courseError].forEach(err => {
            err.textContent = '';
            err.style.display = 'none';
        });
    }

    // Real-time Event Listeners for Validation
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    phoneInput.addEventListener('input', validatePhone);
    courseInput.addEventListener('change', validateCourse);

    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    phoneInput.addEventListener('blur', validatePhone);

    // Show dynamic visual notification Toast
    function showToast(title, message, type = 'success') {
        toastTitle.textContent = title;
        toastMessage.textContent = message;
        
        // Style toast header based on type
        if (type === 'success') {
            toastIcon.className = 'bi bi-check-circle-fill text-success me-2 fs-5';
        } else if (type === 'info') {
            toastIcon.className = 'bi bi-info-circle-fill text-info me-2 fs-5';
        } else if (type === 'danger') {
            toastIcon.className = 'bi bi-exclamation-triangle-fill text-danger me-2 fs-5';
        }
        
        bootstrapToast.show();
    }

    // Render registered students in the table
    function renderTable() {
        // Clear except placeholder
        studentTableBody.innerHTML = '';
        recordCount.textContent = students.length;

        if (students.length === 0) {
            studentTableBody.innerHTML = `
                <tr id="emptyRowPlaceholder">
                    <td colspan="5">
                        <div class="empty-state">
                            <i class="bi bi-folder-x"></i>
                            <h5>No Students Registered Yet</h5>
                            <p>Add students using the registration form on the left. The records will display here dynamically.</p>
                        </div>
                    </td>
                </tr>
            `;
            return;
        }

        students.forEach(student => {
            const tr = document.createElement('tr');
            tr.setAttribute('data-id', student.id);
            tr.className = 'fade-in';
            
            // Format phone number output to feel premium
            let displayPhone = student.phone;
            if (/^\d{10}$/.test(student.phone)) {
                displayPhone = `(${student.phone.slice(0, 3)}) ${student.phone.slice(3, 6)}-${student.phone.slice(6)}`;
            }

            tr.innerHTML = `
                <td data-label="Full Name" class="fw-medium text-white">${escapeHtml(student.name)}</td>
                <td data-label="Email" class="text-muted-custom text-sm">${escapeHtml(student.email)}</td>
                <td data-label="Phone" class="text-muted-custom text-sm">${escapeHtml(displayPhone)}</td>
                <td data-label="Course">
                    <span class="course-badge">
                        ${escapeHtml(student.course)}
                    </span>
                </td>
                <td data-label="Actions" class="text-end">
                    <div class="d-inline-flex gap-2">
                        <button class="btn btn-action-edit edit-btn" data-id="${student.id}" title="Edit details">
                            <i class="bi bi-pencil-square"></i>
                        </button>
                        <button class="btn btn-action-delete delete-btn" data-id="${student.id}" title="Delete record">
                            <i class="bi bi-trash3-fill"></i>
                        </button>
                    </div>
                </td>
            `;

            studentTableBody.appendChild(tr);
        });

        // Re-attach actions event listeners
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = btn.getAttribute('data-id');
                enterEditMode(id);
            });
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = btn.getAttribute('data-id');
                deleteStudent(id);
            });
        });
    }

    // Escape HTML to prevent XSS
    function escapeHtml(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    // Submit Action
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate all fields
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isCourseValid = validateCourse();

        const isFormValid = isNameValid && isEmailValid && isPhoneValid && isCourseValid;

        if (!isFormValid) {
            // Find first invalid input and focus it
            if (!isNameValid) nameInput.focus();
            else if (!isEmailValid) emailInput.focus();
            else if (!isPhoneValid) phoneInput.focus();
            else if (!isCourseValid) courseInput.focus();
            return;
        }

        const nameValue = nameInput.value.trim();
        const emailValue = emailInput.value.trim();
        const phoneValue = phoneInput.value.trim().replace(/\s+|-/g, ''); // strip spaces and dashes for storage
        const courseValue = courseInput.value;

        if (editingId) {
            // Update mode
            const index = students.findIndex(s => s.id === editingId);
            if (index !== -1) {
                students[index] = {
                    id: editingId,
                    name: nameValue,
                    email: emailValue,
                    phone: phoneValue,
                    course: courseValue
                };
                showToast('Student Updated', `${nameValue}'s registration profile has been updated.`, 'success');
            }
            exitEditMode();
        } else {
            // Create mode
            const newStudent = {
                id: Date.now().toString(),
                name: nameValue,
                email: emailValue,
                phone: phoneValue,
                course: courseValue
            };
            students.push(newStudent);
            showToast('Registration Successful', `${nameValue} is now enrolled in ${courseValue}.`, 'success');
        }

        // Reset fields & update UI
        form.reset();
        clearValidationStyles();
        renderTable();
    });

    // Enter Edit Mode
    function enterEditMode(id) {
        const student = students.find(s => s.id === id);
        if (!student) return;

        editingId = id;
        
        // Populate inputs
        nameInput.value = student.name;
        emailInput.value = student.email;
        phoneInput.value = student.phone;
        courseInput.value = student.course;

        // Visual adjustment for active validation state
        clearValidationStyles();

        // Update form visual UI
        formCardTitle.textContent = 'Edit Student Details';
        btnSubmitText.textContent = 'Update Student';
        btnSubmitIcon.className = 'bi bi-check2-circle me-2';
        btnCancelEdit.classList.remove('d-none');

        // Scroll to form on small devices
        if (window.innerWidth < 992) {
            form.scrollIntoView({ behavior: 'smooth' });
        }
        
        // Focus first field
        nameInput.focus();
    }

    // Cancel / Exit Edit Mode
    function exitEditMode() {
        editingId = null;
        form.reset();
        clearValidationStyles();

        formCardTitle.textContent = 'Register Student';
        btnSubmitText.textContent = 'Submit Registration';
        btnSubmitIcon.className = 'bi bi-plus-circle me-2';
        btnCancelEdit.classList.add('d-none');
    }

    btnCancelEdit.addEventListener('click', () => {
        exitEditMode();
        showToast('Edit Cancelled', 'No modifications were saved.', 'info');
    });

    // Delete student
    function deleteStudent(id) {
        const student = students.find(s => s.id === id);
        if (!student) return;

        // Custom transition delay so row disappears with transition
        if (confirm(`Are you sure you want to remove the registration for ${student.name}?`)) {
            const row = document.querySelector(`tr[data-id="${id}"]`);
            if (row) {
                // Add fade-out visual animation
                row.style.opacity = '0';
                row.style.transform = 'translateY(-10px)';
                row.style.transition = 'all 0.3s ease';
                
                setTimeout(() => {
                    students = students.filter(s => s.id !== id);
                    if (editingId === id) {
                        exitEditMode();
                    }
                    renderTable();
                    showToast('Record Deleted', `${student.name}'s registration has been removed.`, 'danger');
                }, 300);
            } else {
                students = students.filter(s => s.id !== id);
                renderTable();
                showToast('Record Deleted', `${student.name}'s registration has been removed.`, 'danger');
            }
        }
    }
});
