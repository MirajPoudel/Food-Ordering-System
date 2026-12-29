
# Part 1: Load DATABASE_URL from .env
import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise ValueError("DATABASE_URL is missing from .env")


# Part 2: Create database engine
from sqlalchemy import create_engine, text

engine = create_engine(DATABASE_URL)

# Test database connection
with engine.connect() as conn:
    version = conn.execute(text("SELECT version()")).scalar()
    print(f"Connected to {version.split(',')[0]}")


# Part 3: Create SessionLocal and Base
from sqlalchemy.orm import DeclarativeBase, sessionmaker

SessionLocal = sessionmaker(
    bind=engine,
    autoflush=False,
    autocommit=False
)

class Base(DeclarativeBase):
    pass


# Part 4: Create Food table
from sqlalchemy import Column, Integer, String, Boolean, Numeric

class FoodDB(Base):
    __tablename__ = "foods"

    id = Column(String(10), primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    description = Column(String(500), nullable=True)
    price = Column(Numeric(10, 2), nullable=False)
    category = Column(String(50), nullable=False)
    is_available = Column(Boolean, default=True, nullable=False)


# Part 5: Create tables
Base.metadata.create_all(bind=engine)

print("Table ready!")


# Part 6: Database session dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
