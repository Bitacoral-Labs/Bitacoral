from app.application.delete_email import DeleteEmail
from app.domain.email_address import InvalidEmailAddressError


def delete_requested_email(delete_email: DeleteEmail) -> None:
    """Ask for an email in the terminal, delete it and show the result."""
    raw_email = input("Email to delete: ")
    try:
        was_deleted = delete_email.execute(raw_email)
    except InvalidEmailAddressError:
        print("That email is not valid. Nothing was deleted.")
        return
    if was_deleted:
        print("The email was deleted.")
    else:
        print("That email is not in the waitlist.")
