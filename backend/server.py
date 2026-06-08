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
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Helix Insights API")
api_router = APIRouter(prefix="/api")


# ── Models ────────────────────────────────────────────────────────────────
class Chapter(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str
    order: int
    chapter_label: str            # e.g. "Chapter 01"
    category: str                 # e.g. "Macro Outlook"
    num: str                      # big numeral, e.g. "01"
    headline: str
    intro: str
    watch_for: List[str]
    accent: str                   # hex
    accent_name: str              # human-readable
    overall_assessment: str       # markdown
    next_id: Optional[str] = None # next chapter id


class Status(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCreate(BaseModel):
    client_name: str


# ── Seed content ──────────────────────────────────────────────────────────
SEED_CHAPTERS: List[dict] = [
    {
        "id": "market-pulse",
        "order": 1,
        "chapter_label": "Chapter 01",
        "category": "Macro Outlook",
        "num": "01",
        "headline": "The market is rewriting its own playbook in real time.",
        "intro": (
            "Across regulated industries, the gap between leaders and laggards has stopped widening — "
            "it has collapsed into a single quarter. Capital is rotating into operators who can ship "
            "evidence faster than committees can demand it. This chapter maps the new tempo of enterprise "
            "performance and where the next ten basis points of margin are hiding."
        ),
        "watch_for": [
            "Compounded retention beating new logo growth in five of eight verticals.",
            "Procurement cycles compressing from 142 to 71 days for AI-native vendors.",
            "Net revenue retention now leads valuation more than ARR multiples.",
            "Late-stage rounds clustering around infra rather than application layers.",
            "Geographic concentration risk hitting an 11-year high in supplier graphs.",
            "Working capital being redeployed from inventory to inference budgets.",
        ],
        "accent": "#2563EB",
        "accent_name": "Cobalt",
        "overall_assessment": (
            "**Velocity is the new moat.** The companies pulling ahead are not the ones with the most data — "
            "they are the ones with the shortest distance between *signal* and *decision*. Expect a wave of "
            "operating-model rewrites in the next two quarters, led by CFO offices that have finally been "
            "given permission to instrument every margin lever in production."
        ),
        "next_id": "customer-signals",
    },
    {
        "id": "customer-signals",
        "order": 2,
        "chapter_label": "Chapter 02",
        "category": "Demand Intelligence",
        "num": "02",
        "headline": "Customers are speaking in dashboards, not surveys.",
        "intro": (
            "Traditional voice-of-customer programs are losing their grip. The most predictive signals "
            "are now embedded in product telemetry, support transcripts, and partner ecosystems — and "
            "they move five weeks ahead of any NPS lift. This chapter examines how leading teams are "
            "fusing structured and unstructured signals into a single revenue radar."
        ),
        "watch_for": [
            "Session-level intent scores predicting renewal 38 days ahead of CSM notes.",
            "Support volume now a *leading* indicator of expansion, not churn.",
            "Multimodal feedback (voice + screen) doubling discovery coverage.",
            "Partner-sourced signals worth 2.3x more in regulated verticals.",
            "Survey response rates collapsing below 4% across mid-market.",
            "Embedded analytics turning customers into co-authors of the roadmap.",
        ],
        "accent": "#F97316",
        "accent_name": "Solar Orange",
        "overall_assessment": (
            "**Listen with the product, not the form.** Voice-of-customer is being rebuilt as a streaming "
            "system. The winning pattern: collapse research, analytics, and CS into a single revenue "
            "intelligence function with one shared event spine. Organizations that still treat feedback "
            "as a quarterly artifact are forecasting blind."
        ),
        "next_id": "risk-frontier",
    },
    {
        "id": "risk-frontier",
        "order": 3,
        "chapter_label": "Chapter 03",
        "category": "Risk & Resilience",
        "num": "03",
        "headline": "The risk surface doubled. The budget did not.",
        "intro": (
            "Threat models that once lived in annual decks are now updated by the hour. Regulators are "
            "moving from prescriptive checklists to outcome-based scrutiny, and boards are asking for "
            "evidence in formats their auditors don't yet have. This chapter outlines the seven control "
            "domains that decide who pays the premium and who collects it."
        ),
        "watch_for": [
            "Third-party model risk now eclipsing data residency in audit findings.",
            "Cyber insurance premiums tied to live posture, not annual attestations.",
            "Operational resilience drills moving from quarterly to continuous.",
            "Synthetic identity fraud up 47% YoY in financial services portfolios.",
            "Concentration risk now extends to inference providers, not just clouds.",
            "Disclosure timelines collapsing from 90 days to 4 in major jurisdictions.",
        ],
        "accent": "#DB2777",
        "accent_name": "Magenta",
        "overall_assessment": (
            "**Resilience is becoming a product feature, not a compliance line item.** The most expensive "
            "incidents of 2026 will not be breaches — they will be unexplained model behavior in regulated "
            "workflows. Invest in evidence pipelines now, or buy them later at 4x the cost."
        ),
        "next_id": "growth-engine",
    },
    {
        "id": "growth-engine",
        "order": 4,
        "chapter_label": "Chapter 04",
        "category": "Revenue Operations",
        "num": "04",
        "headline": "Growth is no longer a funnel. It's a feedback loop.",
        "intro": (
            "The linear funnel — awareness, consideration, decision — has been replaced by overlapping "
            "loops where product usage, community influence, and partner motion compound into pipeline. "
            "The teams winning this cycle have rebuilt go-to-market around a single, accountable metric: "
            "compounding contribution margin per active customer."
        ),
        "watch_for": [
            "Product-qualified accounts outperforming MQLs by 6.4x in conversion.",
            "Community-led motion now sourcing 28% of mid-market expansion.",
            "Pricing experiments shipped weekly, not annually, in 41% of SaaS.",
            "Usage-based contracts crossing 60% adoption in infrastructure.",
            "Sales comp plans rebuilt around retained margin, not booked ARR.",
            "Field marketing being absorbed into developer relations functions.",
        ],
        "accent": "#10B981",
        "accent_name": "Emerald",
        "overall_assessment": (
            "**The funnel is dead; the flywheel is operational.** Marketing, sales, product, and finance "
            "share one operating system or they share one failure. Expect a quiet wave of CRO/COO "
            "consolidations as boards stop tolerating attribution arguments between functions."
        ),
        "next_id": "ai-operations",
    },
    {
        "id": "ai-operations",
        "order": 5,
        "chapter_label": "Chapter 05",
        "category": "AI Operations",
        "num": "05",
        "headline": "AI moved from the lab to the P&L. The org chart hasn't caught up.",
        "intro": (
            "Enterprise AI has crossed the line from pilot to production, but most operating models are "
            "still designed for a world of quarterly model retrains and centralized data science. This "
            "chapter examines the emerging pattern of *embedded AI cells* — small, accountable teams "
            "that own a metric, a model, and a margin contribution end-to-end."
        ),
        "watch_for": [
            "Inference cost now a line item in 73% of CFO operating reviews.",
            "Embedded AI cells outperforming central CoEs on time-to-value by 3.1x.",
            "Evaluation suites becoming the new code review for regulated outputs.",
            "Agentic workflows replacing 9–14% of mid-office headcount roles.",
            "Model lineage and provenance entering standard MSA language.",
            "GPU procurement moving from IT to treasury in capital-intensive firms.",
        ],
        "accent": "#8B5CF6",
        "accent_name": "Violet",
        "overall_assessment": (
            "**AI is now a balance-sheet decision.** The CIO-only era is ending. The companies extracting "
            "real margin from AI have already moved capacity planning, vendor risk, and evaluation into "
            "the same operating cadence as financial close. Everyone else is paying the *experimentation tax*."
        ),
        "next_id": "market-pulse",  # loop back
    },
]


# ── Lifecycle ─────────────────────────────────────────────────────────────
@app.on_event("startup")
async def seed_chapters():
    coll = db.chapters
    existing = await coll.count_documents({})
    if existing != len(SEED_CHAPTERS):
        await coll.delete_many({})
        await coll.insert_many([{**c} for c in SEED_CHAPTERS])
        logger.info("Seeded %d chapters", len(SEED_CHAPTERS))


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()


# ── Routes ────────────────────────────────────────────────────────────────
@api_router.get("/")
async def root():
    return {"service": "Helix Insights API", "status": "ok"}


@api_router.get("/chapters", response_model=List[Chapter])
async def list_chapters():
    docs = await db.chapters.find({}, {"_id": 0}).sort("order", 1).to_list(100)
    return [Chapter(**d) for d in docs]


@api_router.get("/chapters/{chapter_id}", response_model=Chapter)
async def get_chapter(chapter_id: str):
    doc = await db.chapters.find_one({"id": chapter_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Chapter not found")
    return Chapter(**doc)


@api_router.post("/status", response_model=Status)
async def create_status_check(payload: StatusCreate):
    obj = Status(**payload.model_dump())
    doc = obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return obj


@api_router.get("/status", response_model=List[Status])
async def get_status_checks():
    rows = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for r in rows:
        if isinstance(r['timestamp'], str):
            r['timestamp'] = datetime.fromisoformat(r['timestamp'])
    return rows


# ── Wire up ───────────────────────────────────────────────────────────────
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
