try:
    from google import genai
    import os
    
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        print("GEMINI_API_KEY not found in environment, skipping live test.")
    else:
        client = genai.Client(api_key=api_key)
        print("google-genai client initialized successfully.")
    
    print("Migration verification complete.")
except ImportError as e:
    print(f"Import Error: {e}")
except Exception as e:
    print(f"Error: {e}")
