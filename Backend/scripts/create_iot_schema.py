"""
Migration: Create IoT schema and iot_osmoseur_readings table.

Run this script once to set up the IoT Osmoseur table:
    python -m scripts.create_iot_schema
"""

import sys
import os

# Add the Backend directory to the path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy import text
from app.database import engine


def create_iot_schema_and_table():
    """Create the 'iot' schema and the iot_osmoseur_readings table."""
    with engine.connect() as conn:
        # Create schema if not exists
        conn.execute(text("CREATE SCHEMA IF NOT EXISTS iot"))
        conn.commit()
        print("✅ Schema 'iot' created (or already exists)")

        # Create table
        conn.execute(text("""
            CREATE TABLE IF NOT EXISTS iot.iot_osmoseur_readings (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                device_id VARCHAR(50) NOT NULL,
                debit_in INTEGER,
                turb_in DOUBLE PRECISION,
                ph DOUBLE PRECISION,
                tds DOUBLE PRECISION,
                debit_out INTEGER,
                turb_out DOUBLE PRECISION,
                created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
            )
        """))
        conn.commit()
        print("✅ Table 'iot.iot_osmoseur_readings' created (or already exists)")

        # Create indexes
        conn.execute(text("""
            CREATE INDEX IF NOT EXISTS ix_iot_osmoseur_device_id
            ON iot.iot_osmoseur_readings (device_id)
        """))
        conn.execute(text("""
            CREATE INDEX IF NOT EXISTS ix_iot_osmoseur_created_at
            ON iot.iot_osmoseur_readings (created_at)
        """))
        conn.commit()
        print("✅ Indexes created on device_id and created_at")

    print("\n🎉 IoT Osmoseur migration complete!")


if __name__ == "__main__":
    create_iot_schema_and_table()
