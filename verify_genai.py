from google import genai
import os
import sys

# Test script for GenAI migration
api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    # Try looking in .env file
    try:
        with open("backend/.env", "r") as f:
            for line in f:
                if line.startswith("GEMINI_API_KEY="):
                    api_key = line.split("=")[1].strip().strip('"').strip("'")
                    break
    except:
        pass

if api_key:
    try:
        client = genai.Client(api_key=api_key)
        print("SUCCESS: GenAI Client initialized successfully")
        # Try a simple text generation
        response = client.models.generate_content(model="gemini-1.5-flash", contents="Hello, this is a test.")
        print(f"SUCCESS: Generation test passed: {response.text[:20]}...")
    except Exception as e:
        print(f"FAILURE: Error during GenAI verification: {e}")
else:
    print("FAILURE: GEMINI_API_KEY not found in environment or .env")
