# core/moderation_logic.py
# This is the final, robust, Hugging Face version.

import requests

def get_toxicity_analysis_bert(text, api_token):
    """
    Analyzes text using the Hugging Face toxic-bert model.
    This is the definitive version with robust error handling.
    """
    API_URL = "https://api-inference.huggingface.co/models/unitary/toxic-bert"
    headers = {"Authorization": f"Bearer {api_token}"}
    payload = {"inputs": text}

    print(f"--- Sending to Hugging Face API: '{text}' ---")
    
    try:
        response = requests.post(API_URL, headers=headers, json=payload, timeout=20)
        response.raise_for_status() # This will raise an error for bad status codes
        
        result = response.json()
        print(f"--- API Success! Raw Response: {result} ---")
        
        toxicity_score = 0.0
        if isinstance(result, list) and len(result) > 0 and isinstance(result[0], list):
            for label_dict in result[0]:
                if label_dict.get('label', '').lower() == 'toxic':
                    toxicity_score = label_dict.get('score', 0.0)
                    print(f"--- Extracted Toxicity Score: {toxicity_score:.4f} ---")
                    break
        else:
             print("--- API Warning: Response format was not as expected. ---")

        return toxicity_score

    except requests.exceptions.HTTPError as http_err:
        print(f"❌ HTTP ERROR from API: {http_err.response.status_code} - {http_err.response.text}")
        print("❌ This might be a model loading issue on Hugging Face. Please try again in a minute.")
        return 0.0 # Return safe score
    except requests.exceptions.RequestException as e:
        print(f"❌ NETWORK ERROR: Could not connect to Hugging Face API. Error: {e}")
        return 0.0