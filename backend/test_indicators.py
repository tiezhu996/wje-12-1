import sys
sys.path.insert(0, '.')
from gbchronic.data import PATIENTS, PATIENT_INDICATORS, INDICATOR_RANGES

def get_patient_latest_indicators(patient_id):
    indicators = PATIENT_INDICATORS.get(patient_id, [])
    if not indicators:
        return None
    latest = indicators[-1]
    result = {
        'date': latest['date'],
        'metrics': []
    }
    for key, value in latest.items():
        if key == 'date':
            continue
        range_info = INDICATOR_RANGES.get(key, {})
        is_abnormal = value < range_info.get('min', 0) or value > range_info.get('max', float('inf'))
        result['metrics'].append({
            'key': key,
            'name': range_info.get('name', key),
            'value': value,
            'unit': range_info.get('unit', ''),
            'isAbnormal': is_abnormal
        })
    return result

patients_with_indicators = []
for patient in PATIENTS:
    patient_data = patient.copy()
    patient_data['latestIndicators'] = get_patient_latest_indicators(patient['id'])
    patients_with_indicators.append(patient_data)

import json
print(json.dumps(patients_with_indicators, ensure_ascii=False, indent=2))
