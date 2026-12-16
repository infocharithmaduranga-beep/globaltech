/* ==========================================================================
   Global Tech Security Solutions - Contact Form Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const serviceSelect = document.getElementById('serviceType');
  const whatsappBtn = document.getElementById('whatsappQuoteBtn');
  const successBox = document.getElementById('contactSuccessBox');
  const summaryText = document.getElementById('contactSummaryText');

  if (!form) return;

  // Pre-select service if passed via URL query string
  const params = new URLSearchParams(window.location.search);
  const preselectedService = params.get('service');
  if (preselectedService && serviceSelect) {
    const matched = Array.from(serviceSelect.options).find(
      (opt) => opt.value.toLowerCase() === preselectedService.toLowerCase()
    );
    if (matched) serviceSelect.value = matched.value;
  }

  function gatherFormData() {
    return {
      name: document.getElementById('clientName').value.trim(),
      phone: document.getElementById('clientPhone').value.trim(),
      email: document.getElementById('clientEmail').value.trim(),
      service: serviceSelect.value,
      location: document.getElementById('clientLocation').value.trim(),
      message: document.getElementById('clientMessage').value.trim()
    };
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = gatherFormData();
    if (!data.name || !data.phone || !data.message) {
      window.showToast('Please fill in all required fields.');
      return;
    }

    // Store recent inquiry locally for convenience
    try {
      const inquiries = JSON.parse(localStorage.getItem('gtss_inquiries_v1') || '[]');
      inquiries.unshift({ ...data, submittedAt: new Date().toISOString() });
      localStorage.setItem('gtss_inquiries_v1', JSON.stringify(inquiries.slice(0, 20)));
    } catch {
      // Ignore storage failures
    }

    successBox.style.display = 'block';
    summaryText.textContent = `Thank you, ${data.name}! Your request for "${data.service}" has been prepared. Our technician will contact ${data.phone} shortly.`;
    window.showToast('Service request submitted successfully!');
    form.reset();
  });

  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      const data = gatherFormData();
      if (!data.name || !data.message) {
        window.showToast('Please enter your name and project details first.');
        return;
      }
      const text = [
        'Hello Global Tech Security Solutions,',
        `Name: ${data.name}`,
        `Phone: ${data.phone || 'N/A'}`,
        `Service: ${data.service}`,
        `Area: ${data.location || 'N/A'}`,
        `Details: ${data.message}`
      ].join('\n');

      // Replace 94770000000 with your real business WhatsApp number
      const waUrl = `https://wa.me/94770000000?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }
});
