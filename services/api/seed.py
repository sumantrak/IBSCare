import os
from sqlalchemy.orm import sessionmaker
from models import User, StoolLog, SymptomLog, FoodLog, HydrationLog, MedicationLog, Treatment, TreatmentLog
from database import engine
from main import get_password_hash
from datetime import datetime, timedelta
import uuid

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def seed_data():
    db = SessionLocal()
    
    # Check if demo user already exists
    user = db.query(User).filter(User.email == "demo@example.com").first()
    if not user:
        hashed_password = get_password_hash("password")
        user = User(email="demo@example.com", hashed_password=hashed_password)
        db.add(user)
        db.commit()
        db.refresh(user)
        print("✅ Created demo user")
    else:
        print("ℹ️  Demo user already exists")

    # Add default treatments if they don't exist
    treatment_names = [
        "Increase Fiber Intake",
        "Increase Water Intake",
        "Gentle Stretching",
        "Stress Management Techniques",
        "Regular Exercise",
        "Probiotic Supplementation",
        "Meal Planning",
        "Sleep Optimization",
    ]
    
    existing_treatments = db.query(Treatment).filter(Treatment.name.in_(treatment_names)).all()
    existing_names = {t.name for t in existing_treatments}
    
    treatments_to_add = [
        Treatment(
            name="Increase Fiber Intake",
            category="diet",
            description="Gradually increase dietary fiber through fruits, vegetables, and whole grains",
            instructions="Add 1-2 servings of high-fiber foods daily. Drink plenty of water.",
            is_active=True
        ),
        Treatment(
            name="Increase Water Intake",
            category="hydration",
            description="Drink more water throughout the day",
            instructions="Aim for 8-10 glasses of water daily. Spread intake throughout the day.",
            is_active=True
        ),
        Treatment(
            name="Gentle Stretching",
            category="exercise",
            description="Perform gentle stretching to reduce abdominal tension",
            instructions="10-15 minutes of gentle stretching. Focus on abdominal area.",
            is_active=True
        ),
        Treatment(
            name="Stress Management Techniques",
            category="stress",
            description="Practice stress reduction techniques like meditation or breathing exercises",
            instructions="20 minutes daily. Try deep breathing, meditation, or progressive muscle relaxation.",
            is_active=True
        ),
        Treatment(
            name="Regular Exercise",
            category="exercise",
            description="Engage in regular physical activity",
            instructions="30 minutes moderate activity 5 days per week (walking, cycling, swimming).",
            is_active=True
        ),
        Treatment(
            name="Probiotic Supplementation",
            category="diet",
            description="Take probiotics to support gut health",
            instructions="Take as directed on the package. Consistency is key.",
            is_active=True
        ),
        Treatment(
            name="Meal Planning",
            category="diet",
            description="Plan and prepare meals to avoid trigger foods",
            instructions="Keep a food journal, identify triggers, plan ahead.",
            is_active=True
        ),
        Treatment(
            name="Sleep Optimization",
            category="sleep",
            description="Maintain consistent sleep schedule and quality",
            instructions="Aim for 7-9 hours nightly. Establish a consistent bedtime routine.",
            is_active=True
        ),
    ]
    
    new_treatments = [t for t in treatments_to_add if t.name not in existing_names]
    if new_treatments:
        db.add_all(new_treatments)
        db.commit()
        print(f"✅ Added {len(new_treatments)} treatments")
    else:
        print("ℹ️  Treatments already exist")

    # Add sample logs if they don't exist
    if not db.query(StoolLog).filter(StoolLog.id == "stool1").first():
        stool = StoolLog(id="stool1", user_id=user.id, timestamp=datetime.utcnow(), bristol_type=4, urgency=1, blood=False, mucus=False, pain=2, notes="Normal")
        db.add(stool)
    
    if not db.query(SymptomLog).filter(SymptomLog.id == "symptom1").first():
        symptom = SymptomLog(id="symptom1", user_id=user.id, timestamp=datetime.utcnow(), type="bloating", severity=5, notes="Mild")
        db.add(symptom)
    
    if not db.query(FoodLog).filter(FoodLog.id == "food1").first():
        food = FoodLog(id="food1", user_id=user.id, timestamp=datetime.utcnow(), free_text="Apple and yogurt", parsed_items={"apple":1, "yogurt":1})
        db.add(food)
    
    if not db.query(HydrationLog).filter(HydrationLog.id == "hydration1").first():
        hydration = HydrationLog(id="hydration1", user_id=user.id, timestamp=datetime.utcnow(), amount_ml=500)
        db.add(hydration)
    
    if not db.query(MedicationLog).filter(MedicationLog.id == "med1").first():
        med = MedicationLog(id="med1", user_id=user.id, timestamp=datetime.utcnow(), name="Probiotic", dose="1 pill", taken=True)
        db.add(med)
    
    db.commit()
    print("✅ Sample logs added")

    # Add sample treatment log
    if not db.query(TreatmentLog).count():
        treatments = db.query(Treatment).all()
        if treatments:
            treatment_log = TreatmentLog(
                id=str(uuid.uuid4()),
                user_id=user.id,
                treatment_id=treatments[0].id,
                timestamp=datetime.utcnow(),
                completed=True,
                effectiveness=7,
                duration_minutes=20,
                notes="Felt better after eating more vegetables"
            )
            db.add(treatment_log)
            db.commit()
            print("✅ Sample treatment log added")

    print("✅ Seed data created successfully!")

if __name__ == "__main__":
    seed_data()