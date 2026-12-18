from fastapi import FastAPI

app = FastAPI(title="Lanalog API", description="Lanalog API for personal financial monitoring", version="0.0.1")

@app.get("/Heatlth")
def get_health_status() -> dict[str, str]:
    """
    Get the health status of the API.

    Returns:
        dict[str, str]: A dictionary containing the health status.
    """
    return {"status": "ok"}
