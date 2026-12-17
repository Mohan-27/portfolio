from passlib.context import CryptContext

from database import SessionLocal
from models.user import User


pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


# ==========================================
# NEW ADMIN DETAILS
# ==========================================

OLD_USERNAME = "mohan"

NEW_USERNAME = "mohan"
NEW_PASSWORD = "9119"


# ==========================================
# UPDATE ADMIN
# ==========================================

db = SessionLocal()

try:
    admin = (
        db.query(User)
        .filter(User.username == OLD_USERNAME)
        .first()
    )

    if not admin:
        print("Admin account not found.")
        exit()

    # Check if the new username already exists
    existing_user = (
        db.query(User)
        .filter(
            User.username == NEW_USERNAME,
            User.id != admin.id
        )
        .first()
    )

    if existing_user:
        print("That username already exists.")
        exit()

    admin.username = NEW_USERNAME
    admin.password_hash = pwd_context.hash(NEW_PASSWORD)

    db.commit()

    print("================================")
    print("Admin credentials updated!")
    print("================================")
    print(f"Username: {NEW_USERNAME}")
    print("Password: updated successfully")

except Exception as e:
    db.rollback()
    print("Error:", e)

finally:
    db.close()