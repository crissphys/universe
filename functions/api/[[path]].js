import { EXAM_BANKS, DEFAULT_EXAM_ID, getExamBank } from '../exam-data.js';
import { SITE, standings, gradesEmail, digestEmail } from '../notify-lib.js';
import { EXAMS as SIM_EXAMS, grade as simGrade, nota as simNota } from '../../simulacrosuni/exams.js';
import SIM_KEYS from '../sim-keys.js';
import { FINALS as DESK_FINALS } from '../../simulacrosuni/data/calculo-fc/index.js';

const RATE = new Map();

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      ...extra
    }
  });
}

function cleanId(value) {
  return String(value || '').replace(/[^a-zA-Z0-9_-]/g, '');
}

function cleanSlug(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 80);
}

function cleanText(value, max = 8000) {
  return String(value == null ? '' : value)
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .slice(0, max)
    .trim();
}

const ACADEMIES = [
  'Pitágoras', 'César Vallejo', 'ADUNI', 'Trilce', 'Pamer', 'Exclusiva UNI',
  'ASEUNI', 'ADCUNI', 'Academia Ingeniería', 'Formación UNI', 'Aula 20',
  'ACUNI', 'Grupo Ciencias', 'Vonex', 'Saco Oliveros', 'Savia',
  'Integral Class', 'Academia Prisma', 'Academia Euclides', 'Academia Apolo',
  'Academia Mendel', 'Otra academia'
];
const ACADEMIC_TRACKS = ['cepreuni', 'uni-student', 'san-marcos', 'other-university', 'academy', 'independent'];
const TARGETS = ['UNI', 'San Marcos', 'Otra universidad', 'Aún no lo decido'];
const COMMUNITY_INTENTS = ['offering', 'seeking', 'both', 'networking'];
const UNI_SURVEY_FACULTIES = {
  FAUA: ['Arquitectura', 'Urbanismo'],
  FC: ['Física', 'Matemática', 'Química', 'Ingeniería Física', 'Ciencia de la Computación'],
  FIA: ['Ingeniería Sanitaria', 'Ingeniería de Higiene y Seguridad Industrial', 'Ingeniería Ambiental'],
  FIC: ['Ingeniería Civil'],
  FIEECS: ['Ingeniería Económica', 'Ingeniería Estadística'],
  FIEE: ['Ingeniería Eléctrica', 'Ingeniería Electrónica', 'Ingeniería de Telecomunicaciones', 'Ingeniería de Ciberseguridad', 'Ingeniería Biomédica'],
  FIGMM: ['Ingeniería Geológica', 'Ingeniería Metalúrgica', 'Ingeniería de Minas'],
  FIIS: ['Ingeniería Industrial', 'Ingeniería de Sistemas', 'Ingeniería de Software', 'Ingeniería de Inteligencia Artificial'],
  FIM: ['Ingeniería Mecánica', 'Ingeniería Mecánica Eléctrica', 'Ingeniería Naval', 'Ingeniería Mecatrónica', 'Ingeniería Aeroespacial'],
  FIP: ['Ingeniería de Petróleo y Gas Natural', 'Ingeniería Petroquímica'],
  FIQT: ['Ingeniería Química', 'Ingeniería Textil']
};
const UNIT_ROOT = '/community/unitalkV1';
const SITE_ROOT = '/site/universeV1';
const AUTH_ROOT = '/private/universeAuthV1';
const SITE_PRESENCE_WINDOW_MS = 90000;
const SITE_PRESENCE_CLEANUP_MS = 10 * 60 * 1000;
const BLOCKED_TERMS = [
  'pornografía', 'pornografia', 'contenido sexual', 'venta de drogas',
  'amenaza de muerte', 'suicídate', 'suicidate'
];
const CENSORED_TERMS = [
  'hijo de puta', 'hija de puta', 'concha tu madre', 'conchatumadre',
  'puta', 'puto', 'mierda', 'carajo', 'pendejo', 'pendeja',
  'huevón', 'huevon', 'webón', 'webon', 'weón', 'weon',
  'cabrón', 'cabron', 'cojudo', 'cojuda', 'maricón', 'maricon',
  'imbécil', 'imbecil', 'idiota', 'estúpido', 'estupido',
  'estúpida', 'estupida', 'verga', 'ctm'
];

function cleanUsername(value) {
  return String(value || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 24);
}

function validUsername(value) {
  return /^[a-z0-9][a-z0-9_-]{2,23}$/.test(String(value || ''));
}

function cleanBoolean(value, fallback = false) {
  return value === true || value === 'true' ? true : value === false || value === 'false' ? false : fallback;
}

function censorText(value) {
  var text = String(value || '');
  CENSORED_TERMS.forEach(function (term) {
    var escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
    var pattern = new RegExp('(^|[^\\p{L}\\p{N}_])(' + escaped + ')(?=$|[^\\p{L}\\p{N}_])', 'giu');
    text = text.replace(pattern, function (_, prefix, word) {
      return prefix + word.replace(/\S/g, '•');
    });
  });
  return text;
}

function moderateText(value, max, maxLinks) {
  if (maxLinks === undefined) maxLinks = 2;
  var original = cleanText(value, max).replace(/\s{3,}/g, '  ');
  var normalized = original.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  var blocked = BLOCKED_TERMS.some(function (term) {
    return normalized.includes(term.normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
  });
  var links = (original.match(/https?:\/\/|www\./gi) || []).length;
  var text = censorText(original);
  return {
    text,
    allowed: !!text && !blocked && (!Number.isFinite(maxLinks) || links <= maxLinks),
    reason: blocked ? 'contenido_no_permitido' : Number.isFinite(maxLinks) && links > maxLinks ? 'demasiados_enlaces' : !text ? 'contenido_vacio' : ''
  };
}

function safeAvatar(value) {
  var src = cleanText(value, 360000);
  if (/^data:image\/(?:jpe?g|png|webp);base64,[a-z0-9+/=]+$/i.test(src) && src.length <= 350000) return src;
  if (/^https:\/\/[^\s"'<>]{1,1800}$/i.test(src)) return src;
  return '';
}

const UNIT_ATTACHMENT_RULES = {
  image: { types: ['image/jpeg', 'image/png', 'image/webp'], legacyMax: 1200000 },
  video: { types: ['video/mp4', 'video/webm'], legacyMax: 6000000 },
  pdf: { types: ['application/pdf'], legacyMax: 3000000 }
};
const UNIT_UPLOAD_PART_BYTES = 8 * 1024 * 1024;
const UNIT_UPLOAD_MAX_PARTS = 10000;

function cleanFileName(value) {
  return cleanText(value, 90).replace(/[\\/:*?"<>|]/g, '_').replace(/\s{2,}/g, ' ') || 'archivo';
}

function decodeBase64(value) {
  var binary = atob(value);
  var bytes = new Uint8Array(binary.length);
  for (var i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function validAttachmentSignature(kind, mime, bytes) {
  if (!bytes || !bytes.length) return false;
  if (kind === 'pdf') return bytes.length > 4 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46;
  if (mime === 'image/jpeg') return bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (mime === 'image/png') return bytes.length > 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  if (mime === 'image/webp') return bytes.length > 12 && String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF' && String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP';
  if (mime === 'video/mp4') return bytes.length > 12 && String.fromCharCode(...bytes.slice(4, 8)) === 'ftyp';
  if (mime === 'video/webm') return bytes.length > 4 && bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3;
  return false;
}

function sanitizeNewAttachment(value) {
  if (!value) return { attachment: null, bytes: null, data: '' };
  if (typeof value !== 'object') return { error: 'attachment_invalid' };
  var kind = cleanText(value.kind, 10).toLowerCase();
  var mime = cleanText(value.mime, 40).toLowerCase();
  var rule = UNIT_ATTACHMENT_RULES[kind];
  if (!rule || !rule.types.includes(mime)) return { error: 'attachment_invalid' };
  var source = String(value.dataUrl || '');
  var match = source.match(/^data:([a-z0-9.+/-]+);base64,([a-z0-9+/=]+)$/i);
  if (!match || match[1].toLowerCase() !== mime) return { error: 'attachment_invalid' };
  var estimatedSize = Math.max(0, Math.floor(match[2].length * 3 / 4) - (match[2].endsWith('==') ? 2 : match[2].endsWith('=') ? 1 : 0));
  if (!estimatedSize || estimatedSize > rule.legacyMax) return { error: 'attachment_too_large' };
  var bytes;
  try { bytes = decodeBase64(match[2]); } catch (error) { return { error: 'attachment_invalid' }; }
  if (bytes.length !== estimatedSize || !validAttachmentSignature(kind, mime, bytes)) return { error: 'attachment_invalid' };
  return {
    attachment: { kind, mime, name: cleanFileName(value.name), size: bytes.length },
    bytes,
    data: match[2]
  };
}

function publicAttachment(value) {
  value = value && typeof value === 'object' ? value : {};
  var id = cleanId(value.id);
  var kind = cleanText(value.kind, 10).toLowerCase();
  var mime = cleanText(value.mime, 40).toLowerCase();
  var rule = UNIT_ATTACHMENT_RULES[kind];
  if (!id || !rule || !rule.types.includes(mime)) return null;
  return {
    id,
    kind,
    mime,
    name: cleanFileName(value.name),
    size: Math.max(0, Math.min(Number.MAX_SAFE_INTEGER, Number(value.size) || 0)),
    url: '/api/unitalk/media/' + encodeURIComponent(id)
  };
}

function uploadAttachmentReference(value) {
  if (!value || typeof value !== 'object') return '';
  return cleanId(value.uploadId || value.id);
}

function parseMediaRange(value, total) {
  var match = String(value || '').match(/^bytes=(\d*)-(\d*)$/);
  if (!match || !total) return null;
  var start;
  var end;
  if (!match[1] && match[2]) {
    var suffix = Math.max(1, Math.min(total, Number(match[2]) || 0));
    start = total - suffix;
    end = total - 1;
  } else {
    start = Math.max(0, Number(match[1]) || 0);
    end = match[2] ? Math.min(total - 1, Number(match[2]) || 0) : total - 1;
  }
  if (start >= total || start > end) return { invalid: true };
  return { start, end, length: end - start + 1 };
}

function r2MediaResponse(storedObject, media, request, requestedRange) {
  var total = Math.max(0, Number(media.size) || Number(storedObject.size) || 0);
  var status = requestedRange ? 206 : 200;
  var start = requestedRange ? requestedRange.start : 0;
  var end = requestedRange ? requestedRange.end : Math.max(0, total - 1);
  var fileName = cleanFileName(media.name).replace(/[^\x20-\x7e]/g, '_');
  var headers = {
    'Content-Type': media.mime,
    'Content-Length': String(requestedRange ? requestedRange.length : total),
    'Content-Disposition': 'inline; filename="' + fileName.replace(/"/g, '_') + '"',
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'private, max-age=300',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': "default-src 'none'; sandbox"
  };
  if (status === 206) headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + total;
  return new Response(storedObject.body, { status, headers });
}

function mediaResponse(bytes, media, request) {
  var total = bytes.length;
  var start = 0;
  var end = Math.max(0, total - 1);
  var status = 200;
  var range = request.headers.get('Range') || '';
  var match = range.match(/^bytes=(\d*)-(\d*)$/);
  if (match && total) {
    start = match[1] ? Math.min(total - 1, Number(match[1])) : 0;
    end = match[2] ? Math.min(total - 1, Number(match[2])) : end;
    if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
    status = 206;
  }
  var fileName = cleanFileName(media.name).replace(/[^\x20-\x7e]/g, '_');
  var headers = {
    'Content-Type': media.mime,
    'Content-Length': String(end - start + 1),
    'Content-Disposition': 'inline; filename="' + fileName.replace(/"/g, '_') + '"',
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'private, max-age=300',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': "default-src 'none'; sandbox"
  };
  if (status === 206) headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + total;
  return new Response(bytes.slice(start, end + 1), { status, headers });
}

function normalizeHashtag(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9_]/g, '').replace(/_+/g, '_').replace(/^_|_$/g, '').slice(0, 30);
}

function extractHashtags(value) {
  var tags = [];
  String(value || '').replace(/(^|\s)#([\p{L}\p{N}_]{2,30})/gu, function (_, prefix, tag) {
    tag = normalizeHashtag(tag);
    if (tag.length >= 2 && !tags.includes(tag) && tags.length < 8) tags.push(tag);
    return _;
  });
  return tags;
}

function sanitizeNewPoll(value) {
  if (!value) return { poll: null };
  if (typeof value !== 'object' || !Array.isArray(value.options) || value.options.length < 2 || value.options.length > 4) return { error: 'poll_invalid' };
  var options = [];
  var seen = new Set();
  for (var i = 0; i < value.options.length; i += 1) {
    var moderated = moderateText(value.options[i], 80);
    if (!moderated.allowed || /https?:\/\/|www\./i.test(moderated.text)) return { error: 'poll_invalid' };
    var comparable = moderated.text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (seen.has(comparable)) return { error: 'poll_invalid' };
    seen.add(comparable);
    options.push({ id: 'o' + (i + 1), text: moderated.text, votes: 0 });
  }
  return { poll: { options, totalVotes: 0 } };
}

function publicPoll(value, myVote) {
  value = value && typeof value === 'object' ? value : {};
  if (!Array.isArray(value.options) || value.options.length < 2 || value.options.length > 4) return null;
  var options = value.options.map(function (option, index) {
    return {
      id: cleanId(option && option.id) || 'o' + (index + 1),
      text: censorText(cleanText(option && option.text, 80)),
      votes: Math.max(0, Number(option && option.votes) || 0)
    };
  }).filter(function (option) { return option.text; });
  if (options.length < 2) return null;
  var validIds = options.map(function (option) { return option.id; });
  return {
    options,
    totalVotes: options.reduce(function (sum, option) { return sum + option.votes; }, 0),
    myVote: validIds.includes(cleanId(myVote)) ? cleanId(myVote) : ''
  };
}

function publicProfile(profile, viewer) {
  profile = profile && typeof profile === 'object' ? profile : {};
  var visibility = ['public', 'members', 'private'].includes(profile.profileVisibility) ? profile.profileVisibility : 'public';
  var isOwner = !!(viewer && viewer.id === profile.userId);
  var canSee = isOwner || visibility === 'public' || (visibility === 'members' && !!viewer);
  var result = {
    username: cleanUsername(profile.username),
    displayName: censorText(cleanText(profile.displayName || 'Estudiante Universe', 40)),
    bio: canSee ? censorText(cleanText(profile.bio, 160)) : '',
    avatar: canSee && profile.showAvatar !== false ? safeAvatar(profile.avatar) : '',
    profileVisibility: visibility,
    joinedAt: Number(profile.joinedAt) || 0
  };
  if (canSee && profile.showAcademy !== false) {
    result.academy = cleanText(profile.academy, 60);
    result.academicTrack = ACADEMIC_TRACKS.includes(profile.academicTrack) ? profile.academicTrack : '';
  }
  if (canSee && profile.showCycle !== false) {
    result.cycle = cleanText(profile.cycle, 30);
    result.program = cleanText(profile.program, 40);
    result.career = cleanText(profile.career, 80);
    result.universityCycle = cleanText(profile.universityCycle, 30);
  }
  if (canSee && profile.showTarget !== false) {
    result.target = cleanText(profile.target, 40);
    result.intent = COMMUNITY_INTENTS.includes(profile.intent) ? profile.intent : '';
  }
  if (!canSee) result.private = true;
  return result;
}

function sanitizeAcademicProfile(data, existing, auth) {
  data = data && typeof data === 'object' ? data : {};
  existing = existing && typeof existing === 'object' ? existing : {};
  var track = ACADEMIC_TRACKS.includes(data.academicTrack) ? data.academicTrack : existing.academicTrack || '';
  var academy = track === 'academy' ? cleanText(data.academyName, 60) : '';
  var cycle = track === 'cepreuni' ? cleanText(data.cepreCycle, 20) : cleanText(existing.cepreCycle, 20);
  var code = cleanText(data.cepreCode || existing.cepreCode, 12).toUpperCase().replace(/\s+/g, '');
  return {
    userId: auth.id,
    email: auth.email,
    googleName: auth.name,
    googleAvatar: auth.avatar,
    firstName: cleanText(data.firstName !== undefined ? data.firstName : existing.firstName, 40),
    lastName: cleanText(data.lastName !== undefined ? data.lastName : existing.lastName, 60),
    age: Math.max(0, Math.min(99, Number(data.age !== undefined ? data.age : existing.age) || 0)),
    phone: cleanText(data.phone !== undefined ? data.phone : existing.phone, 24),
    academicTrack: track,
    academyName: academy,
    academyCycle: track === 'academy' ? cleanText(data.academyCycle !== undefined ? data.academyCycle : existing.academyCycle, 40) : '',
    cepreMember: track === 'cepreuni',
    cepreCycle: cycle,
    cepreCode: code,
    cepreProgram: track === 'cepreuni' ? cleanText(data.cepreProgram !== undefined ? data.cepreProgram : existing.cepreProgram, 40) : '',
    uniCareer: track === 'uni-student' ? cleanText(data.uniCareer !== undefined ? data.uniCareer : existing.uniCareer, 80) : '',
    uniCycle: track === 'uni-student' ? cleanText(data.uniCycle !== undefined ? data.uniCycle : existing.uniCycle, 30) : '',
    cepreCycles: track === 'cepreuni' ? cleanText(data.cepreCycles !== undefined ? data.cepreCycles : existing.cepreCycles, 10) : '',
    university: track === 'other-university' ? cleanText(data.university !== undefined ? data.university : existing.university, 80) : '',
    communityIntent: COMMUNITY_INTENTS.includes(data.communityIntent) ? data.communityIntent : existing.communityIntent || '',
    target: TARGETS.includes(data.target) ? data.target : existing.target || '',
    animationsEnabled: cleanBoolean(data.animationsEnabled, existing.animationsEnabled !== false),
    onboardingComplete: cleanBoolean(data.onboardingComplete, existing.onboardingComplete === true),
    createdAt: Number(existing.createdAt) || Date.now(),
    updatedAt: Date.now()
  };
}

function sanitizePublicSiteData(data) {
  data = data && typeof data === 'object' ? data : {};
  var announcement = data.announcement && typeof data.announcement === 'object' ? data.announcement : {};
  var schedule = data.schedule && typeof data.schedule === 'object' ? data.schedule : {};
  var publicImages = [];
  var rawImages = Array.isArray(announcement.images) ? announcement.images : [];
  if (announcement.image) rawImages = [announcement.image].concat(rawImages);
  rawImages.forEach(function (value) {
    var publicImage = sanitizeImage(value);
    if (publicImage && !publicImages.includes(publicImage.src)) publicImages.push(publicImage.src);
  });
  return {
    announcement: {
      active: announcement.active !== false,
      title: cleanText(announcement.title, 120),
      text: cleanText(announcement.text, 1200),
      image: publicImages[0] || '',
      images: publicImages,
      updatedAt: Number(announcement.updatedAt) || 0
    },
    schedule: {
      countdowns: schedule.countdowns && typeof schedule.countdowns === 'object' ? schedule.countdowns : {},
      extraEvents: Array.isArray(schedule.extraEvents) ? schedule.extraEvents.slice(0, 100) : [],
      updatedAt: Number(schedule.updatedAt) || 0
    }
  };
}

const COMUNICADOS_ROOT = SITE_ROOT + '/comunicados';
const COMUNICADO_IMAGES_ROOT = SITE_ROOT + '/comunicadoImages';
const COMUNICADO_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
const COMUNICADO_IMAGE_MAX_BASE64 = 4200000;
const COMUNICADO_BODY_MAX_TEXT = 6000;
const RICH_TAGS = { b: 'b', strong: 'b', i: 'i', em: 'i', u: 'u', ins: 'u', s: 's', strike: 's', del: 's', sub: 'sub', sup: 'sup' };
const RICH_BLOCKS = ['div', 'p', 'li', 'ul', 'ol', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'tr'];

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function decodeBasicEntities(value) {
  return String(value)
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&amp;/gi, '&');
}

// Deja pasar solo negrita, cursiva, subrayado, tachado, subíndice, superíndice y saltos de línea.
// Todo lo demás (atributos, scripts, estilos, enlaces) se descarta; el texto se escapa.
function sanitizeRichText(value, maxText) {
  var source = cleanText(value, 60000);
  var tokens = source.match(/<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|[^<]+|</g) || [];
  var out = '';
  var stack = [];
  var skipUntil = '';
  var textLength = 0;
  for (var i = 0; i < tokens.length; i += 1) {
    var token = tokens[i];
    if (token.charAt(0) === '<' && token.length > 1) {
      if (token.slice(0, 4) === '<!--') continue;
      var tag = /^<\s*(\/?)\s*([a-zA-Z][a-zA-Z0-9]*)/.exec(token);
      if (!tag) continue;
      var closing = tag[1] === '/';
      var name = tag[2].toLowerCase();
      if (skipUntil) {
        if (closing && name === skipUntil) skipUntil = '';
        continue;
      }
      if (!closing && (name === 'script' || name === 'style')) { skipUntil = name; continue; }
      if (name === 'br') { if (!closing) out += '<br>'; continue; }
      if (RICH_TAGS[name]) {
        var canonical = RICH_TAGS[name];
        if (!closing) {
          if (stack.length < 6) { stack.push(canonical); out += '<' + canonical + '>'; }
        } else {
          var at = stack.lastIndexOf(canonical);
          if (at >= 0) while (stack.length > at) out += '</' + stack.pop() + '>';
        }
        continue;
      }
      if (RICH_BLOCKS.indexOf(name) >= 0 && out && !/<br>$/.test(out)) out += '<br>';
      continue;
    }
    if (skipUntil) continue;
    var text = decodeBasicEntities(token).replace(/[\r\n\t]+/g, ' ');
    textLength += text.length;
    out += escapeHtml(text);
  }
  if (textLength > maxText) return null;
  out = out.replace(/(?:<br>){3,}/g, '<br><br>').replace(/^(?:<br>)+/, '').replace(/(?:<br>)+$/, '');
  while (stack.length) out += '</' + stack.pop() + '>';
  return { html: out, textLength: textLength };
}

function publicComunicado(id, row) {
  row = row && typeof row === 'object' ? row : {};
  id = cleanId(row.id || id).slice(0, 64);
  var body = sanitizeRichText(row.body, COMUNICADO_BODY_MAX_TEXT);
  var createdAt = Number(row.createdAt) || 0;
  var hasImage = row.hasImage === true;
  return {
    id: id,
    title: cleanText(row.title, 140),
    subtitle: cleanText(row.subtitle, 220),
    body: body ? body.html : '',
    image: hasImage ? '/api/site/comunicados/' + id + '/image?v=' + createdAt : '',
    imageWidth: hasImage ? Math.max(0, Math.min(20000, Math.round(Number(row.imageWidth)) || 0)) : 0,
    imageHeight: hasImage ? Math.max(0, Math.min(20000, Math.round(Number(row.imageHeight)) || 0)) : 0,
    createdAt: createdAt
  };
}

function sanitizeImage(value) {
  var src = '';
  if (typeof value === 'string') src = value;
  if (value && typeof value === 'object') src = value.src || value.url || value.dataUrl || '';
  src = String(src || '').trim();
  if (/^data:image\/(?:png|jpe?g|webp);base64,[a-z0-9+/=]+$/i.test(src) && src.length < 1200000) return { src };
  if (/^https:\/\/[^\s"'<>()]+$/i.test(src) && src.length < 2000) return { src };
  return null;
}

function sanitizeChoice(choice, index) {
  var label = typeof choice === 'object' && choice ? choice.label : '';
  var text = typeof choice === 'object' && choice ? choice.text : choice;
  label = cleanText(label || String.fromCharCode(65 + index), 2).toUpperCase().replace(/[^A-E]/g, '') || String.fromCharCode(65 + index);
  return { label, text: cleanText(text, 1800) };
}

function sanitizeQuestion(question, index) {
  question = question && typeof question === 'object' ? question : {};
  var choices = Array.isArray(question.choices) ? question.choices : [];
  var image = sanitizeImage(question.image);
  var safe = {
    id: cleanId(question.id || String(index + 1)),
    number: cleanText(question.number || index + 1, 12),
    cycle: cleanText(question.cycle, 40),
    sourceTitle: cleanText(question.sourceTitle, 180),
    week: cleanText(question.week, 60),
    requiresImage: question.requiresImage === true,
    stem: cleanText(question.stem || question.enunciado, 12000),
    choices: choices.slice(0, 5).map(sanitizeChoice).filter(function (choice) { return choice.text; })
  };
  if (image) safe.image = image;
  return safe;
}

function base64url(input) {
  var bytes = input instanceof Uint8Array ? input : new TextEncoder().encode(String(input));
  var text = '';
  bytes.forEach(function (b) { text += String.fromCharCode(b); });
  return btoa(text).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function unbase64url(value) {
  var b64 = String(value || '').replace(/-/g, '+').replace(/_/g, '/');
  b64 += '='.repeat((4 - b64.length % 4) % 4);
  return atob(b64);
}

async function hmac(secret, text) {
  var key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return base64url(new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(text))));
}

async function signSession(env, user) {
  if (!env.SESSION_SECRET) throw new Error('SESSION_SECRET missing');
  var now = Math.floor(Date.now() / 1000);
  var payload = base64url(JSON.stringify({
    sub: user.id,
    email: user.email,
    name: user.name,
    avatar: user.avatar,
    provider: user.provider || 'google',
    admin: user.isAdmin === true,
    iat: now,
    exp: now + 60 * 60 * 24 * 30
  }));
  return payload + '.' + await hmac(env.SESSION_SECRET, payload);
}

async function verifySession(request, env) {
  try {
    var auth = request.headers.get('Authorization') || '';
    var token = auth.replace(/^Bearer\s+/i, '');
    var parts = token.split('.');
    if (parts.length !== 2 || !env.SESSION_SECRET) return null;
    var expected = await hmac(env.SESSION_SECRET, parts[0]);
    if (expected !== parts[1]) return null;
    var payload = JSON.parse(unbase64url(parts[0]));
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) return null;
    return {
      id: cleanId(payload.sub),
      email: String(payload.email || '').toLowerCase(),
      name: String(payload.name || 'Usuario Google'),
      avatar: String(payload.avatar || ''),
      provider: payload.provider === 'universe' ? 'universe' : 'google',
      admin: payload.admin === true
    };
  } catch (error) {
    return null;
  }
}

async function sha256HexText(text) {
  var bytes = new TextEncoder().encode(String(text || '').trim().toLowerCase());
  var hash = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hash)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
}

async function isAdminEmail(env, email) {
  var normalized = String(email || '').trim().toLowerCase();
  var emails = String(env.ADMIN_EMAILS || '')
    .split(',')
    .map(function (v) { return v.trim().toLowerCase(); })
    .filter(Boolean)
  if (emails.includes(normalized)) return true;
  var emailHash = await sha256HexText(normalized);
  return [env.ADMIN_EMAIL_SHA256, env.ADMIN_EMAIL_SHA256_EXTRA]
    .filter(Boolean)
    .join(',')
    .split(',')
    .map(function (v) { return v.trim().toLowerCase(); })
    .filter(Boolean)
    .includes(emailHash);
}

function randomHex(size = 16) {
  var bytes = new Uint8Array(size);
  crypto.getRandomValues(bytes);
  return Array.from(bytes).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
}

function hexBytes(value) {
  var hex = String(value || '');
  var bytes = new Uint8Array(Math.floor(hex.length / 2));
  for (var i = 0; i < bytes.length; i += 1) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return bytes;
}

async function derivePasswordHash(password, salt, iterations = 210000) {
  var key = await crypto.subtle.importKey('raw', new TextEncoder().encode(String(password || '')), 'PBKDF2', false, ['deriveBits']);
  var bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: hexBytes(salt), iterations }, key, 256);
  return Array.from(new Uint8Array(bits)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
}

function equalSecret(left, right) {
  left = String(left || '');
  right = String(right || '');
  if (left.length !== right.length) return false;
  var different = 0;
  for (var i = 0; i < left.length; i += 1) different |= left.charCodeAt(i) ^ right.charCodeAt(i);
  return different === 0;
}

function validPassword(value) {
  var password = String(value || '');
  return password.length >= 8 && password.length <= 72 && /[A-Za-z]/.test(password) && /\d/.test(password);
}

function plannerTime(value) {
  var time = cleanText(value, 5);
  return /^(?:[01]d|2[0-3]):[0-5]d$/.test(time) ? time : '';
}

function rateLimit(request, key, max = 90, windowMs = 60000) {
  var ip = request.headers.get('CF-Connecting-IP') || 'local';
  var id = ip + ':' + key;
  var now = Date.now();
  var hit = RATE.get(id);
  if (!hit || hit.until < now) hit = { count: 0, until: now + windowMs };
  hit.count += 1;
  RATE.set(id, hit);
  return hit.count <= max;
}

async function firebase(env, path, method = 'GET', data) {
  if (!env.FIREBASE_DATABASE_URL || !env.FIREBASE_DATABASE_SECRET) {
    throw new Error('Firebase backend secrets missing');
  }
  var url = new URL(env.FIREBASE_DATABASE_URL.replace(/\/+$/, '') + path + '.json');
  url.searchParams.set('auth', env.FIREBASE_DATABASE_SECRET);
  var res = await fetch(url.toString(), {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: data === undefined ? undefined : JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Firebase HTTP ' + res.status);
  return method === 'DELETE' ? null : res.json();
}

async function firebaseReserve(env, path, data) {
  if (!env.FIREBASE_DATABASE_URL || !env.FIREBASE_DATABASE_SECRET) throw new Error('Firebase backend secrets missing');
  var url = new URL(env.FIREBASE_DATABASE_URL.replace(/\/+$/, '') + path + '.json');
  url.searchParams.set('auth', env.FIREBASE_DATABASE_SECRET);
  var current = await fetch(url.toString(), {
    headers: { 'X-Firebase-ETag': 'true' },
    cache: 'no-store'
  });
  if (!current.ok) throw new Error('Firebase HTTP ' + current.status);
  var value = await current.json();
  if (value !== null) return false;
  var saved = await fetch(url.toString(), {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'If-Match': current.headers.get('ETag') || 'null_etag'
    },
    body: JSON.stringify(data)
  });
  if (saved.status === 412) return false;
  if (!saved.ok) throw new Error('Firebase HTTP ' + saved.status);
  return true;
}

async function claimUnitalkUpload(env, mediaId, authorId, postId) {
  if (!env.FIREBASE_DATABASE_URL || !env.FIREBASE_DATABASE_SECRET) throw new Error('Firebase backend secrets missing');
  var path = UNIT_ROOT + '/uploads/' + cleanId(mediaId);
  var url = new URL(env.FIREBASE_DATABASE_URL.replace(/\/+$/, '') + path + '.json');
  url.searchParams.set('auth', env.FIREBASE_DATABASE_SECRET);
  var current = await fetch(url.toString(), {
    headers: { 'X-Firebase-ETag': 'true' },
    cache: 'no-store'
  });
  if (!current.ok) throw new Error('Firebase HTTP ' + current.status);
  var value = await current.json();
  if (!value || value.authorId !== authorId || value.status !== 'ready' || value.usedAt) return false;
  var claimedAt = Date.now();
  var claimed = Object.assign({}, value, {
    status: 'claimed',
    postId: cleanId(postId),
    claimedAt,
    updatedAt: claimedAt
  });
  var saved = await fetch(url.toString(), {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'If-Match': current.headers.get('ETag') || 'null_etag'
    },
    body: JSON.stringify(claimed)
  });
  if (saved.status === 412) return false;
  if (!saved.ok) throw new Error('Firebase HTTP ' + saved.status);
  return true;
}

async function firebaseQuery(env, path, params) {
  if (!env.FIREBASE_DATABASE_URL || !env.FIREBASE_DATABASE_SECRET) throw new Error('Firebase backend secrets missing');
  var url = new URL(env.FIREBASE_DATABASE_URL.replace(/\/+$/, '') + path + '.json');
  url.searchParams.set('auth', env.FIREBASE_DATABASE_SECRET);
  Object.keys(params || {}).forEach(function (key) { url.searchParams.set(key, params[key]); });
  var res = await fetch(url.toString(), { cache: 'no-store' });
  if (!res.ok) throw new Error('Firebase HTTP ' + res.status);
  return res.json();
}

async function ensurePrivateProfile(env, user) {
  var path = '/site/universeV1/profiles/' + user.id;
  var existing = await firebase(env, path, 'GET');
  if (!existing) {
    existing = {
      userId: user.id,
      email: user.email,
      accountName: user.name,
      accountAvatar: user.avatar,
      provider: user.provider || 'google',
      onboardingComplete: false,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    await firebase(env, path, 'PUT', existing);
    return existing;
  }
  await firebase(env, path, 'PATCH', {
    email: user.email,
    accountName: user.name,
    accountAvatar: user.avatar,
    provider: user.provider || 'google',
    lastSeenAt: Date.now()
  });
  return existing;
}

async function googleAuth(request, env) {
  if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
  if (!rateLimit(request, 'google-auth', 20, 60000)) return json({ error: 'rate_limited' }, 429);
  var body = await request.json().catch(function () { return {}; });
  var credential = String(body.credential || '');
  if (!credential || !env.GOOGLE_CLIENT_ID) return json({ error: 'missing_google_config' }, 400);
  var res = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(credential), { cache: 'no-store' });
  if (!res.ok) return json({ error: 'invalid_google_token' }, 401);
  var info = await res.json();
  if (info.aud !== env.GOOGLE_CLIENT_ID || info.email_verified !== 'true') return json({ error: 'invalid_google_audience' }, 401);
  var user = {
    id: 'google_' + cleanId(info.sub),
    name: info.name || info.given_name || 'Usuario Google',
    email: String(info.email || '').toLowerCase(),
    avatar: info.picture || '',
    provider: 'google',
    isAdmin: await isAdminEmail(env, info.email),
    createdAt: Date.now(),
    updatedAt: Date.now()
  };
  var profile = null;
  try { profile = await ensurePrivateProfile(env, user); } catch (error) {}
  user.onboardingComplete = !!(profile && profile.onboardingComplete);
  return json({ user, token: await signSession(env, user) });
}

async function universeRegister(request, env) {
  if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
  if (!rateLimit(request, 'universe-register', 5, 60000)) return json({ error: 'rate_limited' }, 429);
  var body = await request.json().catch(function () { return {}; });
  var username = cleanUsername(body.username);
  var password = String(body.password || '');
  if (!validUsername(username)) return json({ error: 'invalid_username' }, 400);
  if (!validPassword(password)) return json({ error: 'weak_password' }, 400);
  var usernameKey = await sha256HexText(username);
  var salt = randomHex(16);
  var iterations = 210000;
  var userId = 'universe_' + cleanId(crypto.randomUUID());
  var passwordHash = await derivePasswordHash(password, salt, iterations);
  var createdAt = Date.now();
  var reserved = await firebaseReserve(env, AUTH_ROOT + '/credentials/' + usernameKey, {
    userId,
    username,
    salt,
    iterations,
    passwordHash,
    createdAt,
    updatedAt: createdAt
  });
  if (!reserved) return json({ error: 'username_taken' }, 409);
  var user = {
    id: userId,
    name: username,
    email: '',
    avatar: '',
    provider: 'universe',
    isAdmin: false,
    createdAt,
    updatedAt: createdAt
  };
  await ensurePrivateProfile(env, user).catch(function () {});
  return json({ user, token: await signSession(env, user) }, 201);
}

async function universeLogin(request, env) {
  if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
  if (!rateLimit(request, 'universe-login', 10, 60000)) return json({ error: 'rate_limited' }, 429);
  var body = await request.json().catch(function () { return {}; });
  var username = cleanUsername(body.username);
  var password = String(body.password || '');
  if (!validUsername(username) || !password || password.length > 72) return json({ error: 'invalid_credentials' }, 401);
  var usernameKey = await sha256HexText(username);
  var record = await firebase(env, AUTH_ROOT + '/credentials/' + usernameKey, 'GET').catch(function () { return null; });
  if (!record || !record.salt || !record.passwordHash || !record.userId) return json({ error: 'invalid_credentials' }, 401);
  var candidate = await derivePasswordHash(password, record.salt, Number(record.iterations) || 210000);
  if (!equalSecret(candidate, record.passwordHash)) return json({ error: 'invalid_credentials' }, 401);
  var now = Date.now();
  var user = {
    id: cleanId(record.userId),
    name: cleanUsername(record.username) || username,
    email: '',
    avatar: '',
    provider: 'universe',
    isAdmin: false,
    createdAt: Number(record.createdAt) || now,
    updatedAt: now
  };
  await firebase(env, AUTH_ROOT + '/credentials/' + usernameKey, 'PATCH', { lastLoginAt: now, updatedAt: now }).catch(function () {});
  await ensurePrivateProfile(env, user).catch(function () {});
  return json({ user, token: await signSession(env, user) });
}

async function authMe(request, env) {
  var auth = await verifySession(request, env);
  if (!auth) return json({ error: 'login_required' }, 401);
  var profile = await firebase(env, '/site/universeV1/profiles/' + auth.id, 'GET').catch(function () { return null; });
  return json({
    user: {
      id: auth.id,
      name: auth.name,
      email: auth.email,
      avatar: auth.avatar,
      provider: auth.provider,
      isAdmin: auth.admin === true,
      secureSession: true,
      onboardingComplete: !!(profile && profile.onboardingComplete)
    }
  });
}

var rankingSurveyCodeCache;
const MANUAL_PRE_KEYS = ['pc1', 'pc2', 'ep1', 'pc3', 'pc4', 'ep2', 'pc5', 'pc6', 'pc7', 'ef'];
const MANUAL_BASIC_KEYS = ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8', 'e9'];
var rankingSurveySummaryCache;

async function handleRankingSurveySummary(env) {
  var now = Date.now();
  if (rankingSurveySummaryCache && now - rankingSurveySummaryCache.at < 30000) return json(rankingSurveySummaryCache.data);
  var submissions = await firebase(env, SITE_ROOT + '/rankingSurvey2027_1/submissions', 'GET') || {};
  var data = buildRankingSurveySummary(submissions, now);
  rankingSurveySummaryCache = { at: now, data: data };
  return json(data);
}

function buildRankingSurveySummary(submissions, now) {
  var careerRows = {};
  Object.keys(UNI_SURVEY_FACULTIES).forEach(function (faculty) {
    UNI_SURVEY_FACULTIES[faculty].forEach(function (career) {
      careerRows[career] = { career: career, faculty: faculty, ceprePre: 0, admissionBasic: 0, admissionFirst: 0, admissionAny: 0, codes: [] };
    });
  });
  var totals = { all: 0, cepreuni: 0, ceprePre: 0, admission: 0, admissionDirect: 0, admissionBasic: 0 };
  Object.values(submissions).forEach(function (row) {
    if (!row || row.completed !== true || row.cycle !== '2027-1' || !Array.isArray(row.careers)) return;
    if (row.route === 'cepreuni' && ['pre', 'basic'].includes(row.cepreTrack) && row.careers.length === 1 && careerRows[row.careers[0]]) {
      totals.all++;
      // Solo quien lo aceptó al guardar aparece con su código; las respuestas antiguas siguen anónimas.
      // Visible salvo que la persona lo oculte; las notas propias van solo si su código no está en el ranking.
      if (row.showCode !== false && /^[A-Z0-9]{6,12}$/.test(row.code)) careerRows[row.careers[0]].codes.push(row.manual === true && row.scores ? [row.code, row.cepreTrack, row.scores] : [row.code, row.cepreTrack]);
      if (row.cepreTrack === 'pre') {
        totals.cepreuni++; totals.ceprePre++; careerRows[row.careers[0]].ceprePre++;
      } else {
        totals.admission++; totals.admissionBasic++;
        careerRows[row.careers[0]].admissionBasic++;
        careerRows[row.careers[0]].admissionFirst++;
        careerRows[row.careers[0]].admissionAny++;
      }
    } else if (row.route === 'admission' && row.careers.length > 0 && row.careers.length <= 3 && row.careers.every(function (career) { return careerRows[career] && careerRows[career].faculty === row.faculty; })) {
      totals.all++; totals.admission++; totals.admissionDirect++;
      careerRows[row.careers[0]].admissionFirst++;
      new Set(row.careers).forEach(function (career) { careerRows[career].admissionAny++; });
    }
  });
  return { cycle: '2027-1', totals: totals, careers: Object.values(careerRows), updatedAt: now };
}

function rankingSurveyFacultyForCareer(career) {
  return Object.keys(UNI_SURVEY_FACULTIES).find(function (faculty) {
    return UNI_SURVEY_FACULTIES[faculty].includes(career);
  }) || '';
}

function publicRankingSurvey(row) {
  if (!row || typeof row !== 'object') return null;
  return {
    completed: row.completed === true,
    cycle: cleanText(row.cycle, 20),
    route: row.route === 'cepreuni' ? 'cepreuni' : row.route === 'admission' ? 'admission' : '',
    cepreTrack: row.cepreTrack === 'basic' ? 'basic' : row.cepreTrack === 'pre' ? 'pre' : '',
    code: cleanText(row.code, 12),
    faculty: cleanText(row.faculty, 12),
    careers: Array.isArray(row.careers) ? row.careers.slice(0, 3).map(function (career) { return cleanText(career, 80); }) : [],
    showCode: row.showCode !== false,
    manual: row.manual === true,
    scores: row.manual === true && row.scores && typeof row.scores === 'object' ? row.scores : null,
    emailGrades: row.emailGrades === true,
    emailDigest: row.emailDigest === true,
    updatedAt: Number(row.updatedAt) || 0
  };
}

async function rankingSurveyCodes(request) {
  if (rankingSurveyCodeCache && Date.now() - rankingSurveyCodeCache.at < 10 * 60 * 1000) return rankingSurveyCodeCache;
  var assetUrl = new URL('/universe-ui/data/cepre-2027-1-ranking.js', request.url);
  var response = await fetch(assetUrl.toString(), { headers: { Accept: 'application/javascript' } });
  if (!response.ok) throw new Error('ranking_data_unavailable');
  var source = await response.text();
  var match = source.match(/window\.UNIVERSE_CEPRE_2027_1=(\{[\s\S]*\});?\s*$/);
  if (!match) throw new Error('ranking_data_invalid');
  var data = JSON.parse(match[1]);
  // Las filas son objetos { code, ... }; row[0] queda por si vuelve el formato compacto.
  var codeOf = function (row) { return cleanText(row && (row.code || row[0]), 12).toUpperCase(); };
  rankingSurveyCodeCache = {
    at: Date.now(),
    pre: new Set((Array.isArray(data.pre) ? data.pre : []).map(codeOf).filter(Boolean)),
    basic: new Set((Array.isArray(data.basic) ? data.basic : []).map(codeOf).filter(Boolean))
  };
  if (!rankingSurveyCodeCache.pre.size) { rankingSurveyCodeCache = null; throw new Error('ranking_data_invalid'); }
  return rankingSurveyCodeCache;
}

async function handleRankingSurvey(request, env, auth, method, data) {
  if (!auth || auth.provider !== 'google' || !auth.email) return json({ error: 'gmail_required' }, 401);
  var submissionPath = SITE_ROOT + '/rankingSurvey2027_1/submissions/' + cleanId(auth.id);
  if (method === 'GET') {
    return json({ survey: publicRankingSurvey(await firebase(env, submissionPath, 'GET')) });
  }
  if (method !== 'PUT') return json({ error: 'method_not_allowed' }, 405);
  if (!rateLimit(request, 'ranking-survey-' + auth.id, 12, 60000)) return json({ error: 'rate_limited' }, 429);

  data = data && typeof data === 'object' ? data : {};
  var route = data.route === 'cepreuni' ? 'cepreuni' : data.route === 'admission' ? 'admission' : '';
  var rawCareers = Array.isArray(data.careers) ? data.careers : [];
  var careers = rawCareers.slice(0, 3).map(function (career) { return cleanText(career, 80); }).filter(Boolean);
  if (!route || !careers.length || new Set(careers).size !== careers.length) return json({ error: 'invalid_career_selection' }, 400);

  var faculty = cleanText(data.faculty, 12).toUpperCase();
  var manualScores = null;
  var cepreTrack = '';
  var code = '';
  if (route === 'admission') {
    if (!Object.prototype.hasOwnProperty.call(UNI_SURVEY_FACULTIES, faculty) || careers.length > 3 || careers.some(function (career) { return !UNI_SURVEY_FACULTIES[faculty].includes(career); })) {
      return json({ error: 'invalid_career_selection' }, 400);
    }
  } else {
    if (careers.length !== 1) return json({ error: 'invalid_career_selection' }, 400);
    faculty = rankingSurveyFacultyForCareer(careers[0]);
    if (!faculty) return json({ error: 'invalid_career_selection' }, 400);
    cepreTrack = data.cepreTrack === 'basic' ? 'basic' : data.cepreTrack === 'pre' ? 'pre' : '';
    code = cleanText(data.code, 12).toUpperCase().replace(/\s+/g, '');
    if (!cepreTrack || !/^[A-Z0-9]{6,12}$/.test(code)) return json({ error: 'invalid_code' }, 400);
    var validCodes = await rankingSurveyCodes(request);
    if (!validCodes[cepreTrack].has(code)) {
      // Código fuera del ranking publicado: se acepta con las notas que la persona escribe.
      var allowed = cepreTrack === 'basic' ? MANUAL_BASIC_KEYS : MANUAL_PRE_KEYS, max = cepreTrack === 'basic' ? 20 : 150;
      var raw = data.scores && typeof data.scores === 'object' ? data.scores : {};
      manualScores = {};
      allowed.forEach(function (key) {
        var n = Number(raw[key]);
        if (raw[key] !== '' && raw[key] != null && isFinite(n) && n >= 0 && n <= max) manualScores[key] = Math.round(n * 1000) / 1000;
      });
      if (!Object.keys(manualScores).length) return json({ error: 'invalid_code' }, 400);
    }
  }

  var now = Date.now();
  var survey = {
    completed: true,
    cycle: '2027-1',
    route,
    cepreTrack,
    code,
    faculty,
    careers,
    showCode: route === 'cepreuni' && data.showCode !== false,
    manual: !!manualScores,
    scores: manualScores,
    emailGrades: route === 'cepreuni' && data.emailGrades === true,
    emailDigest: data.emailDigest === true,
    userId: auth.id,
    email: auth.email,
    provider: 'google',
    createdAt: now,
    updatedAt: now
  };
  var existing = await firebase(env, submissionPath, 'GET');
  if (existing && Number(existing.createdAt)) survey.createdAt = Number(existing.createdAt);
  // Sin volver a enviar las notas ya avisadas al mismo código.
  if (existing && existing.gradesKey && existing.code === code) survey.gradesKey = cleanText(existing.gradesKey, 400);

  var ownerPath = '';
  var ownerWasCreated = false;
  if (route === 'cepreuni') {
    ownerPath = SITE_ROOT + '/rankingSurvey2027_1/codeOwners/' + code;
    var owner = await firebase(env, ownerPath, 'GET');
    if (owner && owner.userId && owner.userId !== auth.id) return json({ error: 'code_already_claimed' }, 409);
    if (!owner) {
      ownerWasCreated = await firebaseReserve(env, ownerPath, { userId: auth.id, track: cepreTrack, claimedAt: now });
      if (!ownerWasCreated) {
        owner = await firebase(env, ownerPath, 'GET');
        if (!owner || owner.userId !== auth.id) return json({ error: 'code_already_claimed' }, 409);
      }
    }
  }

  try {
    await firebase(env, submissionPath, 'PUT', survey);
  } catch (error) {
    if (ownerWasCreated && ownerPath) await firebase(env, ownerPath, 'DELETE').catch(function () {});
    throw error;
  }
  if (existing && existing.route === 'cepreuni' && existing.code && existing.code !== code) {
    var previousOwnerPath = SITE_ROOT + '/rankingSurvey2027_1/codeOwners/' + cleanText(existing.code, 12);
    var previousOwner = await firebase(env, previousOwnerPath, 'GET').catch(function () { return null; });
    if (previousOwner && previousOwner.userId === auth.id) await firebase(env, previousOwnerPath, 'DELETE').catch(function () {});
  }
  rankingSurveySummaryCache = null;
  return json({ ok: true, survey: publicRankingSurvey(survey) });
}

/* ---------- correos: notas nuevas y resumen semanal (los dispara .github/workflows/notify.yml) ---------- */
async function unsubscribeUrl(env, uid) {
  return SITE + '/api/site/notify/unsubscribe?u=' + encodeURIComponent(uid) + '&t=' + await hmac(env.SESSION_SECRET, 'unsub:' + uid);
}

async function handleNotifyUnsubscribe(request, env) {
  var url = new URL(request.url), uid = cleanId(url.searchParams.get('u')), token = String(url.searchParams.get('t') || '');
  var ok = !!(uid && env.SESSION_SECRET && token === await hmac(env.SESSION_SECRET, 'unsub:' + uid));
  if (ok) await firebase(env, SITE_ROOT + '/rankingSurvey2027_1/submissions/' + uid, 'PATCH', { emailGrades: false, emailDigest: false });
  var msg = ok ? 'Listo. Ya no recibirás correos de UNIverse.' : 'Este enlace no es válido.';
  return new Response('<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>UNIverse</title>' +
    '<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#08080a;color:#f4f4f5;font:16px/1.5 system-ui,sans-serif;text-align:center;padding:24px">' +
    '<div><p style="font-size:20px;font-weight:600;margin:0 0 16px">' + msg + '</p><a href="/ranking?vista=postulantes" style="color:#a1a1aa">Volver a UNIverse</a></div></body></html>',
    { status: ok ? 200 : 400, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}

async function sendMailBatch(env, mails) {
  // Resend acepta hasta 100 correos por llamada.
  for (var i = 0; i < mails.length; i += 100) {
    var res = await fetch('https://api.resend.com/emails/batch', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(mails.slice(i, i + 100))
    });
    if (!res.ok) throw new Error('mail_http_' + res.status + ' ' + (await res.text()).slice(0, 200));
  }
}

async function handleNotifyRun(request, env, data) {
  if (!env.NOTIFY_SECRET || !env.SESSION_SECRET) return json({ error: 'notify_disabled' }, 503);
  var given = request.headers.get('X-Notify-Secret') || '';
  if (await hmac(env.SESSION_SECRET, given) !== await hmac(env.SESSION_SECRET, env.NOTIFY_SECRET)) return json({ error: 'forbidden' }, 403);
  data = data && typeof data === 'object' ? data : {};
  var kind = data.kind === 'digest' ? 'digest' : data.kind === 'grades' ? 'grades' : '';
  if (!kind) return json({ error: 'invalid_kind' }, 400);
  var dryRun = data.dryRun === true;
  if (!dryRun && !env.RESEND_API_KEY) return json({ error: 'mail_not_configured' }, 503);
  var from = env.MAIL_FROM || 'UNIverse <avisos@universetostudy.com>';
  var limit = Math.max(1, Math.min(900, Number(data.limit) || 900)); // límite de subpeticiones por ejecución

  var asset = new URL('/universe-ui/data/cepre-2027-1-ranking.js?t=' + Date.now(), request.url);
  var src = await (await fetch(asset.toString(), { cache: 'no-store' })).text();
  var match = src.match(/window\.UNIVERSE_CEPRE_2027_1=(\{[\s\S]*\});?\s*$/);
  if (!match) return json({ error: 'ranking_data_invalid' }, 500);
  var st = standings(JSON.parse(match[1]));
  var submissions = await firebase(env, SITE_ROOT + '/rankingSurvey2027_1/submissions', 'GET') || {};
  var summary = kind === 'digest' ? buildRankingSurveySummary(submissions, Date.now()) : null;

  var mails = [], marks = {}, skipped = 0;
  for (var uid of Object.keys(submissions)) {
    var row = submissions[uid];
    if (!row || row.completed !== true || row.cycle !== '2027-1' || !row.email) continue;
    if (kind === 'grades' && (row.emailGrades !== true || row.route !== 'cepreuni' || row.gradesKey === st.key)) continue;
    if (kind === 'digest' && row.emailDigest !== true) continue;
    if (mails.length >= limit) { skipped++; continue; }
    var unsub = await unsubscribeUrl(env, uid);
    var mail = kind === 'grades' ? gradesEmail(row, st, unsub) : digestEmail(row, summary, st, unsub);
    if (!mail) continue;
    mails.push({ from: from, to: [row.email], subject: mail.subject, html: mail.html, text: mail.text, headers: { 'List-Unsubscribe': '<' + unsub + '>' } });
    if (kind === 'grades') marks[cleanId(uid) + '/gradesKey'] = st.key;
  }
  if (dryRun) return json({ ok: true, kind: kind, dryRun: true, count: mails.length, skipped: skipped, preview: mails[0] ? { subject: mails[0].subject, html: mails[0].html } : null });
  if (mails.length) await sendMailBatch(env, mails);
  if (Object.keys(marks).length) await firebase(env, SITE_ROOT + '/rankingSurvey2027_1/submissions', 'PATCH', marks);
  return json({ ok: true, kind: kind, sent: mails.length, skipped: skipped });
}

async function handleComunicados(request, env, auth, method, path, data) {
  var imageRoute = path.match(/^\/comunicados\/([a-zA-Z0-9_-]{1,64})\/image$/);
  if (imageRoute && method === 'GET') {
    var stored = await firebase(env, COMUNICADO_IMAGES_ROOT + '/' + imageRoute[1], 'GET');
    if (!stored || !stored.data || !COMUNICADO_IMAGE_TYPES.includes(stored.mime)) return json({ error: 'not_found' }, 404);
    return new Response(decodeBase64(stored.data), {
      headers: {
        'Content-Type': stored.mime,
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff'
      }
    });
  }

  if (path === '/comunicados' && method === 'GET') {
    var rows = await firebase(env, COMUNICADOS_ROOT, 'GET') || {};
    var list = Object.keys(rows).map(function (key) { return publicComunicado(key, rows[key]); })
      .filter(function (item) { return item.id && item.title; });
    list.sort(function (left, right) { return right.createdAt - left.createdAt; });
    return json({ comunicados: list.slice(0, 300) }, 200, { 'Cache-Control': 'public, max-age=15' });
  }

  if (!auth || !auth.admin) return json({ error: 'admin_required' }, 403);

  if (path === '/comunicados' && method === 'POST') {
    if (!rateLimit(request, 'comunicados-create', 30, 60000)) return json({ error: 'rate_limited' }, 429);
    data = data && typeof data === 'object' ? data : {};
    var title = cleanText(data.title, 140);
    if (!title) return json({ error: 'title_required' }, 400);
    var body = sanitizeRichText(data.body, COMUNICADO_BODY_MAX_TEXT);
    if (!body) return json({ error: 'body_too_long' }, 400);
    var image = null;
    if (data.image) {
      var parts = /^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/.exec(String(data.image));
      if (!parts || parts[2].length > COMUNICADO_IMAGE_MAX_BASE64) return json({ error: 'image_invalid' }, 400);
      var head = null;
      try { head = decodeBase64(parts[2].slice(0, 64)); } catch (error) { head = null; }
      if (!validAttachmentSignature('image', parts[1], head)) return json({ error: 'image_invalid' }, 400);
      image = { mime: parts[1], data: parts[2] };
    }
    var id = Date.now().toString(36) + randomHex(3);
    var record = {
      id: id,
      title: title,
      subtitle: cleanText(data.subtitle, 220),
      body: body.html,
      hasImage: !!image,
      imageWidth: image ? Math.max(0, Math.min(20000, Math.round(Number(data.imageWidth)) || 0)) : 0,
      imageHeight: image ? Math.max(0, Math.min(20000, Math.round(Number(data.imageHeight)) || 0)) : 0,
      createdAt: Date.now(),
      createdBy: auth.id
    };
    if (image) await firebase(env, COMUNICADO_IMAGES_ROOT + '/' + id, 'PUT', image);
    await firebase(env, COMUNICADOS_ROOT + '/' + id, 'PUT', record);
    return json({ ok: true, comunicado: publicComunicado(id, record) });
  }

  var target = path.match(/^\/comunicados\/([a-zA-Z0-9_-]{1,64})$/);
  if (target && method === 'DELETE') {
    await Promise.all([
      firebase(env, COMUNICADOS_ROOT + '/' + target[1], 'DELETE'),
      firebase(env, COMUNICADO_IMAGES_ROOT + '/' + target[1], 'DELETE')
    ]);
    return json({ ok: true });
  }

  return json({ error: 'method_not_allowed' }, 405);
}

// Simulacros (/simulacrosuni): each finished test is saved to the account. The score is recomputed here from the
// answers with the same code the page uses (simulacrosuni/exams.js) and the keys in sim-keys.js.
// attempts/<uid>/<id>: every attempt, public or anonymous (only its owner reads it).
// board/<exam~test>/<uid>: best public attempt per person and test. week/<monday>/<uid>: best public nota of the week (Lima).
var SIM_ROOT = SITE_ROOT + '/simulacrosV1';
var SIM_DAY = 86400000;
var simCache = new Map();

function simFind(ref) {
  var parts = String(ref || '').split('/');
  var exam = SIM_EXAMS.find(function (x) { return x.id === parts[0]; });
  var test = exam && exam.tests.find(function (x) { return x.id === parts[1]; });
  var keys = test && SIM_KEYS[exam.id + '/' + test.id];
  return keys ? { exam: exam, test: test, keys: keys, ref: exam.id + '/' + test.id, slot: exam.id + '~' + test.id } : null;
}

function simScore(found, answers) {
  var k = found.keys, voids = new Set(k.void);
  var d = {
    questions: Array.from({ length: k.n }, function (_, i) { return { void: voids.has(i) }; }),
    answers: Array.from(atob(k.key)).reverse(),
    sectionOf: function (i) { return k.sections.find(function (s) { return i + 1 >= s[1] && i + 1 <= s[2]; }); }
  };
  var g = simGrade(d, found.test, { answers: answers });
  var max = found.test.scoring ? g.max : g.valid;
  return {
    score: g.score, max: max, nota: simNota(g.score, max), right: g.right, wrong: g.wrong, blank: g.blank, valid: g.valid,
    rows: g.rows.map(function (r) { return { name: r.name, right: r.right, wrong: r.wrong, blank: r.blank, n: r.n, score: r.score }; })
  };
}

// Monday 00:00 in Lima (UTC−5, no DST) of the week that contains ts.
function simWeek(ts) {
  var d = new Date(ts - 5 * 3600000), back = (d.getUTCDay() + 6) % 7;
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - back)).toISOString().slice(0, 10);
}

// Better = higher nota; same nota, less time.
function simBetter(a, b) { return !b || a.nota > b.nota || (a.nota === b.nota && a.dur < b.dur); }

async function simPeople(env, rows) {
  return Promise.all(rows.map(async function (row) {
    var p = publicProfile(await communityProfileById(env, row.uid), null);
    return Object.assign({}, row, { uid: undefined, username: p.username, displayName: p.displayName, avatar: p.avatar || '' });
  }));
}

// shortcut: reads the whole node and sorts here (fine for a few thousand rows); move to an indexed query if it grows.
async function simRanking(env, path) {
  var hit = simCache.get(path);
  if (hit && Date.now() - hit.at < 30000) return hit.rows;
  var all = (await firebase(env, path, 'GET')) || {};
  var rows = Object.keys(all).map(function (uid) { return Object.assign({ uid: uid }, all[uid]); })
    .sort(function (a, b) { return b.nota - a.nota || a.dur - b.dur || a.at - b.at; });
  simCache.set(path, { at: Date.now(), rows: rows });
  return rows;
}

// People who have saved at least one attempt (public or anonymous). shallow=true returns only the uid keys.
async function simPeopleCount(env) {
  var hit = simCache.get('people');
  if (hit && Date.now() - hit.at < 60000) return hit.n;
  var n = 0;
  try { n = Object.keys((await firebaseQuery(env, SIM_ROOT + '/attempts', { shallow: 'true' })) || {}).length; } catch (e) { /* the ranking must still load without the counter */ }
  simCache.set('people', { at: Date.now(), n: n });
  return n;
}

async function handleSimulacros(request, env, auth, method, path, data) {
  var url = new URL(request.url);
  if (path === '/simulacros/board' && method === 'GET') {
    if (!rateLimit(request, 'sim-read', 120, 60000)) return json({ error: 'rate_limited' }, 429);
    var found = simFind(url.searchParams.get('test'));
    if (!found) return json({ error: 'unknown_test' }, 400);
    var rows = await simRanking(env, SIM_ROOT + '/board/' + found.slot);
    var mine = auth ? rows.findIndex(function (r) { return r.uid === auth.id; }) : -1;
    var top = await simPeople(env, rows.slice(0, 20));
    return json({ ok: true, total: rows.length, top: top, me: mine >= 0 ? { rank: mine + 1, nota: rows[mine].nota, score: rows[mine].score } : null });
  }
  if (path === '/simulacros/week' && method === 'GET') {
    if (!rateLimit(request, 'sim-read', 120, 60000)) return json({ error: 'rate_limited' }, 429);
    var week = simWeek(Date.now());
    var weekRows = await simRanking(env, SIM_ROOT + '/week/' + week);
    return json({ ok: true, week: week, total: weekRows.length, people: await simPeopleCount(env), top: await simPeople(env, weekRows.slice(0, 3)) });
  }
  if (!auth) return json({ error: 'login_required' }, 401);
  var mineRoot = SIM_ROOT + '/attempts/' + cleanId(auth.id);
  if (path === '/simulacros/mine' && method === 'GET') {
    var saved = (await firebase(env, mineRoot, 'GET')) || {};
    var list = Object.keys(saved).map(function (id) { return Object.assign({ id: id }, saved[id]); })
      .sort(function (a, b) { return b.end - a.end; });
    return json({ ok: true, attempts: list });
  }
  if (path === '/simulacros/attempt' && method === 'POST') {
    if (!rateLimit(request, 'sim-write', 20, 60000)) return json({ error: 'rate_limited' }, 429);
    data = data && typeof data === 'object' ? data : {};
    var test = simFind(data.test);
    if (!test) return json({ error: 'unknown_test' }, 400);
    var now = Date.now(), start = Number(data.start), end = Number(data.end), limit = test.test.minutes * 60000;
    if (!(start > 0 && end >= start && end - start <= limit + 120000 && end <= now + 60000 && end >= now - 14 * SIM_DAY)) return json({ error: 'bad_time' }, 400);
    var answers = {};
    Object.keys(data.answers && typeof data.answers === 'object' ? data.answers : {}).forEach(function (i) {
      var n = Number(i), a = data.answers[i];
      if (Number.isInteger(n) && n >= 0 && n < test.keys.n && ['A', 'B', 'C', 'D', 'E'].includes(a)) answers[n] = a;
    });
    var isPublic = data.public === true;
    if (isPublic) {
      var profile = await communityProfileById(env, auth.id);
      if (!profile || !profile.username) return json({ error: 'profile_required' }, 403);
    }
    var result = simScore(test, answers);
    var id = cleanId(test.slot + '~' + start);
    var attempt = Object.assign({ test: test.ref, start: start, end: end, dur: end - start, public: isPublic, at: now, answers: answers }, result);
    if (!(await firebaseReserve(env, mineRoot + '/' + id, attempt))) {
      return json({ ok: true, duplicate: true, attempt: Object.assign({ id: id }, await firebase(env, mineRoot + '/' + id, 'GET')) });
    }
    if (isPublic) {
      var entry = { nota: result.nota, score: result.score, max: result.max, right: result.right, valid: result.valid, dur: attempt.dur, at: now, test: test.ref };
      var boardPath = SIM_ROOT + '/board/' + test.slot + '/' + cleanId(auth.id);
      if (simBetter(entry, await firebase(env, boardPath, 'GET'))) await firebase(env, boardPath, 'PUT', entry);
      var weekPath = SIM_ROOT + '/week/' + simWeek(end) + '/' + cleanId(auth.id);
      var prev = await firebase(env, weekPath, 'GET');
      var best = simBetter(entry, prev) ? entry : prev;
      await firebase(env, weekPath, 'PUT', Object.assign({}, best, { count: ((prev && prev.count) || 0) + 1 }));
      simCache.clear();
    }
    return json({ ok: true, attempt: Object.assign({ id: id }, attempt) });
  }
  return json({ error: 'method_not_allowed' }, 405);
}

// Exámenes de desarrollo (/simulacrosuni #fc-calculo/...): no tienen clave. Cada pregunta la corrige un modelo de texto
// con el enunciado, la solución de referencia y el puntaje impreso; la pizarra de la pregunta la transcribe antes un
// modelo con visión, y también recibe lo que el estudiante calculó en la calculadora mientras estaba en esa pregunta.
// La API gratuita de NVIDIA a veces responde 503 "Overloaded" (cola llena): se reintenta con otros modelos y con espera.
var GRADER_MODELS = ['moonshotai/kimi-k3.1-pro', 'nvidia/nemotron-3-ultra-550b-a55b', 'mistralai/mistral-large-4-1t-a52b', 'moonshotai/kimi-k3.1-pro', 'z-ai/glm-5.3-flash', 'nvidia/nemotron-3-ultra-550b-a55b'];
var BOARD_MODELS = ['nvidia/nemotron-3.5-super-vl-120b-a12b', 'google/gemma-3-12b-it', 'nvidia/nemotron-3.5-super-vl-120b-a12b'];

async function nvidiaChat(env, model, content, maxTokens, timeoutMs) {
  var controller = new AbortController();
  var timer = setTimeout(function () { controller.abort(); }, timeoutMs);
  try {
    var res = await fetch(NVIDIA_CHAT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + env.NVIDIA_API_KEY },
      body: JSON.stringify({ model: model, messages: [{ role: 'user', content: content }], temperature: 0.2, max_tokens: maxTokens }),
      signal: controller.signal
    });
    if (!res.ok) { nvidiaChat.lastError = res.status + ' ' + (await res.text()).slice(0, 200); return null; }
    var data = await res.json();
    return String(data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content || '').trim() || null;
  } catch (e) {
    nvidiaChat.lastError = String(e && e.name || e);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function deskPlain(html) {
  return String(html || '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim();
}

function deskAnswer(part, a) {
  a = a || {};
  var out = [];
  if (part.input === 'vf') out.push('Marcó: ' + (a.vf === 'V' ? 'Verdadero' : a.vf === 'F' ? 'Falso' : '(no marcó)'));
  (part.fields || []).forEach(function (f) { out.push(deskPlain(f.label) + ' ' + (cleanText(a.fields && a.fields[f.id], 300) || '(vacío)')); });
  var lines = (Array.isArray(a.lines) ? a.lines : []).map(function (l) { return cleanText(l, 600); }).filter(Boolean).slice(0, 40);
  if (lines.length) out.push('Desarrollo (LaTeX, una línea por renglón):\n' + lines.join('\n'));
  var text = cleanText(a.text, 3000).trim();
  if (text) out.push('Explicación escrita:\n' + text);
  return out.join('\n');
}

async function handleDesarrollo(request, env, method, path, data) {
  if (path !== '/desarrollo/grade' || method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
  if (!env.NVIDIA_API_KEY) return json({ error: 'model_not_configured' }, 503);
  if (Number(request.headers.get('Content-Length') || 0) > 3500000) return json({ error: 'payload_too_large' }, 413);
  // Una petición por pregunta (la página las manda en paralelo): Cloudflare corta toda respuesta que pase de 100 s.
  if (!rateLimit(request, 'desk-grade', 30, 600000)) return json({ error: 'rate_limited' }, 429);
  data = data && typeof data === 'object' ? data : {};
  var exam = DESK_FINALS.find(function (e) { return e.id === data.exam; });
  if (!exam) return json({ error: 'unknown_exam' }, 400);
  var only = exam.questions.find(function (q) { return q.n === Number(data.q); });
  if (!only) return json({ error: 'unknown_question' }, 400);
  exam = { id: exam.id, questions: [only] };
  var deadline = Date.now() + 80000;
  var left = function () { return deadline - Date.now(); };
  var answers = data.answers && typeof data.answers === 'object' ? data.answers : {};
  var boards = data.boards && typeof data.boards === 'object' ? data.boards : {};
  var calc = data.calc && typeof data.calc === 'object' ? data.calc : {};

  // 1) Pizarras: transcripción de lo escrito y dibujado, una por pregunta.
  var boardText = {}, boardFail = {}, gradeFail = {};
  await Promise.all(exam.questions.map(async function (q) {
    var img = String(boards[q.n] || '');
    if (!img || img.length > 600000 || !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(img)) return;
    var prompt = 'Esta es la pizarra digital donde un estudiante resolvió la pregunta ' + q.n + ' de un examen de Cálculo Diferencial. ' +
      'Transcribe fielmente TODO lo que escribió (fórmulas en LaTeX, en orden de arriba abajo) y, si dibujó una gráfica, descríbela con precisión: ejes, ' +
      'asíntotas, cortes, puntos marcados con sus valores, forma y concavidad de cada rama. No corrijas ni completes nada: solo transcribe. Si está vacía, responde VACIA.';
    var content = [{ type: 'text', text: prompt }, { type: 'image_url', image_url: { url: img } }];
    for (var i = 0; i < BOARD_MODELS.length && !boardText[q.n] && left() > 50000; i++) boardText[q.n] = await nvidiaChat(env, BOARD_MODELS[i], content, 4000, Math.min(30000, left() - 45000));
    if (!boardText[q.n]) boardFail[q.n] = nvidiaChat.lastError || 'empty';
  }));

  // 2) Corrección por pregunta.
  var results = await Promise.all(exam.questions.map(async function (q) {
    var units = q.pts ? [{ id: 'q' + q.n, max: q.pts, parts: q.parts }] : q.parts.map(function (p) { return { id: p.id, max: p.pts, parts: [p] }; });
    var calcRows = (Array.isArray(calc[q.n]) ? calc[q.n] : []).slice(-30).map(function (r) {
      return Array.isArray(r) ? cleanText(r[0], 200) + ' = ' + cleanText(r[1], 120) : '';
    }).filter(Boolean);
    var board = boardText[q.n] && !/^VACIA/i.test(boardText[q.n]) ? boardText[q.n] : '';
    var worked = function (a) {
      a = a || {};
      return a.vf === 'V' || a.vf === 'F' || String(a.text || '').trim() || (Array.isArray(a.lines) && a.lines.some(function (l) { return String(l || '').trim(); })) ||
        Object.keys(a.fields || {}).some(function (k) { return String(a.fields[k] || '').trim(); });
    };
    var empty = !board && !q.parts.some(function (p) { return worked(answers[p.id]); });
    if (empty) return units.map(function (u) { return { id: u.id, max: u.max, pts: 0, comment: 'Sin respuesta.' }; });
    var prompt = [
      'Eres profesor de Cálculo Diferencial de la Facultad de Ciencias de la UNI y corriges un examen final escrito.',
      'Reglas:',
      '- Acepta cualquier método matemáticamente válido. La solución de referencia es solo una de muchas formas correctas.',
      '- Da puntaje parcial según lo logrado: planteamiento correcto, desarrollo justificado y resultado. Un resultado correcto sin ningún desarrollo vale poco; un error de cálculo menor con todo lo demás bien pierde poco.',
      '- En verdadero o falso, marcar bien sin una justificación válida vale como máximo la cuarta parte; una justificación que contradice lo marcado no suma.',
      '- En una demostración evalúa el rigor: hipótesis verificadas, teorema usado correctamente y conclusión.',
      '- Considera juntos la respuesta escrita, la transcripción de la pizarra y los cálculos de la calculadora: todo es trabajo del estudiante.',
      '- No inventes trabajo que el estudiante no hizo. Usa múltiplos de 0.25.',
      '- Escribe un comentario breve en español (máximo dos frases) que diga qué está bien y qué falta, sin copiar la solución completa.',
      'Responde SOLO con este JSON: {"items":[{"id":"...","puntos":0,"comentario":"..."}]} con un item por cada unidad de abajo.',
      '',
      'PREGUNTA ' + q.n + (q.q ? ': ' + deskPlain(q.q) : ''),
      units.map(function (u) {
        return '### Unidad ' + u.id + ' (máximo ' + u.max + ' puntos)\n' + u.parts.map(function (p) {
          return (p.label ? 'Parte ' + p.label + ') ' : '') + deskPlain(p.q) + '\nSolución de referencia: ' + deskPlain(p.sol) + '\nRespuesta del estudiante:\n' + (deskAnswer(p, answers[p.id]) || '(vacía)');
        }).join('\n\n');
      }).join('\n\n'),
      board ? '\nPizarra del estudiante (transcripción):\n' + board : '',
      calcRows.length ? '\nCálculos que hizo en la calculadora:\n' + calcRows.join('\n') : ''
    ].join('\n');
    var text = null;
    for (var i = 0; i < GRADER_MODELS.length && !text && left() > 8000; i++) {
      var t0 = Date.now();
      text = await nvidiaChat(env, (i === 0 && env.NVIDIA_GRADER_MODEL) || GRADER_MODELS[i], prompt, 6000, Math.min(60000, left()));
      if (text && !extractJsonObjectFromText(text)) { gradeFail[q.n + '.' + i] = 'unparsable: ' + text.slice(0, 160); text = null; }
      else if (!text) gradeFail[q.n + '.' + i] = (nvidiaChat.lastError || 'empty') + ' (' + (Date.now() - t0) + ' ms)';
      if (!text && i < GRADER_MODELS.length - 1 && left() > 12000) await new Promise(function (r) { setTimeout(r, 1500 + 1000 * i); });
    }
    if (text) gradeFail = Object.fromEntries(Object.entries(gradeFail).filter(function (e) { return e[0].split('.')[0] !== String(q.n); }));
    var parsed = text ? extractJsonObjectFromText(text) : null;
    var items = parsed && Array.isArray(parsed.items) ? parsed.items : null;
    return units.map(function (u) {
      var it = items && items.find(function (x) { return x && String(x.id) === u.id; });
      if (!it) return { id: u.id, max: u.max, pts: null, comment: 'No se pudo corregir esta pregunta. Vuelve a intentarlo.' };
      var pts = Math.max(0, Math.min(u.max, Math.round(Number(it.puntos) * 4) / 4 || 0));
      return { id: u.id, max: u.max, pts: pts, comment: cleanText(it.comentario, 400) };
    });
  }));
  var flat = [].concat.apply([], results);
  var total = flat.reduce(function (a, r) { return a + (r.pts || 0); }, 0);
  return json({ ok: true, exam: exam.id, total: Math.round(total * 100) / 100, max: 20, complete: flat.every(function (r) { return r.pts !== null; }), units: flat, boardsRead: Object.keys(boardText).filter(function (n) { return boardText[n]; }), boardsFailed: boardFail, gradeFailed: gradeFail, gradedAt: Date.now() });
}

// Library favorites: the star on a book (catalogo.js) is a public vote. One vote per account, or per device
// when signed out. votes/<actor>/<folder~id> holds the vote, counts/<folder~id> the total (atomic increment).
var LIB_FAV_ROOT = SITE_ROOT + '/libraryFavorites';
var libraryBooksCache = null;
var libraryFavTopCache = null;

async function libraryBooks(request) {
  if (libraryBooksCache && Date.now() - libraryBooksCache.at < 600000) return libraryBooksCache.map;
  var res = await fetch(new URL('/biblioteca/buscar.json', request.url).toString());
  if (!res.ok) throw new Error('library_index_unavailable');
  var index = await res.json();
  var map = new Map();
  (index.b || []).forEach(function (row) {
    var folder = index.f && index.f[row[0]];
    if (folder) map.set(folder.replace(/\//g, '-') + '~' + row[4], { folder: folder, id: row[4], title: row[1], sub: row[2], type: row[6], cover: row[7] || '' });
  });
  libraryBooksCache = { at: Date.now(), map: map };
  return map;
}

async function handleLibraryFavorites(request, env, auth, method, data) {
  if (method === 'GET') {
    if (!rateLimit(request, 'library-fav-read', 60, 60000)) return json({ error: 'rate_limited' }, 429);
    var now = Date.now();
    if (!libraryFavTopCache || now - libraryFavTopCache.at > 30000) {
      var counts = (await firebase(env, LIB_FAV_ROOT + '/counts', 'GET')) || {};
      var books = await libraryBooks(request);
      var top = Object.keys(counts)
        .filter(function (key) { return Number(counts[key]) > 0 && books.has(key); })
        .sort(function (a, b) { return Number(counts[b]) - Number(counts[a]) || (a < b ? -1 : 1); })
        .slice(0, 20)
        .map(function (key) { return Object.assign({ n: Number(counts[key]) }, books.get(key)); });
      libraryFavTopCache = { at: now, top: top };
    }
    return json({ ok: true, top: libraryFavTopCache.top }, 200, { 'Cache-Control': 'public, max-age=30' });
  }
  if (method !== 'PUT') return json({ error: 'method_not_allowed' }, 405);
  if (!rateLimit(request, 'library-fav-write', 40, 60000)) return json({ error: 'rate_limited' }, 429);
  data = data && typeof data === 'object' ? data : {};
  var clientId = cleanId(data.clientId).slice(0, 64);
  if (!auth && clientId.length < 16) return json({ error: 'client_required' }, 400);
  var actor = auth && auth.id ? 'u_' + cleanId(auth.id) : 'd_' + clientId;
  var parts = String(data.key || '').split('/');
  var bookKey = parts.length === 2 ? cleanId(parts[0]).toLowerCase() + '~' + cleanId(parts[1]) : '';
  if (!bookKey || !(await libraryBooks(request)).has(bookKey)) return json({ error: 'unknown_book' }, 400);
  var votePath = LIB_FAV_ROOT + '/votes/' + actor + '/' + bookKey;
  var countPath = LIB_FAV_ROOT + '/counts/' + bookKey;
  var on = data.on === true;
  if (on) {
    if (await firebaseReserve(env, votePath, { ts: Date.now() })) await firebase(env, countPath, 'PUT', { '.sv': { increment: 1 } });
  } else if (await firebase(env, votePath, 'GET')) {
    await firebase(env, votePath, 'DELETE');
    await firebase(env, countPath, 'PUT', { '.sv': { increment: -1 } });
  }
  libraryFavTopCache = null;
  return json({ ok: true, on: on });
}

// Public comments under the CEPREUNI class videos (/cepreuni/materialespre watch view).
// Reading is open; writing needs a Google session. Only name/avatar are stored, never the email.
var VIDEO_COMMENT_ROOT = SITE_ROOT + '/videoComments';
var VIDEO_FILES = ['/cepreuni/materialespre/videos-2022-2.json'];
var videoIdsCache = null;

async function videoIds(request) {
  if (videoIdsCache && Date.now() - videoIdsCache.at < 600000) return videoIdsCache.set;
  var set = new Set();
  for (var i = 0; i < VIDEO_FILES.length; i += 1) {
    var res = await fetch(new URL(VIDEO_FILES[i], request.url).toString());
    if (!res.ok) throw new Error('video_index_unavailable');
    ((await res.json()).items || []).forEach(function (row) { if (row && row.i) set.add(row.i); });
  }
  videoIdsCache = { at: Date.now(), set: set };
  return set;
}

function videoCommentView(c, auth) {
  return {
    id: cleanId(c.id), name: cleanText(c.name, 80) || 'Estudiante', avatar: safeAvatar(c.avatar).slice(0, 1800),
    text: censorText(cleanText(c.text, 600)), ts: Number(c.ts) || 0,
    mine: !!(auth && auth.id === c.uid), canDelete: !!(auth && (auth.id === c.uid || auth.admin))
  };
}

async function handleVideoComments(request, env, auth, method, data) {
  var url = new URL(request.url);
  var vid = String(url.searchParams.get('v') || (data && data.v) || '');
  if (!/^[A-Za-z0-9_-]{11}$/.test(vid) || !(await videoIds(request)).has(vid)) return json({ error: 'unknown_video' }, 400);
  var base = VIDEO_COMMENT_ROOT + '/' + vid;
  if (method === 'GET') {
    if (!rateLimit(request, 'video-comments-read', 90, 60000)) return json({ error: 'rate_limited' }, 429);
    var all = await firebaseQuery(env, base, { orderBy: '"$key"', limitToLast: '200' }) || {};
    var list = Object.keys(all).map(function (k) { return all[k]; })
      .filter(function (c) { return c && c.text && c.status !== 'removed'; })
      .sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); })
      .map(function (c) { return videoCommentView(c, auth); });
    return json({ ok: true, comments: list });
  }
  if (!auth || auth.provider !== 'google' || !auth.email) return json({ error: 'google_login_required' }, 401);
  if (method === 'POST') {
    if (!rateLimit(request, 'video-comments-write', 6, 60000)) return json({ error: 'rate_limited' }, 429);
    var text = moderateText(data && data.text, 600, 1);
    if (!text.allowed) return json({ error: text.reason }, 400);
    var ts = Date.now();
    var id = ts.toString(36) + '-' + crypto.randomUUID().slice(0, 8);
    var row = { id: id, uid: auth.id, name: cleanText(auth.name, 80), avatar: safeAvatar(auth.avatar).slice(0, 1800), text: text.text, status: 'visible', ts: ts };
    await firebase(env, base + '/' + id, 'PUT', row);
    return json({ ok: true, comment: videoCommentView(row, auth) }, 201);
  }
  if (method === 'DELETE') {
    var cid = cleanId(url.searchParams.get('c'));
    var found = cid && await firebase(env, base + '/' + cid, 'GET');
    if (!found) return json({ error: 'comment_not_found' }, 404);
    if (found.uid !== auth.id && !auth.admin) return json({ error: 'forbidden' }, 403);
    await firebase(env, base + '/' + cid, 'PATCH', { status: 'removed', removedAt: Date.now(), removedBy: auth.id });
    return json({ ok: true });
  }
  return json({ error: 'method_not_allowed' }, 405);
}

async function handleSite(request, env, subpath) {
  var auth = await verifySession(request, env);
  var method = request.method.toUpperCase();
  var path = '/' + subpath.replace(/^\/+/, '').replace(/\.json$/i, '');
  var data = method === 'GET' || method === 'DELETE' ? undefined : await request.json().catch(function () { return {}; });

  if (path === '/ranking-survey-2027-1/summary' && method === 'GET') return handleRankingSurveySummary(env);
  if (path === '/notify/unsubscribe' && method === 'GET') return handleNotifyUnsubscribe(request, env);
  if (path === '/notify/run' && method === 'POST') return handleNotifyRun(request, env, data);
  if (path === '/ranking-survey-2027-1') return handleRankingSurvey(request, env, auth, method, data);
  if (path === '/library/favorites') return handleLibraryFavorites(request, env, auth, method, data);
  if (path === '/videos/comments') return handleVideoComments(request, env, auth, method, data);
  if (path.startsWith('/simulacros/')) return handleSimulacros(request, env, auth, method, path, data);
  if (path.startsWith('/desarrollo/')) return handleDesarrollo(request, env, method, path, data);

  if (method === 'GET' && path === '/public') return json(sanitizePublicSiteData(await firebase(env, SITE_ROOT + '/public', 'GET')));

  if (path === '/public/announcement/like' && ['GET', 'POST'].includes(method)) {
    if (!rateLimit(request, 'announcement-like', method === 'POST' ? 20 : 60, 60000)) return json({ error: 'rate_limited' }, 429);
    var requestUrl = new URL(request.url);
    var likeClientId = cleanId(method === 'GET' ? requestUrl.searchParams.get('clientId') : data && data.clientId).slice(0, 64);
    if (!auth && likeClientId.length < 16) return json({ error: 'client_required' }, 400);
    var currentPublic = sanitizePublicSiteData(await firebase(env, SITE_ROOT + '/public', 'GET'));
    var announcementStamp = cleanId(String(currentPublic.announcement.updatedAt || 'current')).slice(0, 32) || 'current';
    var likeActor = auth && auth.id ? 'u_' + cleanId(auth.id) : 'd_' + likeClientId;
    var likesRoot = SITE_ROOT + '/announcementLikes/' + announcementStamp;
    var actorPath = likesRoot + '/' + likeActor;
    var liked = !!(await firebase(env, actorPath, 'GET'));
    if (method === 'POST') {
      if (liked) {
        await firebase(env, actorPath, 'DELETE');
        liked = false;
      } else {
        await firebase(env, actorPath, 'PUT', { ts: Date.now() });
        liked = true;
      }
    }
    var likeRows = await firebase(env, likesRoot, 'GET') || {};
    var likeCount = Object.keys(likeRows).reduce(function (total, key) { return total + (likeRows[key] ? 1 : 0); }, 0);
    return json({ ok: true, liked: liked, likes: likeCount, announcementId: announcementStamp });
  }

  if (path === '/presence' && method === 'POST') {
    if (!rateLimit(request, 'site-presence', 12, 60000)) return json({ error: 'rate_limited' }, 429);
    var presenceClientId = cleanId(data && data.clientId).slice(0, 64);
    if (presenceClientId.length < 16) return json({ error: 'client_required' }, 400);
    var presenceNow = Date.now();
    var presenceRoot = SITE_ROOT + '/presence';
    await firebase(env, presenceRoot + '/' + presenceClientId, 'PATCH', {
      ts: presenceNow,
      page: cleanText(data && data.page, 120)
    });
    var presenceRows = await firebase(env, presenceRoot, 'GET') || {};
    var activeVisitors = 0;
    var stalePresence = {};
    var staleCount = 0;
    Object.keys(presenceRows).forEach(function (key) {
      var row = presenceRows[key] || {};
      var ts = Number(row.ts || row) || 0;
      if (ts >= presenceNow - SITE_PRESENCE_WINDOW_MS) activeVisitors += 1;
      else if (ts < presenceNow - SITE_PRESENCE_CLEANUP_MS && staleCount < 150) {
        stalePresence[key] = null;
        staleCount += 1;
      }
    });
    if (staleCount) await firebase(env, presenceRoot, 'PATCH', stalePresence);
    return json({ ok: true, active: activeVisitors, windowSeconds: SITE_PRESENCE_WINDOW_MS / 1000 });
  }

  if (path === '/comunicados' || path.startsWith('/comunicados/')) return handleComunicados(request, env, auth, method, path, data);
  if (method === 'GET' && path.startsWith('/public/')) {
    var publicData = sanitizePublicSiteData(await firebase(env, SITE_ROOT + '/public', 'GET'));
    return json(path === '/public/announcement' ? publicData.announcement : path === '/public/schedule' ? publicData.schedule : {});
  }
  if (path.startsWith('/public') && (!auth || !auth.admin)) return json({ error: 'admin_required' }, 403);

  if (path.startsWith('/profiles/')) {
    if (!auth) return json({ error: 'login_required' }, 401);
    var profileId = cleanId(path.split('/')[2]);
    if (!auth.admin && profileId !== auth.id) return json({ error: 'forbidden' }, 403);
    if (method === 'GET') {
      return json(await firebase(env, '/site/universeV1/profiles/' + profileId, 'GET') || {});
    }
    if (!['PATCH', 'PUT'].includes(method)) return json({ error: 'method_not_allowed' }, 405);
    if (!auth.admin) {
      var existingProfile = await firebase(env, '/site/universeV1/profiles/' + profileId, 'GET') || {};
      data = sanitizeAcademicProfile(data, existingProfile, auth);
    }
    return json(await firebase(env, '/site/universeV1/profiles/' + profileId, method, data));
  }

  if (path.startsWith('/codeOwners')) {
    if (!auth) return json({ error: 'login_required' }, 401);
    var ownerPath = '/site/universeV1' + path;
    if (method === 'GET') {
      var ownerValue = await firebase(env, ownerPath, 'GET');
      return json(ownerValue && ownerValue.userId ? { userId: cleanId(ownerValue.userId), claimed: true } : null);
    }
    if (method !== 'PUT') return json({ error: 'method_not_allowed' }, 405);
    var currentOwner = await firebase(env, ownerPath, 'GET');
    if (currentOwner && currentOwner.userId && currentOwner.userId !== auth.id) return json({ error: 'code_already_claimed' }, 409);
    if (!currentOwner) {
      var reserved = await firebaseReserve(env, ownerPath, {
        userId: auth.id,
        cycle: cleanText(data && data.cycle, 20),
        createdAt: Date.now()
      });
      if (!reserved) {
        currentOwner = await firebase(env, ownerPath, 'GET');
        if (!currentOwner || currentOwner.userId !== auth.id) return json({ error: 'code_already_claimed' }, 409);
      }
    }
    return json({ ok: true, userId: auth.id });
  }

  if (path === '/users' && method === 'GET') {
    if (!auth) return json({ error: 'login_required' }, 401);
    var users = await firebase(env, '/site/universeV1/users', 'GET') || {};
    var publicUsers = {};
    Object.keys(users).slice(0, 500).forEach(function (id) {
      var row = users[id] || {};
      publicUsers[cleanId(id)] = {
        id: cleanId(id),
        name: cleanText(row.name || 'Estudiante Universe', 40),
        points: Math.max(0, Number(row.points) || 0),
        streak: Math.max(0, Number(row.streak) || 0),
        completion: Math.max(0, Math.min(100, Number(row.completion) || 0)),
        monthKey: cleanText(row.monthKey, 10),
        updatedAt: Number(row.updatedAt) || 0
      };
    });
    return json(publicUsers);
  }

  if (path.startsWith('/users/') && method === 'PATCH') {
    if (!auth) return json({ error: 'login_required' }, 401);
    var userId = cleanId(path.split('/')[2]);
    if (!auth.admin && userId !== auth.id) return json({ error: 'forbidden' }, 403);
    var row = {
      id: userId,
      name: cleanText(data && data.name || auth.name || 'Estudiante Universe', 40),
      points: Math.max(0, Math.min(10000000, Number(data && data.points) || 0)),
      streak: Math.max(0, Math.min(10000, Number(data && data.streak) || 0)),
      completion: Math.max(0, Math.min(100, Number(data && data.completion) || 0)),
      monthKey: cleanText(data && data.monthKey, 10),
      updatedAt: Date.now()
    };
    return json(await firebase(env, '/site/universeV1/users/' + userId, 'PATCH', row));
  }

  if (!auth || !auth.admin) return json({ error: 'admin_required' }, 403);
  return json(await firebase(env, '/site/universeV1' + path, method, data));
}

async function handleSupport(request, env, subpath) {
  var auth = await verifySession(request, env);
  if (!auth) return json({ error: 'gmail_required' }, 401);
  var method = request.method.toUpperCase();
  var path = '/' + subpath.replace(/^\/+/, '').replace(/\.json$/i, '');
  var data = method === 'GET' || method === 'DELETE' ? undefined : await request.json().catch(function () { return {}; });
  var root = '/chat/supportPrivateV2';

  if (path === '/threads' && !auth.admin) return json({ error: 'admin_required' }, 403);
  if (path === '/presence/admin' && method !== 'GET' && !auth.admin) return json({ error: 'admin_required' }, 403);

  var match = path.match(/^\/threads\/([^/]+)/);
  if (match && !auth.admin) {
    var threadPath = root + '/threads/' + cleanId(match[1]);
    if (method === 'GET') {
      var thread = await firebase(env, threadPath, 'GET');
      if (thread && thread.meta && thread.meta.userId && thread.meta.userId !== auth.id) return json({ error: 'forbidden' }, 403);
      return json(thread || {});
    }
    if (data) {
      if (path.includes('/messages')) {
        data.admin = false;
        data.userId = auth.id;
        data.name = auth.name;
        data.userEmail = auth.email;
        data.userAvatar = auth.avatar;
      } else if (path.includes('/meta')) {
        data.userId = auth.id;
        data.userName = auth.name;
        data.userEmail = auth.email;
        data.userAvatar = auth.avatar;
      }
    }
  }

  return json(await firebase(env, root + path, method, data));
}


function newCommunityId(prefix) {
  var random = crypto.randomUUID ? crypto.randomUUID().replace(/-/g, '').slice(0, 14) : Math.random().toString(36).slice(2, 16);
  return prefix + '_' + Date.now().toString(36) + '_' + random;
}

async function communityProfileById(env, userId) {
  return await firebase(env, UNIT_ROOT + '/profiles/' + cleanId(userId), 'GET') || null;
}

async function communityProfileByUsername(env, username) {
  username = cleanUsername(username);
  if (!validUsername(username)) return null;
  var owner = await firebase(env, UNIT_ROOT + '/usernames/' + username, 'GET');
  if (!owner || !owner.userId) return null;
  return communityProfileById(env, owner.userId);
}

async function saveCommunityProfile(env, auth, data, academic) {
  data = data && typeof data === 'object' ? data : {};
  academic = academic && typeof academic === 'object' ? academic : {};
  var existing = await communityProfileById(env, auth.id) || {};
  var username = cleanUsername(data.username || existing.username);
  if (!validUsername(username)) return { error: 'invalid_username', status: 400 };
  if (existing.username && existing.username !== username) {
    var lastChange = Number(existing.usernameChangedAt) || Number(existing.joinedAt) || 0;
    if (lastChange && Date.now() - lastChange < 30 * 86400000) return { error: 'username_change_wait', status: 409 };
  }
  var owner = await firebase(env, UNIT_ROOT + '/usernames/' + username, 'GET');
  if (owner && owner.userId && owner.userId !== auth.id) return { error: 'username_taken', status: 409 };
  if (!owner) {
    var reserved = await firebaseReserve(env, UNIT_ROOT + '/usernames/' + username, { userId: auth.id, createdAt: Date.now() });
    if (!reserved) {
      owner = await firebase(env, UNIT_ROOT + '/usernames/' + username, 'GET');
      if (!owner || owner.userId !== auth.id) return { error: 'username_taken', status: 409 };
    }
  }
  var visibility = ['public', 'members', 'private'].includes(data.profileVisibility) ? data.profileVisibility : existing.profileVisibility || 'public';
  var profile = {
    userId: auth.id,
    username,
    displayName: cleanText(data.displayName || existing.displayName || auth.name || 'Estudiante Universe', 40),
    bio: cleanText(data.bio !== undefined ? data.bio : existing.bio, 160),
    avatar: safeAvatar(data.avatar !== undefined ? data.avatar : existing.avatar || auth.avatar),
    academy: academic.academicTrack === 'academy' ? cleanText(academic.academyName, 60) :
      academic.academicTrack === 'cepreuni' ? 'CEPREUNI' :
      academic.academicTrack === 'uni-student' ? 'Universidad Nacional de Ingeniería' :
      academic.academicTrack === 'san-marcos' ? 'Postulante San Marcos' :
      academic.academicTrack === 'other-university' ? cleanText(academic.university, 60) || 'Otra universidad' :
      academic.academicTrack === 'independent' ? 'Estudiante independiente' : cleanText(existing.academy, 60),
    cycle: cleanText(academic.academicTrack === 'cepreuni' ? academic.cepreCycle : academic.academicTrack === 'academy' ? academic.academyCycle : '', 30),
    academicTrack: ACADEMIC_TRACKS.includes(academic.academicTrack) ? academic.academicTrack : existing.academicTrack || '',
    program: cleanText(academic.academicTrack === 'cepreuni' ? academic.cepreProgram : academic.academicTrack === 'academy' ? academic.academyCycle : '', 40),
    career: cleanText(academic.academicTrack === 'uni-student' ? academic.uniCareer : '', 80),
    universityCycle: cleanText(academic.academicTrack === 'uni-student' ? academic.uniCycle : '', 30),
    intent: COMMUNITY_INTENTS.includes(data.intent) ? data.intent : COMMUNITY_INTENTS.includes(academic.communityIntent) ? academic.communityIntent : existing.intent || '',
    target: TARGETS.includes(data.target) ? data.target : academic.target || existing.target || '',
    profileVisibility: visibility,
    showAvatar: cleanBoolean(data.showAvatar, existing.showAvatar !== false),
    showAcademy: cleanBoolean(data.showAcademy, existing.showAcademy !== false),
    showCycle: cleanBoolean(data.showCycle, existing.showCycle !== false),
    showTarget: cleanBoolean(data.showTarget, existing.showTarget !== false),
    joinedAt: Number(existing.joinedAt) || Date.now(),
    usernameChangedAt: existing.username === username ? Number(existing.usernameChangedAt) || 0 : Date.now(),
    updatedAt: Date.now()
  };
  if (!profile.displayName) return { error: 'display_name_required', status: 400 };
  await firebase(env, UNIT_ROOT + '/profiles/' + auth.id, 'PUT', profile);
  if (existing.username && existing.username !== username) {
    var oldOwner = await firebase(env, UNIT_ROOT + '/usernames/' + cleanUsername(existing.username), 'GET');
    if (oldOwner && oldOwner.userId === auth.id) await firebase(env, UNIT_ROOT + '/usernames/' + cleanUsername(existing.username), 'DELETE');
  }
  return { profile };
}

async function requireCommunityMember(env, auth) {
  if (!auth) return { error: 'login_required', status: 401 };
  var academic = await firebase(env, '/site/universeV1/profiles/' + auth.id, 'GET') || {};
  var profile = await communityProfileById(env, auth.id);
  if (!academic.onboardingComplete || !profile || !profile.username) return { error: 'profile_required', status: 403 };
  return { academic, profile };
}

async function postView(env, post, viewer, profileCache) {
  profileCache = profileCache || {};
  var authorId = cleanId(post.authorId);
  if (!profileCache[authorId]) profileCache[authorId] = await communityProfileById(env, authorId) || {};
  var myReaction = viewer ? await firebase(env, UNIT_ROOT + '/reactions/' + cleanId(post.id) + '/' + viewer.id, 'GET') : null;
  var myPollVote = viewer && post.poll ? await firebase(env, UNIT_ROOT + '/pollVotes/' + cleanId(post.id) + '/' + viewer.id, 'GET') : null;
  return {
    id: cleanId(post.id),
    text: censorText(cleanText(post.text, 400)),
    discussion: post.discussion === true,
    hashtags: Array.isArray(post.hashtags) ? post.hashtags.map(cleanSlug).filter(Boolean).slice(0, 8) : extractHashtags(post.text),
    attachment: publicAttachment(post.attachment),
    poll: publicPoll(post.poll, myPollVote && myPollVote.optionId),
    createdAt: Number(post.createdAt) || 0,
    updatedAt: Number(post.updatedAt) || 0,
    likes: Math.max(0, Number(post.likes) || 0),
    dislikes: Math.max(0, Number(post.dislikes) || 0),
    comments: Math.max(0, Number(post.comments) || 0),
    author: publicProfile(profileCache[authorId], viewer),
    myReaction: myReaction && ['like', 'dislike'].includes(myReaction.type) ? myReaction.type : '',
    canDelete: !!(viewer && (viewer.admin || viewer.id === authorId))
  };
}

async function commentView(env, comment, viewer, profileCache) {
  profileCache = profileCache || {};
  var authorId = cleanId(comment.authorId);
  if (!profileCache[authorId]) profileCache[authorId] = await communityProfileById(env, authorId) || {};
  return {
    id: cleanId(comment.id),
    text: censorText(cleanText(comment.text, 250)),
    createdAt: Number(comment.createdAt) || 0,
    author: publicProfile(profileCache[authorId], viewer),
    canDelete: !!(viewer && (viewer.admin || viewer.id === authorId))
  };
}

async function handleUnitalk(request, env, subpath) {
  var auth = await verifySession(request, env);
  var method = request.method.toUpperCase();
  var path = '/' + subpath.replace(/^\/+/, '').replace(/\.json$/i, '');
  var rawUploadPart = method === 'PUT' && /^\/uploads\/[a-zA-Z0-9_-]+\/parts\/\d+$/.test(path);
  var body = method === 'GET' || method === 'DELETE' || rawUploadPart
    ? {}
    : await request.json().catch(function () { return {}; });

  if (path === '/onboarding' && method === 'POST') {
    if (!auth) return json({ error: 'login_required' }, 401);
    if (!rateLimit(request, 'unitalk-onboarding-' + auth.id, 8, 60000)) return json({ error: 'rate_limited' }, 429);
    var existingAcademic = await firebase(env, '/site/universeV1/profiles/' + auth.id, 'GET') || {};
    body.cepreCode = existingAcademic.cepreCode || '';
    var academic = sanitizeAcademicProfile(body, existingAcademic, auth);
    if (!academic.academicTrack) return json({ error: 'academic_track_required' }, 400);
    if (academic.academicTrack === 'academy' && !academic.academyName) return json({ error: 'academy_required' }, 400);
    if (academic.academicTrack === 'academy' && !academic.academyCycle) return json({ error: 'academy_cycle_required' }, 400);
    if (academic.academicTrack === 'cepreuni' && !academic.cepreProgram) return json({ error: 'cepre_program_required' }, 400);
    if (academic.academicTrack === 'uni-student' && !academic.uniCareer) return json({ error: 'uni_career_required' }, 400);
    if (academic.academicTrack === 'uni-student' && !academic.uniCycle) return json({ error: 'uni_cycle_required' }, 400);
    if (!COMMUNITY_INTENTS.includes(body.intent)) return json({ error: 'community_intent_required' }, 400);
    academic.target = TARGETS.includes(body.target) ? body.target : existingAcademic.target || '';
    if (!academic.target) return json({ error: 'target_required' }, 400);
    academic.onboardingComplete = true;
    var community = await saveCommunityProfile(env, auth, body, academic);
    if (community.error) return json({ error: community.error }, community.status);
    await firebase(env, '/site/universeV1/profiles/' + auth.id, 'PUT', academic);
    return json({ ok: true, profile: publicProfile(community.profile, auth), academic: {
      academicTrack: academic.academicTrack,
      academyName: academic.academyName,
      academyCycle: academic.academyCycle,
      cepreCycle: academic.cepreCycle,
      cepreProgram: academic.cepreProgram,
      uniCareer: academic.uniCareer,
      uniCycle: academic.uniCycle,
      cepreCycles: academic.cepreCycles,
      university: academic.university,
      communityIntent: academic.communityIntent,
      target: academic.target,
      animationsEnabled: academic.animationsEnabled,
      onboardingComplete: true
    } });
  }

  if (path === '/me') {
    if (!auth) return json({ error: 'login_required' }, 401);
    var ownAcademic = await firebase(env, '/site/universeV1/profiles/' + auth.id, 'GET') || {};
    if (method === 'GET') {
      var ownProfile = await communityProfileById(env, auth.id);
      return json({ profile: ownProfile || null, academic: ownAcademic });
    }
    if (method !== 'PUT' && method !== 'PATCH') return json({ error: 'method_not_allowed' }, 405);
    var savedProfile = await saveCommunityProfile(env, auth, body, ownAcademic);
    if (savedProfile.error) return json({ error: savedProfile.error }, savedProfile.status);
    return json({ ok: true, profile: savedProfile.profile });
  }

  var profileMatch = path.match(/^\/profile\/([a-zA-Z0-9_-]+)$/);
  if (profileMatch && method === 'GET') {
    var foundProfile = await communityProfileByUsername(env, profileMatch[1]);
    if (!foundProfile) return json({ error: 'profile_not_found' }, 404);
    return json({ profile: publicProfile(foundProfile, auth) });
  }

  if (path === '/uploads/start' && method === 'POST') {
    if (!rateLimit(request, 'unitalk-upload-start', 8, 60000)) return json({ error: 'rate_limited' }, 429);
    var uploadingMember = await requireCommunityMember(env, auth);
    if (uploadingMember.error) return json({ error: uploadingMember.error }, uploadingMember.status);
    if (!env.UNITALK_MEDIA || typeof env.UNITALK_MEDIA.createMultipartUpload !== 'function') {
      return json({ error: 'media_storage_unavailable' }, 503);
    }
    var uploadKind = cleanText(body.kind, 10).toLowerCase();
    var uploadMime = cleanText(body.mime, 40).toLowerCase();
    var uploadRule = UNIT_ATTACHMENT_RULES[uploadKind];
    var uploadSize = Math.floor(Number(body.size) || 0);
    if (!uploadRule || !uploadRule.types.includes(uploadMime) || uploadSize < 1 || !Number.isSafeInteger(uploadSize)) {
      return json({ error: 'attachment_invalid' }, 400);
    }
    var expectedParts = Math.ceil(uploadSize / UNIT_UPLOAD_PART_BYTES);
    if (expectedParts < 1 || expectedParts > UNIT_UPLOAD_MAX_PARTS) return json({ error: 'attachment_too_large' }, 413);
    var uploadMediaId = newCommunityId('m');
    var multipartUpload = await env.UNITALK_MEDIA.createMultipartUpload(uploadMediaId, {
      httpMetadata: { contentType: uploadMime },
      customMetadata: {
        authorId: auth.id,
        kind: uploadKind,
        originalName: cleanFileName(body.name)
      }
    });
    var uploadRecord = {
      id: uploadMediaId,
      authorId: auth.id,
      uploadId: multipartUpload.uploadId,
      kind: uploadKind,
      mime: uploadMime,
      name: cleanFileName(body.name),
      size: uploadSize,
      partSize: UNIT_UPLOAD_PART_BYTES,
      expectedParts,
      status: 'uploading',
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    try {
      await firebase(env, UNIT_ROOT + '/uploads/' + uploadMediaId, 'PUT', uploadRecord);
    } catch (error) {
      await multipartUpload.abort().catch(function () {});
      throw error;
    }
    return json({
      id: uploadMediaId,
      partSize: UNIT_UPLOAD_PART_BYTES,
      expectedParts
    }, 201);
  }

  var uploadPartMatch = path.match(/^\/uploads\/([a-zA-Z0-9_-]+)\/parts\/(\d+)$/);
  if (uploadPartMatch && method === 'PUT') {
    if (!auth) return json({ error: 'login_required' }, 401);
    if (!rateLimit(request, 'unitalk-upload-part-' + auth.id, 180, 60000)) return json({ error: 'rate_limited' }, 429);
    if (!env.UNITALK_MEDIA || typeof env.UNITALK_MEDIA.resumeMultipartUpload !== 'function') {
      return json({ error: 'media_storage_unavailable' }, 503);
    }
    var partMediaId = cleanId(uploadPartMatch[1]);
    var partNumber = Number(uploadPartMatch[2]);
    var partRecord = await firebase(env, UNIT_ROOT + '/uploads/' + partMediaId, 'GET');
    if (!partRecord || partRecord.authorId !== auth.id || partRecord.status !== 'uploading') {
      return json({ error: 'upload_not_found' }, 404);
    }
    if (!Number.isInteger(partNumber) || partNumber < 1 || partNumber > Number(partRecord.expectedParts)) {
      return json({ error: 'upload_part_invalid' }, 400);
    }
    var contentLength = Number(request.headers.get('Content-Length')) || 0;
    if (!request.body || contentLength < 1 || contentLength > UNIT_UPLOAD_PART_BYTES) {
      return json({ error: 'upload_part_invalid' }, 400);
    }
    var expectedLength = partNumber < Number(partRecord.expectedParts)
      ? UNIT_UPLOAD_PART_BYTES
      : Number(partRecord.size) - UNIT_UPLOAD_PART_BYTES * (Number(partRecord.expectedParts) - 1);
    if (contentLength !== expectedLength) return json({ error: 'upload_part_invalid' }, 400);
    var resumedUpload = env.UNITALK_MEDIA.resumeMultipartUpload(partMediaId, cleanText(partRecord.uploadId, 256));
    var uploadedPart = await resumedUpload.uploadPart(partNumber, request.body);
    return json({ partNumber: uploadedPart.partNumber, etag: uploadedPart.etag });
  }

  var uploadCompleteMatch = path.match(/^\/uploads\/([a-zA-Z0-9_-]+)\/complete$/);
  if (uploadCompleteMatch && method === 'POST') {
    if (!auth) return json({ error: 'login_required' }, 401);
    if (!rateLimit(request, 'unitalk-upload-complete-' + auth.id, 12, 60000)) return json({ error: 'rate_limited' }, 429);
    if (!env.UNITALK_MEDIA || typeof env.UNITALK_MEDIA.resumeMultipartUpload !== 'function') {
      return json({ error: 'media_storage_unavailable' }, 503);
    }
    var completedMediaId = cleanId(uploadCompleteMatch[1]);
    var completedRecord = await firebase(env, UNIT_ROOT + '/uploads/' + completedMediaId, 'GET');
    if (!completedRecord || completedRecord.authorId !== auth.id || completedRecord.status !== 'uploading') {
      return json({ error: 'upload_not_found' }, 404);
    }
    var completedParts = Array.isArray(body.parts) ? body.parts.map(function (part) {
      return {
        partNumber: Math.floor(Number(part && part.partNumber) || 0),
        etag: cleanText(part && part.etag, 160)
      };
    }).sort(function (a, b) { return a.partNumber - b.partNumber; }) : [];
    if (completedParts.length !== Number(completedRecord.expectedParts) || completedParts.some(function (part, index) {
      return part.partNumber !== index + 1 || !part.etag;
    })) return json({ error: 'upload_incomplete' }, 400);
    var completingUpload = env.UNITALK_MEDIA.resumeMultipartUpload(completedMediaId, cleanText(completedRecord.uploadId, 256));
    var completedObject = await completingUpload.complete(completedParts);
    if (Number(completedObject.size) !== Number(completedRecord.size)) {
      await env.UNITALK_MEDIA.delete(completedMediaId).catch(function () {});
      await firebase(env, UNIT_ROOT + '/uploads/' + completedMediaId, 'PATCH', { status: 'invalid', updatedAt: Date.now() });
      return json({ error: 'upload_size_mismatch' }, 400);
    }
    var signatureObject = await env.UNITALK_MEDIA.get(completedMediaId, { range: { offset: 0, length: 16 } });
    var signatureBytes = signatureObject ? new Uint8Array(await signatureObject.arrayBuffer()) : null;
    if (!validAttachmentSignature(completedRecord.kind, completedRecord.mime, signatureBytes)) {
      await env.UNITALK_MEDIA.delete(completedMediaId).catch(function () {});
      await firebase(env, UNIT_ROOT + '/uploads/' + completedMediaId, 'PATCH', { status: 'invalid', updatedAt: Date.now() });
      return json({ error: 'attachment_invalid' }, 400);
    }
    var readyAt = Date.now();
    var completedMedia = {
      id: completedMediaId,
      postId: '',
      authorId: auth.id,
      kind: completedRecord.kind,
      mime: completedRecord.mime,
      name: completedRecord.name,
      size: Number(completedRecord.size),
      storage: 'r2',
      status: 'ready',
      createdAt: Number(completedRecord.createdAt) || readyAt,
      updatedAt: readyAt
    };
    await Promise.all([
      firebase(env, UNIT_ROOT + '/media/' + completedMediaId, 'PUT', completedMedia),
      firebase(env, UNIT_ROOT + '/uploads/' + completedMediaId, 'PATCH', { status: 'ready', readyAt, updatedAt: readyAt })
    ]);
    return json({
      ok: true,
      attachment: publicAttachment(completedMedia)
    });
  }

  var uploadDeleteMatch = path.match(/^\/uploads\/([a-zA-Z0-9_-]+)$/);
  if (uploadDeleteMatch && method === 'DELETE') {
    if (!auth) return json({ error: 'login_required' }, 401);
    var abandonedMediaId = cleanId(uploadDeleteMatch[1]);
    var abandonedRecord = await firebase(env, UNIT_ROOT + '/uploads/' + abandonedMediaId, 'GET');
    if (!abandonedRecord || abandonedRecord.authorId !== auth.id) return json({ error: 'upload_not_found' }, 404);
    if (abandonedRecord.status === 'claimed' || abandonedRecord.status === 'used') {
      return json({ error: 'upload_already_used' }, 409);
    }
    if (abandonedRecord.status === 'uploading' && env.UNITALK_MEDIA && typeof env.UNITALK_MEDIA.resumeMultipartUpload === 'function') {
      var abandonedUpload = env.UNITALK_MEDIA.resumeMultipartUpload(abandonedMediaId, cleanText(abandonedRecord.uploadId, 256));
      await abandonedUpload.abort().catch(function () {});
    }
    if (env.UNITALK_MEDIA && typeof env.UNITALK_MEDIA.delete === 'function') await env.UNITALK_MEDIA.delete(abandonedMediaId).catch(function () {});
    await Promise.all([
      firebase(env, UNIT_ROOT + '/uploads/' + abandonedMediaId, 'DELETE').catch(function () {}),
      firebase(env, UNIT_ROOT + '/media/' + abandonedMediaId, 'DELETE').catch(function () {})
    ]);
    return json({ ok: true });
  }

  var mediaMatch = path.match(/^\/media\/([a-zA-Z0-9_-]+)$/);
  if (mediaMatch && method === 'GET') {
    if (!rateLimit(request, 'unitalk-media', 160, 60000)) return json({ error: 'rate_limited' }, 429);
    var mediaId = cleanId(mediaMatch[1]);
    var media = await firebase(env, UNIT_ROOT + '/media/' + mediaId, 'GET');
    if (!media || media.status === 'removed') return json({ error: 'media_not_found' }, 404);
    var mediaPost = await firebase(env, UNIT_ROOT + '/posts/' + cleanId(media.postId), 'GET');
    if (!mediaPost || mediaPost.status === 'removed') return json({ error: 'media_not_found' }, 404);
    var mediaInfo = publicAttachment({ id: mediaId, kind: media.kind, mime: media.mime, name: media.name, size: media.size });
    if (!mediaInfo) return json({ error: 'media_not_found' }, 404);
    if (media.storage === 'r2' && env.UNITALK_MEDIA && typeof env.UNITALK_MEDIA.get === 'function') {
      var requestedRange = parseMediaRange(request.headers.get('Range'), Number(media.size) || 0);
      if (requestedRange && requestedRange.invalid) {
        return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + (Number(media.size) || 0) } });
      }
      var storedObject = await env.UNITALK_MEDIA.get(mediaId, requestedRange ? {
        range: { offset: requestedRange.start, length: requestedRange.length }
      } : undefined);
      if (!storedObject) return json({ error: 'media_not_found' }, 404);
      return r2MediaResponse(storedObject, mediaInfo, request, requestedRange);
    }
    var mediaBytes;
    try { mediaBytes = decodeBase64(String(media.data || '')); }
    catch (error) { return json({ error: 'media_not_found' }, 404); }
    if (!validAttachmentSignature(mediaInfo.kind, mediaInfo.mime, mediaBytes)) return json({ error: 'media_not_found' }, 404);
    return mediaResponse(mediaBytes, mediaInfo, request);
  }

  if (path === '/feed' && method === 'GET') {
    if (!rateLimit(request, 'unitalk-feed', 100, 60000)) return json({ error: 'rate_limited' }, 429);
    var url = new URL(request.url);
    var limit = Math.max(5, Math.min(30, Number(url.searchParams.get('limit')) || 20));
    var postsObject = await firebaseQuery(env, UNIT_ROOT + '/posts', { orderBy: '"$key"', limitToLast: String(limit + 10) }) || {};
    var posts = Object.keys(postsObject).map(function (id) {
      var post = postsObject[id] || {};
      post.id = cleanId(post.id || id);
      return post;
    }).filter(function (post) { return post.status !== 'removed' && (post.text || post.attachment); })
      .sort(function (a, b) { return Number(b.createdAt) - Number(a.createdAt); }).slice(0, limit);
    var cache = {};
    var output = [];
    for (var i = 0; i < posts.length; i += 1) output.push(await postView(env, posts[i], auth, cache));
    return json({ posts: output });
  }

  if (path === '/posts' && method === 'POST') {
    if (!rateLimit(request, 'unitalk-post', 6, 60000)) return json({ error: 'rate_limited' }, 429);
    var member = await requireCommunityMember(env, auth);
    if (member.error) return json({ error: member.error }, member.status);
    var referencedUploadId = uploadAttachmentReference(body.attachment);
    var referencedUpload = null;
    var preparedAttachment;
    if (referencedUploadId) {
      referencedUpload = await firebase(env, UNIT_ROOT + '/uploads/' + referencedUploadId, 'GET');
      var referencedMedia = await firebase(env, UNIT_ROOT + '/media/' + referencedUploadId, 'GET');
      if (!referencedUpload || !referencedMedia || referencedUpload.authorId !== auth.id ||
          referencedUpload.status !== 'ready' || referencedUpload.usedAt || referencedMedia.status !== 'ready') {
        return json({ error: 'upload_not_found' }, 404);
      }
      preparedAttachment = {
        attachment: {
          kind: referencedMedia.kind,
          mime: referencedMedia.mime,
          name: referencedMedia.name,
          size: Number(referencedMedia.size) || 0
        },
        bytes: null,
        data: ''
      };
    } else {
      preparedAttachment = sanitizeNewAttachment(body.attachment);
    }
    if (preparedAttachment.error) return json({ error: preparedAttachment.error }, 400);
    var preparedPoll = sanitizeNewPoll(body.poll);
    if (preparedPoll.error) return json({ error: preparedPoll.error }, 400);
    var moderated = moderateText(body.text, 400);
    if (!moderated.allowed && !(moderated.reason === 'contenido_vacio' && preparedAttachment.attachment)) return json({ error: moderated.reason }, 400);
    if (preparedPoll.poll && !moderated.allowed) return json({ error: 'contenido_vacio' }, 400);
    var postId = newCommunityId('p');
    var referencedUploadClaimed = false;
    if (referencedUploadId) {
      referencedUploadClaimed = await claimUnitalkUpload(env, referencedUploadId, auth.id, postId);
      if (!referencedUploadClaimed) return json({ error: 'upload_not_found' }, 409);
    }
    var post = {
      id: postId,
      authorId: auth.id,
      text: moderated.allowed ? moderated.text : '',
      discussion: body.discussion === true,
      hashtags: moderated.allowed ? extractHashtags(moderated.text) : [],
      likes: 0,
      dislikes: 0,
      comments: 0,
      status: 'visible',
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    if (preparedPoll.poll) post.poll = preparedPoll.poll;
    var savedMediaId = '';
    var legacyMediaCreated = false;
    if (preparedAttachment.attachment) {
      savedMediaId = referencedUploadId || newCommunityId('m');
      post.attachment = { id: savedMediaId, ...preparedAttachment.attachment };
      if (!referencedUploadId) {
        legacyMediaCreated = true;
        var mediaRecord = {
          id: savedMediaId,
          postId,
          authorId: auth.id,
          ...preparedAttachment.attachment,
          status: 'visible',
          createdAt: Date.now()
        };
        if (env.UNITALK_MEDIA && typeof env.UNITALK_MEDIA.put === 'function') {
          await env.UNITALK_MEDIA.put(savedMediaId, preparedAttachment.bytes, {
            httpMetadata: { contentType: preparedAttachment.attachment.mime }
          });
          mediaRecord.storage = 'r2';
        } else {
          mediaRecord.storage = 'firebase';
          mediaRecord.data = preparedAttachment.data;
        }
        try {
          await firebase(env, UNIT_ROOT + '/media/' + savedMediaId, 'PUT', mediaRecord);
        } catch (error) {
          if (mediaRecord.storage === 'r2' && env.UNITALK_MEDIA && typeof env.UNITALK_MEDIA.delete === 'function') await env.UNITALK_MEDIA.delete(savedMediaId).catch(function () {});
          throw error;
        }
      }
    }
    try {
      await firebase(env, UNIT_ROOT + '/posts/' + postId, 'PUT', post);
    } catch (error) {
      if (referencedUploadClaimed) {
        await firebase(env, UNIT_ROOT + '/uploads/' + referencedUploadId, 'PATCH', {
          status: 'ready',
          postId: '',
          claimedAt: 0,
          updatedAt: Date.now()
        }).catch(function () {});
      }
      if (savedMediaId && legacyMediaCreated) {
        await firebase(env, UNIT_ROOT + '/media/' + savedMediaId, 'DELETE').catch(function () {});
        if (env.UNITALK_MEDIA && typeof env.UNITALK_MEDIA.delete === 'function') await env.UNITALK_MEDIA.delete(savedMediaId).catch(function () {});
      }
      throw error;
    }
    if (referencedUploadId) {
      var usedAt = Date.now();
      await Promise.all([
        firebase(env, UNIT_ROOT + '/media/' + referencedUploadId, 'PATCH', { postId, status: 'visible', updatedAt: usedAt }),
        firebase(env, UNIT_ROOT + '/uploads/' + referencedUploadId, 'PATCH', { postId, status: 'used', usedAt, updatedAt: usedAt })
      ]);
    }
    return json({ ok: true, post: await postView(env, post, auth, { [auth.id]: member.profile }) }, 201);
  }

  var postMatch = path.match(/^\/posts\/([a-zA-Z0-9_-]+)$/);
  if (postMatch && method === 'DELETE') {
    if (!auth) return json({ error: 'login_required' }, 401);
    var deletePost = await firebase(env, UNIT_ROOT + '/posts/' + cleanId(postMatch[1]), 'GET');
    if (!deletePost) return json({ error: 'post_not_found' }, 404);
    if (!auth.admin && deletePost.authorId !== auth.id) return json({ error: 'forbidden' }, 403);
    await firebase(env, UNIT_ROOT + '/posts/' + cleanId(postMatch[1]), 'PATCH', { status: 'removed', removedAt: Date.now(), removedBy: auth.id });
    var deletedAttachment = publicAttachment(deletePost.attachment);
    if (deletedAttachment) {
      await firebase(env, UNIT_ROOT + '/media/' + deletedAttachment.id, 'DELETE').catch(function () {});
      if (env.UNITALK_MEDIA && typeof env.UNITALK_MEDIA.delete === 'function') await env.UNITALK_MEDIA.delete(deletedAttachment.id).catch(function () {});
    }
    if (deletePost.poll) await firebase(env, UNIT_ROOT + '/pollVotes/' + cleanId(postMatch[1]), 'DELETE').catch(function () {});
    return json({ ok: true });
  }

  var reactionMatch = path.match(/^\/posts\/([a-zA-Z0-9_-]+)\/reaction$/);
  if (reactionMatch && method === 'PUT') {
    if (!rateLimit(request, 'unitalk-reaction', 40, 60000)) return json({ error: 'rate_limited' }, 429);
    var reactingMember = await requireCommunityMember(env, auth);
    if (reactingMember.error) return json({ error: reactingMember.error }, reactingMember.status);
    var reactionPostId = cleanId(reactionMatch[1]);
    var reactionPost = await firebase(env, UNIT_ROOT + '/posts/' + reactionPostId, 'GET');
    if (!reactionPost || reactionPost.status === 'removed') return json({ error: 'post_not_found' }, 404);
    var type = ['like', 'dislike'].includes(body.type) ? body.type : '';
    var reactionPath = UNIT_ROOT + '/reactions/' + reactionPostId + '/' + auth.id;
    var previousReaction = await firebase(env, reactionPath, 'GET');
    if (!type || (previousReaction && previousReaction.type === type)) await firebase(env, reactionPath, 'DELETE');
    else await firebase(env, reactionPath, 'PUT', { type, updatedAt: Date.now() });
    var reactionRows = await firebase(env, UNIT_ROOT + '/reactions/' + reactionPostId, 'GET') || {};
    var counts = { like: 0, dislike: 0 };
    Object.keys(reactionRows).forEach(function (id) {
      var currentType = reactionRows[id] && reactionRows[id].type;
      if (currentType === 'like' || currentType === 'dislike') counts[currentType] += 1;
    });
    await firebase(env, UNIT_ROOT + '/posts/' + reactionPostId, 'PATCH', { likes: counts.like, dislikes: counts.dislike, updatedAt: Date.now() });
    var activeReaction = await firebase(env, reactionPath, 'GET');
    return json({ ok: true, likes: counts.like, dislikes: counts.dislike, myReaction: activeReaction && activeReaction.type || '' });
  }

  var pollVoteMatch = path.match(/^\/posts\/([a-zA-Z0-9_-]+)\/poll-vote$/);
  if (pollVoteMatch && method === 'PUT') {
    if (!rateLimit(request, 'unitalk-poll-vote', 30, 60000)) return json({ error: 'rate_limited' }, 429);
    var votingMember = await requireCommunityMember(env, auth);
    if (votingMember.error) return json({ error: votingMember.error }, votingMember.status);
    var pollPostId = cleanId(pollVoteMatch[1]);
    var pollPost = await firebase(env, UNIT_ROOT + '/posts/' + pollPostId, 'GET');
    if (!pollPost || pollPost.status === 'removed' || !pollPost.poll) return json({ error: 'poll_not_found' }, 404);
    var currentPoll = publicPoll(pollPost.poll, '');
    if (!currentPoll) return json({ error: 'poll_not_found' }, 404);
    var optionId = cleanId(body.optionId);
    if (!currentPoll.options.some(function (option) { return option.id === optionId; })) return json({ error: 'poll_option_invalid' }, 400);
    await firebase(env, UNIT_ROOT + '/pollVotes/' + pollPostId + '/' + auth.id, 'PUT', { optionId, updatedAt: Date.now() });
    var voteRows = await firebase(env, UNIT_ROOT + '/pollVotes/' + pollPostId, 'GET') || {};
    var voteCounts = {};
    currentPoll.options.forEach(function (option) { voteCounts[option.id] = 0; });
    Object.keys(voteRows).forEach(function (userId) {
      var votedOption = cleanId(voteRows[userId] && voteRows[userId].optionId);
      if (Object.prototype.hasOwnProperty.call(voteCounts, votedOption)) voteCounts[votedOption] += 1;
    });
    var updatedPoll = {
      options: currentPoll.options.map(function (option) { return { id: option.id, text: option.text, votes: voteCounts[option.id] || 0 }; }),
      totalVotes: Object.keys(voteCounts).reduce(function (sum, id) { return sum + voteCounts[id]; }, 0)
    };
    await firebase(env, UNIT_ROOT + '/posts/' + pollPostId, 'PATCH', { poll: updatedPoll, updatedAt: Date.now() });
    return json({ ok: true, poll: publicPoll(updatedPoll, optionId) });
  }

  var commentsMatch = path.match(/^\/posts\/([a-zA-Z0-9_-]+)\/comments$/);
  if (commentsMatch && method === 'GET') {
    var commentsPostId = cleanId(commentsMatch[1]);
    var commentsObject = await firebaseQuery(env, UNIT_ROOT + '/comments/' + commentsPostId, { orderBy: '"$key"', limitToLast: '80' }) || {};
    var comments = Object.keys(commentsObject).map(function (id) {
      var comment = commentsObject[id] || {};
      comment.id = cleanId(comment.id || id);
      return comment;
    }).filter(function (comment) { return comment.status !== 'removed' && comment.text; })
      .sort(function (a, b) { return Number(a.createdAt) - Number(b.createdAt); });
    var commentCache = {};
    var commentOutput = [];
    for (var j = 0; j < comments.length; j += 1) commentOutput.push(await commentView(env, comments[j], auth, commentCache));
    return json({ comments: commentOutput });
  }

  if (commentsMatch && method === 'POST') {
    if (!rateLimit(request, 'unitalk-comment', 12, 60000)) return json({ error: 'rate_limited' }, 429);
    var commentingMember = await requireCommunityMember(env, auth);
    if (commentingMember.error) return json({ error: commentingMember.error }, commentingMember.status);
    var commentPostId = cleanId(commentsMatch[1]);
    var parentPost = await firebase(env, UNIT_ROOT + '/posts/' + commentPostId, 'GET');
    if (!parentPost || parentPost.status === 'removed') return json({ error: 'post_not_found' }, 404);
    var commentText = moderateText(body.text, 250, Infinity);
    if (!commentText.allowed) return json({ error: commentText.reason }, 400);
    var commentId = newCommunityId('c');
    var newComment = { id: commentId, authorId: auth.id, text: commentText.text, status: 'visible', createdAt: Date.now() };
    await firebase(env, UNIT_ROOT + '/comments/' + commentPostId + '/' + commentId, 'PUT', newComment);
    var allComments = await firebase(env, UNIT_ROOT + '/comments/' + commentPostId, 'GET') || {};
    var commentCount = Object.keys(allComments).filter(function (id) { return allComments[id] && allComments[id].status !== 'removed'; }).length;
    await firebase(env, UNIT_ROOT + '/posts/' + commentPostId, 'PATCH', { comments: commentCount, updatedAt: Date.now() });
    return json({ ok: true, comment: await commentView(env, newComment, auth, { [auth.id]: commentingMember.profile }), comments: commentCount }, 201);
  }

  var deleteCommentMatch = path.match(/^\/posts\/([a-zA-Z0-9_-]+)\/comments\/([a-zA-Z0-9_-]+)$/);
  if (deleteCommentMatch && method === 'DELETE') {
    if (!auth) return json({ error: 'login_required' }, 401);
    var dcPost = cleanId(deleteCommentMatch[1]);
    var dcId = cleanId(deleteCommentMatch[2]);
    var deleteComment = await firebase(env, UNIT_ROOT + '/comments/' + dcPost + '/' + dcId, 'GET');
    if (!deleteComment) return json({ error: 'comment_not_found' }, 404);
    if (!auth.admin && deleteComment.authorId !== auth.id) return json({ error: 'forbidden' }, 403);
    await firebase(env, UNIT_ROOT + '/comments/' + dcPost + '/' + dcId, 'PATCH', { status: 'removed', removedAt: Date.now(), removedBy: auth.id });
    return json({ ok: true });
  }

  if (path === '/reports' && method === 'POST') {
    if (!auth) return json({ error: 'login_required' }, 401);
    if (!rateLimit(request, 'unitalk-report', 8, 60000)) return json({ error: 'rate_limited' }, 429);
    var reportId = newCommunityId('r');
    await firebase(env, UNIT_ROOT + '/reports/' + reportId, 'PUT', {
      id: reportId,
      reporterId: auth.id,
      targetType: ['post', 'comment', 'profile'].includes(body.targetType) ? body.targetType : 'post',
      targetId: cleanId(body.targetId),
      reason: cleanText(body.reason, 160),
      status: 'open',
      createdAt: Date.now()
    });
    return json({ ok: true }, 201);
  }

  if (path === '/moderation/reports' && method === 'GET') {
    if (!auth || !auth.admin) return json({ error: 'admin_required' }, 403);
    var reportsObject = await firebaseQuery(env, UNIT_ROOT + '/reports', { orderBy: '"$key"', limitToLast: '100' }) || {};
    var reports = Object.keys(reportsObject).map(function (id) {
      var report = reportsObject[id] || {};
      return {
        id: cleanId(report.id || id),
        targetType: cleanText(report.targetType, 20),
        targetId: cleanId(report.targetId),
        reason: cleanText(report.reason, 160),
        status: cleanText(report.status || 'open', 20),
        createdAt: Number(report.createdAt) || 0
      };
    }).sort(function (a, b) { return b.createdAt - a.createdAt; });
    return json({ reports });
  }

  var reportMatch = path.match(/^\/moderation\/reports\/([a-zA-Z0-9_-]+)$/);
  if (reportMatch && method === 'PATCH') {
    if (!auth || !auth.admin) return json({ error: 'admin_required' }, 403);
    var reportStatus = ['open', 'reviewed', 'dismissed'].includes(body.status) ? body.status : 'reviewed';
    await firebase(env, UNIT_ROOT + '/reports/' + cleanId(reportMatch[1]), 'PATCH', {
      status: reportStatus,
      reviewedAt: Date.now(),
      reviewedBy: auth.id
    });
    return json({ ok: true });
  }

  return json({ error: 'not_found' }, 404);
}

const NVIDIA_CHAT_URL = 'https://integrate.api.nvidia.com/v1/chat/completions';
const NVIDIA_EMBED_URL = 'https://integrate.api.nvidia.com/v1/embeddings';
const NVIDIA_DEFAULT_STUDY_MODEL = 'moonshotai/kimi-k3';
const NVIDIA_DEFAULT_FALLBACK_STUDY_MODEL = 'nvidia/nemotron-3.5-lightning-30b-a3b';
const NVIDIA_DEFAULT_CRITIC_MODEL = 'openai/gpt-oss-20b';
const NVIDIA_DEFAULT_SAFETY_MODEL = 'nvidia/nemotron-3.5-content-safety';
const NVIDIA_DEFAULT_EMBED_MODEL = 'nvidia/nemotron-3-embed-1b';

function createNvidiaStudyPayload(modelName, messages, mode, isExam) {
  var usesFixedSampling = modelName === 'moonshotai/kimi-k3'
    || modelName === 'nvidia/nemotron-3.5-lightning-30b-a3b';
  var payload = {
    model: modelName,
    messages: messages,
    temperature: usesFixedSampling ? 1 : (mode === 'creative' ? 0.7 : 0.3),
    top_p: usesFixedSampling ? 0.95 : 0.9,
    max_tokens: modelName === 'moonshotai/kimi-k3' ? 1600 : 1500
  };
  if (modelName === 'moonshotai/kimi-k3') {
    payload.reasoning_effort = 'low';
  }
  if (modelName === 'nvidia/nemotron-3.5-lightning-30b-a3b') {
    payload.max_tokens = isExam ? 1500 : (mode === 'fast' ? 1700 : 1800);
    payload.chat_template_kwargs = { enable_thinking: false };
  }
  return payload;
}

function extractJsonObjectFromText(rawText) {
  var cleanJson = String(rawText || '')
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/, '')
    .trim();
  try { return JSON.parse(cleanJson); } catch (_) {}
  var jsonMatch = cleanJson.match(/\{[\s\S]*\}/);
  if (!jsonMatch) return null;
  try { return JSON.parse(jsonMatch[0]); } catch (_) { return null; }
}

function validateAdmissionQuestion(question) {
  var issues = [];
  var letters = ['A', 'B', 'C', 'D', 'E'];
  if (!question || typeof question !== 'object' || Array.isArray(question)) {
    return { valid: false, structureScore: 0, issues: ['La respuesta no contiene un objeto de pregunta.'] };
  }
  var statement = String(question.enunciado || '').trim();
  var solution = String(question.solucion || '').trim();
  var concept = String(question.concepto || '').trim();
  if (statement.length < 35) issues.push('El enunciado es demasiado breve o incompleto.');
  if (!question.alternativas || typeof question.alternativas !== 'object') {
    issues.push('Falta el conjunto de alternativas.');
  } else {
    var values = [];
    letters.forEach(function (letter) {
      var value = String(question.alternativas[letter] || question.alternativas[letter.toLowerCase()] || '').trim();
      if (!value) issues.push('Falta la alternativa ' + letter + '.');
      values.push(value.toLowerCase());
    });
    if (values.filter(Boolean).length === 5 && new Set(values).size !== 5) {
      issues.push('Las cinco alternativas deben ser diferentes.');
    }
  }
  if (!/^[A-E]$/.test(String(question.correcta || '').trim().toUpperCase())) {
    issues.push('La respuesta correcta debe ser una sola letra entre A y E.');
  }
  if (solution.length < 70) issues.push('La solución necesita mayor desarrollo conceptual y verificable.');
  if (concept.length < 4) issues.push('Falta identificar el concepto evaluado.');
  return {
    valid: issues.length === 0,
    structureScore: Math.max(0, 100 - (issues.length * 20)),
    issues: issues
  };
}

async function reviewAdmissionQuestion(candidate, context, env, apiKey) {
  var criticModel = cleanText(env.NVIDIA_CRITIC_MODEL || NVIDIA_DEFAULT_CRITIC_MODEL, 100);
  var criticPrompt = [
    'Actúa como revisor académico senior de preguntas de admisión UNI.',
    'Revisa silenciosamente la pregunta candidata y devuelve una versión final corregida.',
    'Curso: ' + context.subject,
    'Dificultad: ' + context.diff,
    context.topic ? 'Tema: ' + context.topic : '',
    'Criterios obligatorios:',
    '- Evalúa un concepto explícito y exige razonamiento, no solo memoria o sustitución mecánica.',
    '- El enunciado debe ser inequívoco, autosuficiente y tener exactamente una respuesta correcta.',
    '- Incluye cinco alternativas A-E distintas y distractores plausibles basados en errores comunes.',
    '- Verifica cálculos, signos, unidades, datos y coherencia entre respuesta y solución.',
    '- La solución debe explicar el principio, el procedimiento y la comprobación final.',
    '- Resuelve el problema de forma independiente antes de corregirlo. Si la candidata es ambigua o insoluble, reemplázala por una pregunta autosuficiente.',
    '- Antes de responder, compara el resultado de cada cálculo con el valor de la alternativa marcada y elimina cualquier contradicción interna.',
    '- Para nivel difícil o extremo, exige al menos dos relaciones conceptuales enlazadas y descarta ejercicios escolares de sustitución inmediata.',
    '- Conserva el nivel solicitado y no menciones la revisión ni a otras IA.',
    'Devuelve EXCLUSIVAMENTE este objeto JSON, sin markdown ni comentarios:',
    '{"enunciado":"...","alternativas":{"A":"...","B":"...","C":"...","D":"...","E":"..."},"correcta":"A","solucion":"...","concepto":"...","nivel":"...","habilidad":"...","tipo":"..."}',
    'Pregunta candidata:',
    JSON.stringify(candidate || {})
  ].filter(Boolean).join('\n');

  var controller = new AbortController();
  var timeoutId = setTimeout(function () { controller.abort(); }, 30000);
  try {
    var response = await fetch(NVIDIA_CHAT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + apiKey
      },
      body: JSON.stringify({
        model: criticModel,
        messages: [
          { role: 'system', content: 'Eres un revisor académico riguroso. Entrega únicamente el JSON final solicitado y no reveles razonamiento interno.' },
          { role: 'user', content: criticPrompt }
        ],
        temperature: criticModel.indexOf('gpt-oss') !== -1 ? 1 : 0.6,
        top_p: criticModel.indexOf('gpt-oss') !== -1 ? 1 : 0.95,
        max_tokens: 1700
      }),
      signal: controller.signal
    });
    if (!response.ok) return { ok: false, model: criticModel, status: response.status };
    var data = await response.json();
    var reviewed = extractJsonObjectFromText(data?.choices?.[0]?.message?.content || '');
    var validation = validateAdmissionQuestion(reviewed);
    return { ok: validation.valid, model: data.model || criticModel, question: reviewed, validation: validation };
  } catch (_) {
    return { ok: false, model: criticModel, status: 0 };
  } finally {
    clearTimeout(timeoutId);
  }
}

async function reviewStudyAnswer(candidateAnswer, userQuestion, env, apiKey) {
  var criticModel = cleanText(env.NVIDIA_CRITIC_MODEL || NVIDIA_DEFAULT_CRITIC_MODEL, 100);
  var controller = new AbortController();
  var timeoutId = setTimeout(function () { controller.abort(); }, 30000);
  try {
    var response = await fetch(NVIDIA_CHAT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + apiKey
      },
      body: JSON.stringify({
        model: criticModel,
        messages: [
          {
            role: 'system',
            content: 'Eres un editor académico riguroso. Verifica silenciosamente la exactitud y devuelve solo la respuesta final mejorada, sin mencionar la revisión ni revelar razonamiento interno. Conserva una extensión máxima de 750 palabras y termina todas las oraciones y secciones.'
          },
          {
            role: 'user',
            content: [
              'Pregunta del estudiante: ' + userQuestion,
              'Respuesta candidata: ' + candidateAnswer,
              'Corrige errores y vuelve la explicación conceptual, clara y autosuficiente.',
              'Debe incluir idea intuitiva, principio formal, ejemplo o procedimiento, error común y comprobación final.',
              'No inventes fuentes ni datos. Si hay un cálculo, resuélvelo de forma independiente y verifica el resultado.'
            ].join('\n')
          }
        ],
        temperature: criticModel.indexOf('gpt-oss') !== -1 ? 1 : 0.6,
        top_p: criticModel.indexOf('gpt-oss') !== -1 ? 1 : 0.95,
        max_tokens: 1900
      }),
      signal: controller.signal
    });
    if (!response.ok) return { ok: false, model: criticModel, status: response.status };
    var data = await response.json();
    var answer = String(data?.choices?.[0]?.message?.content || '').trim();
    var finishReason = String(data?.choices?.[0]?.finish_reason || '');
    return { ok: answer.length >= 80 && finishReason !== 'length', model: data.model || criticModel, answer: answer, finishReason: finishReason };
  } catch (_) {
    return { ok: false, model: criticModel, status: 0 };
  } finally {
    clearTimeout(timeoutId);
  }
}

async function completeTruncatedStudyAnswer(replyText, choice, activeModel, messages, mode, apiKey) {
  if (!replyText || !choice || String(choice.finish_reason || '') !== 'length') {
    return { content: replyText, continued: false };
  }

  var continuationMessages = messages.concat([
    { role: 'assistant', content: replyText },
    {
      role: 'user',
      content: 'Tu respuesta anterior se cortó por límite técnico. Continúa exactamente desde la última idea; termina de forma breve, sin repetir lo anterior y sin iniciar una sección nueva que no puedas cerrar.'
    }
  ]);
  var controller = new AbortController();
  var timeoutId = setTimeout(function () { controller.abort(); }, 30000);
  try {
    var payload = createNvidiaStudyPayload(activeModel, continuationMessages, mode, false);
    payload.max_tokens = 900;
    var response = await fetch(NVIDIA_CHAT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + apiKey
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    if (!response.ok) return { content: replyText, continued: false };
    var data = await response.json();
    var continuation = String(data?.choices?.[0]?.message?.content || '').trim();
    if (!continuation) return { content: replyText, continued: false };
    return { content: replyText.trim() + '\n\n' + continuation, continued: true };
  } catch (_) {
    return { content: replyText, continued: false };
  } finally {
    clearTimeout(timeoutId);
  }
}

async function moderateWithNemotron(userText, env) {
  if (!env.NVIDIA_API_KEY) return { allowed: false, unavailable: true };
  const safetyModel = env.NVIDIA_CONTENT_SAFETY_MODEL || NVIDIA_DEFAULT_SAFETY_MODEL;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(function () { controller.abort(); }, 8000);
    const resp = await fetch(NVIDIA_CHAT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + env.NVIDIA_API_KEY
      },
      body: JSON.stringify({
        model: safetyModel,
        messages: [{ role: 'user', content: userText }],
        temperature: 0.0,
        max_tokens: 60
      }),
      signal: controller.signal
    });
    clearTimeout(timeout);
    if (!resp.ok) return { allowed: false, unavailable: true };
    const data = await resp.json();
    const reply = String(data?.choices?.[0]?.message?.content || '').toLowerCase();
    if (reply.includes('unsafe') || reply.includes('violat')) {
      return { allowed: false, reason: 'content_flagged' };
    }
    return { allowed: true };
  } catch (_) {
    return { allowed: false, unavailable: true };
  }
}

// Lee la foto de un horario de academia y devuelve sus clases. El modelo lo decide el servidor.
async function handlePlannerSchedule(request, env) {
  if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
  if (!rateLimit(request, 'planner_schedule', 6, 60000)) return json({ error: 'rate_limited' }, 429);
  if (Number(request.headers.get('Content-Length') || 0) > 400000) return json({ error: 'payload_too_large' }, 413);
  if (!env.NVIDIA_API_KEY) return json({ error: 'model_not_configured' }, 503);
  var body = null;
  try { body = await request.json(); } catch (_) { return json({ error: 'invalid_json' }, 400); }
  var image = String(body && body.image || '');
  if (image.length > 380000 || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(image)) return json({ error: 'invalid_image' }, 400);
  var prompt = 'Esta imagen es el horario semanal de clases de una academia preuniversitaria. Lee cada clase y responde SOLO con JSON valido, sin texto adicional, con esta forma: {"clases":[{"dia":1,"inicio":"07:00","fin":"08:30","curso":"Algebra"}]}. dia: 1=lunes ... 7=domingo. Horas en formato 24 h. curso: nombre del curso tal como aparece. Si una celda no es una clase (recreo, almuerzo), omitela.';
  var controller = new AbortController();
  var timer = setTimeout(function () { controller.abort(); }, 45000);
  try {
    var resp = await fetch(NVIDIA_CHAT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + env.NVIDIA_API_KEY },
      body: JSON.stringify({
        model: cleanText(env.NVIDIA_VISION_MODEL || 'meta/llama-3.2-90b-vision-instruct', 100),
        messages: [{ role: 'user', content: prompt + ' <img src="' + image + '" />' }],
        temperature: 0.1,
        max_tokens: 2000
      }),
      signal: controller.signal
    });
    if (!resp.ok) return json({ error: 'model_failed' }, 502);
    var data = await resp.json();
    var text = String(data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content || '');
    var match = text.match(/\{[\s\S]*\}/);
    var parsed = null;
    try { parsed = match ? JSON.parse(match[0]) : null; } catch (_) { parsed = null; }
    var rows = (parsed && Array.isArray(parsed.clases) ? parsed.clases : []).slice(0, 80).map(function (row) {
      row = row && typeof row === 'object' ? row : {};
      var day = Math.round(Number(row.dia));
      var pad = function (t) { return String(t || '').trim().replace(/^(\d):/, '0$1:'); };
      var start = plannerTime(pad(row.inicio));
      var end = plannerTime(pad(row.fin));
      if (!(day >= 1 && day <= 7) || !start || !end || end <= start) return null;
      return { dia: day, inicio: start, fin: end, curso: cleanText(row.curso, 40) };
    }).filter(Boolean);
    return json({ clases: rows });
  } catch (_) {
    return json({ error: 'model_failed' }, 502);
  } finally {
    clearTimeout(timer);
  }
}

async function handleAiStudy(request, env) {
  if (request.method !== 'POST') {
    return json({ error: 'method_not_allowed' }, 405);
  }

  if (!rateLimit(request, 'ai_study', 15, 60000)) {
    return json({ error: 'rate_limited', message: 'Has superado el límite de consultas por minuto. Espera un momento.' }, 429);
  }

  var declaredLength = Number(request.headers.get('Content-Length') || 0);
  if (declaredLength > 65536) {
    return json({ error: 'payload_too_large', message: 'La consulta supera el tamaño permitido.' }, 413);
  }

  var auth = await verifySession(request, env);
  if (env.REQUIRE_AUTH_FOR_AI === 'true' && !auth) {
    return json({ error: 'login_required', message: 'Inicia sesión para usar el asistente de IA.' }, 401);
  }

  var apiKey = env.NVIDIA_API_KEY;
  if (!apiKey) {
    return json({ error: 'model_not_configured', message: 'El servicio de IA de estudio no está configurado en el servidor.' }, 503);
  }

  var body = null;
  try {
    body = await request.json();
  } catch (_) {
    return json({ error: 'invalid_json', message: 'Formato JSON inválido.' }, 400);
  }

  if (!body || typeof body !== 'object') {
    return json({ error: 'invalid_request', message: 'Cuerpo de solicitud requerido.' }, 400);
  }

  var messages = [];
  var mode = cleanText(body.mode || 'study', 30);
  var qualityMode = body.qualityMode === 'verified' ? 'verified' : 'fast';
  // El modelo es una decisión exclusiva del servidor para evitar consumo arbitrario
  // de modelos NVIDIA mediante parámetros controlados por el navegador.
  var model = cleanText(env.NVIDIA_STUDY_MODEL || NVIDIA_DEFAULT_STUDY_MODEL, 100);

  var systemInstruction = [
    'Eres el Asistente Académico y Tutor Virtual de Universe to Study (https://universetostudy.com).',
    'Especialidad: Preparación de alto rendimiento para el examen de admisión a la Universidad Nacional de Ingeniería (UNI) y la Universidad Nacional Mayor de San Marcos (UNMSM).',
    'Materias: Aritmética, Álgebra, Geometría, Trigonometría, Cálculo, Física, Química, Razonamiento Matemático, Razonamiento Verbal, Humanidades y Ciencias Sociales.',
    'Reglas pedagógicas obligatorias:',
    '1. Mantén rigor conceptual, lenguaje académico claro y procedimientos paso a paso verificables.',
    '2. Fomenta el razonamiento activo. Si el estudiante pide respuestas de un examen en curso o simulacro activo, explica conceptos y métodos sin dar soluciones deshonestas de exámenes en vivo.',
    '3. En problemas numéricos o de ciencias: muestra planteamiento analítico, unidades y análisis de posibles errores comunes.',
    '4. Si la solicitud pide formato JSON para una pregunta tipo admisión, responde estrictamente en JSON válido con: {"enunciado": "...", "alternativas": {"A":"...", "B":"...", "C":"...", "D":"...", "E":"..."}, "correcta": "A", "solucion": "...", "concepto": "...", "nivel": "...", "habilidad": "...", "tipo": "..."}.',
    '5. Toda explicación académica debe desarrollar: idea central intuitiva, principio o definición formal, procedimiento o ejemplo, error común y comprobación final.',
    '6. En preguntas de admisión, diseña distractores plausibles asociados a errores reales y comprueba que solo una alternativa sea correcta.'
  ].join('\n');

  if (mode === 'conceptual') {
    systemInstruction += '\nPrioriza profundidad conceptual: conecta el porqué con el procedimiento, explica supuestos y termina con una breve comprobación de comprensión. Sé completo pero conciso: máximo 750 palabras y ninguna sección u oración debe quedar inconclusa.';
  } else {
    systemInstruction += '\nResponde de forma completa y directa en un máximo de 550 palabras. Prioriza terminar correctamente todas las oraciones y secciones antes que añadir contenido secundario.';
  }

  if (Array.isArray(body.messages) && body.messages.length > 0) {
    if (body.messages.length > 12) {
      return json({ error: 'too_many_messages', message: 'Máximo 12 mensajes en el historial.' }, 400);
    }
    for (var i = 0; i < body.messages.length; i++) {
      var m = body.messages[i];
      if (!m || typeof m !== 'object') continue;
      var role = String(m.role || '').toLowerCase();
      if (!['user', 'assistant'].includes(role)) {
        return json({ error: 'invalid_role', message: 'Rol de mensaje no permitido.' }, 400);
      }
      var content = cleanText(m.content, 4000);
      if (!content) continue;
      messages.push({ role, content });
    }
  } else if (body.prompt || body.query) {
    var queryText = cleanText(body.prompt || body.query, 4000);
    if (!queryText) {
      return json({ error: 'empty_prompt', message: 'El texto de la consulta está vacío.' }, 400);
    }
    messages.push({ role: 'user', content: queryText });
  } else if (body.subject) {
    var subject = cleanText(body.subject, 80);
    var diff = cleanText(body.diff || 'medio', 40);
    var topic = cleanText(body.topic || '', 120);
    var material = cleanText(body.material || '', 2000);
    var promptGen = [
      'Genera UNA pregunta original e inédita de examen de admisión.',
      'Curso: ' + subject,
      'Dificultad: ' + diff,
      topic ? 'Tema específico: ' + topic : '',
      material ? 'Contexto de estudio:\n' + material : '',
      'Objetivo conceptual: evaluar comprensión y aplicación del principio central, no solo memoria ni reemplazo directo en una fórmula.',
      'Construye distractores a partir de errores frecuentes y verifica que exactamente una alternativa sea correcta.',
      'La solución debe nombrar el principio usado, desarrollar los pasos y comprobar el resultado final.',
      diff === 'difícil' || diff === 'muy difícil' || diff.indexOf('extremo') !== -1
        ? 'El nivel exige al menos dos relaciones o inferencias encadenadas; evita datos redondos y ejercicios de una sola operación.'
        : '',
      'Responde EXCLUSIVAMENTE un objeto JSON válido con este esquema exacto:',
      'El campo "correcta" debe contener exactamente una sola letra entre A, B, C, D o E.',
      '{"enunciado": "...", "alternativas": {"A": "...", "B": "...", "C": "...", "D": "...", "E": "..."}, "correcta": "A", "solucion": "...", "concepto": "...", "nivel": "...", "habilidad": "...", "tipo": "..."}'
    ].filter(Boolean).join('\n');
    messages.push({ role: 'user', content: promptGen });
  }

  if (messages.length === 0) {
    return json({ error: 'missing_content', message: 'No se encontraron mensajes válidos.' }, 400);
  }

  messages.unshift({ role: 'system', content: systemInstruction });

  var lastUserMsg = messages.slice().reverse().find(function (msg) { return msg.role === 'user'; });
  if (lastUserMsg) {
    var modLocal = moderateText(lastUserMsg.content, 4000, 4);
    if (!modLocal.allowed) {
      return json({ error: 'content_flagged', message: 'El contenido ingresado no cumple con las normas de convivencia.' }, 400);
    }
    if (env.NVIDIA_MODERATION_ENABLED === 'true') {
      var nemotronCheck = await moderateWithNemotron(lastUserMsg.content, env);
      if (nemotronCheck.unavailable) {
        return json({ error: 'moderation_unavailable', message: 'La validación de seguridad no está disponible temporalmente.' }, 503);
      }
      if (!nemotronCheck.allowed) {
        return json({ error: 'content_flagged', message: 'La consulta no cumple con las políticas de seguridad académica de NVIDIA Nemotron.' }, 400);
      }
    }
  }

  try {
    var fallbackModel = cleanText(env.NVIDIA_FALLBACK_STUDY_MODEL || NVIDIA_DEFAULT_FALLBACK_STUDY_MODEL, 100);
    var isExamRequest = Boolean(body.subject);
    var preferFastModel = isExamRequest || mode === 'fast';
    var modelCandidates = preferFastModel ? [fallbackModel, model] : [model, fallbackModel];
    modelCandidates = modelCandidates.filter(function (candidate, index, all) {
      return candidate && all.indexOf(candidate) === index;
    });
    var requestedModel = modelCandidates[0] || model;
    var nimData = null;
    var activeModel = model;
    var lastUpstreamStatus = 0;

    for (var modelIndex = 0; modelIndex < modelCandidates.length; modelIndex++) {
      activeModel = modelCandidates[modelIndex];
      var controller = new AbortController();
      // Los modelos con razonamiento pueden tardar antes de emitir el JSON final.
      var timeoutId = setTimeout(function () { controller.abort(); }, 75000);
      var nvidiaPayload = createNvidiaStudyPayload(activeModel, messages, mode, isExamRequest);
      var nimResp;
      try {
        nimResp = await fetch(NVIDIA_CHAT_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + apiKey
          },
          body: JSON.stringify(nvidiaPayload),
          signal: controller.signal
        });
      } finally {
        clearTimeout(timeoutId);
      }

      lastUpstreamStatus = nimResp.status;
      if (nimResp.ok) {
        nimData = await nimResp.json();
        break;
      }
      if (nimResp.status === 401 || nimResp.status === 403) {
        return json({
          error: 'nvidia_auth_failed',
          message: 'La clave NVIDIA_API_KEY no es válida o no tiene acceso al modelo seleccionado.'
        }, 502);
      }
      // Si el modelo principal está saturado, continúa automáticamente con el
      // modelo alternativo. Otros errores se devuelven sin ocultar su estado.
      if (nimResp.status === 429 && modelIndex < modelCandidates.length - 1) continue;
      if (nimResp.status === 429) break;
      return json({
        error: 'ai_upstream_error',
        message: 'El proveedor de IA respondió con un error.',
        status: nimResp.status
      }, 502);
    }

    if (!nimData) {
      return json({
        error: 'nvidia_rate_limited',
        message: 'Los modelos de NVIDIA alcanzaron temporalmente su límite gratuito. Espera un momento e inténtalo nuevamente.',
        status: lastUpstreamStatus
      }, 503);
    }

    var choice = nimData?.choices?.[0];
    var replyText = choice?.message?.content || '';
    var continuationResult = isExamRequest
      ? { content: replyText, continued: false }
      : await completeTruncatedStudyAnswer(replyText, choice, activeModel, messages, mode, apiKey);
    replyText = continuationResult.content;

    var parsedJson = null;
    if (body.format === 'json' || body.subject || replyText.trim().startsWith('{')) {
      parsedJson = extractJsonObjectFromText(replyText);
    }

    var verification = null;
    if (isExamRequest) {
      var initialValidation = validateAdmissionQuestion(parsedJson);
      verification = {
        mode: qualityMode,
        generatorModel: nimData.model || activeModel,
        criticModel: null,
        criticApplied: false,
        structureScore: initialValidation.structureScore,
        issues: initialValidation.issues
      };
      // El segundo modelo es opcional en modo verificado y actúa también como
      // reparación automática si el generador entrega una estructura defectuosa.
      if (qualityMode === 'verified' || !initialValidation.valid) {
        var review = await reviewAdmissionQuestion(parsedJson || { respuestaSinEstructurar: replyText }, {
          subject: subject,
          diff: diff,
          topic: topic
        }, env, apiKey);
        verification.criticModel = review.model;
        if (review.ok) {
          parsedJson = review.question;
          replyText = JSON.stringify(parsedJson);
          verification.criticApplied = true;
          verification.structureScore = review.validation.structureScore;
          verification.issues = review.validation.issues;
        } else if (!initialValidation.valid) {
          return json({
            error: 'ai_invalid_structure',
            message: 'La IA no pudo producir una pregunta con estructura académica válida. Inténtalo nuevamente.',
            validation: initialValidation,
            verification: verification
          }, 502);
        }
      }
    } else if (qualityMode === 'verified' && replyText.trim()) {
      var originalQuestion = lastUserMsg ? lastUserMsg.content : '';
      var answerReview = await reviewStudyAnswer(replyText, originalQuestion, env, apiKey);
      verification = {
        mode: qualityMode,
        generatorModel: nimData.model || activeModel,
        criticModel: answerReview.model,
        criticApplied: answerReview.ok,
        continuationApplied: continuationResult.continued
      };
      if (answerReview.ok) replyText = answerReview.answer;
    }

    return json({
      ok: true,
      model: nimData.model || activeModel,
      fallbackUsed: activeModel !== requestedModel,
      qualityMode: qualityMode,
      verification: verification,
      continuationApplied: continuationResult.continued,
      message: {
        role: 'assistant',
        content: replyText
      },
      data: parsedJson,
      usage: nimData.usage || null
    });
  } catch (fetchError) {
    if (fetchError.name === 'AbortError') {
      return json({ error: 'timeout', message: 'La solicitud al modelo de IA tardó demasiado tiempo.' }, 504);
    }
    return json({ error: 'ai_dispatch_error', message: 'No fue posible completar la consulta de IA.' }, 500);
  }
}

async function handleAiEmbed(request, env) {
  if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
  if (!rateLimit(request, 'ai_embed', 20, 60000)) return json({ error: 'rate_limited' }, 429);
  var declaredLength = Number(request.headers.get('Content-Length') || 0);
  if (declaredLength > 16384) return json({ error: 'payload_too_large' }, 413);
  var auth = await verifySession(request, env);
  if (env.REQUIRE_AUTH_FOR_AI === 'true' && !auth) {
    return json({ error: 'login_required', message: 'Inicia sesión para usar las herramientas de IA.' }, 401);
  }
  var apiKey = env.NVIDIA_API_KEY;
  if (!apiKey) return json({ error: 'model_not_configured', message: 'API de embeddings no configurada.' }, 503);

  var body = null;
  try { body = await request.json(); } catch (_) { return json({ error: 'invalid_json' }, 400); }
  var textInput = cleanText(body.input || body.text || '', 2000);
  if (!textInput) return json({ error: 'missing_input', message: 'Texto requerido para embedding.' }, 400);

  var embedModel = cleanText(env.NVIDIA_EMBEDDING_MODEL || NVIDIA_DEFAULT_EMBED_MODEL, 100);
  var controller = new AbortController();
  var timeoutId = setTimeout(function () { controller.abort(); }, 15000);

  try {
    var resp = await fetch(NVIDIA_EMBED_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + apiKey
      },
      body: JSON.stringify({
        model: embedModel,
        input: [textInput],
        input_type: 'query'
      }),
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    if (!resp.ok) return json({ error: 'embed_upstream_error', status: resp.status }, 502);
    var data = await resp.json();
    return json({
      ok: true,
      model: embedModel,
      embedding: data?.data?.[0]?.embedding || null,
      ragReady: false,
      note: 'Endpoint preparado para vector embeddings. RAG no está activo sin un índice vectorial configurado.'
    });
  } catch (_) {
    clearTimeout(timeoutId);
    return json({ error: 'embed_error', message: 'Error procesando embedding.' }, 500);
  }
}

const EXAM_ROOT = '/exam/finalV1';
const EXAM_PRESENCE_WINDOW_MS = 15000;

function publicExamSession(value) {
  value = value && typeof value === 'object' ? value : {};
  var bank = getExamBank(value.examId || DEFAULT_EXAM_ID);
  var now = Date.now();
  var startAt = Math.max(0, Number(value.startAt) || 0);
  var endAt = Math.max(0, Number(value.endAt) || 0);
  var status = cleanText(value.status || 'closed', 20);
  if (status === 'countdown' && startAt && now >= startAt) status = endAt && now >= endAt ? 'closed' : 'active';
  if (status === 'active' && endAt && now >= endAt) status = 'closed';
  return {
    runId: cleanId(value.runId),
    status,
    startAt,
    endAt,
    examId: bank.id,
    examTitle: bank.title,
    examStatus: bank.status,
    questionCount: bank.questionCount,
    durationSeconds: bank.durationMs / 1000,
    publishedAt: Math.max(0, Number(value.publishedAt) || 0),
    updatedAt: Math.max(0, Number(value.updatedAt) || 0)
  };
}

function publicExamParticipant(value, includePrivate, includeResult) {
  value = value && typeof value === 'object' ? value : {};
  var result = value.result && typeof value.result === 'object' ? value.result : null;
  var output = {
    userId: cleanId(value.userId),
    code: cleanText(value.code, 12),
    name: cleanText(value.name, 80),
    avatar: safeAvatar(value.avatar),
    joinedAt: Math.max(0, Number(value.joinedAt) || 0),
    violations: Math.max(0, Math.min(2, Number(value.violations) || 0)),
    blocked: value.blocked === true,
    submittedAt: Math.max(0, Number(value.submittedAt) || 0),
    justification: value.justification ? {
      text: cleanText(value.justification.text, 1200),
      sentAt: Math.max(0, Number(value.justification.sentAt) || 0),
      status: cleanText(value.justification.status || 'pending', 20),
      reviewedAt: Math.max(0, Number(value.justification.reviewedAt) || 0)
    } : null
  };
  if (includePrivate) {
    output.email = cleanText(value.email, 180);
    output.answers = value.answers && typeof value.answers === 'object' ? value.answers : {};
    output.result = result;
  } else if (includeResult && result) {
    output.result = {
      correct: Math.max(0, Number(result.correct) || 0),
      incorrect: Math.max(0, Number(result.incorrect) || 0),
      unanswered: Math.max(0, Number(result.unanswered) || 0),
      percentage: Math.max(0, Math.min(100, Number(result.percentage) || 0)),
      courseBreakdown: result.courseBreakdown || {},
      missed: Array.isArray(result.missed) ? result.missed.slice(0, Math.max(0, Number(result.total) || 200)).map(function (item) {
        item = item && typeof item === 'object' ? item : {};
        return {
          id: Math.max(0, Number(item.id) || 0),
          course: cleanText(item.course, 80),
          topic: cleanText(item.topic, 120),
          selected: cleanText(item.selected || 'Sin responder', 300)
        };
      }) : []
    };
  }
  return output;
}

function examPresencePhase(session, participant) {
  if (!session || !session.runId) return 'idle';
  if (participant && (participant.blocked || participant.submittedAt)) return 'idle';
  if (session.status === 'waiting' || session.status === 'countdown') return 'waiting';
  if (session.status === 'active' && participant) return 'taking';
  return 'idle';
}

function examPresenceSummary(values, session) {
  values = values && typeof values === 'object' ? values : {};
  if (!session || !['waiting', 'countdown', 'active'].includes(session.status)) {
    return {
      connected: 0,
      waiting: 0,
      taking: 0,
      observedAt: Date.now(),
      staleAfterSeconds: EXAM_PRESENCE_WINDOW_MS / 1000
    };
  }
  var cutoff = Date.now() - EXAM_PRESENCE_WINDOW_MS;
  var waiting = 0;
  var taking = 0;
  Object.keys(values).forEach(function (id) {
    var value = values[id] && typeof values[id] === 'object' ? values[id] : {};
    if (cleanId(value.runId) !== session.runId || Number(value.lastSeenAt) < cutoff) return;
    if (value.phase === 'waiting') waiting += 1;
    if (value.phase === 'taking') taking += 1;
  });
  return {
    connected: waiting + taking,
    waiting,
    taking,
    observedAt: Date.now(),
    staleAfterSeconds: EXAM_PRESENCE_WINDOW_MS / 1000
  };
}

async function nextExamCode(env) {
  var path = EXAM_ROOT + '/counter';
  var url = new URL(env.FIREBASE_DATABASE_URL.replace(/\/+$/, '') + path + '.json');
  url.searchParams.set('auth', env.FIREBASE_DATABASE_SECRET);
  for (var attempt = 0; attempt < 12; attempt += 1) {
    var current = await fetch(url.toString(), { headers: { 'X-Firebase-ETag': 'true' }, cache: 'no-store' });
    if (!current.ok) throw new Error('Firebase HTTP ' + current.status);
    var value = Math.max(0, Number(await current.json()) || 0) + 1;
    var saved = await fetch(url.toString(), {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'If-Match': current.headers.get('ETag') || 'null_etag'
      },
      body: JSON.stringify(value)
    });
    if (saved.status === 412) continue;
    if (!saved.ok) throw new Error('Firebase HTTP ' + saved.status);
    return 'UNI' + String(value).padStart(4, '0');
  }
  throw new Error('exam_code_contention');
}

function gradeExamAnswers(value, bank) {
  value = value && typeof value === 'object' ? value : {};
  bank = bank || getExamBank(DEFAULT_EXAM_ID);
  var examKey = bank.key || {};
  var examCount = Math.max(0, Number(bank.questionCount) || Object.keys(examKey).length);
  var correct = 0;
  var unanswered = 0;
  var missed = [];
  var courseBreakdown = {};
  Object.keys(examKey).forEach(function (id) {
    var key = examKey[id];
    var selected = cleanText(value[id], 300);
    var course = cleanText(key.course, 80);
    if (!courseBreakdown[course]) courseBreakdown[course] = { correct: 0, total: 0 };
    courseBreakdown[course].total += 1;
    if (!selected) unanswered += 1;
    if (selected === key.answer) {
      correct += 1;
      courseBreakdown[course].correct += 1;
    } else {
      missed.push({
        id: Number(id),
        course,
        topic: cleanText(key.topic, 120),
        selected: selected || 'Sin responder'
      });
    }
  });
  return {
    correct,
    total: examCount,
    incorrect: examCount - correct - unanswered,
    unanswered,
    percentage: examCount ? Math.round(correct * 10000 / examCount) / 100 : 0,
    courseBreakdown,
    missed
  };
}

function examReviewAnswers(value, bank) {
  value = value && typeof value === 'object' ? value : {};
  bank = bank || getExamBank(DEFAULT_EXAM_ID);
  return Object.keys(bank.key || {}).map(function (id) {
    var key = bank.key[id] || {};
    var selected = cleanText(value[id], 300);
    return {
      id: Number(id),
      course: cleanText(key.course, 80),
      topic: cleanText(key.topic, 120),
      selected: selected || 'Sin responder',
      correct: selected === key.answer,
      answer: cleanText(key.answer, 500),
      solution: cleanText(key.solution, 2400),
      auditSource: cleanText(key.auditSource, 500)
    };
  });
}

function escapeEmailHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
  });
}

function validResultEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(String(value || '').trim());
}

function examRankingRows(participants) {
  participants = participants && typeof participants === 'object' ? participants : {};
  return Object.keys(participants).map(function (id) {
    var row = participants[id] && typeof participants[id] === 'object' ? participants[id] : {};
    return Object.assign({ userId: cleanId(row.userId || id) }, row);
  }).filter(function (row) {
    return row.submittedAt && row.result && !row.blocked;
  }).sort(function (a, b) {
    var percentageDifference = (Number(b.result.percentage) || 0) - (Number(a.result.percentage) || 0);
    if (percentageDifference) return percentageDifference;
    var correctDifference = (Number(b.result.correct) || 0) - (Number(a.result.correct) || 0);
    if (correctDifference) return correctDifference;
    var submittedDifference = (Number(a.submittedAt) || 0) - (Number(b.submittedAt) || 0);
    if (submittedDifference) return submittedDifference;
    return String(a.code || '').localeCompare(String(b.code || ''));
  });
}

function examResultEmail(env, participant, rank, bank) {
  bank = bank || getExamBank(DEFAULT_EXAM_ID);
  var examCount = Math.max(0, Number(bank.questionCount) || 0);
  var examTitle = cleanText(bank.title || 'Simulacro UNIverse', 120);
  var topTen = rank > 0 && rank <= 10;
  var name = cleanText(participant.name || 'Estudiante', 80);
  var correct = Math.max(0, Number(participant.result && participant.result.correct) || 0);
  var percentage = Math.max(0, Math.min(100, Number(participant.result && participant.result.percentage) || 0));
  var siteUrl = /^https:\/\/[a-z0-9.-]+(?::\d+)?(?:\/.*)?$/i.test(String(env.PUBLIC_SITE_URL || ''))
    ? String(env.PUBLIC_SITE_URL).replace(/\/+$/, '')
    : 'https://universetostudy.com';
  var subject = topTen
    ? '¡Felicitaciones! Puesto ' + rank + ' en ' + examTitle
    : 'Tu resultado en ' + examTitle;
  var title = topTen
    ? '¡Quedaste entre los 10 primeros!'
    : 'Este resultado es un paso más en tu preparación';
  var message = topTen
    ? 'Tu constancia dio resultado: alcanzaste el puesto <strong>' + rank + '</strong> del ranking final. ¡Felicitaciones por este logro!'
    : 'Esta posición no define todo lo que puedes conseguir. Úsala para reconocer tus avances, ubicar los temas que necesitan refuerzo y volver con una estrategia más clara.';
  var rankLine = rank > 0
    ? '<p style="margin:8px 0 0;color:#475569">Puesto final: <strong style="color:#0f172a">' + rank + '</strong></p>'
    : '<p style="margin:8px 0 0;color:#475569">Este intento no fue incluido en el ranking final.</p>';
  var text = topTen
    ? 'Hola ' + name + '. Quedaste en el puesto ' + rank + ' de ' + examTitle + ' con ' + correct + '/' + examCount + ' respuestas correctas (' + percentage + '%). ¡Felicitaciones!'
    : 'Hola ' + name + '. Tu resultado en ' + examTitle + ' fue ' + correct + '/' + examCount + ' respuestas correctas (' + percentage + '%)' + (rank ? ' y el puesto ' + rank : '') + '. Sigue adelante: revisa tus temas más débiles y convierte este resultado en tu próximo avance.';
  return {
    from: cleanText(env.SIMULACRO_EMAIL_FROM || 'UNIverse to Study <resultados@universetostudy.com>', 180),
    to: [cleanText(participant.email, 180)],
    subject,
    html: '<!doctype html><html lang="es"><body style="margin:0;background:#f4f7fb;font-family:Arial,sans-serif;color:#0f172a">' +
      '<div style="max-width:620px;margin:0 auto;padding:32px 16px"><div style="background:#fff;border:1px solid #dbe7f5;border-radius:20px;overflow:hidden">' +
      '<div style="padding:22px 28px;background:linear-gradient(135deg,#0b4fbd,#2376e8);color:#fff"><div style="font-size:13px;letter-spacing:2px;font-weight:700">UNIVERSE TO STUDY</div><h1 style="font-size:25px;line-height:1.2;margin:10px 0 0">' + escapeEmailHtml(title) + '</h1></div>' +
      '<div style="padding:28px"><p style="font-size:17px;margin:0 0 16px">Hola, <strong>' + escapeEmailHtml(name) + '</strong>.</p>' +
      '<p style="line-height:1.65;margin:0 0 20px">' + message + '</p>' +
      '<div style="padding:18px;border-radius:14px;background:#eef6ff;border:1px solid #cfe3ff"><p style="margin:0;color:#475569">Resultado</p>' +
      '<p style="font-size:24px;font-weight:800;margin:5px 0;color:#0b4fbd">' + correct + '/' + examCount + ' · ' + percentage + '%</p>' + rankLine + '</div>' +
      (topTen ? '<p style="line-height:1.65;margin:22px 0 0">Sigue cuidando ese ritmo y comparte este logro con las personas que te acompañan en tu preparación.</p>' :
        '<p style="line-height:1.65;margin:22px 0 0">Te recomendamos revisar tus respuestas, escoger tres temas prioritarios y practicar nuevamente. Cada intento bien analizado te acerca a tu meta.</p>') +
      '<p style="margin:24px 0 0"><a href="' + escapeEmailHtml(siteUrl + '/simulacros') + '" style="display:inline-block;padding:12px 18px;border-radius:12px;background:#0b63ce;color:#fff;text-decoration:none;font-weight:700">Ver mis resultados</a></p>' +
      '</div></div><p style="text-align:center;color:#64748b;font-size:12px;line-height:1.5;margin:18px 0">Este correo informa el resultado de un simulacro que rendiste en UNIverse to Study.</p></div></body></html>',
    text,
    tags: [
      { name: 'category', value: 'simulacro_final' },
      { name: 'result', value: topTen ? 'top_10' : 'participant' }
    ]
  };
}

async function sendExamResultNotifications(env, runId, participants, bank) {
  var ranked = examRankingRows(participants);
  var rankByUserId = {};
  ranked.forEach(function (participant, index) {
    rankByUserId[cleanId(participant.userId)] = index + 1;
  });
  var allRows = Object.keys(participants || {}).map(function (id) {
    var row = participants[id] && typeof participants[id] === 'object' ? participants[id] : {};
    return Object.assign({ userId: cleanId(row.userId || id) }, row);
  });
  var pending = allRows.filter(function (participant) {
    return participant.submittedAt && participant.result && validResultEmail(participant.email) &&
      !(participant.notification && participant.notification.emailSentAt);
  });
  var alreadySent = allRows.filter(function (participant) {
    return participant.notification && participant.notification.emailSentAt;
  }).length;
  if (!pending.length) return { configured: true, sent: 0, skipped: alreadySent, failed: 0 };
  if (!env.RESEND_API_KEY || !env.SIMULACRO_EMAIL_FROM) {
    return { configured: false, sent: 0, skipped: alreadySent, failed: pending.length };
  }
  var sent = 0;
  var failed = 0;
  for (var offset = 0; offset < pending.length; offset += 100) {
    var batchRows = pending.slice(offset, offset + 100);
    var batchPayload = batchRows.map(function (participant) {
      return examResultEmail(env, participant, rankByUserId[cleanId(participant.userId)] || 0, bank);
    });
    var batchFingerprint = (await sha256HexText(batchRows.map(function (participant) {
      return cleanId(participant.userId);
    }).join(','))).slice(0, 20);
    var emailResponse = await fetch('https://api.resend.com/emails/batch', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + env.RESEND_API_KEY,
        'Content-Type': 'application/json',
        'Idempotency-Key': 'simulacro-final-' + cleanId(runId) + '-' + batchFingerprint
      },
      body: JSON.stringify(batchPayload)
    });
    var emailResult = await emailResponse.json().catch(function () { return {}; });
    if (!emailResponse.ok) {
      failed += batchRows.length;
      continue;
    }
    var providerRows = Array.isArray(emailResult.data) ? emailResult.data : [];
    var sentAt = Date.now();
    var notificationPatch = {};
    batchRows.forEach(function (participant, index) {
      var participantId = cleanId(participant.userId);
      notificationPatch[participantId + '/notification'] = {
        emailSentAt: sentAt,
        provider: 'resend',
        providerId: cleanText(providerRows[index] && providerRows[index].id, 120),
        rank: rankByUserId[participantId] || 0,
        type: rankByUserId[participantId] && rankByUserId[participantId] <= 10 ? 'top_10' : 'motivation'
      };
    });
    await firebase(env, EXAM_ROOT + '/runs/' + cleanId(runId) + '/participants', 'PATCH', notificationPatch);
    sent += batchRows.length;
  }
  return { configured: true, sent, skipped: alreadySent, failed };
}

async function handleExam(request, env, subpath) {
  if (!rateLimit(request, 'exam', 180, 60000)) return json({ error: 'rate_limited' }, 429);
  var auth = await verifySession(request, env);
  if (!auth) return json({ error: 'login_required' }, 401);
  var method = request.method.toUpperCase();
  var path = '/' + subpath.replace(/^\/+/, '').replace(/\.json$/i, '');
  var body = method === 'GET' ? {} : await request.json().catch(function () { return {}; });
  var storedSession = await firebase(env, EXAM_ROOT + '/session', 'GET') || {};
  var session = publicExamSession(storedSession);
  var selectedBank = getExamBank(session.examId);

  if (path === '/state' && method === 'GET') {
    var participant = session.runId
      ? await firebase(env, EXAM_ROOT + '/runs/' + session.runId + '/participants/' + auth.id, 'GET')
      : null;
    if (!auth.admin && session.runId) {
      await firebase(env, EXAM_ROOT + '/presence/' + session.runId + '/' + auth.id, 'PATCH', {
        userId: auth.id,
        runId: session.runId,
        phase: examPresencePhase(session, participant),
        lastSeenAt: Date.now()
      }).catch(function () {});
    }
    var includeResult = auth.admin || Boolean(session.publishedAt);
    var response = {
      session,
      isAdmin: auth.admin === true,
      participant: participant ? publicExamParticipant(participant, auth.admin === true, includeResult) : null
    };
    if (response.participant && response.participant.result && includeResult) {
      response.participant.result.review = examReviewAnswers(participant.answers, selectedBank);
    }
    if (auth.admin && session.runId) {
      var adminState = await Promise.all([
        firebase(env, EXAM_ROOT + '/runs/' + session.runId + '/participants', 'GET'),
        firebase(env, EXAM_ROOT + '/presence/' + session.runId, 'GET')
      ]);
      var participants = adminState[0] || {};
      response.participants = Object.keys(participants).map(function (id) {
        return publicExamParticipant(participants[id], true);
      }).sort(function (a, b) { return a.joinedAt - b.joinedAt; });
      response.presence = examPresenceSummary(adminState[1], session);
    } else if (auth.admin) {
      response.participants = [];
      response.presence = examPresenceSummary({}, session);
    }
    return json(response);
  }

  if (path === '/join' && method === 'POST') {
    if (!session.runId || !['waiting', 'countdown'].includes(session.status)) return json({ error: 'room_closed' }, 409);
    if (session.startAt && Date.now() >= session.startAt) return json({ error: 'exam_started' }, 409);
    var participantPath = EXAM_ROOT + '/runs/' + session.runId + '/participants/' + auth.id;
    var existing = await firebase(env, participantPath, 'GET');
    if (!existing) {
      existing = {
        userId: auth.id,
        code: await nextExamCode(env),
        name: cleanText(auth.name || 'Estudiante Universe', 80),
        email: cleanText(auth.email, 180),
        avatar: safeAvatar(auth.avatar),
        joinedAt: Date.now(),
        violations: 0,
        blocked: false,
        submittedAt: 0
      };
      await firebase(env, participantPath, 'PUT', existing);
    }
    return json({ participant: publicExamParticipant(existing, false), session });
  }

  if (path === '/incident' && method === 'POST') {
    if (session.status !== 'active') return json({ error: 'exam_not_active' }, 409);
    var incidentPath = EXAM_ROOT + '/runs/' + session.runId + '/participants/' + auth.id;
    var incidentParticipant = await firebase(env, incidentPath, 'GET');
    if (!incidentParticipant) return json({ error: 'not_joined' }, 409);
    if (incidentParticipant.submittedAt) return json({ error: 'already_submitted' }, 409);
    var violations = Math.min(2, Math.max(0, Number(incidentParticipant.violations) || 0) + 1);
    await firebase(env, incidentPath, 'PATCH', {
      violations,
      blocked: violations >= 2,
      lastIncidentAt: Date.now(),
      lastIncidentReason: cleanText(body.reason || 'focus_lost', 80)
    });
    incidentParticipant.violations = violations;
    incidentParticipant.blocked = violations >= 2;
    return json({ participant: publicExamParticipant(incidentParticipant, false) });
  }

  if (path === '/save' && method === 'POST') {
    if (session.status !== 'active') return json({ error: 'exam_not_active' }, 409);
    var savePath = EXAM_ROOT + '/runs/' + session.runId + '/participants/' + auth.id;
    var saveParticipant = await firebase(env, savePath, 'GET');
    if (!saveParticipant) return json({ error: 'not_joined' }, 409);
    if (saveParticipant.blocked) return json({ error: 'exam_blocked' }, 423);
    if (saveParticipant.submittedAt) return json({ error: 'already_submitted' }, 409);
    var answerId = cleanId(body.id);
    var answerValue = cleanText(body.answer, 300);
    if (!selectedBank.key[answerId] || !answerValue) return json({ error: 'invalid_answer' }, 400);
    var savedAnswers = saveParticipant.answers && typeof saveParticipant.answers === 'object'
      ? saveParticipant.answers
      : {};
    savedAnswers[answerId] = answerValue;
    await firebase(env, savePath, 'PATCH', { answers: savedAnswers, lastAnswerAt: Date.now() });
    return json({ ok: true, id: Number(answerId) });
  }

  if (path === '/justify' && method === 'POST') {
    var justificationPath = EXAM_ROOT + '/runs/' + session.runId + '/participants/' + auth.id;
    var justificationParticipant = await firebase(env, justificationPath, 'GET');
    if (!justificationParticipant || !justificationParticipant.blocked) return json({ error: 'not_blocked' }, 409);
    var justificationText = cleanText(body.text, 1200);
    if (justificationText.length < 12) return json({ error: 'justification_too_short' }, 400);
    var justification = { text: justificationText, sentAt: Date.now(), status: 'pending' };
    await firebase(env, justificationPath, 'PATCH', { justification });
    return json({ ok: true, justification });
  }

  if (path === '/submit' && method === 'POST') {
    var submitPath = EXAM_ROOT + '/runs/' + session.runId + '/participants/' + auth.id;
    var submitParticipant = await firebase(env, submitPath, 'GET');
    if (!submitParticipant) return json({ error: 'not_joined' }, 409);
    if (submitParticipant.blocked) return json({ error: 'exam_blocked' }, 423);
    if (submitParticipant.submittedAt) return json({ error: 'already_submitted' }, 409);
    if (!['active', 'closed'].includes(session.status)) return json({ error: 'exam_not_active' }, 409);
    if (session.endAt && Date.now() > session.endAt + 60000) return json({ error: 'exam_time_expired' }, 409);
    var answers = {};
    Object.keys(body.answers || {}).slice(0, selectedBank.questionCount).forEach(function (id) {
      if (selectedBank.key[id]) answers[id] = cleanText(body.answers[id], 300);
    });
    var result = gradeExamAnswers(answers, selectedBank);
    var submittedAt = Date.now();
    await firebase(env, submitPath, 'PATCH', { answers, result, submittedAt });
    return json({ ok: true, submittedAt, code: cleanText(submitParticipant.code, 12) });
  }

  if (!auth.admin) return json({ error: 'admin_required' }, 403);

  if (path === '/admin/open' && method === 'POST') {
    var requestedExamId = cleanId(body.examId || DEFAULT_EXAM_ID);
    if (!EXAM_BANKS[requestedExamId]) return json({ error: 'invalid_exam' }, 400);
    var requestedBank = EXAM_BANKS[requestedExamId];
    var runId = 'run_' + Date.now().toString(36);
    var opened = {
      runId,
      examId: requestedBank.id,
      examTitle: requestedBank.title,
      questionCount: requestedBank.questionCount,
      status: 'waiting',
      startAt: 0,
      endAt: 0,
      publishedAt: 0,
      openedAt: Date.now(),
      openedBy: auth.id,
      updatedAt: Date.now()
    };
    await firebase(env, EXAM_ROOT + '/session', 'PUT', opened);
    return json({ session: publicExamSession(opened) });
  }

  if (path === '/admin/activate' && method === 'POST') {
    if (!session.runId || session.status !== 'waiting') return json({ error: 'room_not_waiting' }, 409);
    var startAt = Date.now() + 30000;
    var activated = {
      status: 'countdown',
      startAt,
      endAt: startAt + selectedBank.durationMs,
      updatedAt: Date.now(),
      activatedBy: auth.id
    };
    await firebase(env, EXAM_ROOT + '/session', 'PATCH', activated);
    return json({ session: publicExamSession(Object.assign({}, storedSession, activated)) });
  }

  if (path === '/admin/publish' && method === 'POST') {
    if (!session.runId) return json({ error: 'no_session' }, 409);
    if (!storedSession.finalizedAt) return json({ error: 'exam_not_finalized' }, 409);
    var publishParticipants = await firebase(env, EXAM_ROOT + '/runs/' + session.runId + '/participants', 'GET') || {};
    var notifications = await sendExamResultNotifications(env, session.runId, publishParticipants, selectedBank);
    var publishedAt = Math.max(0, Number(storedSession.publishedAt) || 0) || Date.now();
    var notificationAttemptAt = Date.now();
    await firebase(env, EXAM_ROOT + '/session', 'PATCH', {
      publishedAt,
      updatedAt: notificationAttemptAt,
      notificationAttemptAt,
      notificationSent: notifications.sent,
      notificationFailed: notifications.failed,
      notificationConfigured: notifications.configured
    });
    return json({
      ok: true,
      publishedAt,
      alreadyPublished: Boolean(storedSession.publishedAt),
      notifications
    });
  }

  if (path === '/admin/finish' && method === 'POST') {
    if (!session.runId) return json({ error: 'no_session' }, 409);
    if (storedSession.finalizedAt) {
      return json({
        ok: true,
        finalizedAt: Math.max(0, Number(storedSession.finalizedAt) || 0),
        alreadyFinalized: true
      });
    }
    var finishPath = EXAM_ROOT + '/runs/' + session.runId + '/participants';
    var finishParticipants = await firebase(env, finishPath, 'GET') || {};
    var finalizedAt = Date.now();
    var finishPatch = {};
    Object.keys(finishParticipants).forEach(function (id) {
      var row = finishParticipants[id] && typeof finishParticipants[id] === 'object'
        ? finishParticipants[id]
        : {};
      if (row.submittedAt && row.result) {
        finishPatch[id] = row;
        return;
      }
      var result = row.blocked ? {
        correct: 0,
        incorrect: 0,
        unanswered: 0,
        percentage: 0,
        courseBreakdown: {},
        missed: [],
        status: 'blocked',
        display: '0/0'
      } : Object.assign(gradeExamAnswers(row.answers, selectedBank), {
        status: 'finished_by_admin',
        display: ''
      });
      finishPatch[id] = Object.assign({}, row, {
        result,
        submittedAt: finalizedAt,
        finishedByAdmin: true
      });
    });
    if (Object.keys(finishPatch).length) await firebase(env, finishPath, 'PATCH', finishPatch);
    await firebase(env, EXAM_ROOT + '/session', 'PATCH', {
      status: 'closed',
      endAt: finalizedAt,
      finalizedAt,
      finalizedBy: auth.id,
      updatedAt: finalizedAt
    });
    return json({
      ok: true,
      finalizedAt,
      participants: Object.keys(finishPatch).length
    });
  }

  if (path === '/admin/review' && method === 'POST') {
    var reviewUserId = cleanId(body.userId);
    var action = body.action === 'approved' ? 'approved' : body.action === 'rejected' ? 'rejected' : '';
    if (!reviewUserId || !action) return json({ error: 'invalid_review' }, 400);
    var reviewPath = EXAM_ROOT + '/runs/' + session.runId + '/participants/' + reviewUserId;
    var reviewParticipant = await firebase(env, reviewPath, 'GET');
    if (!reviewParticipant || !reviewParticipant.justification) return json({ error: 'justification_missing' }, 404);
    var reviewPatch = {
      justification: Object.assign({}, reviewParticipant.justification, {
        status: action,
        reviewedAt: Date.now(),
        reviewedBy: auth.id
      })
    };
    if (action === 'approved') {
      reviewPatch.blocked = false;
      reviewPatch.violations = 1;
    }
    await firebase(env, reviewPath, 'PATCH', reviewPatch);
    return json({ ok: true, action });
  }

  return json({ error: 'not_found' }, 404);
}

/* ---------- Biblioteca de resúmenes (/resumenes) ----------
   Firebase: /resumenesV1 (only this backend writes; clients have no direct access).
   Files: R2 binding RESUMENES_BUCKET — base catalog at resumenes/base/<id>, uploads at resumenes/up/<id>. */
const RES_ROOT = '/resumenesV1';
const RES_TYPES = { 'application/pdf': 'pdf', 'image/jpeg': 'image', 'image/png': 'image', 'image/webp': 'image' };
const RES_EXT = { pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };
const RES_PART_BYTES = 8 * 1024 * 1024;
const RES_MAX_PARTS = 10000; // R2 multipart limit: 80 GB with 8 MB parts, i.e. no practical size cap
const RES_LIMITS = [[3, 3600000], [10, 86400000]]; // 3 per hour, 10 per day, per account
const RES_PUBLIC_CACHE = { at: 0, rows: null };
// Preview size "width:height" (exact proportions of the page), sane bounds only.
function resRatio(value) {
  var m = /^(\d{2,4}):(\d{2,4})$/.exec(String(value || ''));
  return !!m && +m[2] / +m[1] <= 3.05 && +m[1] / +m[2] <= 12;
}
const RES_LIKES_CACHE = { at: 0, map: null };

function resPlain(value, max) {
  // Stored as plain text: tags and angle brackets removed (the page also renders with textContent).
  return cleanText(String(value == null ? '' : value).replace(/<[^>]*>?/g, ' ').replace(/[<>]/g, ' ').replace(/\s+/g, ' '), max);
}

function resValidId(id) {
  return /^[bu][a-z0-9]{6,32}$/.test(String(id || ''));
}

function resIsGoogle(auth) {
  return !!(auth && auth.provider === 'google' && auth.email);
}

async function resIsAdmin(env, auth) {
  // Admin = a Google sign-in (verified by Google, signed by this server) whose e-mail is in the Cloudflare
  // settings ADMIN_EMAILS / ADMIN_EMAIL_SHA256 right now. No password or key opens it, and adding or
  // removing an admin there takes effect on the next request, without signing in again.
  return !!(resIsGoogle(auth) && await isAdminEmail(env, auth.email));
}

async function resUploadsWhere(env, field, value) {
  // shortcut: reads all upload records and filters here, so it works before the Firebase indexes in
  // firebase/database.rules.json are deployed; switch to firebaseQuery once uploads number in the thousands.
  var all = await firebase(env, RES_ROOT + '/uploads', 'GET') || {};
  return Object.values(all).filter(function (row) { return row && row[field] === value; });
}

function resBucket(env) {
  return env.RESUMENES_BUCKET && typeof env.RESUMENES_BUCKET.get === 'function' ? env.RESUMENES_BUCKET : null;
}

function resPublicUpload(row) {
  var avatar = String(row.ownerAvatar || '');
  return {
    id: cleanId(row.id),
    t: resPlain(row.title, 120),
    d: resPlain(row.description, 1000),
    y: Number(row.year) || undefined,
    e: row.mime === 'application/pdf' ? 'pdf' : row.mime === 'image/png' ? 'png' : row.mime === 'image/webp' ? 'webp' : 'jpg',
    s: Math.max(0, Number(row.size) || 0),
    at: Number(row.reviewedAt) || Number(row.createdAt) || 0,
    // Uploader shown on the summary: public handle + an opaque key for their page (never the account id or e-mail).
    a: resPlain(row.ownerHandle || row.ownerName, 60) || 'Comunidad',
    u: cleanId(row.ownerKey),
    av: /^https:\/\/[^\s"'<>]{1,600}$/i.test(avatar) ? avatar : undefined,
    p: row.thumb ? 1 : undefined,
    r: row.thumb && resRatio(row.thumbRatio) ? row.thumbRatio : undefined
  };
}

async function resOwnerIdentity(env, auth) {
  // Public name for the uploader: their UNITALK @username when they have one, else their Google name.
  var profile = await firebase(env, UNIT_ROOT + '/profiles/' + cleanId(auth.id), 'GET').catch(function () { return null; }) || {};
  var username = cleanUsername(profile.username);
  return {
    ownerKey: (await sha256HexText('resumenes:' + auth.id)).slice(0, 16),
    ownerHandle: validUsername(username) ? '@' + username : '',
    ownerName: resPlain(profile.displayName || auth.name, 60) || 'Estudiante',
    ownerAvatar: safeAvatar(profile.showAvatar === false ? '' : (profile.avatar || auth.avatar)).slice(0, 600)
  };
}

function resOwnUpload(row) {
  return Object.assign(resPublicUpload(row), {
    status: ['uploading', 'pending', 'approved', 'rejected'].includes(row.status) ? row.status : 'pending',
    note: resPlain(row.note, 300),
    createdAt: Number(row.createdAt) || 0
  });
}

async function resTransaction(env, path, mutate) {
  // Read-modify-write with the Firebase ETag so two requests cannot both pass the rate limit.
  var url = new URL(env.FIREBASE_DATABASE_URL.replace(/\/+$/, '') + path + '.json');
  url.searchParams.set('auth', env.FIREBASE_DATABASE_SECRET);
  for (var attempt = 0; attempt < 4; attempt += 1) {
    var current = await fetch(url.toString(), { headers: { 'X-Firebase-ETag': 'true' }, cache: 'no-store' });
    if (!current.ok) throw new Error('Firebase HTTP ' + current.status);
    var next = mutate(await current.json());
    if (next === undefined) return false;
    var saved = await fetch(url.toString(), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'If-Match': current.headers.get('ETag') || 'null_etag' },
      body: JSON.stringify(next)
    });
    if (saved.status === 412) continue;
    if (!saved.ok) throw new Error('Firebase HTTP ' + saved.status);
    return true;
  }
  return false;
}

async function resVerifyCaptcha(env, token, request) {
  if (!env.TURNSTILE_SECRET) return 'captcha_not_configured';
  if (!token) return 'captcha_required';
  var form = new FormData();
  form.append('secret', env.TURNSTILE_SECRET);
  form.append('response', String(token).slice(0, 2048));
  var ip = request.headers.get('CF-Connecting-IP');
  if (ip) form.append('remoteip', ip);
  var res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
  var out = await res.json().catch(function () { return {}; });
  return out && out.success === true ? '' : 'captcha_failed';
}

async function resFileResponse(env, request, key, meta, publicFile) {
  var bucket = resBucket(env);
  if (!bucket) return json({ error: 'storage_not_configured' }, 503);
  var head = await bucket.head(key);
  if (!head) return json({ error: 'not_found' }, 404);
  var total = Number(head.size) || 0;
  var range = parseMediaRange(request.headers.get('Range'), total);
  if (range && range.invalid) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
  var object = await bucket.get(key, range ? { range: { offset: range.start, length: range.length } } : undefined);
  if (!object) return json({ error: 'not_found' }, 404);
  var mime = RES_TYPES[meta.mime] ? meta.mime : (head.httpMetadata && RES_TYPES[head.httpMetadata.contentType] ? head.httpMetadata.contentType : 'application/octet-stream');
  var disposition = String(head.httpMetadata && head.httpMetadata.contentDisposition || '').match(/filename\*=UTF-8''([^;]+)/i);
  var storedName = head.customMetadata && head.customMetadata.name || (disposition ? decodeURIComponent(disposition[1]) : '');
  var name = cleanFileName(meta.name || storedName || 'resumen');
  var ascii = name.replace(/[^\x20-\x7e]/g, '_').replace(/"/g, '_');
  var download = new URL(request.url).searchParams.get('download') === '1';
  var headers = {
    'Content-Type': mime,
    'Content-Length': String(range ? range.length : total),
    'Content-Disposition': (download ? 'attachment' : 'inline') + '; filename="' + ascii + '"; filename*=UTF-8\'\'' + encodeURIComponent(name),
    'Accept-Ranges': 'bytes',
    'Cache-Control': publicFile ? 'public, max-age=86400' : 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': "default-src 'none'; sandbox",
    // The summary's own page (/resumenes/<slug>-<id>) is what search engines should list, not the raw file.
    'X-Robots-Tag': 'noindex'
  };
  if (range) headers['Content-Range'] = 'bytes ' + range.start + '-' + range.end + '/' + total;
  return new Response(object.body, { status: range ? 206 : 200, headers });
}

async function handleResumenes(request, env, subpath) {
  var method = request.method.toUpperCase();
  var path = '/' + subpath.replace(/^\/+/, '');
  var parts = path.split('/').filter(Boolean);
  var auth = await verifySession(request, env);

  if (path === '/config' && method === 'GET') {
    return json({ turnstileSiteKey: String(env.TURNSTILE_SITE_KEY || ''), uploads: !!(resBucket(env) && env.TURNSTILE_SECRET), partSize: RES_PART_BYTES });
  }

  if (path === '/list' && method === 'GET') {
    if (!rateLimit(request, 'res-list', 120, 60000)) return json({ error: 'rate_limited' }, 429);
    if (!RES_PUBLIC_CACHE.rows || Date.now() - RES_PUBLIC_CACHE.at > 60000) {
      var approved = await resUploadsWhere(env, 'status', 'approved');
      RES_PUBLIC_CACHE.rows = approved.map(resPublicUpload).sort(function (a, b) { return b.at - a.at; });
      RES_PUBLIC_CACHE.at = Date.now();
    }
    return json({ items: RES_PUBLIC_CACHE.rows });
  }

  if (path === '/likes' && method === 'GET') {
    if (!rateLimit(request, 'res-likes', 120, 60000)) return json({ error: 'rate_limited' }, 429);
    if (!RES_LIKES_CACHE.map || Date.now() - RES_LIKES_CACHE.at > 30000) {
      RES_LIKES_CACHE.map = await firebase(env, RES_ROOT + '/likes', 'GET') || {};
      RES_LIKES_CACHE.at = Date.now();
    }
    return json({ likes: RES_LIKES_CACHE.map });
  }

  if (path === '/like' && method === 'POST') {
    if (!rateLimit(request, 'res-like', 30, 60000)) return json({ error: 'rate_limited' }, 429);
    var likeBody = await request.json().catch(function () { return {}; });
    var likeId = String(likeBody.id || '');
    var clientId = cleanId(likeBody.clientId).slice(0, 40);
    var actor = auth ? auth.id : clientId.length >= 12 ? 'd_' + clientId : '';
    // shortcut: ids are checked by format only, not against the catalog; add a lookup if likes get spammed.
    if (!resValidId(likeId) || !actor) return json({ error: 'invalid_like' }, 400);
    var votePath = RES_ROOT + '/votes/' + actor + '/' + likeId;
    var changed = false;
    if (likeBody.on) {
      changed = await firebaseReserve(env, votePath, Date.now());
    } else if (await firebase(env, votePath, 'GET')) {
      await firebase(env, votePath, 'DELETE');
      changed = true;
    }
    if (changed) await firebase(env, RES_ROOT + '/likes', 'PATCH', { [likeId]: { '.sv': { increment: likeBody.on ? 1 : -1 } } });
    var count = Math.max(0, Number(await firebase(env, RES_ROOT + '/likes/' + likeId, 'GET')) || 0);
    if (RES_LIKES_CACHE.map) RES_LIKES_CACHE.map[likeId] = count;
    return json({ id: likeId, likes: count, on: !!likeBody.on });
  }

  if (parts[0] === 'file' && parts[1] && method === 'GET') {
    if (!rateLimit(request, 'res-file', 240, 60000)) return json({ error: 'rate_limited' }, 429);
    var fileId = parts[1];
    if (!resValidId(fileId)) return json({ error: 'not_found' }, 404);
    if (fileId[0] === 'b') return resFileResponse(env, request, 'resumenes/base/' + fileId, {}, true);
    var rec = await firebase(env, RES_ROOT + '/uploads/' + fileId, 'GET');
    if (!rec || rec.status === 'uploading' || rec.status === 'rejected') return json({ error: 'not_found' }, 404);
    if (rec.status !== 'approved' && !(auth && (auth.id === rec.owner || await resIsAdmin(env, auth)))) return json({ error: 'not_found' }, 404);
    return resFileResponse(env, request, 'resumenes/up/' + fileId, { mime: rec.mime, name: rec.name }, rec.status === 'approved');
  }

  if (parts[0] === 'hd' && parts[1] && method === 'GET') {
    // Reader copy of a catalog file (tools/make-resumenes-hd.py): small WebP, cached at the edge.
    if (!rateLimit(request, 'res-hd', 600, 60000)) return json({ error: 'rate_limited' }, 429);
    if (!resValidId(parts[1]) || parts[1][0] !== 'b') return json({ error: 'not_found' }, 404);
    var edge = typeof caches !== 'undefined' ? caches.default : null;
    var cacheKey = new Request(new URL(request.url).origin + '/api/resumenes/hd/' + parts[1]);
    var hit = edge && !request.headers.get('Range') ? await edge.match(cacheKey) : null;
    if (hit) return hit;
    var hdRes = await resFileResponse(env, request, 'resumenes/hd/' + parts[1], { mime: 'image/webp', name: parts[1] + '.webp' }, true);
    if (hdRes.status === 200) {
      var cached = new Response(hdRes.body, hdRes);
      cached.headers.set('Cache-Control', 'public, max-age=2592000, immutable');
      if (edge) await edge.put(cacheKey, cached.clone()).catch(function () {});
      return cached;
    }
    return hdRes;
  }

  if (parts[0] === 'thumb' && parts[1] && method === 'GET') {
    if (!rateLimit(request, 'res-thumb', 600, 60000)) return json({ error: 'rate_limited' }, 429);
    var thumbId = parts[1];
    if (!resValidId(thumbId) || thumbId[0] !== 'u') return json({ error: 'not_found' }, 404);
    var trec = await firebase(env, RES_ROOT + '/uploads/' + thumbId, 'GET');
    if (!trec || !trec.thumb || trec.status === 'rejected') return json({ error: 'not_found' }, 404);
    if (trec.status !== 'approved' && !(auth && (auth.id === trec.owner || await resIsAdmin(env, auth)))) return json({ error: 'not_found' }, 404);
    return resFileResponse(env, request, 'resumenes/thumb/' + thumbId, { mime: trec.thumb, name: thumbId + (trec.thumb === 'image/webp' ? '.webp' : '.jpg') }, trec.status === 'approved');
  }

  // Everything below needs a Google session.
  if (!resIsGoogle(auth)) return json({ error: 'google_login_required' }, 401);

  if (path === '/me' && method === 'GET') {
    var mine = await resUploadsWhere(env, 'owner', auth.id);
    var me = await resOwnerIdentity(env, auth);
    return json({ items: mine.map(resOwnUpload).sort(function (a, b) { return b.createdAt - a.createdAt; }), admin: await resIsAdmin(env, auth), publicName: me.ownerHandle || me.ownerName, key: me.ownerKey });
  }

  if (path === '/uploads/start' && method === 'POST') {
    if (!rateLimit(request, 'res-upload-start', 10, 60000)) return json({ error: 'rate_limited' }, 429);
    var bucket = resBucket(env);
    if (!bucket || typeof bucket.createMultipartUpload !== 'function') return json({ error: 'storage_not_configured' }, 503);
    var body = await request.json().catch(function () { return {}; });
    var title = resPlain(body.title, 120);
    var description = resPlain(body.description, 1000);
    var year = Number(body.year);
    var mime = String(body.mime || '').toLowerCase();
    var size = Number(body.size);
    var name = cleanFileName(resPlain(body.name, 120));
    var ext = (name.match(/\.([a-z0-9]+)$/i) || [])[1];
    if (title.length < 3) return json({ error: 'title_required' }, 400);
    if (description.length < 10) return json({ error: 'description_required' }, 400);
    if (!Number.isInteger(year) || year < 2010 || year > new Date().getUTCFullYear()) return json({ error: 'year_invalid' }, 400);
    if (!RES_TYPES[mime] || !ext || RES_EXT[ext.toLowerCase()] !== mime) return json({ error: 'type_not_allowed' }, 400);
    if (!Number.isSafeInteger(size) || size <= 0 || size > RES_PART_BYTES * RES_MAX_PARTS) return json({ error: 'size_invalid' }, 400);
    var captcha = await resVerifyCaptcha(env, body.captcha, request);
    if (captcha) return json({ error: captcha }, captcha === 'captcha_not_configured' ? 503 : 403);
    var now = Date.now();
    var blockedBy = '';
    var allowed = await resTransaction(env, RES_ROOT + '/rate/' + auth.id, function (value) {
      var hits = (Array.isArray(value) ? value : []).map(Number).filter(function (t) { return now - t < 86400000; });
      for (var i = 0; i < RES_LIMITS.length; i += 1) {
        if (hits.filter(function (t) { return now - t < RES_LIMITS[i][1]; }).length >= RES_LIMITS[i][0]) { blockedBy = i ? 'day' : 'hour'; return undefined; }
      }
      return hits.concat(now);
    });
    if (!allowed) return json({ error: blockedBy ? 'upload_limit_' + blockedBy : 'rate_limited' }, 429);
    var id = 'u' + Date.now().toString(36) + randomHex(5);
    var identity = await resOwnerIdentity(env, auth);
    var upload = await bucket.createMultipartUpload('resumenes/up/' + id, {
      httpMetadata: { contentType: mime },
      customMetadata: { name, owner: auth.id }
    });
    await firebase(env, RES_ROOT + '/uploads/' + id, 'PUT', {
      id, owner: auth.id, ownerEmail: auth.email, ownerKey: identity.ownerKey, ownerHandle: identity.ownerHandle,
      ownerName: identity.ownerName, ownerAvatar: /^https:/.test(identity.ownerAvatar) ? identity.ownerAvatar : '',
      title, description, year, name, mime, size,
      status: 'uploading', uploadId: upload.uploadId, partSize: RES_PART_BYTES,
      parts: Math.ceil(size / RES_PART_BYTES), createdAt: now, updatedAt: now
    });
    return json({ id, partSize: RES_PART_BYTES, parts: Math.ceil(size / RES_PART_BYTES), publicName: identity.ownerHandle || identity.ownerName }, 201);
  }

  if (parts[0] === 'uploads' && parts[1] && parts[1] !== 'start') {
    var upId = parts[1];
    if (!resValidId(upId) || upId[0] !== 'u') return json({ error: 'not_found' }, 404);
    var upPath = RES_ROOT + '/uploads/' + upId;
    var record = await firebase(env, upPath, 'GET');
    if (!record || record.owner !== auth.id) return json({ error: 'not_found' }, 404);
    var store = resBucket(env);
    if (!store) return json({ error: 'storage_not_configured' }, 503);
    var key = 'resumenes/up/' + upId;

    if (parts[2] === 'part' && method === 'PUT') {
      if (!rateLimit(request, 'res-upload-part-' + auth.id, 240, 60000)) return json({ error: 'rate_limited' }, 429);
      if (record.status !== 'uploading') return json({ error: 'upload_closed' }, 409);
      var n = Number(parts[3]);
      var count = Number(record.parts) || 0;
      if (!Number.isInteger(n) || n < 1 || n > count) return json({ error: 'part_invalid' }, 400);
      var expected = n < count ? RES_PART_BYTES : Number(record.size) - RES_PART_BYTES * (count - 1);
      var declared = Number(request.headers.get('Content-Length'));
      if (declared && declared !== expected) return json({ error: 'part_size_invalid' }, 400);
      var bytes = new Uint8Array(await request.arrayBuffer());
      if (bytes.length !== expected) return json({ error: 'part_size_invalid' }, 400);
      if (n === 1 && !validAttachmentSignature(RES_TYPES[record.mime], record.mime, bytes.slice(0, 16))) {
        return json({ error: 'type_mismatch' }, 400);
      }
      var uploaded = await store.resumeMultipartUpload(key, record.uploadId).uploadPart(n, bytes);
      await firebase(env, upPath + '/etags/' + n, 'PUT', uploaded.etag);
      return json({ ok: true, part: n });
    }

    if (parts[2] === 'thumb' && method === 'PUT') {
      // Preview made in the browser (first page / reduced image). Small, and checked by its bytes like the file.
      if (!rateLimit(request, 'res-upload-thumb-' + auth.id, 20, 60000)) return json({ error: 'rate_limited' }, 429);
      if (!['uploading', 'pending'].includes(record.status)) return json({ error: 'upload_closed' }, 409);
      var tbytes = new Uint8Array(await request.arrayBuffer());
      var tmime = validAttachmentSignature('image', 'image/webp', tbytes.slice(0, 16)) ? 'image/webp' : validAttachmentSignature('image', 'image/jpeg', tbytes.slice(0, 16)) ? 'image/jpeg' : '';
      if (!tmime || tbytes.length > 400000) return json({ error: 'thumb_invalid' }, 400);
      var tratio = String(new URL(request.url).searchParams.get('r') || '').replace('x', ':');
      await store.put('resumenes/thumb/' + upId, tbytes, { httpMetadata: { contentType: tmime } });
      await firebase(env, upPath, 'PATCH', { thumb: tmime, thumbRatio: resRatio(tratio) ? tratio : '3:4', updatedAt: Date.now() });
      return json({ ok: true });
    }

    if (parts[2] === 'complete' && method === 'POST') {
      if (record.status !== 'uploading') return json({ error: 'upload_closed' }, 409);
      var etags = record.etags || {};
      var list = [];
      for (var p = 1; p <= Number(record.parts); p += 1) {
        if (!etags[p]) return json({ error: 'parts_missing', part: p }, 409);
        list.push({ partNumber: p, etag: etags[p] });
      }
      var resumed = store.resumeMultipartUpload(key, record.uploadId);
      await resumed.complete(list);
      // Real type and size are checked on the stored object, not on what the browser declared.
      var stored = await store.get(key, { range: { offset: 0, length: 16 } });
      var head16 = stored ? new Uint8Array(await stored.arrayBuffer()) : new Uint8Array();
      var storedSize = stored ? Number(stored.size) : 0;
      if (!validAttachmentSignature(RES_TYPES[record.mime], record.mime, head16) || storedSize !== Number(record.size)) {
        await store.delete(key).catch(function () {});
        await firebase(env, upPath, 'PATCH', { status: 'rejected', note: 'El archivo no es un PDF o una imagen válida.', etags: null, uploadId: null, updatedAt: Date.now() });
        return json({ error: 'type_mismatch' }, 400);
      }
      await firebase(env, upPath, 'PATCH', { status: 'pending', etags: null, uploadId: null, updatedAt: Date.now() });
      return json({ ok: true, id: upId, status: 'pending' });
    }

    if (parts[2] === 'abort' && method === 'POST') {
      if (record.status === 'uploading' && record.uploadId) await store.resumeMultipartUpload(key, record.uploadId).abort().catch(function () {});
      if (record.status === 'uploading') await firebase(env, upPath, 'DELETE');
      return json({ ok: true });
    }
  }

  if (parts[0] === 'admin') {
    if (!await resIsAdmin(env, auth)) return json({ error: 'admin_required' }, 403);
    if (path === '/admin/queue' && method === 'GET') {
      var status = ['pending', 'approved', 'rejected'].includes(new URL(request.url).searchParams.get('status')) ? new URL(request.url).searchParams.get('status') : 'pending';
      var rows = await resUploadsWhere(env, 'status', status);
      return json({ items: rows.map(function (row) {
        return Object.assign(resOwnUpload(row), { name: cleanFileName(row.name), mime: row.mime, ownerName: resPlain(row.ownerName, 60), ownerEmail: String(row.ownerEmail || '') });
      }).sort(function (a, b) { return a.createdAt - b.createdAt; }) });
    }
    if (path === '/admin/review' && method === 'POST') {
      if (!rateLimit(request, 'res-review', 120, 60000)) return json({ error: 'rate_limited' }, 429);
      var review = await request.json().catch(function () { return {}; });
      var reviewId = String(review.id || '');
      var action = review.action === 'approve' ? 'approved' : review.action === 'reject' ? 'rejected' : '';
      if (!resValidId(reviewId) || reviewId[0] !== 'u' || !action) return json({ error: 'invalid_review' }, 400);
      var target = await firebase(env, RES_ROOT + '/uploads/' + reviewId, 'GET');
      if (!target || target.status === 'uploading') return json({ error: 'not_found' }, 404);
      await firebase(env, RES_ROOT + '/uploads/' + reviewId, 'PATCH', { status: action, note: resPlain(review.note, 300), reviewedAt: Date.now(), reviewedBy: auth.email, updatedAt: Date.now() });
      if (action === 'rejected' && resBucket(env)) {
        await resBucket(env).delete('resumenes/up/' + reviewId).catch(function () {});
        await resBucket(env).delete('resumenes/thumb/' + reviewId).catch(function () {});
      }
      RES_PUBLIC_CACHE.rows = null;
      return json({ ok: true, id: reviewId, status: action });
    }
  }

  return json({ error: 'not_found' }, 404);
}

export async function onRequest(context) {
  var request = context.request;
  if (request.method === 'OPTIONS') return json({ ok: true });
  try {
    var url = new URL(request.url);
    var apiPath = url.pathname.replace(/^\/api\/?/, '');
    if (apiPath === 'auth/google') return googleAuth(request, context.env);
    if (apiPath === 'auth/register') return universeRegister(request, context.env);
    if (apiPath === 'auth/login') return universeLogin(request, context.env);
    if (apiPath === 'auth/me') return authMe(request, context.env);
    if (apiPath.startsWith('site/')) return handleSite(request, context.env, apiPath.slice(5));
    if (apiPath.startsWith('support/')) return handleSupport(request, context.env, apiPath.slice(8));
    if (apiPath.startsWith('exam/')) return handleExam(request, context.env, apiPath.slice(5));
    if (apiPath.startsWith('unitalk/')) return handleUnitalk(request, context.env, apiPath.slice(8));
    if (apiPath.startsWith('resumenes/')) return handleResumenes(request, context.env, apiPath.slice(10));
    if (apiPath === 'planner/horario') return handlePlannerSchedule(request, context.env);
    if (apiPath === 'ai/study' || apiPath === 'ai/support') return handleAiStudy(request, context.env);
    if (apiPath === 'ai/embed') return handleAiEmbed(request, context.env);
    return json({ error: 'not_found' }, 404);
  } catch (error) {
    return json({ error: 'server_error', detail: String(error && error.message || error) }, 500);
  }
}
