from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from database import engine, Base, FoodDB, get_db

from fastapi import FastAPI, Path, Depends, Query,HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from pydantic import BaseModel, Field, EmailStr, field_validator, computed_field, ConfigDict
from decimal import Decimal
from fastapi.middleware.cors import CORSMiddleware

class FoodCreate(BaseModel):
    id      : str = Field(...,min_length=1, max_length=10, examples=["S001"])
    name: str=Field(...,min_length=2,max_length=50)
    description: str | None = None
    price: Decimal = Field(...,gt=0)
    category: str=Field(...,min_length=2,max_length=50)
    is_available: bool =Field(...)

    @field_validator("name")
    @classmethod
    def check_name(cls, value):
        if not value.replace(" ", "").isalpha():
            raise ValueError("Name must contain only letters and spaces")
        
        return value.title()
class FoodUpdate(BaseModel):
    
    name: str| None=Field(None,min_length=2,max_length=50)
    description: str | None = None
    price: Decimal | None= Field(None,gt=0)
    category: str| None=Field(None,min_length=2,max_length=50)
    is_available: bool| None =Field(None)

    @field_validator("name")
    @classmethod
    def check_name(cls, value):#value="AnnayaIyer"
        if not value.replace(" ", "").isalpha():
            raise ValueError("Name must contain only letters and spaces")
        return value.title()

app= FastAPI(
    title = "QuickBite API",
    description="food ordering system api",
    version='1.0.0'
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.get("/foods")
def get_foods(db: Session = Depends(get_db)):
    return db.query(FoodDB).all()
@app.get('/')
def home():
    return{"message":"welcome"}


@app.get('/test-db')
def test_db(db:Session = Depends(get_db)):
    return {'message':'database session createed successfully'}


@app.get("/food/{food_id}")
def get_food(
    food_id : str = Path(..., description="The Id of the food"),
    db : Session = Depends(get_db)
):
    food = db.get(FoodDB, food_id)
    if food is None:
        raise HTTPException(status_code=404, detail=f"food with the Id '{food_id}' not found")
    return food
    

from sqlalchemy.exc import IntegrityError
@app.post('/Createfoods',status_code=201)
def create_food(food:FoodCreate, db:Session=Depends(get_db)):
    if db.get(FoodDB, food.id):
        raise HTTPException(status_code = 400, detail = f"food with the Id '{food.id}' already exists")
    new_food = FoodDB(**food.model_dump())
    db.add(new_food)
    db.commit()
    db.refresh(new_food)
    return new_food


@app.put('/Updatefoods/{food_id}', tags=["PUT ROUTES"])
def update_food(food_update:FoodUpdate,
                food_id : str = Path(..., description="The Id of the food"),
                db:Session=Depends(get_db)):
    food = db.get(FoodDB, food_id)
    if food is None:
        raise HTTPException(status_code=404, detail=f"food with the Id '{food_id}' does not exists..")

    changes = food_update.model_dump(exclude_unset=True) #only fields Sent course=Python

    for key , value in changes.items():
        setattr(food, key, value)
    db.add(food)
    db.commit()
    db.refresh(food)
    return food

@app.delete("/Deletefood/{food_id}", tags=["DELETE ROUTE"])
def Deletefood(food_id : str = Path(..., description="The Id of the food"),
                  db : Session = Depends(get_db)):
    
    food = db.get(FoodDB, food_id)
    if food is None:
        raise HTTPException(status_code=404, detail=f"food with the Id '{food_id}' not found")

    db.delete(food)
    db.commit()
    return {"message": f"food '{food_id}' deleted successfully"}