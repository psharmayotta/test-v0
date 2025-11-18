# Backend setup
FROM python:3.9-slim as backend

WORKDIR /app

COPY backend .

RUN pip install flask flask-sqlalchemy flask-login

CMD ["python", "app.py"]

# Frontend setup
FROM node:16 as frontend

WORKDIR /app

COPY frontend .

RUN npm install && npm run build

EXPOSE 3000
CMD ["npx", "vite", "preview", "--port", "3000"]
