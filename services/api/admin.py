from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime
from database import SessionLocal
from models import Treatment
from typing import List
from pydantic import BaseModel

router = APIRouter(prefix="/v1/admin", tags=["admin"])

class TreatmentCreateSchema(BaseModel):
    name: str
    category: str
    description: str
    instructions: str

class TreatmentUpdateSchema(BaseModel):
    name: str = None
    category: str = None
    description: str = None
    instructions: str = None
    is_active: bool = None

class TreatmentResponseSchema(BaseModel):
    id: int
    name: str
    category: str
    description: str
    instructions: str
    is_active: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# TODO: Add proper admin authentication middleware
def verify_admin(token: str = None):
    """Verify admin access - TODO: implement proper auth"""
    pass

@router.get("/treatments", response_model=List[TreatmentResponseSchema])
async def list_treatments(db: Session = Depends(get_db)):
    """List all treatments (admin)"""
    treatments = db.query(Treatment).all()
    return treatments

@router.post("/treatments", response_model=TreatmentResponseSchema)
async def create_treatment(
    data: TreatmentCreateSchema,
    db: Session = Depends(get_db),
    admin_check = Depends(verify_admin)
):
    """Create a new treatment (admin only)"""
    # Check if treatment already exists
    existing = db.query(Treatment).filter(Treatment.name == data.name).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Treatment with this name already exists"
        )
    
    treatment = Treatment(
        name=data.name,
        category=data.category,
        description=data.description,
        instructions=data.instructions,
        is_active=True
    )
    
    db.add(treatment)
    db.commit()
    db.refresh(treatment)
    
    return treatment

@router.put("/treatments/{treatment_id}", response_model=TreatmentResponseSchema)
async def update_treatment(
    treatment_id: int,
    data: TreatmentUpdateSchema,
    db: Session = Depends(get_db),
    admin_check = Depends(verify_admin)
):
    """Update a treatment (admin only)"""
    treatment = db.query(Treatment).filter(Treatment.id == treatment_id).first()
    if not treatment:
        raise HTTPException(status_code=404, detail="Treatment not found")
    
    if data.name and data.name != treatment.name:
        existing = db.query(Treatment).filter(Treatment.name == data.name).first()
        if existing:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Treatment with this name already exists"
            )
        treatment.name = data.name
    
    if data.category:
        treatment.category = data.category
    if data.description:
        treatment.description = data.description
    if data.instructions:
        treatment.instructions = data.instructions
    if data.is_active is not None:
        treatment.is_active = data.is_active
    
    treatment.updated_at = datetime.utcnow()
    
    db.commit()
    db.refresh(treatment)
    
    return treatment

@router.delete("/treatments/{treatment_id}")
async def delete_treatment(
    treatment_id: int,
    db: Session = Depends(get_db),
    admin_check = Depends(verify_admin)
):
    """Delete a treatment (admin only)"""
    treatment = db.query(Treatment).filter(Treatment.id == treatment_id).first()
    if not treatment:
        raise HTTPException(status_code=404, detail="Treatment not found")
    
    db.delete(treatment)
    db.commit()
    
    return {"message": "Treatment deleted successfully"}

@router.post("/treatments/{treatment_id}/toggle")
async def toggle_treatment_active(
    treatment_id: int,
    db: Session = Depends(get_db),
    admin_check = Depends(verify_admin)
):
    """Toggle treatment active status (admin only)"""
    treatment = db.query(Treatment).filter(Treatment.id == treatment_id).first()
    if not treatment:
        raise HTTPException(status_code=404, detail="Treatment not found")
    
    treatment.is_active = not treatment.is_active
    treatment.updated_at = datetime.utcnow()
    
    db.commit()
    db.refresh(treatment)
    
    return {
        "id": treatment.id,
        "name": treatment.name,
        "is_active": treatment.is_active
    }
