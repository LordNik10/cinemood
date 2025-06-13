# 🎬 Cinemood

**Cinemood** is a web app that recommends a movie based on a few user-defined parameters using sliders.  
These parameters are mapped to specific movie genres, and the app returns a matching title accordingly.

This project was built as a technical exercise to explore a full-stack architecture using a monorepo setup, API integrations, and modern deployment workflows.

## 🌐 Live Demo

🔗 [cinemood-frontend.vercel.app](https://cinemood-frontend.vercel.app/)

---

## 🧰 Tech Stack

### 🗂️ Monorepo

- [Turborepo](https://turbo.build/repo): for managing the workspace efficiently

### 🖼️ Frontend

- **React** with TypeScript
- Deployed on [Vercel](https://vercel.com/)

### 🧠 Backend

- **Python** (Flask or FastAPI – specify if needed)
- Custom dataset built using the **free API from The Movie DB**
- Deployed on [Render](https://render.com/)

---

## 🚀 Features

- Simple interface with sliders to define movie preferences
- Parameters are mapped to movie genres
- Random movie selected from the genre
- Uses a custom-built dataset based on The Movie DB API

---

## 🛠️ Project Setup

> This project uses a monorepo with two apps: `apps/frontend` and `apps/backend`.

### Requirements

- Node.js
- Python 3.9+
- Yarn (for managing the monorepo)
- Virtualenv or any compatible Python environment

### 📦 Installation

1. Clone the repo:

```bash
git clone https://github.com/LordNik10/cinemood.git
cd cinemood
```

2. Install monorepo dependencies:

```bash
yarn install
```

3. Install backend dependencies:

```bash
cd apps/backend
# activate your Python environment
pip install -r requirements.txt
```

4. Run the application from the project root:

```bash
yarn dev
```
