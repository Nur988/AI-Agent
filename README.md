# Flashcard App - Login Screen

A modern, beautiful login screen built with React and Vite.

## Features

- ✨ Modern, clean UI design
- 📱 Fully responsive
- ✅ Form validation
- 🎨 Smooth animations and transitions
- 🔒 Password visibility toggle ready
- 💾 Remember me functionality

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
flashcardapp/
├── src/
│   ├── components/
│   │   ├── Login.jsx      # Login component
│   │   └── Login.css      # Login styles
│   ├── App.jsx            # Main app component
│   ├── App.css            # App styles
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── vite.config.js         # Vite configuration
└── package.json           # Dependencies
```

## Customization

You can easily customize the login screen by modifying:
- Colors: Update the gradient colors in `Login.css`
- Validation: Modify the validation logic in `Login.jsx`
- Styling: Adjust the CSS in `Login.css`

## License

MIT