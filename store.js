// objectsby.organisedmess.studio — the store, behind one shared password while it is being built.
//
//  · secret STORE_PASSWORD (set in the Cloudflare dashboard, never here): the password. Until it is set the store
//    is shut to everyone.
//  · signing in sets a cookie for 30 days. It is signed with the password, so changing the password signs everyone out.
//  · 8 wrong tries from one address lock it out for 30 minutes (counter store-fail:<ip> in TOOLS_KV).
//  · only the shared files (/css, /js, /fonts, /assets) are open, because the sign-in page needs them. Anything that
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
async function signedIn(request, env) {
	const m = (request.headers.get('Cookie') || '').match(new RegExp('(?:^|;\\s*)' + COOKIE + '=(\\d{13})\\.([0-9a-f]{64})(?:;|$)'));
	if (!m || Number(m[1]) < Date.now()) return false;
	return sameString(m[2], await sign(env, m[1]));
}
function nextPath(v) {
	v = String(v || '');
	return /^\/(?![\\/])[^\s\\]*$/.test(v) && !/^\/log(in|out)\b/.test(v) ? v : '/';
}
function gate(page, next, error, status) {
	const body = `			<form class="tools-login-form" method="post" action="/login">
				<p class="tools-login-intro">The store isn’t open yet.</p>
				<input type="hidden" name="next" value="${escHtml(next)}">
				<div class="field"><label for="s-password">Password</label><input id="s-password" name="password" type="password" autocomplete="current-password" required autofocus></div>
				<div class="tools-login-actions"><button class="tools-send" type="submit">Go in</button>${error ? `<p class="tools-login-error" role="alert">${escHtml(error)}</p>` : ''}</div>
			</form>`;
	return page('Objects', body, STUDIO, status);
}
const STUDIO = '<a class="pill" href="https://organisedmess.studio/"><span class="arr arr-back">←</span>&nbsp;Organised Mess</a>';

async function login(request, env, page) {
	const f = {};
	try { (await request.formData()).forEach((v, k) => { f[k] = String(v); }); } catch (e) {}
	const next = nextPath(f.next), key = 'store-fail:' + (request.headers.get('CF-Connecting-IP') || 'unknown');
	const fails = env.TOOLS_KV ? parseInt(await env.TOOLS_KV.get(key), 10) || 0 : 0;
	if (fails >= MAX_FAILS) return gate(page, next, 'Too many tries. Wait half an hour and try again.', 429);
	if (!(await sameString(f.password || '', env.STORE_PASSWORD))) {
		if (env.TOOLS_KV) await env.TOOLS_KV.put(key, String(fails + 1), { expirationTtl: LOCK_S });
		return gate(page, next, 'That’s not the password.', 401);
	}
	const exp = Date.now() + DAYS * 86400e3;
	return bounce(next, `${COOKIE}=${exp}.${await sign(env, exp)}; Path=/; Expires=${new Date(exp).toUTCString()}; HttpOnly; SameSite=Lax; Secure`);
}

// / is site/objectsby/index.html. Nothing else on this host reaches the main site or the internal area: any other
// path is looked up under site/objectsby/ and 404s if it isn't there.
export async function storeHost(request, env, url, page) {
	const p = url.pathname;
	if (p === '/robots.txt') return new Response('User-agent: *\nDisallow: /\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
	if ((/^\/(css|js|fonts|assets)\//.test(p) && !/%|\\|\/\//.test(p)) || /^\/(favicon\.ico|apple-touch-icon\.png)$/.test(p)) return env.ASSETS.fetch(request);
	if (!env.STORE_PASSWORD) return page('Objects', '			<div class="tools-login-form"><p class="tools-login-intro">The store isn’t open yet.</p></div>', STUDIO, 503);
	if (p === '/login' && request.method === 'POST') return login(request, env, page);
	if (p === '/logout') return bounce('/', COOKIE + '=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax; Secure');
	if (!(await signedIn(request, env))) return gate(page, nextPath(p + url.search), '', 401);
	if (p === '/login') return bounce('/');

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
