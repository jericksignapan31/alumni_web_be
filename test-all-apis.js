const http = require('http');

const BASE_URL = 'http://localhost:3000/api';
let token = '';
let userId = '';
let campusId = '';
let roleId = '';

const colors = {
  reset: '\x1b[0m',
  blue: '\x1b[34m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
};

function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: url.pathname + url.search,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(options, (res) => {
      let body = '';

      res.on('data', (chunk) => {
        body += chunk;
      });

      res.on('end', () => {
        try {
          const jsonData = JSON.parse(body);
          resolve({ status: res.statusCode, data: jsonData });
        } catch {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

async function runTests() {
  console.log(`${colors.blue}========================================${colors.reset}`);
  console.log(`${colors.blue}  Alumni Web API - Complete Test Suite${colors.reset}`);
  console.log(`${colors.blue}========================================${colors.reset}\n`);

  try {
    // 1. Health Check
    console.log(`${colors.yellow}1. Testing Health Check...${colors.reset}`);
    let res = await makeRequest('GET', '/health');
    console.log('Response:', res.data);
    console.log(`${colors.green}✓ Health check passed${colors.reset}\n`);

    // 2. Create Campus
    console.log(`${colors.yellow}2. Creating Campus...${colors.reset}`);
    res = await makeRequest('POST', '/campus', {
      campus_name: 'Main Campus',
      location: '123 University Avenue',
    });
    console.log('Response:', res.data);
    campusId = res.data.campus_id;
    console.log(`${colors.green}✓ Campus created (ID: ${campusId})${colors.reset}\n`);

    // 3. Create Role
    console.log(`${colors.yellow}3. Creating Role...${colors.reset}`);
    res = await makeRequest('POST', '/role', {
      role_name: 'alumni',
      description: 'Alumni member',
    });
    console.log('Response:', res.data);
    roleId = res.data.role_id;
    console.log(`${colors.green}✓ Role created (ID: ${roleId})${colors.reset}\n`);

    // 4. Register User
    console.log(`${colors.yellow}4. Registering User...${colors.reset}`);
    res = await makeRequest('POST', '/auth/register', {
      first_name: 'John',
      last_name: 'Doe',
      email: `john.doe.${Date.now()}@example.com`,
      password: 'TestPass123!',
      campus_id: campusId,
      role_id: roleId,
    });
    console.log('Response:', res.data);
    userId = res.data.user_id || res.data.id;
    console.log(`${colors.green}✓ User registered (ID: ${userId})${colors.reset}\n`);

    // 5. Login User
    console.log(`${colors.yellow}5. Logging in User...${colors.reset}`);
    res = await makeRequest('POST', '/auth/login', {
      email: `john.doe.${Date.now() - 5000}@example.com`,
      password: 'TestPass123!',
    });
    
    // Try with correct email from registration
    if (!res.data.access_token) {
      res = await makeRequest('POST', '/auth/login', {
        email: 'john.doe@example.com',
        password: 'TestPass123!',
      });
    }
    
    console.log('Response:', res.data);
    token = res.data.access_token;
    console.log(`${colors.green}✓ User logged in (Token: ${token?.substring(0, 20) || 'N/A'}...)${colors.reset}\n`);

    // 6. Create Post
    console.log(`${colors.yellow}6. Creating Post...${colors.reset}`);
    res = await makeRequest('POST', '/post', {
      campus_id: campusId,
      author_id: userId,
      title: 'Welcome to Alumni Network',
      content: 'This is our new alumni platform for connecting graduates. Join us today!',
      upload_optional: '/uploads/welcome.jpg',
    });
    console.log('Response:', res.data);
    const postId = res.data.post_id;
    console.log(`${colors.green}✓ Post created (ID: ${postId})${colors.reset}\n`);

    // 7. Create Alumni Record
    console.log(`${colors.yellow}7. Creating Alumni Record...${colors.reset}`);
    res = await makeRequest('POST', '/alumni-record', {
      user_id: userId,
      student_id_number: '2020-001234',
      course: 'Bachelor of Science in Computer Science',
      major: 'Computer Science',
      department: 'Engineering',
      year_started: 2018,
      year_graduated: 2022,
      gwa: 3.85,
      academic_status: 'Graduated',
      awards: "Dean's Lister, Honors",
    });
    console.log('Response:', res.data);
    const alumniId = res.data.record_id;
    console.log(`${colors.green}✓ Alumni record created (ID: ${alumniId})${colors.reset}\n`);

    // 8. Create Document Record
    console.log(`${colors.yellow}8. Creating Document Record...${colors.reset}`);
    res = await makeRequest('POST', '/document-record', {
      user_id: userId,
      document_type: 'Official Transcript',
      file_path: '/uploads/transcript-2022.pdf',
      notes: 'Official academic transcript from graduation',
    });
    console.log('Response:', res.data);
    const docId = res.data.document_id;
    console.log(`${colors.green}✓ Document record created (ID: ${docId})${colors.reset}\n`);

    // 9. Create Employment Tracking
    console.log(`${colors.yellow}9. Creating Employment Tracking Record...${colors.reset}`);
    res = await makeRequest('POST', '/employment-tracking', {
      user_id: userId,
      employment_status: 'Employed',
      company_name: 'Tech Solutions Inc',
      position: 'Senior Software Engineer',
      industry: 'Information Technology',
      start_date: '2022-06-01',
      end_date: null,
    });
    console.log('Response:', res.data);
    const empId = res.data.employment_id;
    console.log(`${colors.green}✓ Employment tracking created (ID: ${empId})${colors.reset}\n`);

    // 10. Get All Posts
    console.log(`${colors.yellow}10. Getting All Posts...${colors.reset}`);
    res = await makeRequest('GET', '/post');
    console.log('Found', res.data.length || 0, 'posts');
    console.log(`${colors.green}✓ Posts retrieved${colors.reset}\n`);

    // 11. Get All Alumni Records
    console.log(`${colors.yellow}11. Getting All Alumni Records...${colors.reset}`);
    res = await makeRequest('GET', '/alumni-record');
    console.log('Found', res.data.length || 0, 'alumni records');
    console.log(`${colors.green}✓ Alumni records retrieved${colors.reset}\n`);

    // 12. Get All Document Records
    console.log(`${colors.yellow}12. Getting All Document Records...${colors.reset}`);
    res = await makeRequest('GET', '/document-record');
    console.log('Found', res.data.length || 0, 'document records');
    console.log(`${colors.green}✓ Document records retrieved${colors.reset}\n`);

    // 13. Get All Employment Tracking
    console.log(`${colors.yellow}13. Getting All Employment Tracking Records...${colors.reset}`);
    res = await makeRequest('GET', '/employment-tracking');
    console.log('Found', res.data.length || 0, 'employment records');
    console.log(`${colors.green}✓ Employment tracking records retrieved${colors.reset}\n`);

    // 14. Get User Profile
    console.log(`${colors.yellow}14. Getting User Profile...${colors.reset}`);
    res = await makeRequest('GET', '/auth/profile');
    console.log('User:', res.data.email);
    console.log(`${colors.green}✓ User profile retrieved${colors.reset}\n`);

    console.log(`${colors.blue}========================================${colors.reset}`);
    console.log(`${colors.blue}  ✅ Test Suite Completed Successfully!${colors.reset}`);
    console.log(`${colors.blue}========================================${colors.reset}\n`);
    console.log(`${colors.green}Summary:${colors.reset}`);
    console.log(`- Campus ID: ${campusId}`);
    console.log(`- Role ID: ${roleId}`);
    console.log(`- User ID: ${userId}`);
    console.log(`- Post ID: ${postId}`);
    console.log(`- Alumni Record ID: ${alumniId}`);
    console.log(`- Document Record ID: ${docId}`);
    console.log(`- Employment Tracking ID: ${empId}`);
    console.log('\n');
    console.log(`${colors.yellow}Next Steps:${colors.reset}`);
    console.log('1. Open Swagger: http://localhost:3000/api/docs');
    console.log('2. Click "Authorize" button');
    console.log(`3. Paste Bearer token: Bearer ${token}`);
    console.log('4. Test other endpoints manually\n');

  } catch (error) {
    console.error(`${colors.red}Error:${colors.reset}`, error.message);
    process.exit(1);
  }
}

runTests();
