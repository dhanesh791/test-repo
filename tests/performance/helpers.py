import os
from typing import Dict, Any


def get_base_url() -> str:
    """
    Get and validate the base URL from environment variable.
    
    Returns:
        str: The base URL for the API.
    
    Raises:
        RuntimeError: If API_BASE_URL is not set.
    """
    host = os.getenv('API_BASE_URL')
    if not host:
        raise RuntimeError('API_BASE_URL must be set')
    return host


def seed_wishlist_data(username: str, item_name: str, client) -> None:
    """
    Seed prerequisite data for wishlist scenarios.
    
    Args:
        username (str): The username for the wishlist.
        item_name (str): The item to be added to the wishlist.
        client: The HTTP client to make requests.
    """
    # Ensure the item exists in the wishlist before performing operations
    payload = {'username': username, 'item_name': item_name}
    client.post('/api/wishlist/save', json=payload, catch_response=True)


def prepare_test_data(test_data: Dict[str, Any], username: str, item_name: str, item_names: list = None) -> Dict[str, Any]:
    """
    Prepare test data by substituting tokens with actual values.
    
    Args:
        test_data (Dict[str, Any]): The template test data.
        username (str): The username to substitute.
        item_name (str): The item name to substitute.
        item_names (list): List of item names to substitute.
        
    Returns:
        Dict[str, Any]: The prepared test data.
    """
    prepared_data = test_data.copy()
    
    if '<username>' in str(prepared_data):
        prepared_data = replace_token(prepared_data, '<username>', username)
    
    if '<item_name>' in str(prepared_data):
        prepared_data = replace_token(prepared_data, '<item_name>', item_name)
    
    if '<item_name_1>' in str(prepared_data) or '<item_name_2>' in str(prepared_data) or '<item_name_3>' in str(prepared_data):
        if item_names:
            prepared_data = replace_tokens(prepared_data, ['<item_name_1>', '<item_name_2>', '<item_name_3>'], item_names)
    
    return prepared_data


def replace_token(data: Dict[str, Any], token: str, value: str) -> Dict[str, Any]:
    """
    Replace a single token in the data structure.
    
    Args:
        data (Dict[str, Any]): The data structure to process.
        token (str): The token to replace.
        value (str): The value to replace with.
        
    Returns:
        Dict[str, Any]: The data with token replaced.
    """
    if isinstance(data, dict):
        return {k: replace_token(v, token, value) for k, v in data.items()}
    elif isinstance(data, list):
        return [replace_token(item, token, value) for item in data]
    elif isinstance(data, str):
        return data.replace(token, value)
    else:
        return data


def replace_tokens(data: Dict[str, Any], tokens: list, values: list) -> Dict[str, Any]:
    """
    Replace multiple tokens in the data structure.
    
    Args:
        data (Dict[str, Any]): The data structure to process.
        tokens (list): List of tokens to replace.
        values (list): List of values to replace with.
        
    Returns:
        Dict[str, Any]: The data with tokens replaced.
    """
    result = data
    for token, value in zip(tokens, values):
        result = replace_token(result, token, value)
    return result