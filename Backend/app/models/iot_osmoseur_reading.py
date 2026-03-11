"""
SQLAlchemy ORM model for IoT Osmoseur readings.

This model represents the 'iot_osmoseur_readings' table in the 'iot' schema.
It stores real-time sensor data sent by the ESP32 prototype.
"""

from sqlalchemy import Column, String, Integer, Float, DateTime, Index
from sqlalchemy.dialects.postgresql import UUID
from datetime import datetime
import uuid

from app.database import Base


class IoTOsmoseurReading(Base):
    """
    IoT Osmoseur sensor reading model.

    Stores raw sensor data from the ESP32 prototype monitoring
    the reverse osmosis (Osmoseur) system in real-time.

    Schema: iot
    Table: iot_osmoseur_readings
    """

    __tablename__ = "iot_osmoseur_readings"
    __table_args__ = (
        Index("ix_iot_osmoseur_device_id", "device_id"),
        Index("ix_iot_osmoseur_created_at", "created_at"),
        {"schema": "iot"},
    )

    # Primary Key
    id = Column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
        nullable=False,
    )

    # Device identification
    device_id = Column(String(50), nullable=False)

    # Input sensors
    debit_in = Column(Integer, nullable=True)
    turb_in = Column(Float, nullable=True)

    # Water quality sensors
    ph = Column(Float, nullable=True)
    tds = Column(Float, nullable=True)

    # Output sensors
    debit_out = Column(Integer, nullable=True)
    turb_out = Column(Float, nullable=True)

    # Timestamp
    created_at = Column(
        DateTime(timezone=True),
        default=datetime.utcnow,
        nullable=False,
    )

    def __repr__(self) -> str:
        return (
            f"<IoTOsmoseurReading("
            f"id={self.id}, "
            f"device_id='{self.device_id}', "
            f"created_at={self.created_at}"
            f")>"
        )
