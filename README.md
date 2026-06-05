# Campus Connect - College Club Membership Registration Portal

A modern, responsive, and aesthetically pleasing web application designed for students to easily register for various college clubs and view their membership tickets. Built with a Node.js/Express backend and dynamic EJS template rendering.

---

## 🚀 Features

- **Responsive Glassmorphism UI**: Beautifully crafted visual design using modern CSS, hover micro-interactions, responsive grids, and elegant inputs.
- **Client & Server-side Validation**: Robust verification of inputs (Full Name, Email, Department, Year, Club) to ensure data consistency.
- **Dynamic EJS Templates**: Renders interactive registration forms and displays real-time input correction on error, and confirmation details upon success.
- **Membership Ticket Summary**: A clean ticket-style success card showcasing student's registered membership details.
- **Structured Tech Stack**: Minimal configuration with vanilla CSS styling and native Node.js/Express.

---

## 🛠️ Tech Stack

- **Runtime Environment**: [Node.js](https://nodejs.org/)
- **Backend Framework**: [Express.js](https://expressjs.com/)
- **Templating Engine**: [EJS (Embedded JavaScript)](https://ejs.co/)
- **Styling**: Vanilla CSS3

---

## 📁 Project Structure

```text
club-membership/
├── public/
│   └── style.css            # Custom CSS styling (themes, layout, animations)
├── views/
│   ├── index.ejs            # Main membership registration form view
│   └── success.ejs          # Success confirmation page and ticket summary
├── node_modules/            # Node package dependencies
├── package.json             # Project metadata and script configurations
├── package-lock.json        # Lock file for package dependencies
└── server.js                # Express server setup, middleware, and route handlers
```

---

## ⚙️ Installation & Setup

Follow these steps to run the application locally on your machine.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### 1. Install Dependencies
Navigate to the project directory and install the required packages:
```bash
npm install
```

### 2. Run the Server
Start the development server using the start script:
```bash
npm start
```
*Note: You can also use the dev script:*
```bash
npm run dev
```

### 3. Open in Browser
Once the server is running, access the portal in your web browser at:
[http://localhost:3000](http://localhost:3000)

---

## 🖥️ Usage

1. **Enter Details**: Fill in your full name, email, department, year of study, and choose a club of your choice.
2. **Submit**: Click the **Submit Registration** button.
3. **Success**: You will be redirected to a confirmation screen displaying your dynamically generated membership details in a ticket layout.
4. **Register Another**: Use the action button on the success page to return to the registration portal.
