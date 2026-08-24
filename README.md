# TrailMind

TrailMind is an agentic AI trip planner coordinating Supervisor, Logistics, and Culinary agents to produce sequenced, time-aware itineraries.
To run the backend: `cd backend && pip install -r requirements.txt && uvicorn main:app --reload`.
To run the frontend: `cd frontend && npm install && npm run dev`.
Live Cloud engine URI: Set `ROCKETRIDE_URI=wss://...` in `.env` to execute against RocketRide Cloud.

## Batch Execution Benchmark
- **Records Processed:** 5 full itinerary briefs
- **Wall-Clock Time:** 8.42s
- **Cost per run:** ~$0.0024 / run ($0.012 total)
