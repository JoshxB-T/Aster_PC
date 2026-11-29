from decimal import Decimal
from typing import Annotated, Literal

from pydantic import BaseModel, Field


class CategoryResponse(BaseModel):
    id: int
    name: str

    model_config = {
        "from_attributes": True
    }
    

class ProductResponse(BaseModel):
    id: int
    name: str
    unit_price: Decimal | None
    active: bool
    category: CategoryResponse

    model_config = {
        "from_attributes": True
    }
    

class ProductListResponse(BaseModel):
    items: list[ProductResponse]
    total: int
    limit: int
    offset: int


class CPUDetailsResponse(BaseModel):
    type: Literal["cpu"] = "cpu"
    core_count: int
    core_clock: Decimal
    boost_clock: Decimal | None
    microarchitecture: str
    tdp: int
    graphics: str | None
    
    model_config = {
        "from_attributes": True
    }


class GPUDetailsResponse(BaseModel):
    type: Literal["gpu"] = "gpu"
    chipset: str
    memory: Decimal
    core_clock: int | None
    boost_clock: int | None
    color: str | None
    length: int | None
    
    model_config = {
        "from_attributes": True
    }


ProductDetails = Annotated[
    CPUDetailsResponse
    | GPUDetailsResponse,
    Field(discriminator="type")
]


class ProductDetailResponse(ProductResponse):
    details: ProductDetails | None
