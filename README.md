# Esubalew Full-Stack Portfolio

A responsive personal portfolio with an Express backend, a working contact form, JSON message storage, a basic protected admin API, and Google Maps directions.

## 1. Requirements
- Node.js LTS (Node 20 or newer recommended)
- VS Code

## 2. Open the project
Extract the ZIP file, then open the `esubalew-portfolio` folder in VS Code.

In VS Code, choose **Terminal → New Terminal**.

## 3. Install packages
```bash
npm install
```

## 4. Configure your location and admin password
Copy `.env.example` to a new file named `.env`.

On Linux / Omarchy, you can run:
```bash
cp .env.example .env
code .env
```

Edit these values:
```env
PORT=3000
MAP_DESTINATION=Your public location, City, Country
ADMIN_PASSWORD=make-this-a-long-private-password
```

For example, use your university, office, or another public meeting location. Do not publish your home address unless you intentionally want it public.

## 5. Start the website
```bash
npm run dev
```
Open **http://localhost:3000** in your browser.

## 6. View contact messages
The contact form saves messages in `data/messages.json`.

The protected admin API is:
```text
GET http://localhost:3000/api/admin/messages
```
Send your password in the `x-admin-password` request header. For example, with curl:
```bash
curl -H "x-admin-password: YOUR_PASSWORD" http://localhost:3000/api/admin/messages
```

Delete a message:
```bash
curl -X DELETE -H "x-admin-password: YOUR_PASSWORD" http://localhost:3000/api/admin/messages/MESSAGE_ID
```

This is a starter admin API, not a complete production admin dashboard. Before deploying publicly, use a proper authentication system, a database, HTTPS, backups, and secure hosting.

## 7. Personalize your portfolio
- Edit your name, introduction, skills, and project details in `public/index.html`.
- Change the design in `public/style.css`.
- Add your real project and GitHub links.
- Add your CV to `public/` and link it from the page if desired.
- Set your public map destination in `.env`.

## Project structure
```text
esubalew-portfolio/
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── data/
│   └── messages.json
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```
