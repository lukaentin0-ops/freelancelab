from fastapi import APIRouter
from .endpoints import simulation

api_router = APIRouter()
api_router.include_router(simulation.router, prefix="/simulation", tags=["simulation"])