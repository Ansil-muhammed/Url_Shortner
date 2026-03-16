import string
import random

def generate_short_code(length=6):
    """
    Generates a random short code using Base-62 (0-9, a-z, A-Z).
    """
    characters = string.ascii_letters + string.digits
    return ''.join(random.choice(characters) for _ in range(length))
