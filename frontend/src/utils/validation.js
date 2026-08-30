export function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

export function isValidPassword(password) {
  return typeof password === 'string' && password.length >= 6;
}

export function validateRequired(value) {
  return value !== undefined && value !== null && String(value).trim().length > 0;
}

export function validateAge(age) {
  const num = Number(age);
  return !isNaN(num) && num >= 10 && num <= 100;
}

export function validateSkillsCount(skills, min = 2) {
  return Array.isArray(skills) && skills.length >= min;
}

export function validateGoal(goal, minLength = 20) {
  return typeof goal === 'string' && goal.trim().length >= minLength;
}
