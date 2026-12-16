/*! Cartellino: feste dell'anno (motore di season-fx.ts, generato da tools/feste/compila.mjs) */
function seasonEngine(post) {
    const FALL_MS = 24000;
    const MELT_AT = 30000;
    const MELT_MS = 9000;
    const END_MS = 48000;
    const COUNT = { snow: 80, confetti: 55, flowers: 40, sun: 35 };
    const COL = 3;
    const HEAP_MAX = 11;
    const LIE_MAX = 60;
    const SETTLE_Z = 0.5;
    const STOP_REACH = 1.15;
    const ALWAYS_SHARE = 0.6;
    const CONFETTI = ["#d4af37", "#e9c862", "#b8892b", "#f2dc8c", "#1c1914", "#2e2a24", "#ffffff", "#fbf7ee"];
    const STARFISH = ["#f2835a", "#f4a259", "#e86a5c"];
    const SEA = [...STARFISH, "#f7e3cf", "#f4c7c3", "#fbe9d6"];
    const PETALS = ["#f7c6d4", "#fbe0ea", "#f2a7c0", "#fff3f7", "#e9c8f2", "#fde7a8"];
    const rand = (from, to) => from + Math.random() * (to - from);
    const LIGHT = (() => {
        const v = [-0.45, -0.65, 0.62];
        const n = Math.hypot(v[0], v[1], v[2]);
        return [v[0] / n, v[1] / n, v[2] / n];
    })();
    const rgbOf = (hex) => {
        const n = parseInt(hex.slice(1), 16);
        return [n >> 16, (n >> 8) & 255, n & 255];
    };
    const shade = (col, f) => {
        const t = f < 0 ? 0 : 255;
        const a = Math.abs(f);
        return [Math.round(col[0] + (t - col[0]) * a), Math.round(col[1] + (t - col[1]) * a), Math.round(col[2] + (t - col[2]) * a)];
    };
    const turn3 = (ax, ay, az) => {
        const ca = Math.cos(ax), sa = Math.sin(ax), cb = Math.cos(ay), sb = Math.sin(ay), cc = Math.cos(az), sc = Math.sin(az);
        return [cc * cb, cc * sb * sa - sc * ca, cc * sb * ca + sc * sa, sc * cb, sc * sb * sa + cc * ca, sc * sb * ca - cc * sa, -sb, cb * sa, cb * ca];
    };
    const METALS = ["#d4af37", "#e9c862", "#b8892b", "#f2dc8c"];
    const isWhite = (col) => col === "#ffffff" || col === "#fbf7ee";
    const confettoModel = (hex) => {
        const col = rgbOf(hex);
        const metal = METALS.includes(hex);
        const back = shade(col, metal ? -0.1 : isWhite(hex) ? -0.08 : 0.25);
        const faces = [];
        for (let i = 0; i < 4; i += 1) {
            const x0 = -1 + i / 2, x1 = -1 + (i + 1) / 2, z0 = 0.25 * Math.sin((i / 4) * Math.PI), z1 = 0.25 * Math.sin(((i + 1) / 4) * Math.PI);
            faces.push({ pts: [[x0, -0.47, z0], [x1, -0.47, z1], [x1, 0.47, z1], [x0, 0.47, z0]], col, back, metal, ambient: 0.55, edge: isWhite(hex) ? "rgba(90,80,60,0.25)" : "" });
        }
        return faces;
    };
    const ribbonModel = (hex) => {
        const col = rgbOf(hex);
        const back = shade(col, -0.2);
        const pt = (t, side) => {
            const a = t * 3.4 * Math.PI, r = 1.1 * (1 - t * 0.3);
            return [Math.cos(a) * r, t * 7 - 3.5 + side * 0.35, Math.sin(a) * r];
        };
        const faces = [];
        for (let i = 0; i < 20; i += 1)
            faces.push({ pts: [pt(i / 20, -1), pt((i + 1) / 20, -1), pt((i + 1) / 20, 1), pt(i / 20, 1)], col, back, metal: METALS.includes(hex), ambient: 0.5, edge: "" });
        return faces;
    };
    const crystalModel = () => {
        const col = [244, 248, 255], back = [230, 238, 250];
        const faces = [];
        const arm = (a, len, w, x0, y0) => {
            const ca = Math.cos(a), sa = Math.sin(a);
            const A = [x0, y0, 0.18], B = [x0 + ca * len, y0 + sa * len, 0.05];
            const L = [x0 + ca * len * 0.5 - sa * w, y0 + sa * len * 0.5 + ca * w, 0], R = [x0 + ca * len * 0.5 + sa * w, y0 + sa * len * 0.5 - ca * w, 0];
            faces.push({ pts: [A, L, B], col, back, metal: true, ambient: 0.72, edge: "" }, { pts: [A, B, R], col, back, metal: true, ambient: 0.72, edge: "" });
        };
        for (let k = 0; k < 6; k += 1) {
            const a = (k * Math.PI) / 3;
            arm(a, 1, 0.13, 0, 0);
            const bx = Math.cos(a) * 0.5, by = Math.sin(a) * 0.5;
            arm(a + 0.9, 0.26, 0.07, bx, by);
            arm(a - 0.9, 0.26, 0.07, bx, by);
        }
        return faces;
    };
    const petalModel = (hex) => {
        const col = rgbOf(hex);
        const back = shade(col, 0.45);
        const P = (u, v) => {
            const w = Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.95 + 0.05)), 0.7) * 0.75 * (1 - 0.25 * u);
            const notch = u > 0.97 ? -0.08 * (1 - Math.abs(v)) : 0;
            return [v * w, 1 - 2 * u + notch, 0.45 * v * v * w - 0.35 * u * u];
        };
        const faces = [];
        for (let i = 0; i < 6; i += 1)
            for (let j = 0; j < 4; j += 1) {
                const u0 = i / 6, u1 = (i + 1) / 6, v0 = -1 + j / 2, v1 = -1 + (j + 1) / 2;
                faces.push({ pts: [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)], col: shade(col, -0.18 + 0.5 * ((u0 + u1) / 2)), back, metal: false, ambient: 0.82, edge: "" });
            }
        return faces;
    };
    const starfishModel = (hex) => {
        const col = rgbOf(hex);
        const back = shade(col, 0.3);
        const faces = [];
        for (let k = 0; k < 5; k += 1) {
            const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5, b0 = a - Math.PI / 5, b1 = a + Math.PI / 5;
            const ridge = [0, 0.45, 0.8, 1].map((d) => [Math.cos(a) * d, Math.sin(a) * d, 0.32 * (1 - d * 0.85)]);
            const side = (s, d) => {
                const w = 0.3 * (1 - d * 0.75);
                return [Math.cos(a) * d - Math.sin(a) * s * w, Math.sin(a) * d + Math.cos(a) * s * w, 0.02];
            };
            const L = [[Math.cos(b0) * 0.36, Math.sin(b0) * 0.36, 0.05], side(-1, 0.45), side(-1, 0.8)];
            const R = [[Math.cos(b1) * 0.36, Math.sin(b1) * 0.36, 0.05], side(1, 0.45), side(1, 0.8)];
            for (let i = 0; i < 3; i += 1) {
                faces.push({ pts: i < 2 ? [ridge[i], L[i], L[i + 1], ridge[i + 1]] : [ridge[i], L[i], ridge[3]], col, back, metal: false, ambient: 0.68, edge: "" });
                faces.push({ pts: i < 2 ? [ridge[i], ridge[i + 1], R[i + 1], R[i]] : [ridge[i], ridge[3], R[i]], col, back, metal: false, ambient: 0.68, edge: "" });
            }
        }
        return faces;
    };
    const shellModel = (hex) => {
        const col = rgbOf(hex);
        const back = shade(col, -0.1);
        const ribs = 10;
        const P = (r, t) => {
            const a = -Math.PI * 0.85 + t * Math.PI * 0.7, rr = r * (1 + 0.06 * Math.cos(t * ribs * Math.PI));
            return [Math.cos(a) * rr * 1.2, 0.45 + Math.sin(a) * rr * 1.2, 0.35 * (1 - r * r) + 0.07 * r * Math.cos(t * ribs * Math.PI)];
        };
        const faces = [];
        for (let i = 0; i < 3; i += 1)
            for (let j = 0; j < ribs; j += 1)
                faces.push({ pts: [P(i / 3, j / ribs), P((i + 1) / 3, j / ribs), P((i + 1) / 3, (j + 1) / ribs), P(i / 3, (j + 1) / ribs)], col: shade(col, (0.25 * (i + 1)) / 3 - 0.1), back, metal: false, ambient: 0.8, edge: "" });
        return faces;
    };
    const models = new Map();
    const model = (key, make) => {
        let faces = models.get(key);
        if (!faces) {
            faces = make();
            models.set(key, faces);
        }
        return faces;
    };
    const draw3d = (c, x, y, scale, m, faces, alpha) => {
        const drawn = [];
        for (const f of faces) {
            const xs = [], ys = [];
            let z = 0;
            const P = [];
            for (const q of f.pts) {
                const px = m[0] * q[0] + m[1] * q[1] + m[2] * q[2], py = m[3] * q[0] + m[4] * q[1] + m[5] * q[2], pz = m[6] * q[0] + m[7] * q[1] + m[8] * q[2];
                P.push([px, py, pz]);
                z += pz;
                const k = scale * (300 / (300 - pz));
                xs.push(x + px * k);
                ys.push(y + py * k);
            }
            const ux = P[1][0] - P[0][0], uy = P[1][1] - P[0][1], uz = P[1][2] - P[0][2];
            const vx = P[2][0] - P[0][0], vy = P[2][1] - P[0][1], vz = P[2][2] - P[0][2];
            let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
            const nl = Math.hypot(nx, ny, nz) || 1;
            nx /= nl;
            ny /= nl;
            nz /= nl;
            let col = f.col;
            if (nz < 0) {
                nx = -nx;
                ny = -ny;
                nz = -nz;
                col = f.back;
            }
            const toLight = nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2];
            const diff = Math.max(0, toLight);
            const rz = nz * 2 * toLight - LIGHT[2];
            const spec = Math.pow(Math.max(0, rz), f.metal ? 18 : 40) * (f.metal ? 0.85 : 0.25);
            const k = f.ambient + (1 - f.ambient) * diff;
            const ch = (v) => Math.min(255, Math.round(v * k + 255 * spec));
            drawn.push({ xs, ys, z: z / f.pts.length, fill: `rgb(${ch(col[0])},${ch(col[1])},${ch(col[2])})`, edge: f.edge });
        }
        drawn.sort((a, b) => a.z - b.z);
        c.globalAlpha = alpha;
        for (const d of drawn) {
            c.beginPath();
            c.moveTo(d.xs[0], d.ys[0]);
            for (let i = 1; i < d.xs.length; i += 1)
                c.lineTo(d.xs[i], d.ys[i]);
            c.closePath();
            c.fillStyle = d.fill;
            c.fill();
            c.strokeStyle = d.edge || d.fill;
            c.lineWidth = d.edge ? 0.5 : 0.35;
            c.stroke();
        }
    };
    const shapeOf = (form, color) => {
        if (kind === "snow")
            return [model("crystal", crystalModel), 2.2];
        if (kind === "confetti")
            return form < 0.12 ? [model(`r${color}`, () => ribbonModel(color)), 1.2] : [model(`c${color}`, () => confettoModel(color)), 0.85];
        if (kind === "flowers")
            return [model(`p${color}`, () => petalModel(color)), 0.9];
        return STARFISH.includes(color) ? [model(`s${color}`, () => starfishModel(color)), 0.95] : [model(`h${color}`, () => shellModel(color)), 0.75];
    };
    const snowball = () => {
        const sprite = typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(64, 64) : document.createElement("canvas");
        sprite.width = sprite.height = 64;
        const sg = sprite.getContext("2d");
        sg.fillStyle = "rgba(70,85,110,0.18)";
        sg.beginPath();
        sg.arc(34.5, 36.5, 16.8, 0, Math.PI * 2);
        sg.fill();
        const fill = sg.createRadialGradient(25.6, 24.8, 1.6, 32, 32, 16);
        fill.addColorStop(0, "#ffffff");
        fill.addColorStop(0.65, "#f3f6fb");
        fill.addColorStop(1, "#d5deeb");
        sg.fillStyle = fill;
        sg.beginPath();
        sg.arc(32, 32, 16, 0, Math.PI * 2);
        sg.fill();
        return sprite;
    };
    let canvas = null;
    let g = null;
    let near = null;
    let gNear = null;
    let role = "all";
    const dirty = new Set();
    let melt = 1;
    let meltSent = 1;
    let kind = "snow";
    let always = false;
    let width = 0;
    let height = 0;
    let ratio = 1;
    let started = 0;
    let touring = false;
    let visible = true;
    let over = false;
    let flake = null;
    const tracks = new Map();
    const air = [];
    let boxesAt = 0;
    const resize = (w, h, r) => {
        if (r !== ratio)
            for (const track of tracks.values())
                track.stale = true;
        drawnAt = "";
        width = w;
        height = h;
        ratio = r;
        for (const target of [canvas, near]) {
            if (!target)
                continue;
            target.width = Math.round(width * ratio);
            target.height = Math.round(height * ratio);
        }
    };
    const make = (spawnAbove) => {
        const z = Math.pow(Math.random(), 0.7);
        const color = kind === "confetti" ? CONFETTI[Math.floor(Math.random() * CONFETTI.length)] : kind === "flowers" ? PETALS[Math.floor(Math.random() * PETALS.length)] : kind === "sun" ? SEA[Math.floor(Math.random() * SEA.length)] : "";
        return {
            x: rand(-20, width + 20),
            y: spawnAbove ? rand(-60, -10) : rand(-height * 0.2, height * 0.8),
            vx: 0,
            vy: 0,
            z,
            size: kind === "snow" ? 1.4 + z * 3.4 : kind === "sun" ? 4.5 + z * 4 : kind === "confetti" ? 3.5 + z * 4 : 4 + z * 4.5,
            phase: rand(0, Math.PI * 2),
            rot: rand(0, Math.PI * 2),
            spin: rand(-0.06, 0.06),
            flip: rand(0, Math.PI * 2),
            color,
            form: Math.random(),
            free: 0,
            stopAt: rand(0, height * STOP_REACH),
        };
    };
    const terminal = (p) => (kind === "snow" ? 0.45 + p.z * 1.25 : kind === "sun" ? 0.3 + p.z * 0.6 : kind === "confetti" ? 0.9 + p.z * 1.3 : 0.6 + p.z * 0.9);
    const throwOff = (x, y, vx, vy, sizeOf, color) => {
        if (air.length > 260)
            return;
        const p = make(false);
        p.x = x;
        p.y = y;
        p.vx = vx;
        p.vy = vy;
        p.z = 0.75 + Math.random() * 0.25;
        p.size = sizeOf;
        if (color)
            p.color = color;
        p.free = performance.now() + 700;
        air.push(p);
    };
    const span = (lie) => [Math.max(0, Math.floor((lie.dx - lie.size) / COL)), Math.ceil((lie.dx + lie.size) / COL)];
    const restack = (track) => {
        track.heap.fill(0);
        for (const lie of track.lying) {
            const [from, to] = span(lie);
            let base = 0;
            for (let c = from; c <= to && c < track.heap.length; c += 1)
                base = Math.max(base, track.heap[c]);
            lie.lift = base;
            for (let c = from; c <= to && c < track.heap.length; c += 1)
                track.heap[c] = base + lie.thick;
        }
    };
    const shed = (track, push) => {
        dirty.add(track.id);
        if (kind === "snow") {
            for (let c = 0; c < track.heap.length; c += 2) {
                const depth = track.heap[c];
                if (depth < 1)
                    continue;
                for (let k = 0; k < Math.min(3, depth / 3); k += 1)
                    throwOff(track.left + c * COL + rand(-2, 2), track.top - rand(0, depth), push * rand(0.4, 1) + rand(-0.4, 0.4), rand(-1.6, 0), rand(1.8, 3.6), "");
            }
            track.heap.fill(0);
        }
        else {
            for (const lie of track.lying)
                throwOff(track.left + lie.dx, track.top - lie.lift - lie.size / 2, push * rand(0.4, 1) + rand(-0.4, 0.4), rand(-1.6, 0), lie.size, lie.color);
            track.lying = [];
            track.heap.fill(0);
        }
    };
    const touch = (px, py) => {
        for (const track of tracks.values()) {
            if (Math.abs(track.top - py) > 70 || px < track.left - 50 || px > track.left + track.width + 50)
                continue;
            dirty.add(track.id);
            if (kind === "snow") {
                for (let c = 0; c < track.heap.length; c += 1) {
                    const x = track.left + c * COL;
                    const away = x - px;
                    if (Math.abs(away) > 46 || track.heap[c] < 0.5)
                        continue;
                    const depth = track.heap[c];
                    if (c % 2 === 0)
                        for (let k = 0; k < Math.min(3, depth / 3); k += 1)
                            throwOff(x, track.top - rand(0, depth), Math.sign(away || 1) * rand(0.6, 2.6), rand(-4.2, -1.6), rand(1.8, 3.4), "");
                    track.heap[c] = 0;
                }
            }
            else {
                track.lying = track.lying.filter((lie) => {
                    const away = track.left + lie.dx - px;
                    if (Math.abs(away) > 46)
                        return true;
                    throwOff(track.left + lie.dx, track.top - lie.lift - lie.size / 2, Math.sign(away || 1) * rand(0.6, 2.6), rand(-4.2, -1.6), lie.size, lie.color);
                    return false;
                });
                restack(track);
            }
        }
        for (const p of air) {
            const dx = p.x - px;
            const dy = p.y - py;
            const far = Math.hypot(dx, dy);
            if (far > 90 || far < 1)
                continue;
            const strength = (1 - far / 90) * 3.2;
            p.vx += (dx / far) * strength;
            p.vy += (dy / far) * strength - 0.6;
        }
    };
    const boxes = (list, drop) => {
        const now = performance.now();
        const dt = Math.min(3, Math.max(0.5, (now - (boxesAt || now - 16.67)) / 16.67));
        boxesAt = now;
        for (let i = 0; i < drop.length; i += 2) {
            const track = tracks.get(drop[i]);
            if (track && drop[i + 1] && role !== "ground")
                shed(track, 0);
            tracks.delete(drop[i]);
            dirty.add(drop[i]);
        }
        for (let i = 0; i < list.length; i += 5) {
            const id = list[i];
            const left = list[i + 1];
            const top = list[i + 2];
            const w = list[i + 3];
            const corner = list[i + 4];
            const track = tracks.get(id);
            if (!track) {
                tracks.set(id, { id, left, top, width: w, corner, heap: new Float32Array(Math.ceil(w / COL) + 1), lying: [] });
                continue;
            }
            track.corner = corner;
            if (role === "ground") {
                if (Math.abs(w - track.width) > 0.5)
                    track.stale = true;
                track.left = left;
                track.top = top;
                track.width = w;
                continue;
            }
            const moved = left - track.left;
            const resized = Math.abs(w - track.width) > 2;
            track.top = top;
            if (Math.abs(moved) > 1.2 || resized) {
                shed(track, moved / dt);
                if (resized) {
                    track.heap = new Float32Array(Math.ceil(w / COL) + 1);
                    track.lying = [];
                    dirty.add(track.id);
                }
            }
            track.left = left;
            track.width = w;
        }
    };
    const settle = (p, prevY, now) => {
        if (p.z < SETTLE_Z || now < p.free || (!always && now - started > MELT_AT))
            return false;
        for (const track of tracks.values()) {
            const dx = p.x - track.left;
            if (dx < track.corner || dx > track.width - track.corner)
                continue;
            if (kind === "snow") {
                const c = Math.round(dx / COL);
                const surface = track.top - track.heap[c];
                if (prevY + p.size * 0.5 > surface || p.y + p.size * 0.5 < surface || track.top < p.stopAt)
                    continue;
                const add = p.size * rand(0.5, 1.15);
                const wide = rand(2.5, 9);
                const reach = Math.ceil(Math.sqrt(wide) * 2.2);
                for (let k = -reach; k <= reach; k += 1) {
                    const at = c + k;
                    if (at < 0 || at >= track.heap.length)
                        continue;
                    const edgeAt = Math.min(at * COL, track.width - at * COL);
                    const room = Math.min(HEAP_MAX, Math.max(0, (edgeAt - track.corner) * 0.6));
                    track.heap[at] = Math.min(room, track.heap[at] + add * Math.exp(-(k * k) / wide));
                }
                dirty.add(track.id);
                return true;
            }
            if (dx < track.corner + p.size * 0.5 || dx > track.width - track.corner - p.size * 0.5)
                continue;
            if (track.top < p.stopAt || track.lying.length >= LIE_MAX)
                continue;
            const lie = { dx, size: p.size, rot: (Math.random() - 0.5) * 0.9, color: p.color, phase: kind === "confetti" ? 0.5 : p.form, lift: 0, thick: kind === "sun" ? p.size * 0.9 : p.size * 0.55 };
            const [from, to] = span(lie);
            let base = 0;
            for (let c = from; c <= to && c < track.heap.length; c += 1)
                base = Math.max(base, track.heap[c]);
            const surface = track.top - base;
            if (prevY > surface || p.y < surface || base + lie.thick > HEAP_MAX)
                continue;
            lie.lift = base;
            for (let c = from; c <= to && c < track.heap.length; c += 1)
                track.heap[c] = base + lie.thick;
            track.lying.push(lie);
            dirty.add(track.id);
            return true;
        }
        return false;
    };
    const drawPiece = (c, p, alpha) => {
        if (kind === "snow" && (p.form >= 0.35 || p.z < 0.4)) {
            const s = p.size * 1.6;
            c.globalAlpha = alpha * (0.45 + 0.55 * p.z);
            if (flake)
                c.drawImage(flake, p.x - s, p.y - s, s * 2, s * 2);
            return;
        }
        const [faces, k] = shapeOf(p.form, p.color);
        draw3d(c, p.x, p.y, p.size * k, turn3(p.flip, p.rot * 1.3 + p.phase, p.rot), faces, alpha * (0.55 + 0.45 * p.z));
    };
    const grainOf = (track) => {
        if (track.grain && track.grain.length === track.heap.length)
            return track.grain;
        let seed = (track.id * 2654435761) >>> 0;
        const next = () => {
            seed = (seed + 0x6d2b79f5) >>> 0;
            let t = seed;
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
        const grain = new Float32Array(track.heap.length);
        let slow = 0;
        let quick = 0;
        for (let k = 0; k < grain.length; k += 1) {
            slow = slow * 0.9 + (next() - 0.5) * 0.12;
            quick = quick * 0.5 + (next() - 0.5) * 0.25;
            grain[k] = Math.max(0.55, 1 + slow * 2.2 + quick);
        }
        track.grain = grain;
        return grain;
    };
    const drawTrack = (c, track) => {
        if (track.top < -20 || track.top > height + 20)
            return;
        if (kind === "snow") {
            let any = false;
            for (let k = 0; k < track.heap.length; k += 1)
                if (track.heap[k] > 0.3)
                    any = true;
            if (!any)
                return;
            const grain = grainOf(track);
            const n = track.heap.length;
            const hx = (k) => track.left + Math.min(k * COL, track.width);
            const hy = (k) => track.top - Math.min(HEAP_MAX * 1.15, track.heap[k] * grain[k]) * melt;
            c.globalAlpha = 1;
            c.fillStyle = "#ffffff";
            c.beginPath();
            c.moveTo(track.left, track.top);
            for (let k = 0; k < n - 1; k += 1)
                c.quadraticCurveTo(hx(k), hy(k), (hx(k) + hx(k + 1)) / 2, (hy(k) + hy(k + 1)) / 2);
            c.lineTo(hx(n - 1), hy(n - 1));
            c.lineTo(track.left + track.width, track.top);
            c.closePath();
            c.fill();
            let peak = 0;
            for (let k = 0; k < n; k += 1)
                peak = Math.max(peak, track.top - hy(k));
            if (peak > 1 && n > 2) {
                const right = hx(n - 1);
                const across = c.createLinearGradient(track.left, 0, right, 0);
                for (let k = 0; k < n; k += 2) {
                    let sum = 0;
                    let weight = 0;
                    for (let j = -3; j <= 3; j += 1) {
                        const i = k + j;
                        if (i < 1 || i >= n - 1)
                            continue;
                        const q = Math.exp((-j * j) / 6);
                        sum += ((hy(i - 1) - hy(i + 1)) / 2 / COL) * q;
                        weight += q;
                    }
                    const slope = weight ? sum / weight : 0;
                    across.addColorStop(Math.min(1, Math.max(0, (hx(k) - track.left) / (right - track.left || 1))), `rgba(185,198,220,${slope < 0 ? Math.min(0.75, -slope * 1.6) : 0})`);
                }
                c.save();
                c.clip();
                c.fillStyle = across;
                c.fillRect(track.left - 2, track.top - peak - 2, track.width + 4, peak + 2);
                const down = c.createLinearGradient(0, track.top - peak, 0, track.top);
                down.addColorStop(0, "rgba(255,255,255,0)");
                down.addColorStop(0.35, "rgba(255,255,255,0.15)");
                down.addColorStop(1, "rgba(255,255,255,1)");
                c.fillStyle = down;
                c.fillRect(track.left - 2, track.top - peak - 2, track.width + 4, peak + 2);
                c.strokeStyle = "#ffffff";
                c.lineWidth = 1.2;
                c.beginPath();
                for (let k = 0; k < n; k += 1)
                    c.lineTo(hx(k), hy(k) + 0.6);
                c.stroke();
                c.restore();
            }
            c.fillStyle = "#ffffff";
            for (let k = 2; k < n - 2; k += 1) {
                const depth = track.heap[k] * melt;
                const pick = (grain[k] * 9301 + k * 49297) % 1;
                if (depth < 2 || pick > 0.06)
                    continue;
                const r = 0.8 + pick * 20;
                c.beginPath();
                c.arc(hx(k), hy(k) + r * 0.4, r, 0, Math.PI * 2);
                c.fill();
            }
            c.fillStyle = "#ffffff";
            for (let k = 2; k < n - 2; k += 1) {
                const depth = track.heap[k] * melt;
                const pick = (grain[k] * 7919 + k * 104729) % 1;
                if (depth < 4 || pick > 0.07)
                    continue;
                const r = 0.9 + pick * 10;
                const x = hx(k);
                const y = hy(k) + 1.5;
                c.beginPath();
                for (let q = 0; q < 8; q += 1) {
                    const a = (q * Math.PI) / 4;
                    const d = q % 2 ? r * 0.22 : r * 1.6;
                    c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
                }
                c.closePath();
                c.fill();
            }
            return;
        }
        for (const lie of track.lying) {
            const x = track.left + lie.dx;
            const y = track.top - lie.lift;
            c.globalAlpha = melt;
            c.fillStyle = "rgba(60,45,20,0.16)";
            c.beginPath();
            c.ellipse(x + 0.6, y - 0.4, lie.size * 1.1, lie.size * 0.22, 0, 0, Math.PI * 2);
            c.fill();
            const [faces, k] = shapeOf(lie.phase, lie.color);
            draw3d(c, x, y - lie.size * (kind === "confetti" ? 0.15 : 0.3), lie.size * k * 1.1, turn3(kind === "confetti" ? 1.2 : 0.95, 0, lie.rot), faces, melt);
        }
    };
    let last = 0;
    const clear = (c) => {
        if (!c)
            return;
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.clearRect(0, 0, c.canvas.width, c.canvas.height);
        c.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const finish = () => {
        if (over)
            return;
        over = true;
        clear(g);
        clear(gNear);
        post("done");
    };
    const sendLying = () => {
        if (role !== "air")
            return;
        for (const id of dirty) {
            const track = tracks.get(id);
            if (track)
                post({ t: "lying", id, heap: Array.from(track.heap), lying: track.lying.map((lie) => ({ ...lie })) });
            else
                post({ t: "gone", id });
        }
        dirty.clear();
        if (Math.abs(melt - meltSent) > 0.01 || (melt === 0 && meltSent !== 0)) {
            meltSent = melt;
            post({ t: "melt", v: melt });
        }
    };
    const ABOVE = 40;
    const SIDE = 10;
    const paint = (track) => {
        const w = Math.ceil((track.width + SIDE * 2) * ratio);
        const h = Math.ceil((ABOVE + 10) * ratio);
        const picture = track.picture ?? (typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(w, h) : document.createElement("canvas"));
        if (picture.width !== w || picture.height !== h) {
            picture.width = w;
            picture.height = h;
        }
        const pc = picture.getContext("2d");
        track.picture = picture;
        track.stale = false;
        if (!pc)
            return;
        pc.setTransform(1, 0, 0, 1, 0, 0);
        pc.clearRect(0, 0, w, h);
        pc.setTransform(ratio, 0, 0, ratio, 0, 0);
        const keep = height;
        height = ABOVE + 40;
        drawTrack(pc, { id: track.id, left: SIDE, top: ABOVE, width: track.width, corner: track.corner, heap: track.heap, lying: track.lying });
        height = keep;
        pc.globalAlpha = 1;
    };
    let drawnAt = "";
    const frame = (now) => {
        const c = g;
        if (!c || over)
            return;
        if (role === "ground") {
            if (!visible || touring) {
                if (drawnAt)
                    clear(c);
                drawnAt = "";
                return;
            }
            let repainted = false;
            let at = "";
            for (const track of tracks.values()) {
                if (track.top < -ABOVE - 20 || track.top > height + 20)
                    continue;
                if (!track.picture || track.stale) {
                    paint(track);
                    repainted = true;
                }
                at += `${track.id}:${Math.round(track.left * ratio)},${Math.round(track.top * ratio)};`;
            }
            if (!repainted && at === drawnAt)
                return;
            drawnAt = at;
            clear(c);
            for (const track of tracks.values()) {
                if (!track.picture || track.top < -ABOVE - 20 || track.top > height + 20)
                    continue;
                c.drawImage(track.picture, track.left - SIDE, track.top - ABOVE, track.picture.width / ratio, track.picture.height / ratio);
            }
            return;
        }
        const t = now - started;
        if (!always && t > END_MS)
            return finish();
        if (always && touring) {
            clear(c);
            clear(gNear);
            air.length = 0;
            for (const track of tracks.values()) {
                if (track.lying.length || track.heap.some((depth) => depth > 0))
                    dirty.add(track.id);
                track.lying = [];
                track.heap.fill(0);
            }
            sendLying();
            last = now;
            return;
        }
        const dt = Math.min(3, (now - (last || now - 16.67)) / 16.67);
        last = now;
        if (!visible)
            return;
        const count = COUNT[kind] ?? 60;
        const wanted = always ? count * ALWAYS_SHARE * Math.min(1, t / 2500) : t < FALL_MS ? count * Math.min(1, t / 2500) * Math.min(1, (FALL_MS - t) / 4000 + 0.15) : 0;
        let falling = 0;
        for (const p of air)
            if (p.free === 0)
                falling += 1;
        for (let k = 0; falling + k < wanted && k < 3; k += 1)
            air.push(make(true));
        clear(c);
        clear(gNear);
        melt = always || t < MELT_AT ? 1 : Math.max(0, 1 - (t - MELT_AT) / MELT_MS);
        air.sort((a, b) => a.z - b.z);
        let drawnLying = false;
        for (let i = air.length - 1; i >= 0; i -= 1) {
            const p = air[i];
            const prevY = p.y;
            const fall = terminal(p);
            p.vy += (fall - p.vy) * Math.min(1, (p.vy < fall ? 0.06 : 0.03) * dt);
            p.vx *= Math.pow(0.97, dt);
            const sway = kind === "confetti" ? Math.sin(t / 700 + p.phase) * 0.5 : Math.sin(t / (kind === "snow" ? 1300 : 1000) + p.phase) * (kind === "snow" ? 0.45 : 0.7);
            p.x += (p.vx + sway * (0.4 + p.z)) * dt;
            p.y += p.vy * dt;
            p.rot += p.spin * dt;
            p.flip += (kind === "confetti" ? 0.09 : 0.05) * dt;
            if (settle(p, prevY, performance.now()) || p.y > height + 30 || p.x < -60 || p.x > width + 60)
                air.splice(i, 1);
        }
        const fade = !always && t > END_MS - 3000 ? Math.max(0, (END_MS - t) / 3000) : 1;
        for (const p of air) {
            if (!drawnLying && p.z >= SETTLE_Z) {
                if (role === "all")
                    for (const track of tracks.values())
                        drawTrack(c, track);
                drawnLying = true;
            }
            drawPiece(role === "air" && drawnLying && gNear ? gNear : c, p, fade);
        }
        if (!drawnLying && role === "all")
            for (const track of tracks.values())
                drawTrack(c, track);
        c.globalAlpha = 1;
        if (gNear)
            gNear.globalAlpha = 1;
        sendLying();
        if (!always && t > MELT_AT + MELT_MS && air.length === 0)
            finish();
    };
    const message = (m) => {
        if (m.t === "init") {
            canvas = m.canvas;
            g = canvas.getContext("2d");
            role = m.role;
            near = m.near ?? null;
            gNear = near ? near.getContext("2d") : null;
            kind = m.kind;
            always = m.always;
            started = performance.now();
            flake = snowball();
            resize(m.width, m.height, m.ratio);
            if (!g)
                finish();
        }
        else if (m.t === "size")
            resize(m.width, m.height, m.ratio);
        else if (m.t === "boxes")
            boxes(m.list, m.drop);
        else if (m.t === "touch")
            touch(m.x, m.y);
        else if (m.t === "tour")
            touring = m.on;
        else if (m.t === "visible")
            visible = m.on;
        else if (m.t === "melt") {
            melt = m.v;
            for (const track of tracks.values())
                track.stale = true;
        }
        else if (m.t === "gone")
            tracks.delete(m.id);
        else if (m.t === "lying") {
            const track = tracks.get(m.id) ?? { id: m.id, left: 0, top: -1e4, width: 0, corner: 20, heap: new Float32Array(0), lying: [] };
            tracks.set(m.id, track);
            track.heap = Float32Array.from(m.heap);
            track.lying = m.lying;
            track.stale = true;
        }
    };
    return { message, frame };
}

// Le feste del sito (dopo la prova 19, richiesta del proprietario: «il sito è tutto scattoso»). Nel sito Kotlin la pagina è
// un solo riquadro grafico: ridisegnare la neve lì dentro faceva ridisegnare tutta la pagina a ogni fotogramma. Qui le feste
// sono il motore di Cartellino (`seasonEngine` di `season-fx.ts`, messo sopra da `compila.mjs`) in tre tele HTML sopra la
// pagina, con il worker come in Cartellino: la pagina Kotlin dice solo dove sono i riquadri (`riquadro`, `via`) e quali
// strisce coprire (testata, barra, popup: `copri`). Ciò che cade è disegnato dal worker, ciò che è posato da qui, nello
// stesso fotogramma in cui i riquadri si spostano.
(function () {
  const WORKER_SOURCE = `const engine = (${seasonEngine.toString()})((m) => self.postMessage(m));
self.onmessage = (event) => engine.message(event.data);
const raf = self.requestAnimationFrame ? (f) => self.requestAnimationFrame(f) : (f) => setTimeout(() => f(performance.now()), 16);
const loop = (now) => { engine.frame(now); raf(loop); };
raf(loop);`;
  /** I riquadri della pagina: id → [sinistra, alto, larghezza, altezza, curva degli angoli], in px CSS. */
  const boxes = new Map();
  const gone = new Set();
  let feed = null;
  let cover = { top: 0, bottom: 0, hidden: false };
  let touring = false;
  let run = null;

  function newCanvas(kind) {
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.dataset.seasonFx = kind;
    canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:18;pointer-events:none;transition:opacity .2s";
    document.body.append(canvas);
    return canvas;
  }
  function applyCover() {
    if (!run) return;
    for (const c of run.canvases) {
      c.style.clipPath = `inset(${cover.top}px 0 ${cover.bottom}px 0)`;
      c.style.opacity = cover.hidden ? "0" : "1";
    }
  }

  function start(kind, always) {
    stop();
    let width = window.innerWidth;
    let height = window.innerHeight;
    const ratioNow = () => Math.min(2, window.devicePixelRatio || 1);
    const init = (role, target, near) => ({ t: "init", canvas: target, near, role, kind, always, width, height, ratio: ratioNow() });
    let canvases = [];
    let worker = null;
    let workerUrl = "";
    let local = null;
    const listed = new Map();
    const dropWorker = () => {
      if (!worker) return;
      worker.terminate();
      worker = null;
      URL.revokeObjectURL(workerUrl);
      for (const c of canvases) c.remove();
      canvases = [];
    };
    const runHere = () => {
      dropWorker();
      listed.clear();
      canvases = [newCanvas(kind)];
      local = seasonEngine((m) => m === "done" && stop());
      local.message(init("all", canvases[0]));
      if (run) { run.canvases = canvases; applyCover(); }
    };
    const send = (m) => {
      if (worker) {
        worker.postMessage(m);
        if (m.t === "boxes" || m.t === "size" || m.t === "tour" || m.t === "visible") local && local.message(m);
      } else local && local.message(m);
    };
    try {
      if (typeof Worker === "undefined" || typeof OffscreenCanvas === "undefined" || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) throw new Error("no worker");
      workerUrl = URL.createObjectURL(new Blob([WORKER_SOURCE], { type: "text/javascript" }));
      worker = new Worker(workerUrl);
      canvases = [newCanvas(kind), newCanvas(kind), newCanvas(kind)];
      const far = canvases[0].transferControlToOffscreen();
      const near = canvases[2].transferControlToOffscreen();
      worker.postMessage(init("air", far, near), [far, near]);
      local = seasonEngine(() => undefined);
      local.message(init("ground", canvases[1]));
      worker.onmessage = (event) => { if (event.data === "done") stop(); else local && local.message(event.data); };
      worker.onerror = (event) => { event.preventDefault(); runHere(); };
    } catch (e) {
      runHere();
    }
    const touch = (event) => send({ t: "touch", x: event.clientX, y: event.clientY });
    const size = () => { width = window.innerWidth; height = window.innerHeight; send({ t: "size", width, height, ratio: ratioNow() }); };
    window.addEventListener("pointerdown", touch, { capture: true, passive: true });
    window.addEventListener("resize", size);

    /** Dove sono i riquadri ora: quelli della pagina (mai le copie accanto, fuori di lato); uno che non c'è più o è andato
     * di lato lascia cadere ciò che ha sopra solo se si vede. */
    const tell = () => {
      const list = [];
      const drop = [];
      const seen = new Set();
      for (const [id, b] of boxes) {
        const center = b[0] + b[2] / 2;
        if (b[2] < 120 || b[3] < 36 || center < 0 || center > width) continue;
        seen.add(id);
        listed.set(id, b[1]);
        list.push(id, b[0], b[1], b[2], b[4]);
      }
      for (const [id, top] of listed) {
        if (seen.has(id)) continue;
        drop.push(id, !gone.has(id) && top > -40 && top < height + 40 ? 1 : 0);
        listed.delete(id);
      }
      gone.clear();
      send({ t: "boxes", list, drop });
    };
    let visible = true;
    let frame = 0;
    let pending = false;
    const step = (now) => {
      frame = (self.__rafLibero || requestAnimationFrame)(step);
      if (touring && !always) return stop();
      const shown = document.visibilityState === "visible";
      if (shown !== visible) { visible = shown; send({ t: "visible", on: shown }); }
      if (!touring && shown) {
        if (feed) try { feed(); } catch (e) {}
        tell();
      }
      local && local.frame(now);
    };
    const stopThis = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointerdown", touch, true);
      window.removeEventListener("resize", size);
      dropWorker();
      local = null;
      for (const c of canvases) c.remove();
    };
    run = {
      kind, always, canvases, stop: stopThis,
      tour: (on) => send({ t: "tour", on }),
      // Un riquadro si è spostato nel fotogramma della pagina: ciò che è posato lo segue nello stesso fotogramma.
      moved: () => {
        if (pending || touring) return;
        pending = true;
        queueMicrotask(() => { pending = false; if (run && local) { tell(); local.frame(performance.now()); } });
      },
    };
    applyCover();
    if (touring) send({ t: "tour", on: true });
    frame = (self.__rafLibero || requestAnimationFrame)(step);
  }
  function stop() {
    if (!run) return;
    const r = run;
    run = null;
    r.stop();
  }

  globalThis.cartellinoFeste = {
    start, stop,
    running: () => run !== null,
    box(id, left, top, width, height, corner) {
      boxes.set(id, [left, top, width, height, corner]);
      if (run) run.moved();
    },
    gone(id) { boxes.delete(id); gone.add(id); },
    cover(top, bottom, hidden) { cover = { top, bottom, hidden }; applyCover(); },
    tour(on) { touring = on; if (run) run.tour(on); },
    feed(f) { feed = f; },
  };
})();
