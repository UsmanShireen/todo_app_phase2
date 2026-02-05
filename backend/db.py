from sqlmodel import create_engine, Session
from typing import Generator
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def create_db_engine():
    """Create database engine with fallback to SQLite"""
    DATABASE_URL = os.getenv("NEON_DB_URL", "sqlite:///./todo_app.db")

    try:
        engine = create_engine(
            DATABASE_URL,
            echo=False,
            connect_args={
                "sslmode": "require"  # Required for Neon DB connections
            } if "postgresql" in DATABASE_URL else {}  # Only add sslmode for PostgreSQL
        )
        # Test the connection
        with engine.connect() as conn:
            pass
        return engine, DATABASE_URL
    except Exception as e:
        print(f"Failed to connect to database: {e}")
        print("Falling back to SQLite for development...")
        fallback_url = "sqlite:///./todo_app.db"
        engine = create_engine(fallback_url, echo=False)
        return engine, fallback_url

# Create engine with fallback
engine, DATABASE_URL = create_db_engine()

def get_session() -> Generator[Session, None, None]:
    with Session(engine) as session:
        yield session

# Function to create tables
def create_tables():
    from sqlmodel import SQLModel
    try:
        from models import Task, User  # Import here to avoid circular imports
        SQLModel.metadata.create_all(engine)
        print("Database tables created successfully!")
        return True
    except Exception as e:
        print(f"Warning: Could not create database tables: {e}")
        print("Application will continue without database initialization.")
        return False