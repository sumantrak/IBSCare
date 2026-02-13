from abc import ABC, abstractmethod
from typing import Dict, Any, List
from datetime import datetime

class RecommendationEngine(ABC):
    @abstractmethod
    def generate(self, user_id: int, logs: Dict[str, Any], window_days: int) -> Dict[str, Any]:
        pass

class RecommendationResponse:
    def __init__(self, generated_at: datetime, engine_id: str, engine_version: str, summary: str, insights: List[Dict], suggestions: List[Dict], safety: Dict, treatment_recommendations: List[Dict] = None):
        self.generated_at = generated_at
        self.engine_id = engine_id
        self.engine_version = engine_version
        self.summary = summary
        self.insights = insights
        self.suggestions = suggestions
        self.safety = safety
        self.treatment_recommendations = treatment_recommendations or []

    def to_dict(self):
        return {
            "generated_at": self.generated_at.isoformat(),
            "engine_id": self.engine_id,
            "engine_version": self.engine_version,
            "summary": self.summary,
            "insights": self.insights,
            "suggestions": self.suggestions,
            "safety": self.safety,
            "treatment_recommendations": self.treatment_recommendations
        }