from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="A2Z Windows & Doors API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# =====================
# Models
# =====================
class Enquiry(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    service: Optional[str] = None
    message: Optional[str] = None
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class EnquiryCreate(BaseModel):
    name: str
    phone: str
    email: Optional[str] = None
    service: Optional[str] = None
    message: Optional[str] = None


class Testimonial(BaseModel):
    id: str
    name: str
    location: str
    rating: int
    quote: str
    role: Optional[str] = None


# =====================
# Seeded Testimonials
# =====================
SEED_TESTIMONIALS: List[dict] = [
    {
        "id": "t1",
        "name": "Rajesh Sharma",
        "location": "Andheri, Mumbai",
        "rating": 5,
        "role": "Homeowner",
        "quote": "A2Z fitted premium aluminium sliding windows across our 3BHK. Precise measurements, clean finish and installation completed on time. Highly recommended.",
    },
    {
        "id": "t2",
        "name": "Priya Nair",
        "location": "Powai, Mumbai",
        "rating": 5,
        "role": "Interior Designer",
        "quote": "I've worked with several vendors, but A2Z stands out for quality of glass work and attention to detail. Their team is professional from quote to handover.",
    },
    {
        "id": "t3",
        "name": "Amit Verma",
        "location": "Thane",
        "rating": 5,
        "role": "Business Owner",
        "quote": "Got the entire office fitted with glass partitions and UPVC doors. Excellent craftsmanship and fair pricing. Very happy with the outcome.",
    },
    {
        "id": "t4",
        "name": "Neha Kulkarni",
        "location": "Bandra, Mumbai",
        "rating": 5,
        "role": "Homeowner",
        "quote": "The balcony enclosure looks stunning. Their team suggested the perfect design and finished the installation in just two days.",
    },
    {
        "id": "t5",
        "name": "Sanjay Patel",
        "location": "Navi Mumbai",
        "rating": 5,
        "role": "Builder",
        "quote": "Reliable partner for our residential projects. Consistent quality on aluminium windows and doors across multiple towers.",
    },
]


# =====================
# Routes
# =====================
@api_router.get("/")
async def root():
    return {"message": "A2Z Windows & Doors API", "status": "ok"}


@api_router.post("/enquiries", response_model=Enquiry)
async def create_enquiry(payload: EnquiryCreate):
    if not payload.name.strip() or not payload.phone.strip():
        raise HTTPException(status_code=400, detail="Name and phone are required")
    enquiry = Enquiry(**payload.dict())
    doc = enquiry.dict()
    await db.enquiries.insert_one(doc)
    return enquiry


@api_router.get("/enquiries", response_model=List[Enquiry])
async def list_enquiries():
    items = await db.enquiries.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return [Enquiry(**item) for item in items]


@api_router.get("/testimonials", response_model=List[Testimonial])
async def list_testimonials():
    return [Testimonial(**t) for t in SEED_TESTIMONIALS]


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
