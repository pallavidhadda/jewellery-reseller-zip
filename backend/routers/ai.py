from google import genai
from google.genai import types
import os
import json
from datetime import datetime
from fastapi import APIRouter, UploadFile, File, HTTPException, Depends, status
from sqlalchemy.orm import Session
from sqlalchemy import func
from PIL import Image
import io

from database.database import get_db
from database.models import User, AIUsageLog
from routers.auth import get_current_active_user

router = APIRouter(prefix="/ai", tags=["AI"])

# Configure Gemini
api_key = os.getenv("GEMINI_API_KEY")
client = None
if api_key:
    client = genai.Client(api_key=api_key)

generation_config = {
    "temperature": 0.4,
    "top_p": 1,
    "top_k": 32,
    "max_output_tokens": 1024,
}

safety_settings = [
    types.SafetySetting(
        category="HARM_CATEGORY_HARASSMENT",
        threshold="BLOCK_MEDIUM_AND_ABOVE"
    ),
    types.SafetySetting(
        category="HARM_CATEGORY_HATE_SPEECH",
        threshold="BLOCK_MEDIUM_AND_ABOVE"
    ),
    types.SafetySetting(
        category="HARM_CATEGORY_SEXUALLY_EXPLICIT",
        threshold="BLOCK_MEDIUM_AND_ABOVE"
    ),
    types.SafetySetting(
        category="HARM_CATEGORY_DANGEROUS_CONTENT",
        threshold="BLOCK_MEDIUM_AND_ABOVE"
    ),
]

# Prompt for Jewelry Analysis
JEWELRY_PROMPT = """
You are an expert gemologist and jewelry appraiser. Analyze this image and provide a JSON response with the following fields:
- name: A creative, marketing-friendly name for this piece (e.g., "Royal Kundan Choker").
- description: A sophisticated 2-sentence description suitable for a luxury jewelry store.
- category: The specific category (Necklace, Earrings, Ring, Bangle, etc.).
- material: The primary material (Gold, Silver, Artificial, Polki, etc.).
- gemstone: Any visible gemstones (Diamond, Ruby, Emerald, None).
- style: The style (Traditional, Modern, Minimalist, Antique).
- color: The primary color.

Return ONLY the JSON. No markdown formatting.
"""

@router.post("/analyze-product")
async def analyze_product(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Analyze a jewelry image using Gemini and return product details."""
    
    if not client:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="AI service is not configured (Missing API Key)."
        )

    # 1. Rate Limiting Check
    # Global Limit (Free Tier Safety) - e.g., 100 requests/day
    today = datetime.utcnow().date()
    global_usage = db.query(func.count(AIUsageLog.id)).filter(
        func.date(AIUsageLog.timestamp) == today
    ).scalar()
    
    if global_usage >= 100:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Global AI usage limit reached for today. Please try again tomorrow or enter details manually."
        )

    # User Limit - e.g., 10 requests/day per user
    user_usage = db.query(func.count(AIUsageLog.id)).filter(
        AIUsageLog.user_id == current_user.id,
        func.date(AIUsageLog.timestamp) == today
    ).scalar()

    if user_usage >= 10:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="You have reached your daily AI analysis limit. Please enter details manually."
        )

    # 2. Process Image
    try:
        content = await file.read()
        image = Image.open(io.BytesIO(content))
        
        # 3. Call Gemini API
        response = client.models.generate_content(
            model="gemini-1.5-flash",
            contents=[JEWELRY_PROMPT, image],
            config=types.GenerateContentConfig(
                generation_config=generation_config,
                safety_settings=safety_settings,
            )
        )
        
        # 4. Parse Response
        try:
            # Clean up potential markdown code blocks
            text = response.text.strip()
            if text.startswith("```json"):
                text = text[7:-3]
            elif text.startswith("```"):
                text = text[3:-3]
            
            result = json.loads(text)
            
        except json.JSONDecodeError:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to parse AI response. Please try again."
            )

        # 5. Log Usage
        log = AIUsageLog(
            user_id=current_user.id,
            action="analyze_product",
            model_name="gemini-1.5-flash",
            tokens_used=0  # Gemini doesn't always return token count in simple response, keep 0 for now
        )
        db.add(log)
        db.commit()

        return result

    except Exception as e:
        print(f"AI Error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"AI Analysis failed: {str(e)}"
        )
