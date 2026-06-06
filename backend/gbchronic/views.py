from rest_framework.decorators import api_view
from rest_framework.response import Response

from .data import EDUCATION, FOLLOWUPS, INDICATORS, INDICATOR_RANGES, PATIENTS, PATIENT_INDICATORS


def get_patient_latest_indicators(patient_id):
    indicators = PATIENT_INDICATORS.get(patient_id, [])
    if not indicators:
        return None
    latest = indicators[-1]
    result = {
        "date": latest["date"],
        "metrics": []
    }
    for key, value in latest.items():
        if key == "date":
            continue
        range_info = INDICATOR_RANGES.get(key, {})
        is_abnormal = value < range_info.get("min", 0) or value > range_info.get("max", float("inf"))
        result["metrics"].append({
            "key": key,
            "name": range_info.get("name", key),
            "value": value,
            "unit": range_info.get("unit", ""),
            "isAbnormal": is_abnormal
        })
    return result


@api_view(["GET"])
def health(_request):
    return Response({"status": "ok", "service": "gbchronic"})


@api_view(["GET"])
def dashboard(_request):
    alerts = [
        {"patient": "李明", "message": "收缩压 151 mmHg，血糖 8.6 mmol/L", "level": "高"},
        {"patient": "陈晓", "message": "随访任务 4 天后到期", "level": "中"},
    ]
    adherence = {"taken": 86, "missed": 14}

    patients_with_indicators = []
    for patient in PATIENTS:
        patient_data = patient.copy()
        patient_data["latestIndicators"] = get_patient_latest_indicators(patient["id"])
        patients_with_indicators.append(patient_data)

    return Response(
        {
            "patients": patients_with_indicators,
            "indicators": INDICATORS,
            "followups": FOLLOWUPS,
            "education": EDUCATION,
            "alerts": alerts,
            "adherence": adherence,
            "qualityReport": {"managedPatients": 128, "followupRate": 92, "alertClosedRate": 81},
        }
    )
