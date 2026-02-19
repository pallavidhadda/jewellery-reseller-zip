import sqlite3

def migrate():
    print("Migrating database...")
    conn = sqlite3.connect('jewelry_reseller.db')
    cursor = conn.cursor()

    # 1. Update Products Table
    try:
        cursor.execute("ALTER TABLE products ADD COLUMN source VARCHAR(50) DEFAULT 'manufacturer'")
        print("Added 'source' to products")
    except sqlite3.OperationalError:
        print("'source' column already exists in products")

    try:
        cursor.execute("ALTER TABLE products ADD COLUMN reseller_id INTEGER REFERENCES resellers(id)")
        print("Added 'reseller_id' to products")
    except sqlite3.OperationalError:
        print("'reseller_id' column already exists in products")

    try:
        cursor.execute("ALTER TABLE products ADD COLUMN approval_status VARCHAR(50) DEFAULT 'approved'")
        print("Added 'approval_status' to products")
    except sqlite3.OperationalError:
        print("'approval_status' column already exists in products")

    try:
        cursor.execute("ALTER TABLE products ADD COLUMN ai_metadata JSON")
        print("Added 'ai_metadata' to products")
    except sqlite3.OperationalError:
        print("'ai_metadata' column already exists in products")

    # 2. Create AI Usage Logs Table
    try:
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS ai_usage_logs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER,
                action VARCHAR(50) NOT NULL,
                tokens_used INTEGER DEFAULT 0,
                model_name VARCHAR(50),
                timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id)
            )
        """)
        cursor.execute("CREATE INDEX IF NOT EXISTS ix_ai_usage_logs_id ON ai_usage_logs (id)")
        cursor.execute("CREATE INDEX IF NOT EXISTS ix_ai_usage_logs_user_id ON ai_usage_logs (user_id)")
        print("Created 'ai_usage_logs' table")
    except Exception as e:
        print(f"Error creating 'ai_usage_logs' table: {e}")

    conn.commit()
    conn.close()
    print("Migration complete!")

if __name__ == "__main__":
    migrate()
