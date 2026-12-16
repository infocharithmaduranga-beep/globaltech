/* ==========================================================================
   Global Tech Security Solutions - Projects Gallery & Photo Uploader
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const projectsGrid = document.getElementById('projectsGrid');
  const emptyState = document.getElementById('emptyProjectsState');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const clearCustomBtn = document.getElementById('clearCustomBtn');
  const exportBtn = document.getElementById('exportProjectsBtn');

  // Upload Modal Elements
  const uploadModal = document.getElementById('uploadModal');
  const openUploadBtn = document.getElementById('openUploadModalBtn');
  const closeUploadBtn = document.getElementById('closeUploadModalBtn');
  const cancelUploadBtn = document.getElementById('cancelUploadBtn');
  const addProjectForm = document.getElementById('addProjectForm');
  const dropZone = document.getElementById('dropZone');
  const photoInput = document.getElementById('projectPhotoInput');
  const photoPreview = document.getElementById('photoPreview');
  const dropZonePrompt = document.getElementById('dropZonePrompt');
  const dateInput = document.getElementById('projDate');

  // Lightbox Elements
  const lightboxModal = document.getElementById('lightboxModal');
  const closeLightboxBtn = document.getElementById('closeLightboxBtn');

  const CATEGORY_LABELS = {
    cctv: 'CCTV Camera Systems',
    solar: 'Off-Grid Solar Systems',
    desktop: 'Desktop Repair',
    software: 'Software Installing'
  };

  let activeFilter = 'all';
  let uploadedImageDataUrl = '';

  // Read optional ?filter= from URL
  const urlParams = new URLSearchParams(window.location.search);
  const initialFilter = urlParams.get('filter');
  if (initialFilter && ['all', 'cctv', 'solar', 'desktop', 'software'].includes(initialFilter)) {
    activeFilter = initialFilter;
    filterButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filter === activeFilter);
    });
  }

  // Default current month for new uploads
  if (dateInput) {
    const now = new Date();
    dateInput.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }

  function getCustomProjects() {
    try {
      const raw = localStorage.getItem(window.GTSS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCustomProjects(list) {
    localStorage.setItem(window.GTSS_STORAGE_KEY, JSON.stringify(list));
  }

  function renderProjects() {
    const allProjects = window.getAllProjects();
    const customProjects = getCustomProjects();

    if (clearCustomBtn) {
      clearCustomBtn.style.display = customProjects.length > 0 ? 'inline-flex' : 'none';
    }

    const filtered =
      activeFilter === 'all'
        ? allProjects
        : allProjects.filter((item) => item.category === activeFilter);

    if (!filtered.length) {
      projectsGrid.innerHTML = '';
      emptyState.style.display = 'block';
      return;
    }

    emptyState.style.display = 'none';
    projectsGrid.innerHTML = filtered
      .map(
        (proj) => `
        <article class="card project-card">
          <div class="project-thumb" data-project-id="${window.escapeHtml(proj.id)}">
            <img src="${window.escapeHtml(proj.image)}" alt="${window.escapeHtml(proj.title)}" loading="lazy" />
            <span class="service-tag ${proj.category === 'solar' ? 'amber' : ''}">${window.escapeHtml(proj.categoryLabel)}</span>
            ${proj.isCustom ? '<span class="project-badge-custom">Added Photo</span>' : ''}
            <span class="project-zoom-hint" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </span>
          </div>
          <div class="card-body" style="display:flex;flex-direction:column;flex:1;">
            <h3 class="card-title">${window.escapeHtml(proj.title)}</h3>
            <p class="card-text">${window.escapeHtml(proj.description || 'Completed professional installation and verification.')}</p>
            <div class="project-meta">
              <span>${window.escapeHtml(proj.location || 'Site Installation')} &bull; ${window.escapeHtml(proj.date || '')}</span>
              ${
                proj.isCustom
                  ? `<button class="project-delete-btn" data-delete-id="${window.escapeHtml(proj.id)}">Remove</button>`
                  : ''
              }
            </div>
          </div>
        </article>
      `
      )
      .join('');
  }

  // Filter tabs
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects();
    });
  });

  // Card click (Lightbox & Delete)
  projectsGrid.addEventListener('click', (e) => {
    const deleteBtn = e.target.closest('[data-delete-id]');
    if (deleteBtn) {
      const idToDelete = deleteBtn.dataset.deleteId;
      const updated = getCustomProjects().filter((p) => p.id !== idToDelete);
      saveCustomProjects(updated);
      renderProjects();
      window.showToast('Project photo removed from gallery.');
      return;
    }

    const thumb = e.target.closest('[data-project-id]');
    if (thumb) {
      const proj = window.getAllProjects().find((p) => p.id === thumb.dataset.projectId);
      if (proj) openLightbox(proj);
    }
  });

  // Lightbox Modal
  function openLightbox(proj) {
    document.getElementById('lightboxBadge').textContent = proj.categoryLabel;
    document.getElementById('lightboxTitle').textContent = proj.title;
    const imgEl = document.getElementById('lightboxImage');
    imgEl.src = proj.image;
    imgEl.alt = proj.title;
    document.getElementById('lightboxDesc').textContent = proj.description || '';
    document.getElementById('lightboxLocation').textContent = proj.location || 'Global Tech Security Solutions';
    document.getElementById('lightboxDate').textContent = proj.date ? `Completed: ${proj.date}` : '';
    lightboxModal.classList.add('open');
    lightboxModal.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
  }

  closeLightboxBtn.addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // Upload Modal Controls
  function openUploadModal() {
    uploadModal.classList.add('open');
    uploadModal.setAttribute('aria-hidden', 'false');
  }

  function closeUploadModal() {
    uploadModal.classList.remove('open');
    uploadModal.setAttribute('aria-hidden', 'true');
    resetUploadForm();
  }

  function resetUploadForm() {
    addProjectForm.reset();
    uploadedImageDataUrl = '';
    photoPreview.style.display = 'none';
    photoPreview.src = '';
    dropZonePrompt.style.display = 'block';
    if (dateInput) {
      const now = new Date();
      dateInput.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    }
  }

  openUploadBtn.addEventListener('click', openUploadModal);
  closeUploadBtn.addEventListener('click', closeUploadModal);
  cancelUploadBtn.addEventListener('click', closeUploadModal);
  uploadModal.addEventListener('click', (e) => {
    if (e.target === uploadModal) closeUploadModal();
  });

  // Image File Handling + Automatic Compression
  function processImageFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      window.showToast('Please select a valid image file (JPG, PNG, WEBP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const rawDataUrl = event.target.result;

      // Keep SVG directly without rasterizing
      if (file.type === 'image/svg+xml') {
        setPreview(rawDataUrl);
        return;
      }

      const img = new Image();
      img.onload = () => {
        const maxWidth = 1200;
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.82);
        setPreview(compressedDataUrl);
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  }

  function setPreview(dataUrl) {
    uploadedImageDataUrl = dataUrl;
    photoPreview.src = dataUrl;
    photoPreview.style.display = 'block';
    dropZonePrompt.style.display = 'none';
  }

  dropZone.addEventListener('click', () => photoInput.click());
  photoInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      processImageFile(e.target.files[0]);
    }
  });

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
  });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processImageFile(e.dataTransfer.files[0]);
    }
  });

  // Save Project Submission
  addProjectForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!uploadedImageDataUrl) {
      window.showToast('Please select or drop a project photo first.');
      return;
    }

    const title = document.getElementById('projTitle').value.trim();
    const category = document.getElementById('projCategory').value;
    const location = document.getElementById('projLocation').value.trim() || 'Client Site';
    const date = dateInput.value || '2026';
    const description = document.getElementById('projDesc').value.trim();

    if (!title) {
      window.showToast('Please enter a project title.');
      return;
    }

    const newProject = {
      id: `custom-${Date.now()}`,
      title,
      category,
      categoryLabel: CATEGORY_LABELS[category] || 'Completed Project',
      location,
      date,
      description,
      image: uploadedImageDataUrl,
      isCustom: true
    };

    try {
      const existing = getCustomProjects();
      existing.unshift(newProject);
      saveCustomProjects(existing);
      closeUploadModal();
      activeFilter = 'all';
      filterButtons.forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
      renderProjects();
      window.showToast('Project photo added to your gallery!');
    } catch (err) {
      console.error(err);
      window.showToast('Storage full! Try removing older photos or exporting backup.');
    }
  });

  // Clear Added Photos
  if (clearCustomBtn) {
    clearCustomBtn.addEventListener('click', () => {
      if (confirm('Remove all custom photos you added in this browser?')) {
        localStorage.removeItem(window.GTSS_STORAGE_KEY);
        renderProjects();
        window.showToast('Added project photos cleared.');
      }
    });
  }

  // Export Backup JSON
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const allData = getCustomProjects();
      if (!allData.length) {
        window.showToast('Add at least one custom project photo first to export.');
        return;
      }
      const blob = new Blob([JSON.stringify(allData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'gtss-added-projects.json';
      a.click();
      URL.revokeObjectURL(url);
      window.showToast('Downloaded gtss-added-projects.json backup.');
    });
  }

  // Escape key closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeUploadModal();
      closeLightbox();
    }
  });

  renderProjects();
});
