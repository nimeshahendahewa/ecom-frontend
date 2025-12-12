# ecom-frontend

React frontend for a simple e-commerce application. Provides product listing, product detail pages, cart/checkout flow, and basic admin views. This repository contains the client-side code — a separate backend serves the API endpoints.

**Key technologies:** React, React Router, Tailwind CSS, Axios

**Quick Start**
- **Prerequisites:** Node.js and npm (or yarn)
- **Install dependencies:**

	npm install

- **Run (development):**

	npm start

- **Build (production):**

	npm run build

- **Run tests:**

	npm test

**Configuration**
- The frontend calls a backend API. By default the base URL is set in `src/services/api.js` as `http://localhost:8080/api`.
- To point the app to a different backend, update `API_BASE_URL` inside `src/services/api.js` or modify the file to read from an environment variable (recommended for production).

**Project Structure (summary)**
- **public/**: static assets and `index.html`.
- **src/**: application source
	- **App.jsx, index.js**: application entry and routing.
	- **components/**: reusable UI components (`Navbar`, `Footer`, `ProductCard`, `ProductGrid`, `Sidebar`, `QuantitySelector`).
	- **pages/**: route pages (`Home`, `ProductDetail`, `Cart`, `Checkout`, `Login`, `AdminDashboard`).
	- **context/**: `AuthContext.js` for authentication state.
	- **services/**: `api.js` contains Axios calls to the backend API.

**Notable scripts**
- `start` — runs the development server (react-scripts).
- `build` — creates production build.
- `test` — runs the test runner.

**Notes & Recommendations**
- The project currently hardcodes the API URL in `src/services/api.js`. For flexibility, update it to use an environment variable such as `REACT_APP_API_BASE_URL` and fall back to the current default.
- Tailwind is included as a dev dependency. If you plan to extend styling, check `tailwind.config.js` and `postcss` setup.
- The app uses `axios` for HTTP requests. Add interceptors for auth tokens if you implement JWT-based auth in the backend.

This frontend is designed to work with the backend. Backend source and instructions are in the repository:

https://github.com/nimeshahendahewa/ecom-backend.git