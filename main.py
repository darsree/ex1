from fastapi import FastAPI
from routers import auth

app = FastAPI(title="Trakr API")

app.include_router(auth.router, prefix="/auth", tags=["Auth"])

@app.get("/")
def root():
    return {"status": "ok", "app": "Trakr API"}