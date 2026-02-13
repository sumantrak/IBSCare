from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from models import StoolLog, SymptomLog, FoodLog, HydrationLog, MedicationLog
from auth import get_current_user, get_db
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

router = APIRouter()

class StoolLogCreate(BaseModel):
    id: str
    timestamp: datetime
    bristol_type: int
    urgency: int
    blood: bool
    mucus: bool
    pain: int
    notes: Optional[str] = None

class SymptomLogCreate(BaseModel):
    id: str
    timestamp: datetime
    type: str
    severity: int
    notes: Optional[str] = None

class FoodLogCreate(BaseModel):
    id: str
    timestamp: datetime
    free_text: str
    parsed_items: Optional[dict] = None
    nutrients: Optional[dict] = None

class HydrationLogCreate(BaseModel):
    id: str
    timestamp: datetime
    amount_ml: int

class MedicationLogCreate(BaseModel):
    id: str
    timestamp: datetime
    name: str
    dose: str
    taken: bool

@router.post("/logs/stool")
def create_stool_log(log: StoolLogCreate, user=Depends(get_current_user), db: Session = Depends(get_db)):
    if log.blood or log.pain > 7:
        return {"safety": {"level": "urgent", "message": "Seek medical care immediately."}}
    db_log = StoolLog(**log.dict(), user_id=user.id)
    db.add(db_log)
    db.commit()
    return {"message": "Log created"}

@router.post("/logs/symptom")
def create_symptom_log(log: SymptomLogCreate, user=Depends(get_current_user), db: Session = Depends(get_db)):
    db_log = SymptomLog(**log.dict(), user_id=user.id)
    db.add(db_log)
    db.commit()
    return {"message": "Log created"}

@router.post("/logs/food")
def create_food_log(log: FoodLogCreate, user=Depends(get_current_user), db: Session = Depends(get_db)):
    db_log = FoodLog(**log.dict(), user_id=user.id)
    db.add(db_log)
    db.commit()
    return {"message": "Log created"}

@router.post("/logs/hydration")
def create_hydration_log(log: HydrationLogCreate, user=Depends(get_current_user), db: Session = Depends(get_db)):
    db_log = HydrationLog(**log.dict(), user_id=user.id)
    db.add(db_log)
    db.commit()
    return {"message": "Log created"}

@router.post("/logs/medication")
def create_medication_log(log: MedicationLogCreate, user=Depends(get_current_user), db: Session = Depends(get_db)):
    db_log = MedicationLog(**log.dict(), user_id=user.id)
    db.add(db_log)
    db.commit()
    return {"message": "Log created"}

# Add GET endpoints for retrieving logs