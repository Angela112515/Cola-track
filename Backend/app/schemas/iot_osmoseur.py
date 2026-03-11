"""
Pydantic schemas for IoT Osmoseur sensor data validation.

Defines request/response models for the IoT Osmoseur endpoints:
- IoTOsmoseurCreate: validates incoming ESP32 payloads
- IoTOsmoseurResponse: serialises database records for API responses
- IoTOsmoseurStatusResponse: device connectivity status
"""

from pydantic import BaseModel, Field, ConfigDict
from datetime import datetime
from typing import Optional
from uuid import UUID


class IoTOsmoseurCreate(BaseModel):
    """Schema for POST payload from the ESP32 device."""

    device_id: str = Field(
        ...,
        min_length=1,
        max_length=50,
        description="Unique identifier of the ESP32 device",
        examples=["ESP32-OSMO-001"],
    )
    debit_in: int = Field(..., ge=0, description="Input flow rate (L/h)")
    turb_in: float = Field(..., ge=0, description="Input turbidity (NTU)")
    ph: float = Field(..., ge=0, le=14, description="pH level")
    tds: float = Field(..., ge=0, description="Total Dissolved Solids (ppm)")
    debit_out: int = Field(..., ge=0, description="Output flow rate (L/h)")
    turb_out: float = Field(..., ge=0, description="Output turbidity (NTU)")


class IoTOsmoseurResponse(BaseModel):
    """Schema for returning a single IoT Osmoseur reading."""

    id: UUID
    device_id: str
    debit_in: Optional[int] = None
    turb_in: Optional[float] = None
    ph: Optional[float] = None
    tds: Optional[float] = None
    debit_out: Optional[int] = None
    turb_out: Optional[float] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class IoTOsmoseurStatusResponse(BaseModel):
    """Schema for device connectivity status."""

    status: str = Field(
        ...,
        description="CONNECTED or DISCONNECTED",
        examples=["CONNECTED"],
    )
    last_seen: Optional[datetime] = Field(
        None,
        description="Timestamp of the most recent reading",
    )
