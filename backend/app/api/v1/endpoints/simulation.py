from fastapi import APIRouter, HTTPException
from backend.app.simulation.engine import SimulationEngine
from backend.app.simulation.tasks.word_tasks import WordTaskGenerator

router = APIRouter()
engine = SimulationEngine()

@router.post("/submit")
async def submit_exercise(submission: dict):
    module = submission.get("module")
    exercise_name = submission.get("exercise")
    user_submission = submission.get("user_submission")
    raw_data = submission.get("raw_data")
    
    # Get task definition (in real app, would fetch by exercise_name)
    task = engine.get_task(module, "beginner")  # Simplified
    
    # Evaluate submission against criteria
    evaluator = WordTaskEvaluator()  # To be created
    result = evaluator.evaluate(task, user_submission, raw_data)
    
    return {
        "score": result.score,
        "feedback": result.feedback,
        "criteria": result.criteria
    }

class WordTaskEvaluator:
    def evaluate(self, task, user_submission, raw_data):
        # Simplified evaluation - in reality would parse HTML and check criteria
        score = 85  # placeholder
        feedback = "Good attempt! Check heading formatting and spacing."
        criteria = [
            {"description": "Has proper heading with name and address", "passed": True},
            {"description": "Includes date", "passed": True},
            {"description": "Has clear subject line", "passed": False},
            {"description": "Body contains complete inquiry", "passed": True},
            {"description": "Professional closing and signature", "passed": True}
        ]
        # Recalculate score based on criteria
        passed_count = sum(1 for c in criteria if c["passed"])
        score = int((passed_count / len(criteria)) * 100)
        return type('Result', (), {"score": score, "feedback": feedback, "criteria": criteria})()