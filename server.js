const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const WebSocket = require('ws');

const root = __dirname;
const dataFile = path.join(root, 'class10g-data.json');
const port = Number(process.env.PORT) || 3000;
const secureCookies = process.env.NODE_ENV === 'production';
const adminUsername = process.env.ADMIN_USERNAME || 'admin';
const adminPassword = process.env.ADMIN_PASSWORD || '';

let pgPool = null;
if (process.env.DATABASE_URL) {
  const { Pool } = require('pg');
  pgPool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_SSL === 'false' ? false : { rejectUnauthorized: false }
  });
}

const memorySessions = new Map();

async function initializeDatabase() {
  if (!pgPool) return;
  await pgPool.query(`
    CREATE TABLE IF NOT EXISTS class10g_state (
      id INTEGER PRIMARY KEY,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS class10g_sessions (
      token TEXT PRIMARY KEY,
      role TEXT NOT NULL,
      account_name TEXT NOT NULL,
      expires_at TIMESTAMPTZ NOT NULL
    );
  `);
}

function normalizeProductionData(data) {
  if (!data || typeof data !== 'object') return data;
  return {
    ...data,
    settings: {
      className: '10г',
      grade: '10-р анги',
      academicYear: '2026–27',
      room: '322 тоот',
      classTeacher: 'Л.Норовринчин',
      classLeaders: 'Ган-Очир, Номуунзаяа',
      sportsLeader: 'Машчухал',
      artsLeader: 'Хангал',
      noticeTitle: 'A little classroom note',
      announcement: 'Remember to bring your books and return shared supplies to their home.',
      seatingFront: 'САМБАР · ЗУРАГТ',
      teacherDesk: 'Багшийн ширээ',
      seatColumns: 3,
      accent: 'sage',
      ...(data.settings || {})
    },
    activities: Array.isArray(data.activities)
      ? data.activities.map(activity => ({
          ...activity,
          members: Number(activity.members) || 0,
          sections: Array.isArray(activity.sections) ? activity.sections : []
        }))
      : [],
    cleaning: Array.isArray(data.cleaning)
      ? data.cleaning.map(item => ({
          ...item,
          team: Array.isArray(item.team) ? item.team : [],
          completed: Array.isArray(item.completed) ? item.completed : []
        }))
      : []
  };
}

async function readData() {
  if (pgPool) {
    const result = await pgPool.query('SELECT data FROM class10g_state WHERE id = 1');
    if (!result.rows.length) return null;
    return normalizeProductionData(result.rows[0].data);
  }
  if (!fs.existsSync(dataFile)) return null;
  return normalizeProductionData(JSON.parse(fs.readFileSync(dataFile, 'utf8')));
}

async function writeData(data) {
  data = normalizeProductionData(data);
  if (pgPool) {
    await pgPool.query(`
      INSERT INTO class10g_state (id, data, updated_at)
      VALUES (1, $1::jsonb, NOW())
      ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()
    `, [JSON.stringify(data)]);
    return;
  }
  const temporaryFile = `${dataFile}.tmp`;
  fs.writeFileSync(temporaryFile, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(temporaryFile, dataFile);
}

async function createSession(role, accountName) {
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  if (pgPool) {
    await pgPool.query(
      'INSERT INTO class10g_sessions (token, role, account_name, expires_at) VALUES ($1, $2, $3, $4)',
      [token, role, accountName, expiresAt]
    );
  } else {
    memorySessions.set(token, { role, accountName, expiresAt });
  }
  return token;
}

async function readSession(token) {
  if (!token) return null;
  if (pgPool) {
    const result = await pgPool.query(
      'SELECT role, account_name, expires_at FROM class10g_sessions WHERE token = $1',
      [token]
    );
    if (!result.rows.length) return null;
    const session = result.rows[0];
    if (new Date(session.expires_at).getTime() <= Date.now()) {
      await pgPool.query('DELETE FROM class10g_sessions WHERE token = $1', [token]);
      return null;
    }
    return { role: session.role, accountName: session.account_name };
  }
  const session = memorySessions.get(token);
  if (!session) return null;
  if (session.expiresAt.getTime() <= Date.now()) {
    memorySessions.delete(token);
    return null;
  }
  return { role: session.role, accountName: session.accountName };
}

async function deleteSession(token) {
  if (!token) return;
  if (pgPool) await pgPool.query('DELETE FROM class10g_sessions WHERE token = $1', [token]);
  else memorySessions.delete(token);
}

function parseCookies(header) {
  const cookies = {};
  for (const part of String(header || '').split(';')) {
    const separator = part.indexOf('=');
    if (separator === -1) continue;
    cookies[part.slice(0, separator).trim()] = decodeURIComponent(part.slice(separator + 1).trim());
  }
  return cookies;
}

function sessionCookie(token) {
  return `class10g_session=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Strict; Max-Age=${7 * 24 * 60 * 60}${secureCookies ? '; Secure' : ''}`;
}

function clearSessionCookie() {
  return `class10g_session=; HttpOnly; Path=/; SameSite=Strict; Max-Age=0${secureCookies ? '; Secure' : ''}`;
}

function sendJson(response, status, payload) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  response.end(JSON.stringify(payload));
}

function hasExpectedOrigin(request) {
  if (!secureCookies) return true;
  const host = request.headers.host;
  const origin = request.headers.origin;
  if (!origin) return true;
  try {
    const originUrl = new URL(origin);
    return originUrl.host === host;
  } catch (error) {
    return false;
  }
}

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);

  if (request.method === 'POST' && url.pathname === '/api/login') {
    let body = '';
    request.on('data', chunk => {
      body += chunk;
      if (body.length > 16 * 1024) request.destroy();
    });
    request.on('end', async () => {
      try {
        const credentials = JSON.parse(body);
        const role = credentials.role === 'admin' ? 'admin' : 'student';
        const accountName = String(credentials.accountName || '').trim();
        const password = String(credentials.password || '');

        if (role === 'admin') {
          let valid = false;
          if (adminPassword) valid = accountName === adminUsername && password === adminPassword;
          else {
            const data = await readData();
            valid = Boolean(data && data.accountCodes && data.accountCodes.admin
              && data.accountCodes.admin[accountName] === password);
          }
          if (!valid) return sendJson(response, 401, { error: 'Invalid login' });
          const token = await createSession(role, accountName);
          response.setHeader('Set-Cookie', sessionCookie(token));
          return sendJson(response, 200, { ok: true, role, accountName });
        }

        const data = await readData();
        const valid = Boolean(data && data.students && data.students.includes(accountName)
          && data.accountCodes && data.accountCodes.student
          && data.accountCodes.student[accountName] === password);
        if (!valid) return sendJson(response, 401, { error: 'Invalid login' });
        const token = await createSession(role, accountName);
        response.setHeader('Set-Cookie', sessionCookie(token));
        sendJson(response, 200, { ok: true, role, accountName });
      } catch (error) {
        sendJson(response, 400, { error: 'Invalid request' });
      }
    });
    return;
  }

  if (request.method === 'POST' && url.pathname === '/api/logout') {
    await deleteSession(parseCookies(request.headers.cookie).class10g_session);
    response.setHeader('Set-Cookie', clearSessionCookie());
    sendJson(response, 200, { ok: true });
    return;
  }

  const cookieSession = await readSession(parseCookies(request.headers.cookie).class10g_session);

  if (request.method === 'GET' && url.pathname === '/api/session') {
    sendJson(response, 200, cookieSession ? { authenticated: true, ...cookieSession } : { authenticated: false });
    return;
  }

  if (request.method === 'GET' && url.pathname === '/api/data') {
    if (!cookieSession) return sendJson(response, 401, { error: 'Login required' });
    try {
      const data = await readData();
      if (!data) return sendJson(response, 404, { error: 'Not initialized' });
      if (cookieSession.role === 'student') {
        const studentSafeData = JSON.parse(JSON.stringify(data));
        delete studentSafeData.accountCodes;
        return sendJson(response, 200, { data: studentSafeData });
      }
      sendJson(response, 200, { data });
    } catch (error) {
      sendJson(response, 500, { error: 'Could not read data' });
    }
    return;
  }

  if (request.method === 'PUT' && url.pathname === '/api/data') {
    if (!cookieSession) return sendJson(response, 401, { error: 'Login required' });
    if (cookieSession.role !== 'admin') return sendJson(response, 403, { error: 'Administrator role required' });
    if (!hasExpectedOrigin(request)) return sendJson(response, 403, { error: 'Invalid origin' });
    let body = '';
    request.on('data', chunk => {
      body += chunk;
      if (body.length > 5 * 1024 * 1024) request.destroy();
    });
    request.on('end', async () => {
      try {
        const data = JSON.parse(body);
        await writeData(data);
        const payload = JSON.stringify({ type: 'data', data });
        wss.clients.forEach(client => {
          if (client.readyState === WebSocket.OPEN) client.send(payload);
        });
        sendJson(response, 200, { ok: true });
      } catch (error) {
        sendJson(response, 400, { error: 'Invalid data' });
      }
    });
    return;
  }

  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405);
    response.end();
    return;
  }

  let requestedPath = url.pathname === '/' ? '/index.html' : url.pathname;
  requestedPath = decodeURIComponent(requestedPath);
  const filePath = path.resolve(root, `.${requestedPath}`);
  if (filePath !== root && !filePath.startsWith(`${root}${path.sep}`)) {
    response.writeHead(403);
    response.end();
    return;
  }
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    response.writeHead(404);
    response.end('Not found');
    return;
  }
  response.writeHead(200, {
    'Content-Type': mimeTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
    'Cache-Control': 'no-cache'
  });
  if (request.method === 'HEAD') response.end();
  else fs.createReadStream(filePath).pipe(response);
});

const wss = new WebSocket.Server({ noServer: true });

server.on('upgrade', async (request, socket, head) => {
  if (request.url !== '/ws') return socket.destroy();
  const session = await readSession(parseCookies(request.headers.cookie).class10g_session);
  if (!session) return socket.destroy();
  wss.handleUpgrade(request, socket, head, ws => wss.emit('connection', ws, request));
});

initializeDatabase()
  .then(() => server.listen(port, '0.0.0.0', () => {
    console.log(`Class 10G is running on port ${port}`);
  }))
  .catch(error => {
    console.error('Could not initialize database.', error);
    process.exit(1);
  });
