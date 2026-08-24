from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import uuid
from pathlib import Path
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

IMG = {
    "biryani": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBiaXJ5YW5pJTIwa2ViYWIlMjB0YW5kb29yaXxlbnwwfHx8fDE3ODc1NTI0OTh8MA&ixlib=rb-4.1.0&q=85",
    "biryani_paneer": "https://images.unsplash.com/photo-1691171047462-66025ecd5efc?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwyfHxpbmRpYW4lMjBiaXJ5YW5pJTIwa2ViYWIlMjB0YW5kb29yaXxlbnwwfHx8fDE3ODc1NTI0OTh8MA&ixlib=rb-4.1.0&q=85",
    "north": "https://images.pexels.com/photos/17050759/pexels-photo-17050759.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "butter_chicken": "https://images.pexels.com/photos/20642812/pexels-photo-20642812.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "kebab": "https://images.unsplash.com/photo-1736680056325-ba2ade6250a3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHw0fHxpbmRpYW4lMjBiaXJ5YW5pJTIwa2ViYWIlMjB0YW5kb29yaXxlbnwwfHx8fDE3ODc1NTI0OTh8MA&ixlib=rb-4.1.0&q=85",
    "tikka": "https://images.unsplash.com/photo-1728745118618-941ec839208f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwzfHxpbmRpYW4lMjBiaXJ5YW5pJTIwa2ViYWIlMjB0YW5kb29yaXxlbnwwfHx8fDE3ODc1NTI0OTh8MA&ixlib=rb-4.1.0&q=85",
    "pizza": "https://images.unsplash.com/photo-1571757392712-7c1052de7ce5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMHBpenphJTIwY2FmZSUyMGRyaW5rcyUyMGdvdXJtZXR8ZW58MHx8fHwxNzg3NTUyNDk4fDA&ixlib=rb-4.1.0&q=85",
    "pizza_bbq": "https://images.unsplash.com/photo-1672636401339-88d7b84cb1df?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwzfHxwYXN0YSUyMHBpenphJTIwY2FmZSUyMGRyaW5rcyUyMGdvdXJtZXR8ZW58MHx8fHwxNzg3NTUyNDk4fDA&ixlib=rb-4.1.0&q=85",
    "pasta": "https://images.pexels.com/photos/14333979/pexels-photo-14333979.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "seafood": "https://images.pexels.com/photos/4553374/pexels-photo-4553374.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "salmon": "https://images.unsplash.com/photo-1467003909585-2f8a72700288?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjByZXN0YXVyYW50JTIwZGluaW5nJTIwZm9vZHxlbnwwfHx8fDE3ODc1NTI0OTh8MA&ixlib=rb-4.1.0&q=85",
    "chinese": "https://images.unsplash.com/photo-1565895405140-6b9830a88c19?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjByZXN0YXVyYW50JTIwZGluaW5nJTIwZm9vZHxlbnwwfHx8fDE3ODc1NTI0OTh8MA&ixlib=rb-4.1.0&q=85",
    "cafe": "https://images.unsplash.com/photo-1621873495868-6c5774cf6012?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjByZXN0YXVyYW50JTIwZGluaW5nJTIwZm9vZHxlbnwwfHx8fDE3ODc1NTI0OTh8MA&ixlib=rb-4.1.0&q=85",
}

MENU_ITEMS = [
    {"id": "biryani-01", "name": "Paris Royal Dum Biryani", "category": "Biryani", "price": 380, "original_price": 440, "type": "non-veg", "spice_level": "Medium", "badge": "Chef Special", "rating": 4.8, "reviews_count": 164, "description": "Slow-cooked in a sealed clay handi over charcoal embers with saffron aged basmati, whole spices and tender marinated chicken. Served with burani raita & salan.", "image": IMG["biryani"]},
    {"id": "biryani-02", "name": "Shahi Paneer Tikka Dum Biryani", "category": "Biryani", "price": 320, "original_price": 360, "type": "veg", "spice_level": "Mild", "badge": "Bestseller", "rating": 4.7, "reviews_count": 112, "description": "Tandoor-charred cottage cheese layered with caramelized shallots, mint, rose water and long-grain royal rice.", "image": IMG["biryani_paneer"]},
    {"id": "north-01", "name": "Dal Makhani Grand Paris", "category": "North Indian", "price": 290, "original_price": 340, "type": "veg", "spice_level": "Mild", "badge": "Family Favorite", "rating": 4.9, "reviews_count": 210, "description": "Black lentils simmered overnight for 16 hours with cream, churned white butter and vine-ripened plum tomatoes.", "image": IMG["north"]},
    {"id": "north-02", "name": "Murgh Butter Masala Velvet", "category": "North Indian", "price": 390, "original_price": 450, "type": "non-veg", "spice_level": "Medium", "badge": "Signature", "rating": 4.8, "reviews_count": 188, "description": "Tandoori chicken pulled and braised in a silky cashew-tomato gravy laced with kasuri methi and a honey gloss.", "image": IMG["butter_chicken"]},
    {"id": "kebab-01", "name": "Dahi Ke Kebab & Bhatti Paneer", "category": "Kebab", "price": 280, "original_price": 320, "type": "veg", "spice_level": "Mild", "badge": "Must Try", "rating": 4.6, "reviews_count": 94, "description": "Melt-in-mouth spiced hung-curd patties in a crisp crust, served with a mint-coriander emulsion.", "image": IMG["kebab"]},
    {"id": "kebab-02", "name": "Bhatti Murgh Tikka Angara", "category": "Kebab", "price": 360, "original_price": 410, "type": "non-veg", "spice_level": "Spicy", "badge": "Tandoor Special", "rating": 4.8, "reviews_count": 140, "description": "Boneless chicken morsels steeped in crushed mustard, charred degi mirch and Himalayan rock salt.", "image": IMG["tikka"]},
    {"id": "pizza-01", "name": "Rohtak Truffle Farmhouse Pizza", "category": "Pizza", "price": 399, "original_price": 479, "type": "veg", "spice_level": "Mild", "badge": "Woodfired 12\"", "rating": 4.7, "reviews_count": 86, "description": "San Marzano marinara, fior di latte, roasted peppers, sweet corn, mushrooms and a white truffle oil drizzle.", "image": IMG["pizza"]},
    {"id": "pizza-02", "name": "Parisian Spiced BBQ Chicken Pizza", "category": "Pizza", "price": 449, "original_price": 520, "type": "non-veg", "spice_level": "Medium", "badge": "Chef Recommended", "rating": 4.8, "reviews_count": 105, "description": "Smoky pulled chicken, red onions, jalapenos, aged cheddar blend and an artisanal barbecue swirl on sourdough.", "image": IMG["pizza_bbq"]},
    {"id": "pasta-01", "name": "Fettuccine Wild Mushroom & Pesto", "category": "Pasta", "price": 340, "original_price": 390, "type": "veg", "spice_level": "Mild", "badge": "Handmade", "rating": 4.6, "reviews_count": 78, "description": "Ribbon fettuccine tossed in house-ground Genovese basil pesto, toasted pine nuts and parmesan shards.", "image": IMG["pasta"]},
    {"id": "pasta-02", "name": "Penne Arrabbiata Cafe Style", "category": "Pasta", "price": 300, "original_price": 350, "type": "veg", "spice_level": "Spicy", "badge": "Cafe Classic", "rating": 4.5, "reviews_count": 64, "description": "Al-dente penne folded through a fiery slow-cooked tomato, garlic and basil sugo with torn buffalo mozzarella.", "image": IMG["pasta"]},
    {"id": "seafood-01", "name": "Coastal Fish Tikka & Lobster Masala", "category": "Seafood", "price": 540, "original_price": 620, "type": "non-veg", "spice_level": "Medium", "badge": "Catch of the Day", "rating": 4.9, "reviews_count": 62, "description": "Fresh coastal cuts marinated in kokum and crushed yellow mustard, griddled over cast iron with lime butter.", "image": IMG["seafood"]},
    {"id": "seafood-02", "name": "Pan-Seared Salmon, Salsa Verde", "category": "Seafood", "price": 480, "original_price": 560, "type": "non-veg", "spice_level": "Mild", "badge": "Continental", "rating": 4.7, "reviews_count": 48, "description": "Crisp-skinned salmon fillet with a fresh salsa reduction, roasted greens and charred lemon.", "image": IMG["salmon"]},
    {"id": "chinese-01", "name": "Sichuan Chilli Garlic Lotus & Chicken", "category": "Chinese", "price": 310, "original_price": 360, "type": "non-veg", "spice_level": "Spicy", "badge": "Wok Master", "rating": 4.7, "reviews_count": 130, "description": "High-flame wok-tossed crispy chicken and lotus stem with scallions, roasted Sichuan peppercorns and dark soy.", "image": IMG["chinese"]},
    {"id": "chinese-02", "name": "Hakka Noodles & Veg Manchurian", "category": "Chinese", "price": 260, "original_price": 300, "type": "veg", "spice_level": "Medium", "badge": "Crowd Pleaser", "rating": 4.6, "reviews_count": 156, "description": "Smoky street-style hakka noodles with hand-rolled vegetable manchurian in a ginger-garlic glaze.", "image": IMG["chinese"]},
    {"id": "cafe-01", "name": "Parisian Hazelnut Cortado & Tiramisu Cup", "category": "Beverages", "price": 220, "original_price": 260, "type": "veg", "spice_level": "Mild", "badge": "Cafe Special", "rating": 4.9, "reviews_count": 154, "description": "Double espresso layered with velvety microfoam and roasted hazelnut, paired with cocoa-dusted mascarpone cream.", "image": IMG["cafe"]},
    {"id": "cafe-02", "name": "Cold Coffee Frappe & Brownie", "category": "Beverages", "price": 240, "original_price": 280, "type": "veg", "spice_level": "Mild", "badge": "Evening Favorite", "rating": 4.8, "reviews_count": 121, "description": "Slow-brewed cold coffee whipped into a thick frappe, served with a warm dark-chocolate fudge brownie.", "image": IMG["cafe"]},
]
MENU_BY_ID = {m["id"]: m for m in MENU_ITEMS}

COUPONS = {
    "PARISFIRST": {"type": "percent", "value": 15, "min": 0},
    "FAMILYCELEBRATE": {"type": "flat", "value": 150, "min": 999},
}


def now_iso():
    return datetime.now(timezone.utc).isoformat()


class OrderItemIn(BaseModel):
    id: str
    qty: int


class OrderCreate(BaseModel):
    customer_name: str
    phone: str
    address: Optional[str] = ""
    order_type: str = "delivery"
    notes: Optional[str] = ""
    coupon: Optional[str] = ""
    items: List[OrderItemIn]


class ReservationCreate(BaseModel):
    name: str
    phone: str
    date: str
    time_slot: str
    guests: int
    seating: str
    occasion: Optional[str] = ""
    notes: Optional[str] = ""


class EnquiryCreate(BaseModel):
    name: str
    email: Optional[str] = ""
    phone: str
    message: str


class ReviewCreate(BaseModel):
    name: str
    rating: int
    review_type: str = "dining"
    text: str


@api_router.get("/")
async def root():
    return {"message": "The Paris Multicuisine Family Restaurant API"}


@api_router.get("/health")
async def health():
    return {"status": "ok"}


@api_router.get("/menu")
async def get_menu(category: Optional[str] = None):
    if category and category.lower() != "all":
        return [m for m in MENU_ITEMS if m["category"].lower() == category.lower()]
    return MENU_ITEMS


@api_router.post("/orders")
async def create_order(order: OrderCreate):
    if not order.items:
        raise HTTPException(status_code=400, detail="Cart is empty")
    lines = []
    subtotal = 0
    for it in order.items:
        m = MENU_BY_ID.get(it.id)
        if not m or it.qty < 1:
            raise HTTPException(status_code=400, detail=f"Invalid item: {it.id}")
        line_total = m["price"] * it.qty
        subtotal += line_total
        lines.append({"id": m["id"], "name": m["name"], "price": m["price"], "qty": it.qty, "line_total": line_total})

    discount = 0
    code = (order.coupon or "").strip().upper()
    if code:
        c = COUPONS.get(code)
        if not c:
            raise HTTPException(status_code=400, detail="Invalid coupon code")
        if subtotal < c["min"]:
            raise HTTPException(status_code=400, detail=f"This coupon needs a minimum order of Rs.{c['min']}")
        discount = round(subtotal * c["value"] / 100) if c["type"] == "percent" else c["value"]

    gst = round((subtotal - discount) * 0.05)
    delivery_fee = 40 if order.order_type == "delivery" and subtotal < 499 else 0
    total = subtotal - discount + gst + delivery_fee

    doc = {
        "id": str(uuid.uuid4()),
        "customer_name": order.customer_name,
        "phone": order.phone,
        "address": order.address,
        "order_type": order.order_type,
        "notes": order.notes,
        "coupon": code or None,
        "items": lines,
        "subtotal": subtotal,
        "discount": discount,
        "gst": gst,
        "delivery_fee": delivery_fee,
        "total": total,
        "status": "placed",
        "created_at": now_iso(),
    }
    await db.orders.insert_one(doc)
    doc.pop("_id", None)
    return doc


@api_router.post("/reservations")
async def create_reservation(res: ReservationCreate):
    doc = res.model_dump()
    doc["id"] = str(uuid.uuid4())
    doc["status"] = "confirmed"
    doc["created_at"] = now_iso()
    await db.reservations.insert_one(doc)
    doc.pop("_id", None)
    return doc


@api_router.post("/enquiries")
async def create_enquiry(enq: EnquiryCreate):
    doc = enq.model_dump()
    doc["id"] = str(uuid.uuid4())
    doc["created_at"] = now_iso()
    await db.enquiries.insert_one(doc)
    doc.pop("_id", None)
    return {"status": "received", "id": doc["id"]}


@api_router.post("/reviews")
async def create_review(review: ReviewCreate):
    if not 1 <= review.rating <= 5:
        raise HTTPException(status_code=400, detail="Rating must be between 1 and 5")
    doc = review.model_dump()
    doc["id"] = str(uuid.uuid4())
    doc["created_at"] = now_iso()
    await db.reviews.insert_one(doc)
    doc.pop("_id", None)
    return doc


@api_router.get("/reviews")
async def get_reviews():
    return await db.reviews.find({}, {"_id": 0}).sort("created_at", -1).to_list(50)


SEED_REVIEWS = [
    {"id": str(uuid.uuid4()), "name": "Ankit Saini", "rating": 5, "review_type": "delivery", "text": "Best handi biryani in Dev Colony, hands down. The dum flavor travels well even on delivery. Ordered thrice this month.", "created_at": "2026-06-18T19:30:00+00:00"},
    {"id": str(uuid.uuid4()), "name": "Priya Malik", "rating": 4, "review_type": "dining", "text": "Crispy tandoori kebabs and genuinely warm hospitality. Took the whole family for my father's birthday - the staff surprised us with a candle on the brownie.", "created_at": "2026-06-02T13:15:00+00:00"},
    {"id": str(uuid.uuid4()), "name": "Rahul Hooda", "rating": 4, "review_type": "dining", "text": "Cozy cafe corner for evening hangouts. The hazelnut cortado and woodfired pizza are a solid combo. Gets busy on weekends.", "created_at": "2026-05-21T17:45:00+00:00"},
    {"id": str(uuid.uuid4()), "name": "Simran Kaur", "rating": 5, "review_type": "delivery", "text": "Butter chicken was silky and the naan stayed soft on arrival. Packaging is neat and delivery was 10 minutes early.", "created_at": "2026-05-09T20:05:00+00:00"},
]


@app.on_event("startup")
async def seed_reviews():
    if await db.reviews.count_documents({}) == 0:
        await db.reviews.insert_many(SEED_REVIEWS)


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
