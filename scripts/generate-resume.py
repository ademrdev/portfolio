#!/usr/bin/env python3
"""Generate resume PDF+DOCX (EN+ID) from single-source copy below.

One-page, ATS-friendly (real selectable text, single column, standard
headings), print-friendly (white background), styled to match the site's
terminal-lab identity (ink + rust accent + mono micro-labels).

Claims mirror site; email/LinkedIn included, education omitted by Ade decision,
CTO team 10+ is only new number, no invented metrics.

Pure standard library: writes PDF 1.4 with built-in Helvetica/Courier, so
any machine can regenerate it. Text widths use PIL + Liberation Sans
(Arial-metric-compatible with Helvetica) when available, else an estimate.

Usage: python3 scripts/generate-resume.py
"""

from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGE_W, PAGE_H = 595.28, 841.89  # A4
MARGIN = 46
CONTENT_W = PAGE_W - 2 * MARGIN

INK = (0.04, 0.05, 0.06)
BODY = (0.16, 0.17, 0.19)
MUTED = (0.38, 0.40, 0.44)
RUST = (0.78, 0.35, 0.10)
RUST_DARK = (0.62, 0.26, 0.07)
PANEL = (0.965, 0.955, 0.945)
RULE = (0.85, 0.83, 0.80)
GREEN = (0.10, 0.55, 0.30)

# --- text measurement -------------------------------------------------------
try:
    from PIL import ImageFont

    _FONTS = {
        False: ImageFont.truetype(
            "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf", 1000
        ),
        True: ImageFont.truetype(
            "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf", 1000
        ),
    }

    def text_w(s, size, bold=False, mono=False):
        if mono:
            return len(s) * size * 0.6
        return _FONTS[bold].getlength(s) / 1000 * size

except Exception:  # pragma: no cover - fallback estimate

    def text_w(s, size, bold=False, mono=False):
        return len(s) * size * (0.6 if mono else 0.53 if bold else 0.50)


def wrap(s, size, width, bold=False):
    lines, cur = [], ""
    for word in s.split():
        trial = f"{cur} {word}".strip()
        if cur and text_w(trial, size, bold) > width:
            lines.append(cur)
            cur = word
        else:
            cur = trial
    if cur:
        lines.append(cur)
    return lines


def esc(s):
    return (
        s.replace("\\", "\\\\")
        .replace("(", "\\(")
        .replace(")", "\\)")
        .encode("latin-1", "replace")
        .decode("latin-1")
    )


class Pdf:
    def __init__(self, title, subject):
        self.ops = []
        self.links = []  # (x, y_top, w, h, url)
        self.title, self.subject = title, subject

    def rect(self, x, y_top, w, h, color):
        y = PAGE_H - y_top - h
        self.ops.append(
            f"{color[0]} {color[1]} {color[2]} rg {x:.1f} {y:.1f} {w:.1f} {h:.1f} re f"
        )

    def line(self, x, y_top, w, color=RULE, weight=0.7):
        y = PAGE_H - y_top
        self.ops.append(
            f"{color[0]} {color[1]} {color[2]} RG {weight} w "
            f"{x:.1f} {y:.1f} m {x + w:.1f} {y:.1f} l S"
        )

    def circle(self, cx, cy_top, r, color):
        cy = PAGE_H - cy_top
        k = 0.5523 * r
        self.ops.append(
            f"{color[0]} {color[1]} {color[2]} rg "
            f"{cx + r:.1f} {cy:.1f} m "
            f"{cx + r:.1f} {cy + k:.1f} {cx + k:.1f} {cy + r:.1f} {cx:.1f} {cy + r:.1f} c "
            f"{cx - k:.1f} {cy + r:.1f} {cx - r:.1f} {cy + k:.1f} {cx - r:.1f} {cy:.1f} c "
            f"{cx - r:.1f} {cy - k:.1f} {cx - k:.1f} {cy - r:.1f} {cx:.1f} {cy - r:.1f} c "
            f"{cx + k:.1f} {cy - r:.1f} {cx + r:.1f} {cy - k:.1f} {cx + r:.1f} {cy:.1f} c f"
        )

    def text(self, s, x, y_top, size=9.5, bold=False, color=BODY, mono=False, link=None):
        font = "F3" if mono else "F2" if bold else "F1"
        y = PAGE_H - y_top - size
        self.ops.append(
            f"BT /{font} {size} Tf {color[0]} {color[1]} {color[2]} rg "
            f"{x:.1f} {y:.1f} Td ({esc(s)}) Tj ET"
        )
        w = text_w(s, size, bold, mono)
        if link:
            self.links.append((x, y_top, w, size + 3, link))
        return w

    def para(self, s, x, y_top, width, size=9.5, leading=13.5, color=BODY):
        for ln in wrap(s, size, width):
            self.text(ln, x, y_top, size, color=color)
            y_top += leading
        return y_top

    def build(self):
        content = "\n".join(self.ops).encode("latin-1")
        annots = []
        objects = []

        def obj(body):
            objects.append(body if isinstance(body, bytes) else body.encode("latin-1"))
            return len(objects)

        # Reserve: 1 catalog, 2 pages, 3 page, 4 content, 5-7 fonts, 8 info
        annot_ids = []
        base = 9
        for i, (x, y_top, w, h, url) in enumerate(self.links):
            y2 = PAGE_H - y_top
            y1 = y2 - h
            annots.append(
                f"<< /Type /Annot /Subtype /Link /Rect [{x:.1f} {y1:.1f} "
                f"{x + w:.1f} {y2:.1f}] /Border [0 0 0] "
                f"/A << /S /URI /URI ({esc(url)}) >> >>"
            )
            annot_ids.append(base + i)
        annot_ref = (
            " /Annots [" + " ".join(f"{i} 0 R" for i in annot_ids) + "]"
            if annot_ids
            else ""
        )
        obj("<< /Type /Catalog /Pages 2 0 R >>")
        obj("<< /Type /Pages /Kids [3 0 R] /Count 1 >>")
        obj(
            f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {PAGE_W} {PAGE_H}] "
            f"/Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 7 0 R >> >> "
            f"/Contents 4 0 R{annot_ref} >>"
        )
        obj(b"<< /Length " + str(len(content)).encode() + b" >>\nstream\n" + content + b"\nendstream")
        obj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
        obj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>")
        obj("<< /Type /Font /Subtype /Type1 /BaseFont /Courier-Bold /Encoding /WinAnsiEncoding >>")
        obj(
            f"<< /Title ({esc(self.title)}) /Author (Ade Muhamad Ramdani) "
            f"/Subject ({esc(self.subject)}) /Creator (ademr.dev) >>"
        )
        for a in annots:
            obj(a)

        out = bytearray(b"%PDF-1.4\n")
        offsets = []
        for i, body in enumerate(objects, start=1):
            offsets.append(len(out))
            out += f"{i} 0 obj\n".encode() + body + b"\nendobj\n"
        xref = len(out)
        out += f"xref\n0 {len(objects) + 1}\n0000000000 65535 f \n".encode()
        for off in offsets:
            out += f"{off:010d} 00000 n \n".encode()
        out += (
            f"trailer\n<< /Size {len(objects) + 1} /Root 1 0 R /Info 8 0 R >>\n"
            f"startxref\n{xref}\n%%EOF\n"
        ).encode()
        return bytes(out)


# --- copy (mirrors src/lib/content/*.ts; no invented metrics) ---------------
EN = {
    "file": "resume.pdf",
    "title": "Ade Muhamad Ramdani - Software Engineer & IoT Specialist - Resume",
    "subject": "Resume: Rust, embedded systems, IoT, full-stack. 6+ years, 10+ projects.",
    "role": "SOFTWARE ENGINEER & IOT SPECIALIST",
    "location": "Kuningan, West Java, Indonesia",
    "availability": "Available for full-time roles and freelance projects",
    "summary_h": "SUMMARY",
    "summary": (
        "Software engineer and former CTO specializing in Rust, embedded systems, IoT, "
        "and full-stack development. 6+ years, 10+ projects shipped, led a 10+ engineer "
        "team building production systems from firmware to backend."
    ),
    "stats": [("6+", "YEARS OF EXPERIENCE"), ("10+", "PROJECTS SHIPPED"), ("Rust", "PRIMARY SYSTEMS LANGUAGE")],
    "exp_h": "EXPERIENCE",
    "experience": [
        ("Chief Technology Officer", "PT Sans Athan Group", "Jan 2025 - Apr 2026", [
            "Led a 10+ engineer team delivering production systems, by owning architecture, stack decisions, and release quality.",
            "Set technology direction across firmware-to-backend scope, by aligning product delivery with engineering standards.",
        ]),
        ("Rust Engineer", "", "Sep 2024 - Dec 2024", [
            "Built production Rust backend services, by implementing data integration with explicit, type-safe APIs.",
            "Improved operability of production services, by adding observability (tracing/metrics) without sacrificing performance.",
        ]),
        ("Freelance Software Engineer", "Various clients", "2020 - 2024", [
            "Shipped 10+ client projects concept-to-production, by owning full-stack, IoT/embedded, and internal-tooling delivery end to end.",
        ]),
    ],
    "proj_h": "SELECTED PROJECTS",
    "projects": [
        ("Relora", "Async Rust ORM for PostgreSQL & SQLite - type-safe API, explicit queries, predictable performance.", "github.com/ademrdev/relora", "https://github.com/ademrdev/relora"),
        ("Viswork / MyRTS", "B2G platforms for government institutions (confidential - details available on request).", "", None),
        ("otel-rs / dotling / flakeenv", "Open-source tooling: OpenTelemetry for Rust, declarative dotfiles, Nix-flake dev environments.", "", None),
    ],
    "skills_h": "SKILLS",
    "skills": [
        ("Systems & Embedded", "Rust, Embedded Linux, IoT, GPIO / I2C, Firmware"),
        ("Backend & Data", "PostgreSQL, SQLite, API design, Async systems, Docker"),
        ("Frontend", "SvelteKit, TypeScript, Tailwind CSS, WebRTC"),
        ("Platform & Tools", "Nix / NixOS, Linux, CI/CD, OpenTelemetry, Git"),
    ],
    "footer": "ademr.dev | github.com/ademrdev | linkedin.com/in/ademrdev",
}

ID = {
    "file": "resume-id.pdf",
    "title": "Ade Muhamad Ramdani - Software Engineer & Spesialis IoT - Resume",
    "subject": "Resume: Rust, embedded systems, IoT, full-stack. 6+ tahun, 10+ proyek.",
    "role": "SOFTWARE ENGINEER & SPESIALIS IOT",
    "location": "Kuningan, Jawa Barat, Indonesia",
    "availability": "Terbuka untuk peluang full-time dan proyek freelance",
    "summary_h": "RINGKASAN",
    "summary": (
        "Software engineer dan mantan CTO, spesialisasi Rust, embedded systems, IoT, dan "
        "full-stack. 6+ tahun, 10+ proyek terkirim, memimpin tim 10+ engineer membangun "
        "sistem production dari firmware hingga backend."
    ),
    "stats": [("6+", "TAHUN PENGALAMAN"), ("10+", "PROYEK TERKIRIM"), ("Rust", "BAHASA UTAMA SISTEM")],
    "exp_h": "PENGALAMAN",
    "experience": [
        ("Chief Technology Officer", "PT Sans Athan Group", "Jan 2025 - Apr 2026", [
            "Memimpin tim 10+ engineer mengirim sistem production, dengan memegang arsitektur, keputusan stack, dan kualitas rilis.",
            "Menetapkan arah teknologi cakupan firmware-hingga-backend, dengan menyelaraskan pengiriman produk dan standar engineering.",
        ]),
        ("Rust Engineer", "", "Sep 2024 - Des 2024", [
            "Membangun layanan backend Rust production, dengan integrasi data dan API type-safe yang eksplisit.",
            "Meningkatkan operabilitas layanan production, dengan observability (tracing/metrics) tanpa mengorbankan performa.",
        ]),
        ("Freelance Software Engineer", "Klien beragam", "2020 - 2024", [
            "Mengirim 10+ proyek klien konsep-hingga-production, dengan memegang pengiriman full-stack, IoT/embedded, dan tooling internal end-to-end.",
        ]),
    ],
    "proj_h": "PROYEK PILIHAN",
    "projects": [
        ("Relora", "ORM asinkron Rust untuk PostgreSQL & SQLite - API type-safe, query eksplisit, performa terprediksi.", "github.com/ademrdev/relora", "https://github.com/ademrdev/relora"),
        ("Viswork / MyRTS", "Platform B2G untuk instansi pemerintah (rahasia - detail tersedia atas permintaan).", "", None),
        ("otel-rs / dotling / flakeenv", "Tooling open source: OpenTelemetry untuk Rust, dotfiles deklaratif, lingkungan dev Nix flakes.", "", None),
    ],
    "skills_h": "KEAHLIAN",
    "skills": [
        ("Sistem & Embedded", "Rust, Embedded Linux, IoT, GPIO / I2C, Firmware"),
        ("Backend & Data", "PostgreSQL, SQLite, API design, Async systems, Docker"),
        ("Frontend", "SvelteKit, TypeScript, Tailwind CSS, WebRTC"),
        ("Platform & Tools", "Nix / NixOS, Linux, CI/CD, OpenTelemetry, Git"),
    ],
    "footer": "ademr.dev | github.com/ademrdev | linkedin.com/in/ademrdev",
}


def section(pdf, label, y):
    pdf.text(label, MARGIN, y, 8.5, bold=True, color=RUST_DARK, mono=True)
    w = text_w(label, 8.5, mono=True)
    pdf.line(MARGIN + w + 10, y + 5, CONTENT_W - w - 10)
    return y + 16


def render(c):
    pdf = Pdf(c["title"], c["subject"])
    x = MARGIN
    # Header: rust accent bar + name block
    pdf.rect(0, 0, 7, PAGE_H, RUST)
    y = 48
    pdf.text("~/", x, y, 10, bold=True, color=RUST, mono=True)
    pdf.text("ademr.dev", x + text_w("~/", 10, mono=True), y, 10, bold=True, color=INK, mono=True)
    y += 26
    pdf.text("Ade Muhamad Ramdani", x, y, 29, bold=True, color=INK)
    dot_x = x + text_w("Ade Muhamad Ramdani", 29, bold=True) + 2
    pdf.text(".", dot_x, y, 29, bold=True, color=RUST)
    y += 38
    pdf.text(c["role"], x, y, 10, bold=True, color=RUST_DARK, mono=True)
    y += 22
    # Contact line (links, no email/phone)
    cx = x
    cx += pdf.text("ademr.dev", cx, y, 9.5, bold=True, color=INK, link="https://ademr.dev") + 8
    pdf.text("|", cx, y, 9.5, color=MUTED)
    cx += 12
    cx += pdf.text("github.com/ademrdev", cx, y, 9.5, color=BODY, link="https://github.com/ademrdev") + 8
    pdf.text("|", cx, y, 9.5, color=MUTED)
    cx += 12
    pdf.text("linkedin.com/in/ademrdev", cx, y, 9.5, color=BODY, link="https://www.linkedin.com/in/ademrdev")
    y += 18
    pdf.text("ademr.dev@gmail.com", x, y, 9.5, bold=True, color=INK, link="mailto:ademr.dev@gmail.com")
    pdf.text("|", x + 128, y, 9.5, color=MUTED)
    pdf.text(c["location"], x + 140, y, 9.5, color=BODY)
    y += 20
    pdf.circle(x + 4, y + 5, 3.2, GREEN)
    pdf.text(c["availability"], x + 13, y, 9.5, color=BODY)
    y += 24

    y = section(pdf, c["summary_h"], y)
    y = pdf.para(c["summary"], x, y, CONTENT_W, size=10.5, leading=14.5)
    y += 14

    # Stat strip
    box_w = (CONTENT_W - 16) / 3
    pdf.rect(x, y, CONTENT_W, 58, PANEL)
    for i, (value, label) in enumerate(c["stats"]):
        bx = x + i * (box_w + 8) + 14
        pdf.text(value, bx, y + 9, 19, bold=True, color=INK)
        pdf.text(label, bx, y + 38, 7, bold=True, color=MUTED, mono=True)
        if i:
            pdf.rect(x + i * (box_w + 8) - 4, y + 9, 0.7, 34, RULE)
    y += 58 + 16

    y = section(pdf, c["exp_h"], y)
    for role, org, period, bullets in c["experience"]:
        head = role + (f" - {org}" if org else "")
        pdf.text(head, x, y, 11, bold=True, color=INK)
        pw = text_w(period, 8.5, mono=True)
        pdf.text(period, x + CONTENT_W - pw, y + 1.5, 8.5, bold=True, color=MUTED, mono=True)
        y += 18
        for b in bullets:
            pdf.text("-", x + 2, y, 9.5, bold=True, color=RUST)
            y = pdf.para(b, x + 14, y, CONTENT_W - 14, size=10, leading=14)
        y += 8

    y = section(pdf, c["proj_h"], y)
    for name, desc, link_label, url in c["projects"]:
        pdf.text(name, x, y, 10.5, bold=True, color=INK)
        if link_label:
            lw = text_w(link_label, 8.5, mono=True)
            pdf.text(link_label, x + CONTENT_W - lw, y + 1, 8.5, color=RUST_DARK, mono=True, link=url)
        y += 17
        y = pdf.para(desc, x, y, CONTENT_W, size=10, leading=14, color=BODY)
        y += 7

    y = section(pdf, c["skills_h"], y)
    for title, items in c["skills"]:
        pdf.text(title, x, y, 9.5, bold=True, color=INK)
        pdf.text(items, x + 132, y, 9.5, color=BODY)
        y += 19

    y += 8
    pdf.line(x, y, CONTENT_W)
    y += 10
    pdf.text(c["footer"], x, y, 9, color=MUTED)
    assert y < PAGE_H - 36, f"content overflows one page: y={y:.0f}"
    return pdf.build()


# --- DOCX twin (stdlib zip + WordprocessingML, single column) ---------------
def _x(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

def _para(text, size=20, bold=False, color="292C30", after=80, caps=False):
    b = "<w:b/>" if bold else ""
    c = "<w:caps/>" if caps else ""
    return (f'<w:p><w:pPr><w:spacing w:after="{after}"/></w:pPr><w:r><w:rPr>{b}{c}'
            f'<w:sz w:val="{size}"/><w:color w:val="{color}"/></w:rPr>'
            f'<w:t xml:space="preserve">{_x(text)}</w:t></w:r></w:p>')

def render_docx(c):
    import zipfile
    from io import BytesIO
    body = [_para("Ade Muhamad Ramdani", 44, True, "0A0D0F", 40),
            _para(c["role"], 20, True, "9E420F", 60, caps=True),
            _para("ademr.dev@gmail.com | ademr.dev | github.com/ademrdev | "
                  "linkedin.com/in/ademrdev | " + c["location"], 19, after=40),
            _para(c["availability"], 19, after=160),
            _para(c["summary_h"], 17, True, "9E420F", 60, caps=True),
            _para(c["summary"], 21, after=80),
            _para(" | ".join(f"{v} {l.title()}" for v, l in c["stats"]), 19, True, after=160),
            _para(c["exp_h"], 17, True, "9E420F", 60, caps=True)]
    for role, org, period, bullets in c["experience"]:
        body.append(_para(role + (f" - {org}" if org else "") + f" ({period})", 22, True, "0A0D0F", 40))
        body += [_para("- " + b, 20, after=40) for b in bullets]
    body.append(_para(c["proj_h"], 17, True, "9E420F", 60, caps=True))
    for name, desc, link_label, _url in c["projects"]:
        body.append(_para(name + (f" ({link_label})" if link_label else ""), 21, True, "0A0D0F", 20))
        body.append(_para(desc, 20, after=80))
    body.append(_para(c["skills_h"], 17, True, "9E420F", 60, caps=True))
    body += [_para(f"{t}: {i}", 20, after=40) for t, i in c["skills"]]
    sect = ('<w:sectPr><w:pgSz w:w="11906" w:h="16838"/>'
            '<w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720"/></w:sectPr>')
    doc = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
           '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
           f'<w:body>{"".join(body)}{sect}</w:body></w:document>')
    types = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
             '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
             '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
             '<Default Extension="xml" ContentType="application/xml"/>'
             '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>')
    rels = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
            '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
            '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')
    buf = BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("[Content_Types].xml", types)
        z.writestr("_rels/.rels", rels)
        z.writestr("word/document.xml", doc)
    return buf.getvalue()


if __name__ == "__main__":
    for copy in (EN, ID):
        out = ROOT / "static" / copy["file"]
        out.write_bytes(render(copy))
        print(f"wrote {out} ({out.stat().st_size} bytes)")
        docx_out = out.with_suffix(".docx")
        docx_out.write_bytes(render_docx(copy))
        print(f"wrote {docx_out} ({docx_out.stat().st_size} bytes)")
