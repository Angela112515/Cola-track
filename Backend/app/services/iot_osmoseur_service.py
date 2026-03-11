"""
Service layer for IoT Osmoseur operations.

Handles all database interactions for IoT sensor data:
- Persisting new readings from the ESP32
- Retrieving the latest reading
- Querying time-series data within a rolling window
- Determining device connectivity status
"""

from sqlalchemy.orm import Session
from sqlalchemy import desc, asc
from typing import List, Optional
from datetime import datetime, timedelta, timezone

from app.models.iot_osmoseur_reading import IoTOsmoseurReading
from app.schemas.iot_osmoseur import IoTOsmoseurCreate


# ============================================================================
# CREATE
# ============================================================================

def create_reading(db: Session, data: IoTOsmoseurCreate) -> IoTOsmoseurReading:
    """
    Persist a new sensor reading from the ESP32 device.

    Args:
        db: Database session
        data: Validated sensor payload

    Returns:
        The newly created database record.
    """
    db_reading = IoTOsmoseurReading(**data.model_dump())
    db.add(db_reading)
    db.commit()
    db.refresh(db_reading)
    return db_reading


# ============================================================================
# READ – LATEST
# ============================================================================

def get_latest(db: Session) -> Optional[IoTOsmoseurReading]:
    """Return the most recent reading, or None."""
    return (
        db.query(IoTOsmoseurReading)
        .order_by(desc(IoTOsmoseurReading.created_at))
        .first()
    )


# ============================================================================
# READ – TIME-SERIES
# ============================================================================

def get_timeseries(
    db: Session,
    minutes: int = 5,
) -> List[IoTOsmoseurReading]:
    """
    Return all readings within the last *minutes* minutes,
    sorted ascending by created_at (oldest first).
    """
    cutoff = datetime.now(timezone.utc) - timedelta(minutes=minutes)
    return (
        db.query(IoTOsmoseurReading)
        .filter(IoTOsmoseurReading.created_at >= cutoff)
        .order_by(asc(IoTOsmoseurReading.created_at))
        .all()
    )


# ============================================================================
# READ – CONNECTIVITY STATUS
# ============================================================================

CONNECTED_THRESHOLD_SECONDS = 5


def get_status(db: Session) -> dict:
    """
    Determine whether the ESP32 device is currently connected.

    Logic:
        If the latest reading was received less than 5 seconds ago
        → CONNECTED, otherwise → DISCONNECTED.
    """
    latest = get_latest(db)

    if latest is None:
        return {"status": "DISCONNECTED", "last_seen": None}

    now = datetime.now(timezone.utc)
    last_seen = latest.created_at

    # Ensure timezone-aware comparison
    if last_seen.tzinfo is None:
        last_seen = last_seen.replace(tzinfo=timezone.utc)

    elapsed = (now - last_seen).total_seconds()
    status = "CONNECTED" if elapsed < CONNECTED_THRESHOLD_SECONDS else "DISCONNECTED"

    return {"status": status, "last_seen": latest.created_at}
