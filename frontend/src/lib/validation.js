const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M}'’.\- ]*$/u;

export function validateName(value) {
  const name = value.trim();

  if (!name) return "Please enter your full name.";
  if (name.length < 2) return "Your name should be at least 2 characters.";
  if (name.length > 80) return "Your name should be 80 characters or fewer.";
  if (!NAME_PATTERN.test(name)) {
    return "Please use letters, spaces, hyphens, or apostrophes only.";
  }

  return "";
}

export function validateEmail(value) {
  const email = value.trim();

  if (!email) return "Please enter your email address.";
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return "Enter a valid email address, like you@example.com.";
  }

  return "";
}

export function validatePassword(value, { requireStrong = false } = {}) {
  if (!value) return "Please enter your password.";
  if (value.length < 8) return "Your password must be at least 8 characters.";

  if (requireStrong) {
    if (!/[A-Za-z]/.test(value)) {
      return "Include at least one letter in your password.";
    }
    if (!/\d/.test(value)) {
      return "Include at least one number in your password.";
    }
  }

  return "";
}

export function getPasswordStrength(password) {
  if (!password) return { score: 0, label: "" };

  let points = 0;
  if (password.length >= 8) points += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) points += 1;
  if (/\d/.test(password)) points += 1;
  if (/[^A-Za-z0-9]/.test(password) || password.length >= 12) points += 1;

  const score = Math.min(4, Math.max(1, points));
  const labels = ["", "Weak", "Fair", "Good", "Strong"];

  return { score, label: labels[score] };
}

export function getPasswordHint(password) {
  if (!password) {
    return "Use at least 8 characters, including a letter and a number.";
  }

  const remaining = 8 - password.length;
  if (remaining > 0) {
    return `Add ${remaining} more character${remaining === 1 ? "" : "s"} to reach 8.`;
  }
  if (!/[A-Za-z]/.test(password)) return "Add at least one letter.";
  if (!/\d/.test(password)) return "Add at least one number.";
  if (!/[^A-Za-z0-9]/.test(password)) {
    return "Meets the basics — add a symbol for extra strength.";
  }

  return "Strong password — your account will be well protected.";
}
