document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('projectForm');
  const status = document.getElementById('status');
  const fileInput = document.getElementById('files');

  // Handle form submission
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearStatus();

    const country = document.getElementById('country').value.trim();
    const university = document.getElementById('university').value.trim();
    const participants = document.getElementById('participants').value.trim();
    const title = document.getElementById('title').value.trim();
    const description = document.getElementById('description').value.trim();
    const files = fileInput.files;

    // Validation
    if (!country || !university || !participants || !title || !description) {
      showStatus('Please complete all required fields.', 'error');
      return;
    }

    if (isNaN(participants) || participants < 1) {
      showStatus('Please enter a valid number of participants.', 'error');
      return;
    }

    // Build FormData
    const formData = new FormData();
    formData.append('country', country);
    formData.append('university', university);
    formData.append('participants', participants);
    formData.append('title', title);
    formData.append('description', description);
    for (let i = 0; i < files.length; i++) {
      formData.append('files', files[i]);
    }

    // Show loading state
    showStatus('Submitting your project...', 'loading');
    document.querySelectorAll('.btn-primary').forEach(btn => btn.disabled = true);

    // Simulate upload with delay
    setTimeout(() => {
      showStatus(`✓ Thank you! Your project "${title}" has been successfully submitted. Our team will review it shortly.`, 'success');
      document.querySelectorAll('.btn-primary').forEach(btn => btn.disabled = false);
      form.reset();
      fileInput.value = '';
    }, 1500);

    /* Uncomment below to send to a real server endpoint:
    try {
      const response = await fetch('/upload', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) throw new Error('Upload failed');
      const data = await response.json();

      showStatus('✓ Project submitted successfully!', 'success');
      form.reset();
      fileInput.value = '';
    } catch (err) {
      showStatus('✗ Upload failed. Please try again.', 'error');
    } finally {
      document.querySelectorAll('.btn-primary').forEach(btn => btn.disabled = false);
    }
    */
  });

  // File input drag & drop
  const fileLabel = document.querySelector('.file-label');
  if (fileLabel) {
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
      fileLabel.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
      e.preventDefault();
      e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
      fileLabel.addEventListener(eventName, () => {
        fileLabel.style.borderColor = 'var(--secondary)';
        fileLabel.style.background = 'linear-gradient(135deg, rgba(56, 139, 253, 0.08) 0%, rgba(56, 139, 253, 0.08) 100%)';
      }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
      fileLabel.addEventListener(eventName, () => {
        fileLabel.style.borderColor = 'var(--primary)';
        fileLabel.style.background = 'linear-gradient(135deg, rgba(31, 111, 235, 0.02) 0%, rgba(56, 139, 253, 0.02) 100%)';
      }, false);
    });

    fileLabel.addEventListener('drop', (e) => {
      const dt = e.dataTransfer;
      const files = dt.files;
      fileInput.files = files;
    }, false);
  }

  // Helper functions
  function showStatus(message, type) {
    status.textContent = message;
    status.className = 'status-message show ' + type;
    status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function clearStatus() {
    status.textContent = '';
    status.className = 'status-message';
  }
});

