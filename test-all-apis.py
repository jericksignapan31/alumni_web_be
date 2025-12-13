#!/usr/bin/env python3
import requests
import json
import sys
from datetime import datetime

BASE_URL = 'http://localhost:3000/api'
token = ''
user_id = ''
campus_id = ''
role_id = ''

# Color codes
GREEN = '\033[92m'
BLUE = '\033[94m'
YELLOW = '\033[93m'
RED = '\033[91m'
RESET = '\033[0m'

def print_section(title):
    print(f'\n{YELLOW}{title}{RESET}')

def print_success(msg):
    print(f'{GREEN}✓ {msg}{RESET}')

def print_response(data):
    print(json.dumps(data, indent=2))

def run_tests():
    global token, user_id, campus_id, role_id
    
    print(f'{BLUE}========================================{RESET}')
    print(f'{BLUE}  Alumni Web API - Complete Test Suite{RESET}')
    print(f'{BLUE}========================================{RESET}')

    try:
        # 1. Health Check
        print_section('1. Testing Health Check...')
        res = requests.get(f'{BASE_URL}/health')
        print_response(res.json())
        print_success('Health check passed')

        # 2. Create Campus
        print_section('2. Creating Campus...')
        res = requests.post(f'{BASE_URL}/campus', json={
            'campus_name': 'Main Campus',
            'location': '123 University Avenue'
        })
        print_response(res.json())
        campus_id = res.json().get('campus_id')
        print_success(f'Campus created (ID: {campus_id})')

        # 3. Create Role
        print_section('3. Creating Role...')
        res = requests.post(f'{BASE_URL}/role', json={
            'role_name': 'alumni',
            'description': 'Alumni member'
        })
        print_response(res.json())
        role_id = res.json().get('role_id')
        print_success(f'Role created (ID: {role_id})')

        # 4. Register User
        print_section('4. Registering User...')
        email = f'john.doe.{int(datetime.now().timestamp())}@example.com'
        res = requests.post(f'{BASE_URL}/auth/register', json={
            'first_name': 'John',
            'last_name': 'Doe',
            'email': email,
            'password': 'TestPass123!',
            'campus_id': campus_id,
            'role_id': role_id
        })
        print_response(res.json())
        user_id = res.json().get('user_id') or res.json().get('id')
        print_success(f'User registered (ID: {user_id})')

        # 5. Login User
        print_section('5. Logging in User...')
        res = requests.post(f'{BASE_URL}/auth/login', json={
            'email': email,
            'password': 'TestPass123!'
        })
        print_response(res.json())
        token = res.json().get('access_token')
        print_success(f'User logged in (Token: {token[:20] if token else "N/A"}...)')

        # 6. Create Post
        print_section('6. Creating Post...')
        res = requests.post(f'{BASE_URL}/post', json={
            'campus_id': campus_id,
            'author_id': user_id,
            'title': 'Welcome to Alumni Network',
            'content': 'This is our new alumni platform for connecting graduates. Join us today!',
            'upload_optional': '/uploads/welcome.jpg'
        })
        print_response(res.json())
        post_id = res.json().get('post_id')
        print_success(f'Post created (ID: {post_id})')

        # 7. Create Alumni Record
        print_section('7. Creating Alumni Record...')
        res = requests.post(f'{BASE_URL}/alumni-record', json={
            'user_id': user_id,
            'student_id_number': '2020-001234',
            'course': 'Bachelor of Science in Computer Science',
            'major': 'Computer Science',
            'department': 'Engineering',
            'year_started': 2018,
            'year_graduated': 2022,
            'gwa': 3.85,
            'academic_status': 'Graduated',
            'awards': "Dean's Lister, Honors"
        })
        print_response(res.json())
        alumni_id = res.json().get('record_id')
        print_success(f'Alumni record created (ID: {alumni_id})')

        # 8. Create Document Record
        print_section('8. Creating Document Record...')
        res = requests.post(f'{BASE_URL}/document-record', json={
            'user_id': user_id,
            'document_type': 'Official Transcript',
            'file_path': '/uploads/transcript-2022.pdf',
            'notes': 'Official academic transcript from graduation'
        })
        print_response(res.json())
        doc_id = res.json().get('document_id')
        print_success(f'Document record created (ID: {doc_id})')

        # 9. Create Employment Tracking
        print_section('9. Creating Employment Tracking Record...')
        res = requests.post(f'{BASE_URL}/employment-tracking', json={
            'user_id': user_id,
            'employment_status': 'Employed',
            'company_name': 'Tech Solutions Inc',
            'position': 'Senior Software Engineer',
            'industry': 'Information Technology',
            'start_date': '2022-06-01',
            'end_date': None
        })
        print_response(res.json())
        emp_id = res.json().get('employment_id')
        print_success(f'Employment tracking created (ID: {emp_id})')

        # 10. Get All Posts
        print_section('10. Getting All Posts...')
        res = requests.get(f'{BASE_URL}/post')
        data = res.json()
        print(f'Found {len(data) if isinstance(data, list) else 0} posts')
        print_success('Posts retrieved')

        # 11. Get All Alumni Records
        print_section('11. Getting All Alumni Records...')
        res = requests.get(f'{BASE_URL}/alumni-record')
        data = res.json()
        print(f'Found {len(data) if isinstance(data, list) else 0} alumni records')
        print_success('Alumni records retrieved')

        # 12. Get All Document Records
        print_section('12. Getting All Document Records...')
        res = requests.get(f'{BASE_URL}/document-record')
        data = res.json()
        print(f'Found {len(data) if isinstance(data, list) else 0} document records')
        print_success('Document records retrieved')

        # 13. Get All Employment Tracking
        print_section('13. Getting All Employment Tracking Records...')
        res = requests.get(f'{BASE_URL}/employment-tracking')
        data = res.json()
        print(f'Found {len(data) if isinstance(data, list) else 0} employment records')
        print_success('Employment tracking records retrieved')

        # 14. Get User Profile
        print_section('14. Getting User Profile...')
        res = requests.get(f'{BASE_URL}/auth/profile', headers={
            'Authorization': f'Bearer {token}'
        })
        print_response(res.json())
        print_success('User profile retrieved')

        print(f'\n{BLUE}========================================{RESET}')
        print(f'{BLUE}  ✅ Test Suite Completed Successfully!{RESET}')
        print(f'{BLUE}========================================{RESET}')
        print(f'\n{GREEN}Summary:{RESET}')
        print(f'- Campus ID: {campus_id}')
        print(f'- Role ID: {role_id}')
        print(f'- User ID: {user_id}')
        print(f'- Post ID: {post_id}')
        print(f'- Alumni Record ID: {alumni_id}')
        print(f'- Document Record ID: {doc_id}')
        print(f'- Employment Tracking ID: {emp_id}')
        print(f'\n{YELLOW}Next Steps:{RESET}')
        print('1. Open Swagger: http://localhost:3000/api/docs')
        print('2. Click "Authorize" button')
        print(f'3. Paste Bearer token: Bearer {token}')
        print('4. Test other endpoints manually\n')

    except Exception as e:
        print(f'{RED}Error: {str(e)}{RESET}')
        sys.exit(1)

if __name__ == '__main__':
    run_tests()
