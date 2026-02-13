from fastapi import APIRouter
from logs import router as logs_router
from recommendations import router as rec_router

api_router = APIRouter()
api_router.include_router(logs_router, prefix="/v1", tags=["logs"])
api_router.include_router(rec_router, prefix="/v1", tags=["recommendations"])