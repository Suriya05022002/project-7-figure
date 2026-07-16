# Project 7 Figure — Landing Page Clone

A pixel-close clone of the Project 7 Figure premium placement program landing page.
Built with React 19 + Tailwind CSS + shadcn/ui + FastAPI + MongoDB (template).

## Tech Stack
- **Frontend**: React 19, Tailwind CSS, shadcn/ui, lucide-react, Playfair Display + Inter
- **Backend**: FastAPI, Motor (async MongoDB) — template only, form currently uses localStorage
- **Package manager**: yarn (frontend), pip (backend)

## Project Structure
```
project-7-figure/
├── frontend/
│   ├── src/
│   │   ├── components/       # Nav, Hero, Companies, Compensation, Framework,
│   │   │                     # Support, Eligibility, Guarantee, MoneyBack,
│   │   │                     # ApplyForm, Footer + ui/ (shadcn)
│   │   ├── data/mock.js      # All static content (companies, tiers, steps, etc.)
│   │   ├── hooks/            # use-toast
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.css         # fonts + tailwind + theme tokens
│   ├── package.json
│   ├── tailwind.config.js
│   └── craco.config.js
└── backend/
    ├── server.py             # FastAPI base (extend with /api/applications later)
    └── requirements.txt
```

## Setup — Frontend
```bash
cd frontend
yarn install
# create .env with:  REACT_APP_BACKEND_URL=http://localhost:8001
yarn start
```

## Setup — Backend (optional)
```bash
cd backend
pip install -r requirements.txt
# create .env with:
#   MONGO_URL=mongodb://localhost:27017
#   DB_NAME=project7figure
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

## Notes
- The Apply form currently persists submissions to `localStorage` (key `p7f_applications`). Swap to a POST `/api/applications` endpoint in `ApplyForm.jsx` when the backend is wired.
- Company logos are fetched from `logo.clearbit.com` at runtime.
- All copy/content lives in `frontend/src/data/mock.js` — edit there to change text.
- Fonts: Playfair Display (serif, italics for accents) + Inter (body).
- Colors: white/off-white palette with crimson (`#e11d48 → #b91229`) accents.
