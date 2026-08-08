# 🍲 Meal Finder Web Application

A responsive single-page web application querying TheMealDB API to search and dynamically render recipe cards in real time.

[![Frontend: Vanilla JS](https://img.shields.io/badge/Frontend-Vanilla_JavaScript-F7DF1E.svg?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![UI: Bootstrap 5](https://img.shields.io/badge/UI-Bootstrap_5-7952B3.svg?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![API: TheMealDB](https://img.shields.io/badge/Data-TheMealDB_API-FF6B6B.svg)](https://www.themealdb.com/api.php)

---

## Overview

The **Meal Finder Web Application** provides an interactive meal search interface. It consumes public REST endpoints from TheMealDB via JavaScript's `fetch` API, parsing JSON responses and updating the DOM with meal cards, thumbnails, and title captions while handling non-matching search queries gracefully.

---

## Features

- **Asynchronous Search**: Dynamic query submission preventing page reloads via `e.preventDefault()`.
- **Card-Based UI Grid**: Responsive 3-column meal card layout using Bootstrap 5.
- **Null State Handling**: Displays descriptive feedback when no matching recipes are found.

---

## Tech Stack

- **Markup & Layout**: HTML5, CSS3, Bootstrap 5.3
- **Scripting & DOM**: Vanilla JavaScript (ES6+), Fetch API
- **Data Source**: TheMealDB REST API

---

## Project Structure

```text
Practice-Module-7.5-/
├── index.html        # HTML layout and search form
├── style/
│   └── style.css     # CSS styling rules
├── js/
│   └── app.js        # API consumption, event listeners, and dynamic DOM rendering
└── README.md         # Documentation
```

---

## Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/sazzadhossainsakib13/Practice-Module-7.5-.git
   cd Practice-Module-7.5-
   ```
2. Open `index.html` directly in any web browser.

---

## Author

**Sazzad Hossain Sakib**  
- GitHub: [@sazzadhossainsakib13](https://github.com/sazzadhossainsakib13)
