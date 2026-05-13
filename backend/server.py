from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="BP Card Co API")
api_router = APIRouter(prefix="/api")


# ---------- MODELS ----------
class Card(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    faction: str
    rarity: str  # Common, Rare, Epic, Legendary, Mythic
    attack: int
    defense: int
    ability: str
    flavor: str
    image_url: str


class Stream(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    host: str
    description: str
    scheduled_at: str  # ISO string
    is_live: bool = False
    whatnot_url: str


class NewsPost(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    excerpt: str
    body: str
    tag: str
    image_url: str
    published_at: str


class GameplayStep(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    order: int
    title: str
    description: str


class CompanyInfo(BaseModel):
    name: str
    tagline: str
    description: str
    whatnot_url: str
    linktree_url: str


# ---------- SEED DATA ----------
SEED_CARDS = [
    {
        "name": "Bo Jackson, Warlord Prime",
        "faction": "Iron Pack",
        "rarity": "Mythic",
        "attack": 12,
        "defense": 9,
        "ability": "When Bo Jackson enters the arena, deal 3 damage to all enemy units. Cannot be silenced.",
        "flavor": "Born in the ash. Forged in the breach.",
        "image_url": "https://images.unsplash.com/photo-1535378620166-273708d44e4c?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
    },
    {
        "name": "Vex-9 Sentinel",
        "faction": "Neon Syndicate",
        "rarity": "Legendary",
        "attack": 8,
        "defense": 11,
        "ability": "Overclock: At the start of your turn, gain +1 ATK for each adjacent ally.",
        "flavor": "Compliance is optional. Survival is not.",
        "image_url": "https://images.unsplash.com/photo-1677212004257-103cfa6b59d0?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
    },
    {
        "name": "Ash Reaper",
        "faction": "Iron Pack",
        "rarity": "Epic",
        "attack": 7,
        "defense": 5,
        "ability": "Cleave: Damage dealt by Ash Reaper hits two adjacent enemy units.",
        "flavor": "The static remembers every fallen soldier.",
        "image_url": "https://images.unsplash.com/photo-1624543591046-a874d7d2ae30?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
    },
    {
        "name": "Glitch Mantis",
        "faction": "Neon Syndicate",
        "rarity": "Rare",
        "attack": 5,
        "defense": 4,
        "ability": "Phase Shift: Cannot be targeted by spells on the turn it is played.",
        "flavor": "She walks between frames of the world.",
        "image_url": "https://images.unsplash.com/photo-1535378620166-273708d44e4c?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
    },
    {
        "name": "Trench Bruiser",
        "faction": "Iron Pack",
        "rarity": "Common",
        "attack": 4,
        "defense": 6,
        "ability": "Taunt: Enemy units must attack Trench Bruiser first.",
        "flavor": "Heavier than the rifle he carries.",
        "image_url": "https://images.unsplash.com/photo-1677212004257-103cfa6b59d0?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
    },
    {
        "name": "Crimson Override",
        "faction": "Neon Syndicate",
        "rarity": "Legendary",
        "attack": 10,
        "defense": 6,
        "ability": "Burnout: Destroy a friendly unit to deal 8 damage to any target.",
        "flavor": "Every signal has a price.",
        "image_url": "https://images.unsplash.com/photo-1624543591046-a874d7d2ae30?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
    },
]


def _now():
    return datetime.now(timezone.utc)


def SEED_STREAMS_BUILDER():
    return [
    {
        "title": "DAILY DROP — Set 02 Pulls & Giveaways",
        "host": "BP Card Co",
        "description": "Tonight's live break with surprise card reveals and viewer giveaways. Tune in for mythic chases.",
        "scheduled_at": (_now() + timedelta(hours=4)).isoformat(),
        "is_live": False,
        "whatnot_url": "https://www.whatnot.com/user/bpcardcompany?sender_id=39141297&sharing_channel=copyLink",
    },
    {
        "title": "RIPS & RAFFLES — Iron Pack Showcase",
        "host": "BP Card Co",
        "description": "Open boxes, win cards, drag your friends into the arena. Free giveaway every 30 minutes.",
        "scheduled_at": (_now() + timedelta(days=1, hours=4)).isoformat(),
        "is_live": False,
        "whatnot_url": "https://www.whatnot.com/user/bpcardcompany?sender_id=39141297&sharing_channel=copyLink",
    },
    {
        "title": "NEON SYNDICATE NIGHT — Giveaway Hour",
        "host": "BP Card Co",
        "description": "Faction deep-dive, hot pulls, and a stacked giveaway pool for live viewers.",
        "scheduled_at": (_now() + timedelta(days=2, hours=4)).isoformat(),
        "is_live": False,
        "whatnot_url": "https://www.whatnot.com/user/bpcardcompany?sender_id=39141297&sharing_channel=copyLink",
    },
    {
        "title": "WEEKEND WARFARE — Community Tournament + Prizes",
        "host": "BP Card Co",
        "description": "Live commentary on the top community matches. Prizes and giveaways from BP all night.",
        "scheduled_at": (_now() + timedelta(days=3, hours=4)).isoformat(),
        "is_live": False,
        "whatnot_url": "https://www.whatnot.com/user/bpcardcompany?sender_id=39141297&sharing_channel=copyLink",
    },
    ]


SEED_NEWS = [
    {
        "title": "Set 02: Ash & Override — Release Window Locked",
        "excerpt": "Two new factions enter the rotation. Iron Pack reinforcements and a Neon Syndicate sub-faction join the arena.",
        "body": "Set 02 introduces 84 new cards, 6 new keyword mechanics and the first ever crossover Mythic — Crimson Override.",
        "tag": "RELEASE",
        "image_url": "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
        "published_at": _now().isoformat(),
    },
    {
        "title": "Whatnot Daily — Streams & Giveaways Every Night",
        "excerpt": "We go live every day on Whatnot with card breaks, mythic chases, and free giveaways for viewers.",
        "body": "Catch every BP Card Co live stream on Whatnot — daily breaks, daily giveaways. Subscribe to be notified the moment we go live.",
        "tag": "STREAM",
        "image_url": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
        "published_at": (_now() - timedelta(days=2)).isoformat(),
    },
    {
        "title": "Rules Update v1.4 — Phase Shift Clarification",
        "excerpt": "Phase Shift now resolves before triggered effects. Read the full ruling.",
        "body": "The competitive ruling committee has clarified the Phase Shift keyword. Effective immediately for all sanctioned play.",
        "tag": "RULES",
        "image_url": "https://images.unsplash.com/photo-1535378620166-273708d44e4c?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
        "published_at": (_now() - timedelta(days=6)).isoformat(),
    },
    {
        "title": "Community Spotlight — The First Mythic Pull",
        "excerpt": "A first-week player pulled the rarest card in Set 01. We sent a film crew.",
        "body": "Meet Sam. Sam pulled Bo Jackson, Warlord Prime within the first hour of Set 01 going live.",
        "tag": "COMMUNITY",
        "image_url": "https://images.unsplash.com/photo-1624543591046-a874d7d2ae30?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
        "published_at": (_now() - timedelta(days=10)).isoformat(),
    },
]


SEED_GAMEPLAY = [
    {"order": 1, "title": "BUILD YOUR PACK", "description": "Construct a 40-card deck. Mix factions or run pure — Iron Pack for grit, Neon Syndicate for tempo."},
    {"order": 2, "title": "DEPLOY THE ARENA", "description": "Each player starts with 25 HP and a 5-slot arena row. The terrain shifts every 3 turns."},
    {"order": 3, "title": "DRAW, PLAY, STRIKE", "description": "Spend Power to deploy units, cast tactics, and trigger faction synergies. Power refills every turn."},
    {"order": 4, "title": "CONTROL THE LINE", "description": "Units in front rows take damage first. Master positioning to break enemy combos before they fire."},
    {"order": 5, "title": "FINISH WITH A MYTHIC", "description": "Land your finisher. Reduce your opponent to 0 HP. Earn ladder rank, loot drops, and bragging rights."},
]


COMPANY = {
    "name": "BP Card Company",
    "tagline": "ENTER THE ARENA.",
    "description": "BP Card Company designs, prints, and breaks the next generation of trading cards. Bo Jackson Battle Arena Cards is our flagship — a tactical, faction-driven card game built for the streamers, breakers, and battle-hardened collectors of the new era.",
    "whatnot_url": "https://www.whatnot.com/user/bpcardcompany?sender_id=39141297&sharing_channel=copyLink",
    "linktree_url": "https://linktr.ee/fds66yrs24",
}


# ---------- SEED ----------
async def seed_data():
    """Idempotently seed collections if empty."""
    if await db.cards.count_documents({}) == 0:
        docs = [Card(**c).model_dump() for c in SEED_CARDS]
        await db.cards.insert_many(docs)
        logger.info("Seeded cards: %d", len(docs))

    # Always refresh streams so 'is_live' + scheduled times stay fresh
    await db.streams.delete_many({})
    docs = [Stream(**s).model_dump() for s in SEED_STREAMS_BUILDER()]
    await db.streams.insert_many(docs)
    logger.info("Seeded streams: %d", len(docs))

    if await db.news.count_documents({}) == 0:
        docs = [NewsPost(**n).model_dump() for n in SEED_NEWS]
        await db.news.insert_many(docs)
        logger.info("Seeded news: %d", len(docs))

    if await db.gameplay.count_documents({}) == 0:
        docs = [GameplayStep(**g).model_dump() for g in SEED_GAMEPLAY]
        await db.gameplay.insert_many(docs)
        logger.info("Seeded gameplay: %d", len(docs))


# ---------- ROUTES ----------
@api_router.get("/")
async def root():
    return {"message": "BP Card Co API online", "game": "Bo Jack Battleground"}


@api_router.get("/company", response_model=CompanyInfo)
async def get_company():
    return CompanyInfo(**COMPANY)


@api_router.get("/cards", response_model=List[Card])
async def get_cards(faction: Optional[str] = None, rarity: Optional[str] = None):
    query = {}
    if faction:
        query["faction"] = faction
    if rarity:
        query["rarity"] = rarity
    items = await db.cards.find(query, {"_id": 0}).to_list(200)
    return items


@api_router.get("/cards/{card_id}", response_model=Card)
async def get_card(card_id: str):
    item = await db.cards.find_one({"id": card_id}, {"_id": 0})
    if not item:
        raise HTTPException(status_code=404, detail="Card not found")
    return item


@api_router.get("/streams", response_model=List[Stream])
async def get_streams():
    items = await db.streams.find({}, {"_id": 0}).to_list(100)
    items.sort(key=lambda s: (not s["is_live"], s["scheduled_at"]))
    return items


@api_router.get("/streams/live", response_model=List[Stream])
async def get_live_streams():
    items = await db.streams.find({"is_live": True}, {"_id": 0}).to_list(20)
    return items


@api_router.get("/news", response_model=List[NewsPost])
async def get_news():
    items = await db.news.find({}, {"_id": 0}).to_list(100)
    items.sort(key=lambda n: n["published_at"], reverse=True)
    return items


@api_router.get("/gameplay", response_model=List[GameplayStep])
async def get_gameplay():
    items = await db.gameplay.find({}, {"_id": 0}).to_list(50)
    items.sort(key=lambda g: g["order"])
    return items


# Mount router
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


@app.on_event("startup")
async def on_startup():
    await seed_data()


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
