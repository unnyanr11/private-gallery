import os
import aiofiles
import hashlib
from datetime import datetime
from fastapi import APIRouter, UploadFile, File, Depends, Form, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session

from database import get_db
import models

router = APIRouter(prefix="/api")

# In a real scenario, this is loaded from settings table
UPLOAD_DIR = os.getenv("BACKUP_DIR", "./backups")
os.makedirs(UPLOAD_DIR, exist_ok=True)

async def calculate_hash(file_path: str) -> str:
    sha256_hash = hashlib.sha256()
    async with aiofiles.open(file_path, "rb") as f:
        while chunk := await f.read(8192):
            sha256_hash.update(chunk)
    return sha256_hash.hexdigest()

@router.post("/upload")
async def upload_media(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    created_at: str = Form(...),
    db: Session = Depends(get_db)
):
    try:
        # Determine organization (Year/Month based)
        date_obj = datetime.fromtimestamp(int(created_at)/1000) if created_at.isdigit() else datetime.now()
        folder_path = os.path.join(UPLOAD_DIR, str(date_obj.year), f"{date_obj.month:02d}")
        os.makedirs(folder_path, exist_ok=True)
        
        file_path = os.path.join(folder_path, file.filename)
        
        # Save file directly without modification
        async with aiofiles.open(file_path, 'wb') as out_file:
            content = await file.read()
            await out_file.write(content)
            
        file_hash = await calculate_hash(file_path)
        
        # Deduplication check
        existing = db.query(models.Media).filter(models.Media.id == file_hash).first()
        if existing:
            os.remove(file_path)
            return {"status": "duplicate", "id": file_hash}
            
        db_media = models.Media(
            id=file_hash,
            filename=file.filename,
            original_path=file_path,
            mime_type=file.content_type,
            size_bytes=os.path.getsize(file_path),
            is_video=file.content_type.startswith('video/')
        )
        db.add(db_media)
        db.commit()
        
        # Background task for thumbnail generation could be added here
        
        return {"status": "success", "id": file_hash}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/gallery")
def get_gallery(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    media = db.query(models.Media).order_by(models.Media.created_at.desc()).offset(skip).limit(limit).all()
    return media

@router.get("/status")
def get_server_status(db: Session = Depends(get_db)):
    total_files = db.query(models.Media).count()
    return {
        "status": "online",
        "total_files": total_files,
        "storage_used": "10.5 GB", # Mocked for dashboard
        "version": "1.0.0"
    }
