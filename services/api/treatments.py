from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime
from database import SessionLocal
from models import Treatment, TreatmentLog, User
from typing import List
from pydantic import BaseModel
import uuid

router = APIRouter(prefix="/v1", tags=["treatments"])

class TreatmentSchema(BaseModel):
    id: int
    name: str
    category: str
    description: str
    instructions: str
    is_active: bool

class TreatmentLogSchema(BaseModel):
    id: str
    treatment_id: int
    timestamp: datetime
    effectiveness: int
    duration_minutes: int = None
    notes: str = ""

class CreateTreatmentLogSchema(BaseModel):
    treatment_id: int
    effectiveness: int = None
    duration_minutes: int = None
    notes: str = ""
    completed: bool = True

class SkipTreatmentSchema(BaseModel):
    treatment_id: int
    reason: str = "Skipped"
    notes: str = ""

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/treatments", response_model=List[TreatmentSchema])
async def get_treatments(db: Session = Depends(get_db)):
    """Get all active treatments"""
    treatments = db.query(Treatment).filter(Treatment.is_active == True).all()
    return treatments

@router.post("/logs/treatment", response_model=dict)
async def create_treatment_log(
    log_data: CreateTreatmentLogSchema,
    db: Session = Depends(get_db)
):
    """Create a new treatment log"""
    # For now, use user_id from test - TODO: get from auth token
    user_id = 1
    
    # Verify treatment exists
    treatment = db.query(Treatment).filter(Treatment.id == log_data.treatment_id).first()
    if not treatment:
        raise HTTPException(status_code=404, detail="Treatment not found")
    
    log = TreatmentLog(
        id=str(uuid.uuid4()),
        user_id=user_id,
        treatment_id=log_data.treatment_id,
        timestamp=datetime.utcnow(),
        completed=log_data.completed,
        effectiveness=log_data.effectiveness,
        duration_minutes=log_data.duration_minutes,
        notes=log_data.notes,
    )
    
    db.add(log)
    db.commit()
    db.refresh(log)
    
    return {
        "id": log.id,
        "message": "Treatment logged successfully",
        "effectiveness": log.effectiveness
    }

@router.get("/logs/treatment", response_model=List[dict])
async def get_user_treatment_logs(
    user_id: int = 1,  # TODO: get from auth
    db: Session = Depends(get_db)
):
    """Get all treatment logs for a user"""
    logs = db.query(TreatmentLog).filter(TreatmentLog.user_id == user_id).order_by(
        TreatmentLog.timestamp.desc()
    ).all()
    
    return [
        {
            "id": log.id,
            "treatment_id": log.treatment_id,
            "timestamp": log.timestamp,
            "completed": log.completed,
            "effectiveness": log.effectiveness,
            "duration_minutes": log.duration_minutes,
            "notes": log.notes,
        }
        for log in logs
    ]

@router.post("/logs/treatment-skipped", response_model=dict)
async def log_treatment_skipped(
    skip_data: SkipTreatmentSchema,
    db: Session = Depends(get_db)
):
    """Log that a treatment was skipped"""
    # For now, use user_id from test - TODO: get from auth token
    user_id = 1
    
    # Verify treatment exists
    treatment = db.query(Treatment).filter(Treatment.id == skip_data.treatment_id).first()
    if not treatment:
        raise HTTPException(status_code=404, detail="Treatment not found")
    
    log = TreatmentLog(
        id=str(uuid.uuid4()),
        user_id=user_id,
        treatment_id=skip_data.treatment_id,
        timestamp=datetime.utcnow(),
        completed=False,
        effectiveness=None,
        duration_minutes=None,
        notes=f"Skipped - {skip_data.reason}. {skip_data.notes}",
    )
    
    db.add(log)
    db.commit()
    db.refresh(log)
    
    return {
        "id": log.id,
        "message": "Treatment skip logged successfully",
        "completed": False
    }
