# NextGen Coders

A modern, responsive website for NextGen Coders - A platform for kids to learn coding through interactive and engaging courses.

## Features

- **Responsive Design**: Works on all devices (desktop, tablet, mobile)
- **Modern UI/UX**: Clean and intuitive user interface
- **Interactive Components**: FAQ accordions, course cards, and testimonials
- **Performance Optimized**: Fast loading and smooth animations
- **Accessibility**: Built with accessibility in mind

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **CSS Framework**: Tailwind CSS
- **Icons**: [Unicons](https://iconscout.com/unicons/)
- **Fonts**: Google Fonts (Montserrat)
- **Build Tool**: Vite (recommended)

## Getting Started

### Prerequisites

- Node.js (v20 or higher)
- npm (v10 or higher) or Yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/lovine-git/NextGenCoders.git
   cd NextGenCoders
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```
   This will start the development server at `http://localhost:3000`

4. **Build for production**
   ```bash
   npm run build
   # or
   yarn build
   ```
   The production-ready files will be in the `dist` directory.

## Project Structure

```
NextGenCoders/
├── index.html          # Main HTML file
├── css/               # CSS files
│   └── style.css      # Main stylesheet
├── js/                # JavaScript files
│   └── main.js        # Main JavaScript file
├── images/            # Image assets
├── pages/             # Additional HTML pages
│   ├── about.html
│   ├── courses.html
│   └── contact.html
└── README.md          # This file
```

## Customization

### Colors
You can customize the color scheme by modifying the CSS variables in `css/style.css`:

```css
:root {
    --color-primary: #6c63ff;
    --color-success: #00bf8e;
    --color-warning: #f7c94b;
    --color-danger: #f75842;
    --color-bg: #2B2D42;
    --color-bg1: #2e3267;
    --color-bg2: #424890;
    /* ... */
}
```

### Fonts
To change the font, update the Google Fonts import in the HTML file and the `font-family` in the CSS.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Unicons](https://iconscout.com/unicons/) for the beautiful icons
- [Google Fonts](https://fonts.google.com/) for the typography
