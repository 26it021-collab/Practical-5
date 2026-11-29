const form = document.getElementById("registrationForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const mobile = document.getElementById("mobile");
const dob = document.getElementById("dob");
const bloodGroup = document.getElementById("bloodGroup");
const address = document.getElementById("address");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const documentFile = document.getElementById("document");
const terms = document.getElementById("terms");

const strengthMeter = document.getElementById("strengthMeter");
const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("passwordStrength");
const addressCount = document.getElementById("addressCount");
const fileDropzone = document.getElementById("fileDropzone");
const filePrompt = document.getElementById("filePrompt");
const fileSelected = document.getElementById("fileSelected");
const fileNameDisplay = document.getElementById("fileNameDisplay");
const clearFileBtn = document.getElementById("clearFileBtn");
const successMessage = document.getElementById("successMessage");

const nameRegex = /^[A-Za-z]+(?:\s[A-Za-z]+)*$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const mobileRegex = /^[6-9]\d{9}$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,30}$/;

const now = new Date();
const todayIso = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
].join("-");
dob.max = todayIso;

function setError(errorId, message, fieldEl) {
    const errorEl = document.getElementById(errorId);
    errorEl.textContent = message;
    if (fieldEl) {
        const group = fieldEl.closest(".form-group");
        if (group) group.classList.add("has-error");
    }
}

function clearFieldError(errorId, fieldEl) {
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = "";
    if (fieldEl) {
        const group = fieldEl.closest(".form-group");
        if (group) group.classList.remove("has-error");
    }
}

function clearErrors() {
    document.querySelectorAll(".error").forEach(function (error) {
        error.textContent = "";
    });
    document.querySelectorAll(".form-group.has-error").forEach(function (group) {
        group.classList.remove("has-error");
    });
    successMessage.textContent = "";
}

function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

function updateFileDisplay() {
    if (documentFile.files.length > 0) {
        const file = documentFile.files[0];
        fileNameDisplay.textContent = file.name + " (" + formatFileSize(file.size) + ")";
        filePrompt.hidden = true;
        fileSelected.hidden = false;
    } else {
        fileNameDisplay.textContent = "";
        filePrompt.hidden = false;
        fileSelected.hidden = true;
    }
}

function updatePasswordStrength() {
    const value = password.value;

    if (value.length === 0) {
        strengthText.textContent = "";
        strengthMeter.hidden = true;
        strengthFill.style.width = "0%";
        return;
    }

    let strength = 0;
    if (value.length >= 8) strength++;
    if (/[a-z]/.test(value)) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/\d/.test(value)) strength++;
    if (/[@$!%*?&]/.test(value)) strength++;

    strengthMeter.hidden = false;
    strengthFill.style.width = (strength / 5) * 100 + "%";

    if (strength <= 2) {
        strengthText.textContent = "Password Strength: Weak";
        strengthText.style.color = "#dc2626";
        strengthFill.style.backgroundColor = "#dc2626";
    } else if (strength <= 4) {
        strengthText.textContent = "Password Strength: Medium";
        strengthText.style.color = "#d97706";
        strengthFill.style.backgroundColor = "#d97706";
    } else {
        strengthText.textContent = "Password Strength: Strong";
        strengthText.style.color = "#059669";
        strengthFill.style.backgroundColor = "#059669";
    }
}

password.addEventListener("input", function () {
    updatePasswordStrength();
    clearFieldError("passwordError", password);
});

address.addEventListener("input", function () {
    addressCount.textContent = address.value.length + " / 200";
    clearFieldError("addressError", address);
});

mobile.addEventListener("input", function () {
    mobile.value = mobile.value.replace(/\D/g, "").slice(0, 10);
    clearFieldError("mobileError", mobile);
});

[
    [fullName, "nameError", "input"],
    [email, "emailError", "input"],
    [dob, "dobError", "change"],
    [bloodGroup, "bloodError", "change"],
    [confirmPassword, "confirmPasswordError", "input"],
    [terms, "termsError", "change"]
].forEach(function ([el, errorId, eventName]) {
    el.addEventListener(eventName, function () {
        clearFieldError(errorId, el);
    });
});

document.querySelectorAll('input[name="gender"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
        clearFieldError("genderError", radio);
    });
});

document.querySelectorAll(".toggle-password").forEach(function (btn) {
    btn.addEventListener("click", function () {
        const target = document.getElementById(btn.dataset.target);
        const isHidden = target.type === "password";
        target.type = isHidden ? "text" : "password";
        btn.querySelector(".eye-open").hidden = isHidden;
        btn.querySelector(".eye-closed").hidden = !isHidden;
        btn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
    });
});

documentFile.addEventListener("change", function () {
    clearFieldError("fileError", documentFile);
    updateFileDisplay();
});

clearFileBtn.addEventListener("click", function () {
    documentFile.value = "";
    clearFieldError("fileError", documentFile);
    updateFileDisplay();
});

["dragenter", "dragover"].forEach(function (evt) {
    fileDropzone.addEventListener(evt, function (e) {
        e.preventDefault();
        fileDropzone.classList.add("is-dragover");
    });
});

["dragleave", "drop"].forEach(function (evt) {
    fileDropzone.addEventListener(evt, function (e) {
        e.preventDefault();
        fileDropzone.classList.remove("is-dragover");
    });
});

fileDropzone.addEventListener("drop", function (e) {
    if (e.dataTransfer && e.dataTransfer.files.length > 0) {
        documentFile.files = e.dataTransfer.files;
        clearFieldError("fileError", documentFile);
        updateFileDisplay();
    }
});

form.addEventListener("reset", function () {
    setTimeout(function () {
        clearErrors();
        updatePasswordStrength();
        updateFileDisplay();
        addressCount.textContent = "0 / 200";
    }, 0);
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();

    let isValid = true;
    let firstInvalidField = null;

    function flagInvalid(errorId, message, fieldEl) {
        setError(errorId, message, fieldEl);
        if (!firstInvalidField && fieldEl) {
            firstInvalidField = fieldEl;
        }
        isValid = false;
    }

    fullName.value = fullName.value.trim();
    email.value = email.value.trim();
    mobile.value = mobile.value.trim();
    address.value = address.value.trim();
    addressCount.textContent = address.value.length + " / 200";

    if (fullName.value === "") {
        flagInvalid("nameError", "Full name is required.", fullName);
    } else if (!nameRegex.test(fullName.value)) {
        flagInvalid("nameError", "Name should contain only letters and single spaces.", fullName);
    }

    if (email.value === "") {
        flagInvalid("emailError", "Email address is required.", email);
    } else if (!emailRegex.test(email.value)) {
        flagInvalid("emailError", "Please enter a valid email address.", email);
    }

    if (mobile.value === "") {
        flagInvalid("mobileError", "Mobile number is required.", mobile);
    } else if (!mobileRegex.test(mobile.value)) {
        flagInvalid("mobileError", "Enter a valid 10-digit Indian mobile number.", mobile);
    }

    if (dob.value === "") {
        flagInvalid("dobError", "Date of birth is required.", dob);
    } else if (dob.value > todayIso) {
        flagInvalid("dobError", "Date of birth cannot be in the future.", dob);
    }

    const selectedGender = document.querySelector('input[name="gender"]:checked');
    if (!selectedGender) {
        flagInvalid("genderError", "Please select your gender.", document.querySelector('input[name="gender"]'));
    }

    if (bloodGroup.value === "") {
        flagInvalid("bloodError", "Please select your blood group.", bloodGroup);
    }

    if (address.value === "") {
        flagInvalid("addressError", "Address is required.", address);
    } else if (address.value.length < 10) {
        flagInvalid("addressError", "Address must contain at least 10 characters.", address);
    }

    if (password.value === "") {
        flagInvalid("passwordError", "Password is required.", password);
    } else if (!passwordRegex.test(password.value)) {
        flagInvalid(
            "passwordError",
            "Password must contain 8-30 characters, including uppercase, lowercase, number and special character.",
            password
        );
    }

    if (confirmPassword.value === "") {
        flagInvalid("confirmPasswordError", "Please confirm your password.", confirmPassword);
    } else if (password.value !== confirmPassword.value) {
        flagInvalid("confirmPasswordError", "Passwords do not match.", confirmPassword);
    }

    if (documentFile.files.length > 0) {
        const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
        const selectedFile = documentFile.files[0];

        if (!allowedTypes.includes(selectedFile.type)) {
            flagInvalid("fileError", "Only JPG, PNG, and PDF files are allowed.", documentFile);
        } else if (selectedFile.size > 5 * 1024 * 1024) {
            flagInvalid("fileError", "File size must not exceed 5 MB.", documentFile);
        }
    }

    if (!terms.checked) {
        flagInvalid("termsError", "You must confirm the information before registration.", terms);
    }

    if (!isValid && firstInvalidField) {
        firstInvalidField.focus({ preventScroll: false });
        return;
    }

    if (isValid) {
        successMessage.textContent = "Patient registration completed successfully!";
        successMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
});
