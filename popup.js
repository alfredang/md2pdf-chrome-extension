document.addEventListener('DOMContentLoaded', () => {
  const editor = document.getElementById('editor');
  const preview = document.getElementById('preview');
  const downloadBtn = document.getElementById('download-btn');
  const filenameInput = document.getElementById('filename');

  // Configure marked for GitHub Flavored Markdown
  marked.setOptions({
    gfm: true,
    breaks: true,
    headerIds: false,
    mangle: false
  });

  // Live preview
  function updatePreview() {
    const markdown = editor.value;
    if (markdown.trim()) {
      preview.innerHTML = marked.parse(markdown);
    } else {
      preview.innerHTML = '';
    }
  }

  // Update preview on input
  editor.addEventListener('input', updatePreview);
  editor.addEventListener('paste', () => {
    setTimeout(updatePreview, 0);
  });

  // Download PDF
  downloadBtn.addEventListener('click', async () => {
    const markdown = editor.value;
    if (!markdown.trim()) {
      alert('Please enter some Markdown content first.');
      return;
    }

    // Get filename
    const filename = filenameInput.value.trim() || 'document';

    // Create a temporary container for PDF generation
    const container = document.createElement('div');
    container.className = 'markdown-body pdf-content';
    container.innerHTML = marked.parse(markdown);

    // Add PDF-specific styles
    const style = document.createElement('style');
    style.textContent = `
      .pdf-content {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
        font-size: 14px;
        line-height: 1.6;
        color: #24292e;
        padding: 40px;
        max-width: none;
      }
      .pdf-content h1, .pdf-content h2, .pdf-content h3,
      .pdf-content h4, .pdf-content h5, .pdf-content h6 {
        margin-top: 24px;
        margin-bottom: 16px;
        font-weight: 600;
        line-height: 1.25;
      }
      .pdf-content h1 {
        font-size: 2em;
        padding-bottom: 0.3em;
        border-bottom: 1px solid #eaecef;
      }
      .pdf-content h2 {
        font-size: 1.5em;
        padding-bottom: 0.3em;
        border-bottom: 1px solid #eaecef;
      }
      .pdf-content h3 { font-size: 1.25em; }
      .pdf-content h4 { font-size: 1em; }
      .pdf-content h5 { font-size: 0.875em; }
      .pdf-content h6 { font-size: 0.85em; color: #6a737d; }
      .pdf-content p { margin-bottom: 16px; }
      .pdf-content code {
        padding: 0.2em 0.4em;
        font-size: 85%;
        background-color: rgba(27, 31, 35, 0.05);
        border-radius: 6px;
        font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
      }
      .pdf-content pre {
        padding: 16px;
        overflow: auto;
        font-size: 85%;
        line-height: 1.45;
        background-color: #f6f8fa;
        border-radius: 6px;
        margin-bottom: 16px;
      }
      .pdf-content pre code {
        padding: 0;
        background-color: transparent;
      }
      .pdf-content blockquote {
        padding: 0 1em;
        color: #6a737d;
        border-left: 0.25em solid #dfe2e5;
        margin: 0 0 16px 0;
      }
      .pdf-content ul, .pdf-content ol {
        padding-left: 2em;
        margin-bottom: 16px;
      }
      .pdf-content table {
        border-collapse: collapse;
        margin-bottom: 16px;
        width: 100%;
      }
      .pdf-content th, .pdf-content td {
        padding: 6px 13px;
        border: 1px solid #dfe2e5;
      }
      .pdf-content th {
        font-weight: 600;
        background-color: #f6f8fa;
      }
      .pdf-content tr:nth-child(2n) {
        background-color: #f6f8fa;
      }
      .pdf-content hr {
        height: 0.25em;
        padding: 0;
        margin: 24px 0;
        background-color: #e1e4e8;
        border: 0;
      }
      .pdf-content a {
        color: #0366d6;
        text-decoration: none;
      }
    `;

    container.prepend(style);
    document.body.appendChild(container);

    // PDF options
    const opt = {
      margin: [10, 10, 10, 10],
      filename: `${filename}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        letterRendering: true
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait'
      }
    };

    // Change button state
    const originalText = downloadBtn.textContent;
    downloadBtn.textContent = 'Generating...';
    downloadBtn.disabled = true;

    try {
      await html2pdf().set(opt).from(container).save();
    } catch (error) {
      console.error('PDF generation failed:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      // Cleanup
      document.body.removeChild(container);
      downloadBtn.textContent = originalText;
      downloadBtn.disabled = false;
    }
  });

  // Initial focus on editor
  editor.focus();
});
