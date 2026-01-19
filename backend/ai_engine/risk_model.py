def calculate_risk(attendance, marks, sentiment_score):
    score = 0

    if attendance < 75:
        score += 2
    if marks < 40:
        score += 2
    if sentiment_score < -0.2:
        score += 2

    if score >= 4:
        return "HIGH"
    elif score >= 2:
        return "MEDIUM"
    return "LOW"
