import os
import asyncio
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from dotenv import load_dotenv
from rocketride import RocketRideClient

load_dotenv()

app = FastAPI(title="TrailMind API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TripRequest(BaseModel):
    destination: str = Field(..., min_length=2, description="Target city or region")
    duration_days: int = Field(..., ge=1, le=14, description="Trip duration in days")
    dietary_constraints: str = Field(default="None")
    budget_level: str = Field(default="Moderate")

@app.post("/api/plan")
async def generate_itinerary(trip: TripRequest):
    if not trip.destination.strip():
        raise HTTPException(status_code=400, detail="Invalid destination provided.")

    payload = (
        f"Destination: {trip.destination}\n"
        f"Duration: {trip.duration_days} days\n"
        f"Dietary Constraints: {trip.dietary_constraints}\n"
        f"Budget: {trip.budget_level}\n"
        f"Please coordinate logistics and culinary options into a sequenced itinerary."
    )

    uri = os.getenv("ROCKETRIDE_URI", "ws://localhost:5565")
    api_key = os.getenv("ROCKETRIDE_APIKEY", "")

    async with RocketRideClient(uri=uri, auth=api_key) as client:
        result = await client.use(filepath="../pipelines/trailmind.pipe")
        token = result["token"]
        try:
            output = await client.send(
                token,
                payload,
                objinfo={"name": "trip_brief.txt"},
                mimetype="text/plain"
            )
            return {
                "status": "success",
                "destination": trip.destination,
                "itinerary": output
            }
        except Exception as err:
            raise HTTPException(status_code=500, detail=f"Pipeline processing failed: {str(err)}")
        finally:
            await client.terminate(token)

@app.get("/health")
def health_check():
    return {"status": "ok"}
