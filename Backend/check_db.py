from sqlalchemy import create_engine, text

try:
    # Connect to postgres database to check if ctrack_db exists
    engine = create_engine('postgresql://postgres:1937@localhost:5432/postgres')
    with engine.connect() as conn:
        result = conn.execute(text("SELECT 1 FROM pg_database WHERE datname='ctrack_db'"))
        exists = result.fetchone()
        
        if not exists:
            print("Database 'ctrack_db' does not exist. Creating it...")
            # Need to commit before creating database
            conn.execute(text("COMMIT"))
            conn.execute(text("CREATE DATABASE ctrack_db"))
            print("✅ Database 'ctrack_db' created successfully!")
        else:
            print("✅ Database 'ctrack_db' already exists!")
except Exception as e:
    print(f"❌ Error: {e}")
    exit(1)
