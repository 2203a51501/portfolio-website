# 🧑‍💻 N. Lalith Mohan — Personal Portfolio

A personal portfolio website built with **Python & Flask**, fully customized from my resume. Features real projects, skills, education, achievements, and certifications — all editable via JSON files.

---

## 📸 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, skills snapshot, featured projects, highlights |
| Projects | `/projects` | All ML/Dev projects with tag filtering |
| About | `/about` | Bio, skills, education, achievements, certifications |
| Contact | `/contact` | Contact form with JSON API |

---

## 🗂 Project Structure

```
portfolio-lalithmohan/
├── app.py                  # Flask routes & data loader
├── requirements.txt        # Flask dependencies
├── .gitignore
├── data/
│   ├── profile.json        # Name, email, GitHub, LinkedIn
│   ├── projects.json       # ML & dev projects
│   ├── skills.json         # Languages, domains, tools, certifications
│   └── experience.json     # Education history
├── templates/
│   ├── base.html           # Shared layout & navbar
│   ├── index.html          # Home page
│   ├── projects.html       # Projects with filter
│   ├── about.html          # About + achievements + certs
│   └── contact.html        # Contact form
└── static/
    ├── css/style.css       # Dark theme stylesheet
    └── js/main.js          # Scroll animations
```

---

## 🚀 Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/lalithmohan/portfolio.git
cd portfolio

# 2. Create virtual environment
python -m venv venv
source venv/bin/activate     # Windows: venv\Scripts\activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Run locally
python app.py
```

Open `http://localhost:5000` in your browser.

---

## ✏️ Updating Your Info

Everything is in `data/` — edit the JSON files to update content:

- **`profile.json`** → name, email, GitHub, LinkedIn
- **`projects.json`** → add your real GitHub project links
- **`skills.json`** → adjust skill levels, add certifications
- **`experience.json`** → add internships or new education

---

## 🌐 Deploy for Free

### Render.com (recommended)
1. Push to GitHub
2. Create new **Web Service** on [render.com](https://render.com)
3. Build Command: `pip install -r requirements.txt`
4. Start Command: `gunicorn app:app`

Add `gunicorn` to requirements.txt before deploying.

---

## 🛠 Tech Stack

- **Backend**: Python 3.x, Flask, Jinja2
- **Frontend**: HTML5, CSS3, Vanilla JS
- **Fonts**: Syne, DM Mono
- **Data**: JSON (no database needed)

---

> Made with ❤️ by **N. Lalith Mohan** | [GitHub](https://github.com/lalithmohan) · [LinkedIn](https://www.linkedin.com/in/lalith-mohan-940069292)
