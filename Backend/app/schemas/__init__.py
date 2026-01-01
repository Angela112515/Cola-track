"""
Schemas package initialization.

This module exports all Pydantic schemas for easy importing.
"""

from app.schemas.osmoseur import (
    OsmoseurBase,
    OsmoseurCreate,
    OsmoseurUpdate,
    OsmoseurResponse,
    OsmoseurListResponse
)

from app.schemas.remplisseuse import (
    RemplisseuseBase,
    RemplisseuseCreate,
    RemplisseuseUpdate,
    RemplisseuseResponse,
    RemplisseuseListResponse
)

__all__ = [
    # Osmoseur schemas
    "OsmoseurBase",
    "OsmoseurCreate",
    "OsmoseurUpdate",
    "OsmoseurResponse",
    "OsmoseurListResponse",
    # Remplisseuse schemas
    "RemplisseuseBase",
    "RemplisseuseCreate",
    "RemplisseuseUpdate",
    "RemplisseuseResponse",
    "RemplisseuseListResponse",
]
