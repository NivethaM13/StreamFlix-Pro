from sqlalchemy.orm import Session

from app.models.audit_log import AuditLog
from app.schemas.audit_log_schema import AuditLogCreate


def create_audit_log(
    db: Session,
    audit_log: AuditLogCreate,
):
    db_log = AuditLog(**audit_log.model_dump())

    db.add(db_log)
    db.commit()
    db.refresh(db_log)

    return db_log


def get_audit_logs(db: Session):
    return (
        db.query(AuditLog)
        .order_by(AuditLog.created_at.desc())
        .all()
    )


def get_audit_log_by_id(
    db: Session,
    log_id: int,
):
    return (
        db.query(AuditLog)
        .filter(AuditLog.id == log_id)
        .first()
    )