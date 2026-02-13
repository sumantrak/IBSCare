from engines.base import RecommendationEngine, RecommendationResponse
from datetime import datetime
from typing import Dict, Any
import random

class RuleBasedEngine(RecommendationEngine):
    def generate(self, user_id: int, logs: Dict[str, Any], window_days: int) -> Dict[str, Any]:
        # Simple rule-based logic for educational suggestions
        suggestions = []
        safety = {"level": "none", "message": ""}
        treatment_recommendations = []

        stool_logs = logs.get("stool", [])
        symptom_logs = logs.get("symptoms", [])
        treatment_logs = logs.get("treatments", [])

        # Analyze stool logs
        if stool_logs:
            avg_bristol = sum(log['bristol_type'] for log in stool_logs) / len(stool_logs)
            avg_pain = sum(log['pain'] for log in stool_logs) / len(stool_logs)
            blood_present = any(log.get('blood') for log in stool_logs)

            if avg_bristol < 3:
                suggestions.append({
                    "title": "Consider Fiber Intake",
                    "detail": "Low Bristol scores may indicate low fiber. Try adding more fruits and vegetables.",
                    "category": "diet",
                    "confidence": 0.7
                })
                treatment_recommendations.append({
                    "treatment_name": "Increase Fiber Intake",
                    "reason": "May help normalize stool consistency",
                    "confidence": 0.7
                })

            elif avg_bristol > 5:
                suggestions.append({
                    "title": "Hydration Reminder",
                    "detail": "High Bristol scores might suggest dehydration. Ensure adequate water intake.",
                    "category": "hydration",
                    "confidence": 0.6
                })
                treatment_recommendations.append({
                    "treatment_name": "Increase Water Intake",
                    "reason": "May help solidify stools",
                    "confidence": 0.6
                })

            if avg_pain > 5:
                treatment_recommendations.append({
                    "treatment_name": "Gentle Stretching",
                    "reason": "May help reduce abdominal discomfort",
                    "confidence": 0.5
                })

        # Analyze symptoms
        if symptom_logs:
            stress_symptoms = [log for log in symptom_logs if log.get('type') in ['stress', 'anxiety']]
            if stress_symptoms:
                treatment_recommendations.append({
                    "treatment_name": "Stress Management Techniques",
                    "reason": "Stress can affect digestive health",
                    "confidence": 0.7
                })

        # Check effectiveness of past treatments
        if treatment_logs:
            effective_treatments = [t for t in treatment_logs if t.get('effectiveness', 0) >= 7]
            if effective_treatments:
                suggestions.append({
                    "title": "Continue Effective Treatments",
                    "detail": f"You've found {len(effective_treatments)} treatments that work well for you. Keep them in your routine.",
                    "category": "tracking",
                    "confidence": 0.9
                })

        # Check for safety
        for log in stool_logs:
            if log.get('blood') or log.get('pain', 0) > 7:
                safety = {"level": "urgent", "message": "Seek medical care immediately if experiencing blood or severe pain."}
                break

        insights = [
            {"title": "Recent Activity", "detail": f"You have logged {len(stool_logs)} stool entries in the last {window_days} days.", "evidence": {"log_ids": [log['id'] for log in stool_logs], "date_range": f"last {window_days} days"}}
        ]

        if treatment_logs:
            avg_effectiveness = sum(t['effectiveness'] for t in treatment_logs) / len(treatment_logs)
            insights.append({
                "title": "Treatment Effectiveness",
                "detail": f"Your treatments have been {avg_effectiveness:.1f}/10 effective on average.",
                "evidence": {"log_ids": [t['id'] for t in treatment_logs], "date_range": f"last {window_days} days"}
            })

        suggestions.append({
            "title": "Discuss with Clinician",
            "detail": "If symptoms persist, consider discussing with a healthcare provider.",
            "category": "questions_for_clinician",
            "confidence": 0.8
        })

        response = RecommendationResponse(
            generated_at=datetime.utcnow(),
            engine_id="rule_based",
            engine_version="1.0",
            summary="Educational insights and lifestyle treatment suggestions based on your logs.",
            insights=insights,
            suggestions=suggestions,
            safety=safety,
            treatment_recommendations=treatment_recommendations
        )
        return response.to_dict()