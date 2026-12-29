from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.application.register_email import RegisterEmail
from app.entrypoints.http.health_router import health_router
from app.entrypoints.http.waitlist_router import create_waitlist_router

ALLOWED_ORIGINS = ["https://bitacoral.com", "http://localhost:5173"]


def create_app(register_email: RegisterEmail) -> FastAPI:
    """Creation of service app with all the routers and middlewares."""
    app = FastAPI()
    app.add_middleware(
        CORSMiddleware,
        allow_origins=ALLOWED_ORIGINS,
        allow_methods=["POST"],
        allow_headers=["Content-Type"],
    )
    app.include_router(health_router)
    app.include_router(create_waitlist_router(register_email))

    return app
