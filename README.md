# 🍽️ QuickBite

A food ordering web app with a **Next.js** frontend and a **FastAPI** backend.

## Features

- Home page with hero section and food menu
- Search by name and filter by category
- Food cards with image, description, price and availability
- Shopping cart: add, change quantity, remove, see total
- Responsive layout for desktop and mobile
- REST API to create, read, update and delete food items

> **Not yet built:** authentication, checkout and payment. The cart is kept in memory and empties when the page is reloaded.

## Tech stack

| Part | Tools |
| --- | --- |
| Frontend | Next.js (App Router), TypeScript, Tailwind CSS, Lucide React |
| Backend | FastAPI, SQLAlchemy, Pydantic |
| Database | PostgreSQL |

## Project structure

```text
QuickBite/
├── backend/
│   ├── main.py            # API routes and validation
│   ├── database.py        # Database connection and Food table
│   └── requirements.txt
└── frontend/
    ├── app/               # Home, Menu, Cart and error pages
    ├── components/        # Reusable UI components
    ├── context/           # Cart state
    ├── lib/               # API call, images, price format
    └── types/             # TypeScript types
```

## Getting started

### Requirements

- Python 3.10 or newer
- Node.js 20.9 or newer
- A running PostgreSQL database

### 1. Backend

```powershell
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Create `backend/.env`:

```env
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/DATABASE_NAME
```

Start the server:

```powershell
uvicorn main:app --reload
```

The API runs at http://127.0.0.1:8000, with interactive docs at http://127.0.0.1:8000/docs.

### 2. Frontend

In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:3000.

If your API runs at another address, create `frontend/.env.local`:

```env
API_URL=http://127.0.0.1:8000
```

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/` | Welcome message |
| GET | `/test-db` | Check that a database session opens |
| GET | `/foods` | List all food |
| GET | `/food/{food_id}` | Get one food item |
| POST | `/Createfoods` | Add a food item |
| PUT | `/Updatefoods/{food_id}` | Update a food item |
| DELETE | `/Deletefood/{food_id}` | Delete a food item |

### Example food item

```json
{
  "id": "F001",
  "name": "Chicken Momo",
  "description": "Steamed dumplings",
  "price": 220,
  "category": "Momo",
  "is_available": true
}
```

- `id` is at most 10 characters.
- `name` may contain only letters and spaces.
- `price` must be greater than 0 and is shown in Nepali rupees.

### Food images

The database has no image column, so the frontend picks a photo by category: Momo, Burger, Pizza, Noodle, Healthy, Dessert or Drink. Other categories show an icon. Edit `frontend/lib/images.ts` to change this.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| "We could not load the menu" | Start the backend and check port 8000. |
| Menu is empty | Add food at `/docs` using `POST /Createfoods`. |
| `DATABASE_URL is missing from .env` | Create `backend/.env` and run `uvicorn` from the `backend` folder. |

## Author

**Miraj Poudel** · [GitHub](https://github.com/MirajPoudel)
