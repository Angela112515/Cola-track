"""
API router for IoT Osmoseur endpoints.

Endpoints:
    POST   /osmoseur          – Receive sensor data from ESP32
    GET    /osmoseur/latest    – Get the most recent reading
    GET    /osmoseur/timeseries – Get readings for the last N minutes
    GET    /osmoseur/status    – Get device connectivity status
"""

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from typing import List

from app.database import get_db
from app.schemas.iot_osmoseur import (
    IoTOsmoseurCreate,
    IoTOsmoseurResponse,
    IoTOsmoseurStatusResponse,
)
from app.services import iot_osmoseur_service


# ============================================================================
# ROUTER CONFIGURATION
# ============================================================================

router = APIRouter(
    prefix="/osmoseur",
    tags=["IoT Osmoseur"],
    responses={404: {"description": "Not found"}},
)


# ============================================================================
# POST – RECEIVE DATA FROM ESP32
# ============================================================================

@router.post(
    "",
    response_model=IoTOsmoseurResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Receive IoT sensor data",
    description="Receives a JSON payload from the ESP32 device and persists it.",
)
def create_iot_reading(
    payload: IoTOsmoseurCreate,
    db: Session = Depends(get_db),
) -> IoTOsmoseurResponse:
    """
    Receive and store a sensor reading from the ESP32 prototype.

    Returns 201 with the created record.
    """
    return iot_osmoseur_service.create_reading(db, payload)


# ============================================================================
# GET – LATEST READING
# ============================================================================

@router.get(
    "/latest",
    response_model=IoTOsmoseurResponse,
    summary="Get the latest reading",
    description="Returns the most recent IoT Osmoseur sensor reading.",
)
def get_latest_reading(
    db: Session = Depends(get_db),
) -> IoTOsmoseurResponse:
    """
    Get the latest sensor reading.

    Returns 404 if no readings exist yet.
    """
    record = iot_osmoseur_service.get_latest(db)
    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No IoT Osmoseur readings found",
        )
    return record


# ============================================================================
# GET – TIME-SERIES
# ============================================================================

@router.get(
    "/timeseries",
    response_model=List[IoTOsmoseurResponse],
    summary="Get time-series data",
    description="Returns all readings from the last N minutes (default 5), sorted ASC.",
)
def get_timeseries(
    minutes: int = Query(5, ge=1, le=60, description="Rolling window in minutes"),
    db: Session = Depends(get_db),
) -> List[IoTOsmoseurResponse]:
    """
    Get time-series data for the real-time chart.

    Query parameters:
        minutes – size of the rolling window (default: 5, max: 60)
    """
    return iot_osmoseur_service.get_timeseries(db, minutes)


# ============================================================================
# GET – DEVICE STATUS
# ============================================================================

@router.get(
    "/status",
    response_model=IoTOsmoseurStatusResponse,
    summary="Get device connectivity status",
    description="Returns CONNECTED if the last reading is < 5 seconds old, else DISCONNECTED.",
)
def get_device_status(
    db: Session = Depends(get_db),
) -> IoTOsmoseurStatusResponse:
    """
    Check whether the ESP32 device is currently connected.
    """
    return iot_osmoseur_service.get_status(db)
