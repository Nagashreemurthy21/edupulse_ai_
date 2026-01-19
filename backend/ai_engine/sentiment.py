from textblob import TextBlob

def analyze_sentiment(text):
    polarity = TextBlob(text).sentiment.polarity
    if polarity > 0.2:
        return "POSITIVE", polarity
    elif polarity < -0.2:
        return "NEGATIVE", polarity
    else:
        return "NEUTRAL", polarity
