import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__)))

from database.engine import engine
from database.models.task import Task
from sqlmodel import SQLModel

# Create all tables
SQLModel.metadata.create_all(engine)
print("Database tables created successfully!")