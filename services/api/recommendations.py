from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from auth import get_current_user, get_db
from engines import get_engine
import os

router = APIRouter()

@router.post("/recommendations/generate")
def generate_recommendations(user_id: int = 1, db: Session = Depends(get_db)):
    """Generate recommendations (for demo, accepts optional user_id, defaults to 1)"""
    engine_id = os.getenv("ENGINE_ID", "rule_based")
    engine = get_engine(engine_id)
    # Fetch logs for user (simplified)
    logs = {}  # In real, query db for logs
    response = engine.generate(user_id, logs, 7)
    return response