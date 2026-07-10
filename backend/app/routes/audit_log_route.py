from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.audit_log_schema import (
    AuditLogCreate,
    AuditLogResponse,
)

from app.services.audit_log_service import (
    create_audit_log,
    get_audit_logs,
    get_audit_log_by_id,
)

router = APIRouter(
    prefix="/audit-logs",
    tags=["Audit Logs"],
)


@router.post(
    "/",
    response_model=AuditLogResponse,
)
def create(
    audit_log: AuditLogCreate,
    db: Session = Depends(get_db),
):
    return create_audit_log(db, audit_log)


@router.get(
    "/",
    response_model=list[AuditLogResponse],
)
def get_all(
    db: Session = Depends(get_db),
):
    return get_audit_logs(db)


@router.get(
    "/{log_id}",
    response_model=AuditLogResponse,
)
def get_one(
    log_id: int,
    db: Session = Depends(get_db),
):
    log = get_audit_log_by_id(
        db,
        log_id,
    )

    if not log:
        raise HTTPException(
            status_code=404,
            detail="Audit log not found",
        )

    return log