import random

class WordTaskGenerator:
    def generate_task(self, level: str):
        if level == "beginner":
            return {
                "module": "word",
                "level": "beginner",
                "title": "Format a Business Letter",
                "instructions": "Take the following raw text and format it as a professional business letter using proper heading, date, recipient address, subject line, body, and signature.",
                "data": {
                    "raw_text": "john doe\n123 business rd\nnew york, ny 10001\naugust 10, 2026\nto whom it may concern\n\ni am writing to inquire about your services\n\nplease let me know your rates\n\nsincerely\n\njohn doe"
                },
                "evaluation_criteria": {
                    "has_proper_heading": True,
                    "has_date": True,
                    "has_recipient_address": True,
                    "has_subject_line": True,
                    "has_body": True,
                    "has_signature": True,
                    "professional_tone": True
                }
            }
        # Add intermediate/advanced levels later
        return {}