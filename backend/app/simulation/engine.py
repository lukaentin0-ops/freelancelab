from .tasks.word_tasks import WordTaskGenerator
from .tasks.excel_tasks import ExcelTaskGenerator  # to be created later

class SimulationEngine:
    def __init__(self):
        self.task_generators = {
            "word": WordTaskGenerator(),
            "excel": ExcelTaskGenerator(),  # placeholder
        }
    
    def get_task(self, module: str, level: str):
        generator = self.task_generators.get(module)
        if not generator:
            raise ValueError(f"Unknown module: {module}")
        return generator.generate_task(level)