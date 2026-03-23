# Novastra Digital Pvt Ltd Website

Professional company website for Novastra Digital Private Limited with a responsive frontend and a Node.js contact form backend.

Code developed by Saumya Chaurasia.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=111)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)
![License](https://img.shields.io/badge/License-Proprietary-8A2BE2)

## Overview

This project includes:

- A modern landing page with service cards, team, FAQ, and contact sections
- Responsive UI for desktop, tablet, and mobile
- Contact form submission API with file persistence (JSON + CSV)
- Optional email notifications through SMTP

## Project Structure

```text
NOVASTRA DIGITAL PVT LTD/
|-- frontend/
|   |-- index.html
|   |-- style.css
|   `-- script.js
|-- backend/
|   |-- server.js
|   |-- package.json
|   |-- .env
|   |-- routes/
|   |   `-- contact.js
|   |-- controllers/
|   |   `-- contactController.js
|   |-- data/
|   |   |-- contacts.json
|   |   `-- contacts.csv
|   `-- models/
|-- LICENSE
`-- README.md
```

## Features

- Clean one-page layout with smooth section navigation
- Service and contact sections with improved visual formatting
- FAQ accordion interactions
- Animated statistics counters
- Contact form validation and backend submission endpoint
- Automatic contact data storage in JSON and CSV

## Tech Stack

### Frontend

- HTML5
- CSS3 (custom variables + responsive layout)
- Vanilla JavaScript
- Font Awesome
- Google Fonts

### Backend

- Node.js
- Express.js
- CORS
- Nodemailer
- dotenv

## Quick Start

### 1. Clone and open project

```bash
git clone <your-repo-url>
cd "FLUXORARE PVT LTD"
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Edit backend/.env and set your values:

```env
PORT=5000
NODE_ENV=development

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=noreply@novastra.in
EMAIL_TO=info@novastra.in,hr@novastra.in
```

### 4. Run the app

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Open: http://localhost:5000

## API

### POST /api/contact/submit

Submit contact form data.

Request body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "message": "I want to discuss a web project."
}
```

Success response:

```json
{
  "success": true,
  "message": "Thank you for contacting us! We will get back to you soon."
}
```

## Customization Notes

- Main website UI: frontend/index.html
- Main website styles: frontend/style.css
- Frontend interactions: frontend/script.js
- To show ad placeholders, remove class ad-disabled from ad sections in frontend/index.html

## Contact

- Email: info@novastra.in
- HR: hr@novastra.in
- Phone: +91 9305452678
- LinkedIn: https://www.linkedin.com/company/novastra-digital/

## License

This project is proprietary.

Copyright (c) 2026 Saumya Chaurasia
All rights reserved.

See LICENSE for full terms.
