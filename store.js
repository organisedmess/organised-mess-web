// objectsby.organisedmess.studio — the store, under construction, by invite only.
// One shared password lets people in; there are no accounts.
//
//  · secret STORE_PASSWORD (set in the Cloudflare dashboard, never here): the password. Until it is set the store
//    is shut to everyone.
//  · the right password sets a cookie for 30 days. It is signed with the password, so changing it shuts everyone out again.
//  · 8 wrong tries from one address lock it out for 30 minutes (counter store-fail:<ip> in TOOLS_KV).
//  · only the shared files (/css, /js, /fonts, /assets) are open, because the page outside needs them. Anything that
//    belongs to the store goes in site/objectsby/, never in those folders.
// To open the store: remove the gate in storeHost(), the robots.txt block and the noindex header.
import { sameString, bounce, escHtml } from './auth.js';

const STORE = '/objectsby', HOST = 'objectsby.organisedmess.studio', COOKIE = 'om_store';
const DAYS = 30, MAX_FAILS = 8, LOCK_S = 30 * 60;
const enc = new TextEncoder();

// is this path the store's folder, however it is spelled (%6fbjectsby, //objectsby)?
export function isStorePath(p) {
	try { p = decodeURIComponent(p); } catch (e) {}
	p = p.replace(/[\\/]+/g, '/');
	return p === STORE || p.startsWith(STORE + '/');
}
export const toStore = () => new Response(null, { status: 302, headers: { Location: 'https://' + HOST + '/', 'Cache-Control': 'no-store' } });

async function sign(env, exp) {
	const key = await crypto.subtle.importKey('raw', enc.encode('om-store-v1\u0000' + env.STORE_PASSWORD), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
	return [...new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(String(exp))))].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function invited(request, env) {
	const m = (request.headers.get('Cookie') || '').match(new RegExp('(?:^|;\\s*)' + COOKIE + '=(\\d{13})\\.([0-9a-f]{64})(?:;|$)'));
	if (!m || Number(m[1]) < Date.now()) return false;
	return sameString(m[2], await sign(env, m[1]));
}
function nextPath(v) {
	v = String(v || '');
	return /^\/(?![\\/])[^\s\\]*$/.test(v) && !/^\/enter\b/.test(v) ? v : '/';
}
// the page people see from outside: the store's own look, with the password on it
function door(next, error, status, shut) {
	return new Response(`<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>Objects by Organised Mess</title>
	<meta name="robots" content="noindex, nofollow">
	<meta name="theme-color" content="#f2f2f2">
	<link rel="icon" href="/assets/favicon.ico" sizes="16x16 32x32">
	<link rel="preload" href="/fonts/ABCGaisyrEdu-Light.woff2" as="font" type="font/woff2" crossorigin>
	<link rel="stylesheet" href="/css/site.css">
	<style>
		.bar > * { opacity: 1; filter: none; transition: none; }   /* site.css hides these until js/site.js runs */
		.bar-bottom { display: flex; }
		.intro { font-size: clamp(28px, 2.4vw, 42px); }
		.door { margin: clamp(28px, 4vw, 48px) 0 0; width: min(100%, 360px); }
		.door .pill { display: flex; width: 100%; height: 52px; padding: 0 5px 0 20px; gap: 8px; font-size: 16px; }
		.door input[type=password] { flex: 1 1 auto; min-width: 0; height: 100%; padding: 0; border: 0; outline: 0; background: none; color: inherit; font: inherit; }
		.door input::placeholder { color: var(--ink); opacity: 0.7; }
		.door .pill:focus-within { border-color: var(--ink); }
		.door button { flex: none; height: 40px; padding: 0 20px; border: 0; border-radius: 999px; background: var(--ink); color: var(--paper); font: inherit; cursor: pointer; }
		.door p { margin: 12px 0 0 20px; font-size: 15px; }
	</style>
	<script src="/js/ground.js" defer></script>
</head>
<body class="home">
<main class="page page-home">
	<div class="backdrop clip"><div class="backdrop-contents"><div data-backdrop="ground" data-color-a="#ececec" data-color-b="#b4b4b4"></div></div></div>
	<div class="page-content">
		<h1 class="intro">
			<span class="para">Objects by Organised Mess.</span>
			<span class="para">Under construction, by invite only.</span>
		</h1>
${shut ? '' : `		<form class="door" method="post" action="/enter">
			<input type="hidden" name="next" value="${escHtml(next)}">
			<div class="pill"><input name="password" type="password" aria-label="Password" placeholder="Password" autocomplete="off" required${error ? ' aria-describedby="door-error" aria-invalid="true"' : ''}><button type="submit">Enter</button></div>
${error ? `			<p id="door-error" role="alert">${escHtml(error)}</p>` : ''}
		</form>`}
	</div>
</main>
<footer class="bar bar-bottom">
	<a class="pill" href="https://organisedmess.studio/">Organised Mess&nbsp;<span class="arr arr-ext">↗</span></a>
</footer>
</body>
</html>`, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } });
}

async function enter(request, env) {
	const f = {};
	try { (await request.formData()).forEach((v, k) => { f[k] = String(v); }); } catch (e) {}
	const next = nextPath(f.next), key = 'store-fail:' + (request.headers.get('CF-Connecting-IP') || 'unknown');
	const fails = env.TOOLS_KV ? parseInt(await env.TOOLS_KV.get(key), 10) || 0 : 0;
	if (fails >= MAX_FAILS) return door(next, 'Too many tries. Wait half an hour and try again.', 429);
	if (!(await sameString(f.password || '', env.STORE_PASSWORD))) {
		if (env.TOOLS_KV) await env.TOOLS_KV.put(key, String(fails + 1), { expirationTtl: LOCK_S });
		return door(next, 'That’s not the password.', 401);
	}
	const exp = Date.now() + DAYS * 86400e3;
	return bounce(next, `${COOKIE}=${exp}.${await sign(env, exp)}; Path=/; Expires=${new Date(exp).toUTCString()}; HttpOnly; SameSite=Lax; Secure`);
}

// / is site/objectsby/index.html. Nothing else on this host reaches the main site or the internal area: any other
// path is looked up under site/objectsby/ and 404s if it isn't there.
export async function storeHost(request, env, url) {
	const p = url.pathname;
	if (p === '/robots.txt') return new Response('User-agent: *\nDisallow: /\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
	if ((/^\/(css|js|fonts|assets)\//.test(p) && !/%|\\|\/\//.test(p)) || /^\/(favicon\.ico|apple-touch-icon\.png)$/.test(p)) return env.ASSETS.fetch(request);
	if (!env.STORE_PASSWORD) return door('/', '', 503, true);
	if (p === '/enter' && request.method === 'POST') return enter(request, env);
	if (!(await invited(request, env))) return door(nextPath(p + url.search), '', 401);
	if (p === '/enter') return bounce('/');

	const to = new URL(url);
	to.pathname = STORE + p;
	const res = await env.ASSETS.fetch(new Request(to.toString(), request));
	const out = new Response(res.body, res);
	const loc = res.headers.get('Location');
	if (loc) {
		const l = new URL(loc, to);
		if (l.pathname.startsWith(STORE + '/')) out.headers.set('Location', l.pathname.slice(STORE.length) + l.search);
	}
	out.headers.set('Cache-Control', 'private, no-store');
	out.headers.set('X-Robots-Tag', 'noindex, nofollow');
	return out;
}
