FROM python:3.12-slim

WORKDIR /app

COPY server.py index.html styles.css ./
COPY js ./js

RUN mkdir -p /app/data \
    && useradd -m appuser \
    && chown -R appuser:appuser /app

USER appuser

EXPOSE 8000

ENV HOST=0.0.0.0 \
    PORT=8000 \
    LETRINHAS_DB_PATH=/app/data/letrinhas.db \
    PYTHONUNBUFFERED=1

CMD ["python3", "server.py"]
