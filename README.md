# MD to PDF Chrome Extension

A Chrome extension that converts Markdown to beautifully styled PDF documents with live preview.

## Features

- **Live Preview** - See rendered Markdown in real-time as you type
- **GitHub-style Styling** - Clean, familiar GitHub Flavored Markdown rendering
- **Split-pane UI** - Editor and preview side-by-side
- **Custom Filename** - Name your PDF before downloading
- **GFM Support** - Tables, task lists, code blocks, blockquotes, and more
- **A4 PDF Output** - Professional formatting with proper margins

## Installation

### From Source (Developer Mode)

1. **Clone the repository**
   ```bash
   git clone https://github.com/alfredang/md2pdf-chrome-extension.git
   ```

2. **Open Chrome Extensions page**
   - Navigate to `chrome://extensions/` in your browser
   - Or go to Menu → More Tools → Extensions

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

4. **Load the extension**
   - Click "Load unpacked"
   - Select the cloned `md2pdf-chrome-extension` folder

5. **Pin the extension** (optional)
   - Click the puzzle icon in Chrome toolbar
   - Pin "MD to PDF" for easy access

## Usage

1. Click the **MD to PDF** extension icon in your Chrome toolbar
2. Paste or type your Markdown in the left editor pane
3. See the live preview on the right
4. Enter a filename (optional, defaults to "document")
5. Click **Download PDF**

## Supported Markdown Features

- Headings (h1-h6)
- Bold, italic, strikethrough
- Ordered and unordered lists
- Task lists (checkboxes)
- Code blocks with syntax highlighting
- Inline code
- Tables
- Blockquotes
- Horizontal rules
- Links and images

## Tech Stack

- **Manifest V3** - Latest Chrome extension format
- **marked.js** - Fast Markdown parser
- **html2pdf.js** - Client-side PDF generation

## License

MIT
