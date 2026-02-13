from sqlalchemy import create_engine, Column, Integer, String, DateTime, Boolean, Float, JSON, Enum, Text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import enum
from datetime import datetime

Base = declarative_base()

class SymptomType(enum.Enum):
    bloating = "bloating"
    cramps = "cramps"
    nausea = "nausea"
    fatigue = "fatigue"
    other = "other"

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    is_deleted = Column(Boolean, default=False)

class StoolLog(Base):
    __tablename__ = "stool_logs"
    id = Column(String, primary_key=True)  # UUID
    user_id = Column(Integer, index=True)
    timestamp = Column(DateTime)
    bristol_type = Column(Integer)  # 1-7
    urgency = Column(Integer)  # 0-3
    blood = Column(Boolean)
    mucus = Column(Boolean)
    pain = Column(Integer)  # 0-10
    notes = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class SymptomLog(Base):
    __tablename__ = "symptom_logs"
    id = Column(String, primary_key=True)
    user_id = Column(Integer, index=True)
    timestamp = Column(DateTime)
    type = Column(Enum(SymptomType))
    severity = Column(Integer)  # 0-10
    notes = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class FoodLog(Base):
    __tablename__ = "food_logs"
    id = Column(String, primary_key=True)
    user_id = Column(Integer, index=True)
    timestamp = Column(DateTime)
    free_text = Column(Text)
    parsed_items = Column(JSON)
    nutrients = Column(JSON)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class HydrationLog(Base):
    __tablename__ = "hydration_logs"
    id = Column(String, primary_key=True)
    user_id = Column(Integer, index=True)
    timestamp = Column(DateTime)
    amount_ml = Column(Integer)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class MedicationLog(Base):
    __tablename__ = "medication_logs"
    id = Column(String, primary_key=True)
    user_id = Column(Integer, index=True)
    timestamp = Column(DateTime)
    name = Column(String)
    dose = Column(String)
    taken = Column(Boolean)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class NotificationPrefs(Base):
    __tablename__ = "notification_prefs"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, unique=True, index=True)
    timezone = Column(String)
    morning_time = Column(String)  # HH:MM
    evening_time = Column(String)  # HH:MM
    stool_enabled = Column(Boolean, default=True)
    symptom_enabled = Column(Boolean, default=True)
    hydration_enabled = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class PushToken(Base):
    __tablename__ = "push_tokens"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)
    expo_token = Column(String, unique=True)
    platform = Column(String)  # ios/android
    last_seen = Column(DateTime, default=datetime.utcnow)

class Treatment(Base):
    __tablename__ = "treatments"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    category = Column(String)  # diet, stress, exercise, hydration, sleep, tracking, other
    description = Column(Text)
    instructions = Column(Text)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class TreatmentLog(Base):
    __tablename__ = "treatment_logs"
    id = Column(String, primary_key=True)  # UUID
    user_id = Column(Integer, index=True)
    treatment_id = Column(Integer, index=True)
    timestamp = Column(DateTime)
    completed = Column(Boolean, default=True)  # Whether treatment was done or skipped
    effectiveness = Column(Integer, nullable=True)  # 0-10, how well it worked (null if skipped)
    duration_minutes = Column(Integer, nullable=True)  # how long they did it
    notes = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)