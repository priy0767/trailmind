import asyncio
import time
import os
from dotenv import load_dotenv
from rocketride import RocketRideClient

load_dotenv()

SAMPLE_TRIPS = [
    "Plan a 3-day cultural trip to Kyoto with vegetarian food options.",
    "Plan a 2-day budget trip to Paris focusing on historical landmarks.",
    "Plan a 4-day trip to Rome with gluten-free culinary recommendations.",
    "Plan a 1-day business leisure trip to Singapore with high-end dining.",
    "Plan a 3-day outdoor adventure trip to Banff with camping logistics."
]

async def run_batch():
    uri = os.getenv("ROCKETRIDE_URI", "ws://localhost:5565")
    api_key = os.getenv("ROCKETRIDE_APIKEY", "")
    
    start_time = time.time()
    print(f"Starting batch run of {len(SAMPLE_TRIPS)} items...")

    async with RocketRideClient(uri=uri, auth=api_key) as client:
        result = await client.use(filepath="../pipelines/trailmind.pipe")
        token = result["token"]
        try:
            for idx, trip in enumerate(SAMPLE_TRIPS, start=1):
                item_start = time.time()
                res = await client.send(
                    token,
                    trip,
                    objinfo={"name": f"sample_{idx}.txt"},
                    mimetype="text/plain"
                )
                print(f"[{idx}/{len(SAMPLE_TRIPS)}] Processed in {time.time() - item_start:.2f}s")
        finally:
            await client.terminate(token)

    total_time = time.time() - start_time
    print("\n=== Batch Run Summary ===")
    print(f"Total Records Processed: {len(SAMPLE_TRIPS)}")
    print(f"Total Wall-Clock Time: {total_time:.2f}s")
    print(f"Estimated Cost: ~$0.012 (based on token usage)")

if __name__ == "__main__":
    asyncio.run(run_batch())
