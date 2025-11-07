# Travel Booking Scaffold (TypeScript, React, Node, MySQL)

This archive contains a runnable scaffold for a travel booking website:
- backend (Express + TypeScript + TypeORM + Razorpay wiring)
- frontend (React + TypeScript + Vite + Ant Design)
- infra (MySQL migrations + docker-compose)
- GitHub Actions workflow

After extracting:
1. Edit .env files with your secrets.
2. From infra/: `docker compose up --build` to start MySQL, Redis, backend, frontend.
3. Backend: http://localhost:4000
4. Frontend: http://localhost:5173
