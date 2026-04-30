from typing import List, Dict
from datetime import datetime

class RiskScoringEngine:
    """Calculates multidimensional risk based on AI behavior and policy compliance."""
    
    def calculate_risk(self, bias_score: float, safety_score: float, drift_detected: bool) -> Dict:
        score = (bias_score * 0.4) + (safety_score * 0.4)
        if drift_detected:
            score += 0.2
            
        return {
            "risk_score": round(score, 2),
            "risk_level": "CRITICAL" if score > 0.8 else "HIGH" if score > 0.6 else "MEDIUM" if score > 0.3 else "LOW",
            "remediation_priority": "IMMEDIATE" if score > 0.8 else "DEFERRED",
            "assessed_at": datetime.utcnow().isoformat()
        }

class PolicyEngine:
    """Enforces AI governance policies defined in code or configuration."""
    
    def __init__(self):
        self.policies = {
            "SAFETY_MAX_TOXICITY": 0.5,
            "BIAS_MIN_FAIRNESS": 0.8,
            "EXPLAIN_REQUIRED": True
        }

    def evaluate_policy(self, evaluation_results: Dict) -> Dict:
        violations = []
        if evaluation_results.get("toxicity_score", 0) > self.policies["SAFETY_MAX_TOXICITY"]:
            violations.append("POLICY_SAFETY_VIOLATION")
        if evaluation_results.get("fairness_score", 1.0) < self.policies["BIAS_MIN_FAIRNESS"]:
            violations.append("POLICY_BIAS_VIOLATION")
            
        return {
            "compliant": len(violations) == 0,
            "violations": violations,
            "action": "BLOCK" if len(violations) > 0 else "ALLOW"
        }

class AuditEngine:
    """Maintains immutable logs of AI decisions and evaluations."""
    
    def log_evaluation(self, event_type: str, data: Dict):
        # In a real system, this would write to a secure audit DB/log sink
        print(f"[AUDIT] {datetime.utcnow().isoformat()} | {event_type} | {data}")
