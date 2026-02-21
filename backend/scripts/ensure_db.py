#!/usr/bin/env python3
"""Create PostgreSQL database if it does not exist. Run from backend/: python scripts/ensure_db.py"""
import os
import sys

# Load .env from backend root (parent of scripts/)
backend_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
env_file = os.path.join(backend_root, '.env')
if os.path.isfile(env_file):
    from dotenv import load_dotenv
    load_dotenv(env_file)

def main():
    import psycopg2
    from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT

    db_name = os.environ.get('DB_NAME', 'pandit_booking')
    user = os.environ.get('DB_USER', 'postgres')
    password = os.environ.get('DB_PASSWORD', 'postgres')
    host = os.environ.get('DB_HOST', 'localhost')
    port = os.environ.get('DB_PORT', '5432')

    try:
        conn = psycopg2.connect(
            dbname='postgres',
            user=user,
            password=password,
            host=host,
            port=port,
        )
        conn.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
        cur = conn.cursor()
        cur.execute(f"SELECT 1 FROM pg_database WHERE datname = %s", (db_name,))
        if cur.fetchone() is None:
            cur.execute(f'CREATE DATABASE "{db_name}"')
            print(f"Created database: {db_name}")
        else:
            print(f"Database already exists: {db_name}")
        cur.close()
        conn.close()
        return 0
    except Exception as e:
        print(f"Error: {e}", file=sys.stderr)
        print("Ensure PostgreSQL is running (e.g. start Docker: docker compose up -d)", file=sys.stderr)
        return 1

if __name__ == '__main__':
    sys.exit(main())
