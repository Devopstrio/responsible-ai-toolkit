.PHONY: help build up down test lint migrate evaluate-bias evaluate-safety

help:
	@echo "Responsible AI Toolkit - Management Commands"
	@echo "-------------------------------------------"
	@echo "build              : Build all service containers"
	@echo "up                 : Start all services in the background"
	@echo "down               : Stop all services"
	@echo "test               : Run all tests (Unit + Integration)"
	@echo "lint               : Run linting checks"
	@echo "migrate            : Run database migrations"
	@echo "evaluate-bias      : Run bias detection engine simulation"
	@echo "evaluate-safety    : Run toxicity and safety engine simulation"

build:
	docker-compose build

up:
	docker-compose up -d

down:
	docker-compose down

test:
	pytest tests/unit tests/integration
	npm test --prefix apps/web

lint:
	flake8 apps/api apps/worker core
	npm run lint --prefix apps/web

migrate:
	docker-compose exec api alembic upgrade head

evaluate-bias:
	docker-compose exec api python scripts/evaluate/run.py --type "bias"

evaluate-safety:
	docker-compose exec api python scripts/evaluate/run.py --type "safety"
