from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime
from sqlalchemy.sql import func
from database import Base

class Media(Base):
    __tablename__ = "media"

    id = Column(String, primary_key=True, index=True) # SHA-256 hash
    filename = Column(String)
    original_path = Column(String)
    mime_type = Column(String)
    size_bytes = Column(Integer)
    width = Column(Integer, nullable=True)
    height = Column(Integer, nullable=True)
    duration = Column(Float, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    is_video = Column(Boolean, default=False)

class ServerSettings(Base):
    __tablename__ = "settings"
    
    key = Column(String, primary_key=True)
    value = Column(String)
