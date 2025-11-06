import json
import os
import re
import requests
import time

time_pattern = re.compile(r'^d{4}-d{2}-d{2}Td{2}:d{2}:d{2}.d+Z$')


def test_health_endpoint(api_base_url):
    r = requests.get(f'{api_base_url}/health')
    assert r.status_code == 200
    body = r.json()
    assert body['status'] == 'ok'
    assert time_pattern.match(body['time'])


def test_valid_purchase_event_ingestion(api_base_url):
    # Ingest a valid purchase event
    event_data = {
        'user_id': 'u1',
        'consent_given': True,
        'category': 'books',
        'price': 9.99
    }
    r = requests.post(f'{api_base_url}/events', json=event_data)
    assert r.status_code == 200
    body = r.json()
    assert body['status'] == 'ok'
    assert body['inserted_count'] == 1
    assert body['rejected_count'] == 0

    # List events to verify count >= 1
    r = requests.get(f'{api_base_url}/events')
    assert r.status_code == 200
    body = r.json()
    assert 'count' in body
    assert body['count'] >= 1


def test_privacy_officer_scenario(api_base_url):
    # Ingest an event with consent_given=false
    event_data = {
        'user_id': 'u2',
        'consent_given': False,
        'category': 'electronics',
        'price': 199.99
    }
    r = requests.post(f'{api_base_url}/events', json=event_data)
    assert r.status_code == 200
    body = r.json()
    assert body['inserted_count'] == 0
    assert body['rejected_count'] == 1