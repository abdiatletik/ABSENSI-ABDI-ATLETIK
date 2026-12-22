// Konfigurasi - Ganti dengan deployment ID Apps Script Anda
const API_URL = 'https://script.google.com/macros/s/APPS_SCRIPT_DEPLOYMENT_ID/exec';
const ADMIN_PASSWORD = 'admin123';

// Fungsi helper untuk cek admin
function isAdminLoggedIn() {
  return sessionStorage.getItem('admin_token') === 'true';
}

function requireAdmin() {
  if (!isAdminLoggedIn()) {
    window.location.href = 'index.html';
  }
}

function logoutAdmin() {
  sessionStorage.removeItem('admin_token');
  window.location.href = 'index.html';
}