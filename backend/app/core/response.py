from typing import Generic, Optional, TypeVar

from pydantic import BaseModel

DataT = TypeVar("DataT")


class StandardResponse(BaseModel, Generic[DataT]):
    success: bool = True
    message: str = "OK"
    data: Optional[DataT] = None


def ok(data: Optional[DataT] = None, message: str = "OK") -> StandardResponse[DataT]:
    return StandardResponse[DataT](success=True, message=message, data=data)
