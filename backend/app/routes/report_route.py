from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from fastapi.responses import FileResponse
from reportlab.pdfgen import canvas
import csv

from app.config.database import get_db
from app.services.report_service import get_reports

router = APIRouter(
    prefix="/reports",
    tags=["Reports"],
)


@router.get("/")
def reports(
    db: Session = Depends(get_db),
):
    return get_reports(db)


@router.get("/export/pdf")
def export_pdf(
    db: Session = Depends(get_db),
):
    report = get_reports(db)

    file_path = "reports.pdf"

    c = canvas.Canvas(file_path)

    c.setFont("Helvetica-Bold", 18)
    c.drawString(180, 800, "StreamFlix Pro Report")

    c.setFont("Helvetica", 14)

    c.drawString(
        80,
        740,
        f"Total Subscriptions : {report['total_subscriptions']}",
    )

    c.drawString(
        80,
        710,
        f"Total Revenue : ₹{report['total_revenue']}",
    )

    c.drawString(
        80,
        680,
        f"Watch Records : {report['total_watch_records']}",
    )

    c.drawString(
        80,
        650,
        f"Watch Time : {report['total_watch_time']}",
    )

    c.save()

    return FileResponse(
        file_path,
        media_type="application/pdf",
        filename="StreamFlix_Report.pdf",
    )


@router.get("/export/csv")
def export_csv(
    db: Session = Depends(get_db),
):
    report = get_reports(db)

    file_path = "reports.csv"

    with open(
        file_path,
        "w",
        newline="",
    ) as csv_file:

        writer = csv.writer(csv_file)

        writer.writerow(["Metric", "Value"])

        writer.writerow(
            [
                "Total Subscriptions",
                report["total_subscriptions"],
            ]
        )

        writer.writerow(
            [
                "Total Revenue",
                report["total_revenue"],
            ]
        )

        writer.writerow(
            [
                "Watch Records",
                report["total_watch_records"],
            ]
        )

        writer.writerow(
            [
                "Watch Time",
                report["total_watch_time"],
            ]
        )

    return FileResponse(
        file_path,
        media_type="text/csv",
        filename="StreamFlix_Report.csv",
    )