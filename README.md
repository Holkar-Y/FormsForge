# FormForge – Dynamic Form Builder

FormForge is a React-based dynamic form builder that allows users to create, customize, publish, and share forms. It also provides response management, basic analytics, and CSV export functionality through a clean and responsive interface.

## ✨ Features

- **Form Management:** Create, edit, and delete forms.
- **Dynamic Form Builder:** Add, edit, delete, and reorder questions.
- **Multiple Question Types:** Short Answer, Paragraph, and Multiple Choice.
- **Required Questions:** Mark questions as mandatory.
- **Form Preview:** Preview forms before publishing.
- **Publish & Unpublish:** Control form availability.
- **Shareable Forms:** Generate and copy public form links.
- **Response Collection:** Collect and manage submitted responses.
- **Response Dashboard:** View individual submissions and timestamps.
- **Analytics:** View response statistics and multiple-choice question analytics.
- **CSV Export:** Export collected responses as CSV.
- **Persistent Storage:** Save form data using browser LocalStorage.
- **Responsive UI:** Designed for different screen sizes.

## 🛠️ Tech Stack

- **Frontend:** React.js, JavaScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **State Management:** Redux Toolkit
- **Routing:** React Router DOM
- **Drag & Drop:** dnd-kit
- **Storage:** Browser LocalStorage

## 📂 Project Structure

```text
FormForge/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── redux/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## 🚀 Getting Started

Follow these steps to run FormForge locally.

### 1. Clone the repository

```bash
git clone https://github.com/Holkar-Y/FormForge.git
```

### 2. Navigate to the project directory

```bash
cd FormForge
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access FormForge.

## 💾 Data Storage

FormForge currently uses browser LocalStorage to persist forms and submitted responses.

**Note:** This is a frontend-only project. It does not currently use a backend or cloud database. Form data is stored locally in the browser.

## 🔮 Future Improvements

- Backend and database integration.
- User authentication and authorization.
- Cloud-based form storage.
- Advanced analytics and reporting.

## 👩‍💻 Author

**Yashasvi Holkar**

- GitHub: [Holkar-Y](https://github.com/Holkar-Y)
- LinkedIn: [Yashasvi Holkar](https://www.linkedin.com/in/yashasvi-holkar-3b4443303/)

---

⭐ If you find this project interesting, consider giving it a star!
