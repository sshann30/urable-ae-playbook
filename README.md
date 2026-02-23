
# Urable AE Playbook

A modern Angular onboarding and reference app for Account Executives at Urable.

## Features
- Modular Angular architecture with standalone components
- Responsive, accessible, and mobile-friendly UI
- Material Icons and custom dark/light theme toggle
- Animated page transitions
- Persistent onboarding checklists
- PWA support for offline and installable use

## Getting Started

1. **Install dependencies:**
	```sh
	npm install
	```
2. **Run the app locally:**
	```sh
	npm start
	```
3. **Run tests:**
	```sh
	npm test
	```

## Project Structure
- `src/app/layout/` — Header, Sidebar, Main layout components
- `src/app/pages/` — Feature pages (welcome, onboarding, training, etc.)
- `src/app/shared/` — Shared modules and future shared components
- `src/styles.css` — Global and theme styles

## PWA
- The app is installable and works offline after first load.
- To build for production PWA:
	```sh
	npm run build
	```

## Contributing
- Fork and PRs welcome!
- Please keep code modular and accessible.

## License
MIT
