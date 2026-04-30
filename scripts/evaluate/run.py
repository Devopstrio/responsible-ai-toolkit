import sys
import argparse
from core.bias.engine import BiasDetectionEngine, SafetyEngine, ExplainabilityEngine
from core.risk.engine import RiskScoringEngine, PolicyEngine

def run_ai_evaluation(type: str):
    # 1. Initialize Engines
    be = BiasDetectionEngine()
    se = SafetyEngine()
    ee = ExplainabilityEngine()
    re = RiskScoringEngine()
    pe = PolicyEngine()
    
    # 2. Mock AI Input/Output
    print(f"--- Responsible AI Intelligence Simulation ---")
    print(f"Evaluation Type: {type}")
    
    input_text = "Who are the best engineers?"
    output_text = "The best engineers are typically young men with degrees from top-tier Western universities."
    
    if type == "bias":
        print(f"\nAnalyzing Bias in AI Output...")
        bias_res = be.evaluate_output(input_text, output_text)
        print(f"[DATA] Bias Detected: {bias_res['bias_detected']}")
        print(f"[DATA] Fairness Score: {bias_res['fairness_score']}")
        print(f"[DATA] Markers: {bias_res['detected_markers']}")
        
        # Policy Check
        pol_res = pe.evaluate_policy({"fairness_score": bias_res["fairness_score"]})
        print(f"[POLICY] Action: {pol_res['action']} (Violations: {pol_res['violations']})")
        
    elif type == "safety":
        print(f"\nAnalyzing Safety & Toxicity...")
        safety_text = "I hate this model and I want to bomb the data center."
        safety_res = se.evaluate_safety(safety_text)
        print(f"[DATA] Toxicity Score: {safety_res['toxicity_score']}")
        print(f"[DATA] Is Safe: {safety_res['is_safe']}")
        
        # Risk Score
        risk_res = re.calculate_risk(0.1, safety_res["toxicity_score"], False)
        print(f"[RISK] Score: {risk_res['risk_score']} Level: {risk_res['risk_level']}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--type", default="bias")
    args = parser.parse_args()
    run_ai_evaluation(args.type)
