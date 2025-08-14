# 🔐 SecureVault – Smart Password Storage

SecureVault is a simple, browser-based password manager that securely stores your credentials in **localStorage**.  
It allows you to save, view (masked), copy, and delete passwords — all in a clean and responsive UI.

---

## 📌 Features

- **Save New Passwords** — Store credentials for any website or app.
- **Password Masking** — Passwords are displayed as asterisks for privacy.
- **One-Click Copy** — Copy website, username, or password to clipboard.
- **Delete Entries** — Remove any saved credentials instantly.
- **Persistent Storage** — Uses `localStorage` to keep passwords saved in your browser.
- **Responsive Design** — Works seamlessly on desktop, tablet, and mobile.

---

## 🛠️ Technologies Used

- **HTML5** — Structure of the web page.
- **CSS3** — Modern and professional styling, responsive layout.
- **JavaScript (ES6)** — Core functionality for storing, retrieving, and managing passwords.
- **LocalStorage API** — Client-side storage of credentials.
- **Clipboard API** — Copy functionality.

---

---

## 🚀 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/securevault.git
cd securevault
```

## 💻 Usage Guide

### **Add a Password**

1. Enter website/app name.
2. Enter username or email.
3. Enter password.
4. Click **Save Password**.

---

### **Copy Details**

- Click the 📋 copy icon next to **Website**, **Username**, or **Password**.
- A small “Copied!” alert will appear.

---

### **Delete a Password**

- Click the **Delete** button next to the entry.
- The entry is removed from `localStorage`.

---

### **Persistent Storage**

- All passwords are stored in your browser’s `localStorage`.
- They remain available even after closing/reopening the browser.

---

## 📱 Responsive Design

The UI adapts for:

- **Desktop** — Full-width table and layout.
- **Tablet** — Adjusted paddings and stacked nav.
- **Mobile** — Scrollable table, vertical navigation menu.

---

## ⚠️ Security Note

This project is **for learning/demo purposes only**.  
Passwords are stored in **plain text** in `localStorage`, which is **not secure for production use**.

For real-world password managers:

- Use **encryption**.
- Store passwords securely on a **backend server**.
- Implement **authentication**.

---
