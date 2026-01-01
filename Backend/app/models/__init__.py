"""
Models package initialization.

This module exports all database models for easy importing.
"""

from app.models.osmoseur import Osmoseur
from app.models.remplisseuse import Remplisseuse
from app.models.user import User

__all__ = ["Osmoseur", "Remplisseuse", "User"]
