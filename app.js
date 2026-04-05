/**
 * User profile update feature.
 *
 * Loads any previously saved profile from localStorage and persists
 * changes when the form is submitted.
 */

const STORAGE_KEY = 'userProfile';

const form = document.getElementById('profile-form');
const successMsg = document.getElementById('success');

/** Load a saved profile from localStorage into the form fields. */
function loadProfile() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;
  try {
    const profile = JSON.parse(saved);
    document.getElementById('name').value = profile.name || '';
    document.getElementById('email').value = profile.email || '';
    document.getElementById('username').value = profile.username || '';
    document.getElementById('bio').value = profile.bio || '';
  } catch (err) {
    console.warn('Could not parse saved profile:', err);
  }
}

/** Collect form values and save them to localStorage. */
function saveProfile(event) {
  event.preventDefault();

  const profile = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    username: document.getElementById('username').value.trim(),
    bio: document.getElementById('bio').value.trim(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));

  successMsg.classList.remove('hidden');
  setTimeout(() => successMsg.classList.add('hidden'), 3000);
}

form.addEventListener('submit', saveProfile);
loadProfile();
