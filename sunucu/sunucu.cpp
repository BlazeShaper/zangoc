// ZANGOC sunucusu - tek dosya, bagimliliksiz C++17.
// HTTP dosya sunumu + WebSocket oda aktarimi + diske kayit + tek tikla davet tuneli.
#ifdef _WIN32
#define WIN32_LEAN_AND_MEAN
#define NOMINMAX
#ifndef _WIN32_WINNT
#define _WIN32_WINNT 0x0A00
#endif
#include <winsock2.h>
#include <ws2tcpip.h>
#include <windows.h>
typedef SOCKET sok; typedef int slen;
#define popen _popen
#define pclose _pclose
#else
#include <sys/socket.h>
#include <sys/time.h>
#include <netinet/in.h>
#include <netinet/tcp.h>
#include <arpa/inet.h>
#include <ifaddrs.h>
#include <unistd.h>
#include <signal.h>
typedef int sok; typedef socklen_t slen;
#define closesocket close
#define INVALID_SOCKET -1
#endif
#include <string>
#include <vector>
#include <map>
#include <memory>
#include <thread>
#include <mutex>
#include <atomic>
#include <cstdio>
#include <cstdlib>
#include <cstdint>
#include <cstring>
#include <chrono>
#include <fstream>
#include <sstream>
#include <filesystem>
namespace fs = std::filesystem; using std::string;
static fs::path KOK; static int PORT = 7777; static std::mutex mu; static string tunel, tunelDurum = "hazirlaniyor";

// ---- WebSocket el sikismasi icin SHA1 + base64
static string sha1b64(const string& s) {
  uint32_t h[5] = {0x67452301, 0xEFCDAB89, 0x98BADCFE, 0x10325476, 0xC3D2E1F0}; string m = s; uint64_t L = m.size() * 8;
  m += (char)0x80; while (m.size() % 64 != 56) m += (char)0; for (int i = 7; i >= 0; i--) m += (char)(L >> (i * 8));
  auto rl = [](uint32_t x, int n) { return (x << n) | (x >> (32 - n)); };
  for (size_t o = 0; o < m.size(); o += 64) {
    uint32_t w[80]; for (int i = 0; i < 16; i++) w[i] = (uint32_t)(uint8_t)m[o + i * 4] << 24 | (uint32_t)(uint8_t)m[o + i * 4 + 1] << 16 | (uint32_t)(uint8_t)m[o + i * 4 + 2] << 8 | (uint8_t)m[o + i * 4 + 3];
    for (int i = 16; i < 80; i++) w[i] = rl(w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16], 1);
    uint32_t a = h[0], b = h[1], c = h[2], d = h[3], e = h[4];
    for (int i = 0; i < 80; i++) { uint32_t f, k; if (i < 20) { f = (b & c) | (~b & d); k = 0x5A827999; } else if (i < 40) { f = b ^ c ^ d; k = 0x6ED9EBA1; } else if (i < 60) { f = (b & c) | (b & d) | (c & d); k = 0x8F1BBCDC; } else { f = b ^ c ^ d; k = 0xCA62C1D6; }
      uint32_t t = rl(a, 5) + f + e + k + w[i]; e = d; d = c; c = rl(b, 30); b = a; a = t; }
    h[0] += a; h[1] += b; h[2] += c; h[3] += d; h[4] += e; }
  uint8_t r[20]; for (int i = 0; i < 20; i++) r[i] = (uint8_t)(h[i / 4] >> (24 - 8 * (i % 4)));
  const char* T = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"; string o;
  for (int i = 0; i < 20; i += 3) { uint32_t v = r[i] << 16 | (i + 1 < 20 ? r[i + 1] : 0) << 8 | (i + 2 < 20 ? r[i + 2] : 0); o += T[v >> 18 & 63]; o += T[v >> 12 & 63]; o += i + 1 < 20 ? T[v >> 6 & 63] : '='; o += i + 2 < 20 ? T[v & 63] : '='; }
  return o;
}

struct Uye { sok s; string pid, ad, oda; std::mutex yaz; std::atomic<bool> acik{true}; };
using UyeP = std::shared_ptr<Uye>;
struct Oda { std::vector<UyeP> u; string kurucu, kayit; };
static std::map<string, Oda> odalar; static std::atomic<int> bagli{0};

static bool hepsi(sok s, const char* b, size_t n) {
  while (n) {
#ifdef _WIN32
    int k = send(s, b, (int)std::min<size_t>(n, 1 << 16), 0);
#else
    int k = send(s, b, (int)std::min<size_t>(n, 1 << 16), MSG_NOSIGNAL);
#endif
    if (k <= 0) return false; b += k; n -= k; }
  return true;
}
static bool al(sok s, char* b, size_t n) { while (n) { int k = recv(s, b, (int)std::min<size_t>(n, 1 << 16), 0); if (k <= 0) return false; b += k; n -= k; } return true; }
static bool wsYaz(const UyeP& u, const string& m, uint8_t op = 1) {
  string h; h += (char)(0x80 | op);
  if (m.size() < 126) h += (char)m.size(); else if (m.size() < 65536) { h += (char)126; h += (char)(m.size() >> 8); h += (char)m.size(); } else { h += (char)127; for (int i = 7; i >= 0; i--) h += (char)((uint64_t)m.size() >> (i * 8)); }
  h += m; std::lock_guard<std::mutex> l(u->yaz); return u->acik && hepsi(u->s, h.data(), h.size());
}
static string js(const string& s) { string o = "\""; for (unsigned char c : s) { if (c == '"' || c == '\\') { o += '\\'; o += (char)c; } else if (c < 32) o += ' '; else o += (char)c; } return o + "\""; }
static string temiz(const string& s, size_t n, bool genis = false) { string o; for (unsigned char c : s) { if (o.size() >= n) break; if ((c < 128 && isalnum(c)) || c == '-' || c == '_' || (genis && (c == ' ' || c >= 128))) o += (char)c; } return o; }
static fs::path kayitYolu(const string& o) { return KOK / "kayitlar" / (o + ".json"); }
static string uyeListe(const Oda& o) { string r = "{\"kurucu\":" + js(o.kurucu) + ",\"uye\":["; for (size_t i = 0; i < o.u.size(); i++) r += (i ? "," : "") + ("{\"pid\":" + js(o.u[i]->pid) + ",\"ad\":" + js(o.u[i]->ad) + "}"); return r + "]}"; }
static void duyur(const string& oda, const string& m, const Uye* haric = nullptr) { std::vector<UyeP> v; { std::lock_guard<std::mutex> l(mu); auto it = odalar.find(oda); if (it == odalar.end()) return; v = it->second.u; } for (auto& u : v) if (u.get() != haric) wsYaz(u, m); }
static void ayril(const UyeP& u) {
  string oda = u->oda, l; if (oda.empty()) return;
  { std::lock_guard<std::mutex> k(mu); auto it = odalar.find(oda); if (it == odalar.end()) return; auto& o = it->second; bool vardi = false;
    for (size_t i = 0; i < o.u.size(); i++) if (o.u[i] == u) { o.u.erase(o.u.begin() + i); vardi = true; break; }
    if (!vardi) return; if (o.u.empty()) { odalar.erase(it); return; }
    if (o.kurucu == u->pid) o.kurucu = o.u[0]->pid; l = uyeListe(o); }
  duyur(oda, "U|" + l);
}
// istemci mesajlari: J|oda|pid|ad   B|json   T|pid|json   K|json(kayit)
static void mesaj(const UyeP& u, const string& m) {
  if (m.size() < 2 || m[1] != '|') return; char t = m[0]; string g = m.substr(2);
  if (t == 'J') {
    auto a = g.find('|'), b = a == string::npos ? a : g.find('|', a + 1); if (b == string::npos) return;
    string oda = temiz(g.substr(0, a), 12), pid = temiz(g.substr(a + 1, b - a - 1), 24), ad = temiz(g.substr(b + 1), 40, true); if (oda.size() < 3 || pid.size() < 4) return;
    ayril(u); string l, k; UyeP eski; bool dolu = false;
    { std::lock_guard<std::mutex> q(mu); auto& o = odalar[oda];
      if (o.u.empty()) { std::ifstream f(kayitYolu(oda), std::ios::binary); std::stringstream ss; ss << f.rdbuf(); o.kayit = ss.str(); o.kurucu = pid; }
      for (size_t i = 0; i < o.u.size(); i++) if (o.u[i]->pid == pid) { eski = o.u[i]; o.u.erase(o.u.begin() + i); break; }
      if (o.u.size() >= 12) dolu = true; else { u->oda = oda; u->pid = pid; u->ad = ad; o.u.push_back(u); l = uyeListe(o); k = o.kayit; } }
    if (eski) wsYaz(eski, "X|sekme"); if (dolu) { wsYaz(u, "X|dolu"); return; }
    wsYaz(u, "W|" + l); wsYaz(u, "K|" + k); duyur(oda, "U|" + l, u.get()); printf("  + %s, %s odasina katildi\n", ad.c_str(), oda.c_str()); fflush(stdout); return; }
  if (u->oda.empty()) return;
  if (t == 'B') duyur(u->oda, "M|" + u->pid + "|" + g, u.get());
  else if (t == 'T') { auto a = g.find('|'); if (a == string::npos) return; string p = g.substr(0, a); UyeP h; { std::lock_guard<std::mutex> l(mu); auto it = odalar.find(u->oda); if (it != odalar.end()) for (auto& x : it->second.u) if (x->pid == p) h = x; } if (h) wsYaz(h, "M|" + u->pid + "|" + g.substr(a + 1)); }
  else if (t == 'K') { std::lock_guard<std::mutex> l(mu); auto it = odalar.find(u->oda); if (it == odalar.end() || it->second.kurucu != u->pid) return; it->second.kayit = g; std::error_code e; fs::create_directories(KOK / "kayitlar", e); auto y = kayitYolu(u->oda), gec = y; gec += ".gecici"; { std::ofstream f(gec, std::ios::binary); f << g; } fs::rename(gec, y, e); if (e) { fs::remove(y, e); fs::rename(gec, y, e); } }
}
static void wsDongu(sok s) {
  auto u = std::make_shared<Uye>(); u->s = s; string mes;
  for (;;) {
    uint8_t h[2]; if (!al(s, (char*)h, 2)) break; uint64_t n = h[1] & 127; int op = h[0] & 15; bool fin = (h[0] & 128) != 0; if (!(h[1] & 128)) break;
    if (n == 126) { uint8_t e[2]; if (!al(s, (char*)e, 2)) break; n = e[0] << 8 | e[1]; } else if (n == 127) { uint8_t e[8]; if (!al(s, (char*)e, 8)) break; n = 0; for (int i = 0; i < 8; i++) n = n << 8 | e[i]; }
    if (n > 600000 || mes.size() + n > 600000) break; uint8_t k[4]; if (!al(s, (char*)k, 4)) break; string d((size_t)n, 0); if (n && !al(s, &d[0], (size_t)n)) break; for (size_t i = 0; i < n; i++) d[i] ^= k[i & 3];
    if (op == 8) break; if (op == 9) { wsYaz(u, d, 10); continue; } if (op == 10) continue; mes += d; if (fin) { mesaj(u, mes); mes.clear(); } }
  { std::lock_guard<std::mutex> l(u->yaz); u->acik = false; } ayril(u);
}
static std::vector<string> yerelAdres() {
  std::vector<string> r;
#ifdef _WIN32
  char ad[256]; if (gethostname(ad, 256) == 0) { addrinfo h{}, *p = nullptr; h.ai_family = AF_INET; if (getaddrinfo(ad, nullptr, &h, &p) == 0) { for (auto* q = p; q; q = q->ai_next) { char b[64]; inet_ntop(AF_INET, &((sockaddr_in*)q->ai_addr)->sin_addr, b, 64); r.push_back(b); } freeaddrinfo(p); } }
#else
  ifaddrs* a; if (getifaddrs(&a) == 0) { for (auto* q = a; q; q = q->ifa_next) if (q->ifa_addr && q->ifa_addr->sa_family == AF_INET) { char b[64]; inet_ntop(AF_INET, &((sockaddr_in*)q->ifa_addr)->sin_addr, b, 64); if (strncmp(b, "127.", 4)) r.push_back(b); } freeifaddrs(a); }
#endif
  return r;
}
static const char* tur(const string& e) { static const std::map<string, const char*> T = {{".html", "text/html; charset=utf-8"}, {".js", "text/javascript; charset=utf-8"}, {".css", "text/css; charset=utf-8"}, {".json", "application/json"}, {".mp3", "audio/mpeg"}, {".bin", "application/octet-stream"}, {".png", "image/png"}, {".jpg", "image/jpeg"}, {".svg", "image/svg+xml"}, {".woff2", "font/woff2"}, {".ico", "image/x-icon"}}; auto i = T.find(e); return i == T.end() ? nullptr : i->second; }
static bool cevap(sok s, int k, const string& t, const string& g, bool govde = true, const char* on = "no-cache") { string h = "HTTP/1.1 " + std::to_string(k) + (k == 200 ? " OK" : " Yok") + "\r\nContent-Type: " + t + "\r\nContent-Length: " + std::to_string(g.size()) + "\r\nCache-Control: " + on + "\r\nX-Content-Type-Options: nosniff\r\n\r\n"; if (govde) h += g; return hepsi(s, h.data(), h.size()); }
static bool istek(sok s, const string& h) { // false: baglantiyi kapat
  std::istringstream is(h); string m, y, l; is >> m >> y; std::map<string, string> H; std::getline(is, l);
  while (std::getline(is, l)) { auto c = l.find(':'); if (c == string::npos) continue; string k = l.substr(0, c), v = l.substr(c + 1); for (auto& x : k) x = (char)tolower((unsigned char)x); while (!v.empty() && (v.back() == '\r' || v.back() == ' ')) v.pop_back(); while (!v.empty() && v[0] == ' ') v.erase(0, 1); H[k] = v; }
  if (m != "GET" && m != "HEAD") { cevap(s, 405, "text/plain", ""); return false; }
  auto q = y.find('?'); if (q != string::npos) y.resize(q);
  if (y == "/ws" && H.count("sec-websocket-key")) { string r = "HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: " + sha1b64(H["sec-websocket-key"] + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11") + "\r\n\r\n"; if (hepsi(s, r.data(), r.size())) wsDongu(s); return false; }
  if (y == "/api/davet") { string a; for (auto& x : yerelAdres()) a += (a.empty() ? "" : ",") + js("http://" + x + ":" + std::to_string(PORT)); std::lock_guard<std::mutex> k(mu); return cevap(s, 200, "application/json", "{\"zangoc\":1,\"link\":" + js(tunel) + ",\"durum\":" + js(tunelDurum) + ",\"yerel\":[" + a + "]}"); }
  if (y == "/") y = "/index.html";
  for (const char* k : {"..", "\\", ":", "%", "//"}) if (y.find(k) != string::npos) return cevap(s, 404, "text/plain", "yok");
  fs::path p = KOK / "web" / y.substr(1); const char* ty = tur(p.extension().string()); std::error_code ec; if (!ty || !fs::is_regular_file(p, ec)) return cevap(s, 404, "text/plain", "yok");
  std::ifstream f(p, std::ios::binary); std::stringstream ss; ss << f.rdbuf(); bool kalici = p.extension() == ".mp3" || p.extension() == ".woff2"; return cevap(s, 200, ty, ss.str(), m == "GET", kalici ? "max-age=86400" : "no-cache");
}
static void istemci(sok s) {
  bagli++; string b; char t[8192];
#ifdef _WIN32
  DWORD to = 90000;
#else
  timeval to{90, 0};
#endif
  setsockopt(s, SOL_SOCKET, SO_RCVTIMEO, (const char*)&to, sizeof to);
  for (bool ac = true; ac;) { size_t e; while (ac && (e = b.find("\r\n\r\n")) == string::npos) { int n = recv(s, t, sizeof t, 0); if (n <= 0 || b.size() > 32768) ac = false; else b.append(t, n); } if (!ac) break; string h = b.substr(0, e + 2); b.erase(0, e + 4); ac = istek(s, h); }
  closesocket(s); bagli--;
}
// ---- davet tuneli: cloudflared (hesapsiz), olmazsa ssh ile localhost.run
static bool tunelDene(const string& k, const string& son) {
  FILE* f = popen(k.c_str(), "r"); if (!f) return false; char l[2048]; bool ok = false;
  while (fgets(l, sizeof l, f)) { string s = l; size_t a = 0;
    while (!ok && (a = s.find("https://", a)) != string::npos) { size_t b = a + 8; while (b < s.size() && (isalnum((unsigned char)s[b]) || s[b] == '-' || s[b] == '.')) b++; string u = s.substr(a, b - a); a = b;
      if (u.size() > son.size() + 9 && u.compare(u.size() - son.size(), son.size(), son) == 0 && u.find("//api.") == string::npos && u.find("//admin.") == string::npos) { ok = true; { std::lock_guard<std::mutex> g(mu); tunel = u; tunelDurum = "hazir"; } printf("\n  Davet adresi hazir: %s\n  Oyundaki 'Davet et' dugmesi oda kodlu linki kopyalar.\n\n", u.c_str()); fflush(stdout); } } }
  pclose(f); if (ok) { std::lock_guard<std::mutex> g(mu); tunel = ""; tunelDurum = "koptu"; } return ok;
}
static void tunelKur() {
  string p = std::to_string(PORT);
  for (int i = 0; i < 100; i++) { bool ok = false;
#ifdef _WIN32
    fs::path c = KOK / "arac" / "cloudflared.exe"; std::error_code e; if (fs::exists(c, e)) ok = tunelDene("\"\"" + c.string() + "\" tunnel --no-autoupdate --url http://127.0.0.1:" + p + " 2>&1\"", ".trycloudflare.com");
#else
    ok = tunelDene("cloudflared tunnel --no-autoupdate --url http://127.0.0.1:" + p + " 2>&1", ".trycloudflare.com");
#endif
    if (!ok) ok = tunelDene("ssh -o StrictHostKeyChecking=accept-new -o ServerAliveInterval=30 -o ExitOnForwardFailure=yes -o BatchMode=yes -R 80:127.0.0.1:" + p + " nokey@localhost.run 2>&1", ".lhr.life");
    if (!ok) { std::lock_guard<std::mutex> g(mu); tunelDurum = "kurulamadi"; }
    std::this_thread::sleep_for(std::chrono::seconds(ok ? 3 : 20)); }
}
int main(int c, char** a) {
#ifdef _WIN32
  WSADATA w; WSAStartup(MAKEWORD(2, 2), &w); SetConsoleOutputCP(65001); char yol[MAX_PATH]; GetModuleFileNameA(nullptr, yol, MAX_PATH); KOK = fs::path(yol).parent_path();
#else
  signal(SIGPIPE, SIG_IGN); KOK = fs::absolute(a[0]).parent_path();
#endif
  bool tun = true, tar = true; for (int i = 1; i < c; i++) { string x = a[i]; if (x == "--tunelsiz") tun = false; else if (x == "--tarayicisiz") tar = false; else if (x == "--kok" && i + 1 < c) KOK = fs::absolute(a[++i]); else if (x == "--port" && i + 1 < c) PORT = atoi(a[++i]); }
  sok L = INVALID_SOCKET;
  for (int d = 0; d < 20; d++) { L = socket(AF_INET, SOCK_STREAM, 0); int bir = 1;
#ifdef _WIN32
    setsockopt(L, SOL_SOCKET, SO_EXCLUSIVEADDRUSE, (char*)&bir, sizeof bir);
#else
    setsockopt(L, SOL_SOCKET, SO_REUSEADDR, &bir, sizeof bir);
#endif
    sockaddr_in s{}; s.sin_family = AF_INET; s.sin_addr.s_addr = INADDR_ANY; s.sin_port = htons((unsigned short)PORT); if (bind(L, (sockaddr*)&s, sizeof s) == 0 && listen(L, 64) == 0) break; closesocket(L); L = INVALID_SOCKET; PORT++; }
  if (L == INVALID_SOCKET) { printf("Port acilamadi.\n"); return 1; }
  printf("\n  =========  Z A N G O C  =========\n\n  Oyun adresi: http://localhost:%d\n  Bu pencere acik kaldigi surece oyun calisir.\n", PORT); for (auto& x : yerelAdres()) printf("  Ayni agdakiler icin: http://%s:%d\n", x.c_str(), PORT); if (tun) printf("\n  Internet davet adresi hazirlaniyor...\n"); fflush(stdout);
  if (tun) std::thread(tunelKur).detach();
#ifdef _WIN32
  if (tar) { int r = system(("start \"\" http://localhost:" + std::to_string(PORT)).c_str()); (void)r; }
#else
  (void)tar;
#endif
  for (;;) { sockaddr_in p; slen n = sizeof p; sok s = accept(L, (sockaddr*)&p, &n); if (s == INVALID_SOCKET) continue; int bir = 1; setsockopt(s, IPPROTO_TCP, TCP_NODELAY, (char*)&bir, sizeof bir); if (bagli > 200) { closesocket(s); continue; } std::thread(istemci, s).detach(); }
}
