from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel

from app.application.register_email import RegisterEmail
from app.domain.email_address import InvalidEmailAddressError
from app.domain.language import Language


class JoinWaitlistRequest(BaseModel):
    email: str
    language: Language


def create_waitlist_router(register_email: RegisterEmail) -> APIRouter:
    """Create a FastAPI router for the waitlist endpoints."""
    router = APIRouter()

    @router.post("/waitlist", status_code=status.HTTP_204_NO_CONTENT)
    def join_waitlist(request: JoinWaitlistRequest) -> None:
        """Endpoint to allow users to join the waitlist by providing their email
        and preferred language."""
        try:
            register_email.execute(request.email, request.language)
        except InvalidEmailAddressError as error:
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_CONTENT, detail=str(error)
            ) from None

    return router
