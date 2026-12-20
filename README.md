# Thal Tools

_A collection of free, browser-based tools._

Thal Tools is a collection of lightweight, privacy-conscious web tools built to make everyday tasks easier. It provides useful utilities for working with images, documents, text, and data, directly in the browser.

The project is independently maintained and built with simplicity, accessibility, and user privacy in mind. Tools are designed to work locally in the browser wherever possible, without requiring accounts or unnecessary services.

## Features

### Image Tools

- Image Compressor
- Image Converter
- Image Metadata Cleaner

### File Tools

- Document Compressor

### Developer Tools

- CSS Optimizer
- HTML to Markdown Converter
- JSON Formatter
- XML Formatter
- Spellchecker

### Creative Tools

- Meme Generator

## Technology

- [Hugo](https://gohugo.io/) — static site generator
- HTML, CSS, and JavaScript
- Independent Hugo theme: `thal-tools-inspired`
- Browser-based processing and open-source libraries

## Local Development

### Requirements

- Hugo Extended
- Git

### Run locally

Clone the repository and enter the project directory:

```bash
git clone https://github.com/habitant5830/Thal-Tools-Hugo.git
cd Thal-Tools-Hugo
```

Start the local development server:

```bash
hugo server
```

Open the local address displayed by Hugo in your browser.

### Build

Generate the production site:

```bash
hugo --cleanDestinationDir
```

The generated website is written to the `public/` directory.

## Project Structure

```text
.
├── archetypes/
├── content/
│   ├── tools/
│   ├── about.md
│   └── privacy.md
├── static/
│   ├── dictionaries/
│   ├── images/
│   └── js/
├── themes/
│   └── thal-tools-inspired/
│       ├── assets/
│       └── layouts/
├── hugo.toml
├── LICENSE
└── README.md
```

- `content/` contains the website pages and tool content.
- `static/` contains browser assets, images, dictionaries, and JavaScript libraries.
- `themes/thal-tools-inspired/` contains the custom Hugo theme, layouts, stylesheets, and reusable theme assets.
- `hugo.toml` contains the Hugo site configuration.

## Deployment

The site is built with Hugo and can be deployed to any hosting provider that supports static websites.

For Cloudflare Pages, use:

| Setting                | Value    |
| ---------------------- | -------- |
| Framework preset       | Hugo     |
| Build command          | `hugo`   |
| Build output directory | `public` |

## Privacy

Thal Tools aims to process user-provided files locally in the browser wherever possible. Refer to the website's Privacy Policy for further information.

## License

Thal Tools is distributed under the [MIT License](LICENSE).

Third-party libraries and dependencies retain their respective licenses. See their accompanying license and notice files for details.
