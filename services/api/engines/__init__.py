import os
from engines.base import RecommendationEngine
from engines.rule_based import RuleBasedEngine

ENGINES = {
    "rule_based": RuleBasedEngine,
    # "ml_engine": MLEngine,  # Stub for future
}

def get_engine(engine_id: str) -> RecommendationEngine:
    engine_class = ENGINES.get(engine_id)
    if not engine_class:
        raise ValueError(f"Engine {engine_id} not found")
    return engine_class()