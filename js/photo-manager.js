/**
 * Dynamic Photo Slot & Customizer
 * Allows Arnav to drag & drop or upload personal photos in the browser,
 * stores it in localStorage for instant preview, with fallback to default stylized avatar.
 */

class PhotoManager {
  constructor() {
    this.storageKey = 'arnav_custom_profile_photo';
    this.defaultAvatar = 'assets/images/profile-avatar.svg';
    this.imgElements = document.querySelectorAll('.profile-photo-img');
    this.uploadInput = document.getElementById('photo-upload-input');
    this.modal = document.getElementById('photo-modal');
    this.dropZone = document.getElementById('photo-drop-zone');
    this.resetBtn = document.getElementById('reset-photo-btn');
    this.openModalBtn = document.getElementById('customize-photo-btn');
    this.closeModalBtn = document.getElementById('close-photo-modal');

    this.init();
  }

  init() {
    this.loadSavedPhoto();
    this.bindEvents();
  }

  loadSavedPhoto() {
    const saved = localStorage.getItem(this.storageKey);
    const photoToDisplay = saved || this.defaultAvatar;
    this.updateImageDisplay(photoToDisplay);
  }

  updateImageDisplay(src) {
    this.imgElements.forEach(img => {
      img.src = src;
      img.onerror = () => {
        img.src = this.defaultAvatar;
      };
    });
  }

  bindEvents() {
    if (this.openModalBtn && this.modal) {
      this.openModalBtn.addEventListener('click', () => {
        this.modal.classList.add('active');
      });
    }

    if (this.closeModalBtn && this.modal) {
      this.closeModalBtn.addEventListener('click', () => {
        this.modal.classList.remove('active');
      });
    }

    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) {
          this.modal.classList.remove('active');
        }
      });
    }

    if (this.uploadInput) {
      this.uploadInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) this.processFile(file);
      });
    }

    if (this.dropZone) {
      ['dragenter', 'dragover'].forEach(eventName => {
        this.dropZone.addEventListener(eventName, (e) => {
          e.preventDefault();
          this.dropZone.classList.add('drag-active');
        });
      });

      ['dragleave', 'drop'].forEach(eventName => {
        this.dropZone.addEventListener(eventName, (e) => {
          e.preventDefault();
          this.dropZone.classList.remove('drag-active');
        });
      });

      this.dropZone.addEventListener('drop', (e) => {
        const file = e.dataTransfer.files[0];
        if (file) this.processFile(file);
      });
    }

    if (this.resetBtn) {
      this.resetBtn.addEventListener('click', () => {
        localStorage.removeItem(this.storageKey);
        this.updateImageDisplay(this.defaultAvatar);
        this.showToast('Profile photo reset to default avatar.');
        if (this.modal) this.modal.classList.remove('active');
      });
    }
  }

  processFile(file) {
    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file (PNG, JPG, JPEG, WEBP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Image size exceeds 5MB. Please choose a smaller image.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      try {
        localStorage.setItem(this.storageKey, dataUrl);
      } catch (err) {
        console.warn('Storage limit reached, displaying in session memory only', err);
      }
      this.updateImageDisplay(dataUrl);
      this.showToast('Profile photo updated successfully!');
      if (this.modal) this.modal.classList.remove('active');
    };
    reader.readAsDataURL(file);
  }

  showToast(message) {
    const toast = document.getElementById('global-toast');
    if (toast) {
      toast.textContent = message;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3500);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.photoManager = new PhotoManager();
});
