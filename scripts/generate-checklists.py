#!/usr/bin/env python3
"""Generate the downloadable per-country document-checklist PDFs in public/checklists/.

Content comes ONLY from the site's own published guide data
(content/guides/<locale>.json): each PDF carries the guide's title, intro,
section headings and checklist bullets, plus its disclaimer — nothing is
added or rewritten. Run from the repo root:

    PYTHONPATH=~/.cache/pylibs python3 scripts/generate-checklists.py

Requires: reportlab, arabic-reshaper, python-bidi (pip --target install).
"""
import json
import os
import sys
from xml.sax.saxutils import escape

sys.path.insert(0, os.path.expanduser("~/.cache/pylibs"))

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, Frame, PageTemplate,
                                Paragraph, Spacer)
from reportlab.lib.styles import ParagraphStyle

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NAVY = HexColor("#10283e")
GOLD = HexColor("#c9a45c")
SLATE = HexColor("#44586a")
LIGHT = HexColor("#eff5f7")

pdfmetrics.registerFont(TTFont("DVS", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"))
pdfmetrics.registerFont(TTFont("DVS-B", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"))
pdfmetrics.registerFont(TTFont("NAR", "/usr/share/fonts/truetype/noto/NotoSansArabic-Regular.ttf"))
pdfmetrics.registerFont(TTFont("NAR-B", "/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf"))

COUNTRIES = {
    "algeria": "documents-algerian-patients",
    "libya": "documents-libyan-patients",
    "morocco": "documents-moroccan-patients",
    "tunisia": "documents-tunisian-patients",
}
def load_guide_slugs():
    """Parse the slug registry out of content/guides.ts — never duplicate it by hand."""
    import re
    src = open(os.path.join(REPO, "content", "guides.ts"), encoding="utf-8").read()
    slugs = {}
    for m in re.finditer(r'id: "([a-z0-9-]+)",\s*slugs: \{([^}]*)\}', src):
        per_locale = dict(re.findall(r'(\w+): "([^"]+)"', m.group(2)))
        slugs[m.group(1)] = per_locale
    return slugs


GUIDE_SLUGS = load_guide_slugs()
LOCALES = ["en", "fr", "tr", "ru", "ar"]


def shape(text, rtl):
    if not rtl:
        return escape(text)
    import arabic_reshaper
    from bidi.algorithm import get_display
    return escape(get_display(arabic_reshaper.reshape(text)))


def build(country, guide_id, locale, content):
    rtl = locale == "ar"
    reg, bold = ("NAR", "NAR-B") if rtl else ("DVS", "DVS-B")
    align = 2 if rtl else 0  # TA_RIGHT / TA_LEFT
    styles = {
        "brand": ParagraphStyle("brand", fontName="DVS-B", fontSize=13, textColor=NAVY, alignment=0),
        "title": ParagraphStyle("title", fontName=bold, fontSize=17, leading=24, textColor=NAVY, alignment=align, spaceAfter=6),
        "intro": ParagraphStyle("intro", fontName=reg, fontSize=10.5, leading=16, textColor=SLATE, alignment=align, spaceAfter=10),
        "h2": ParagraphStyle("h2", fontName=bold, fontSize=12.5, leading=17, textColor=NAVY, alignment=align, spaceBefore=12, spaceAfter=5),
        "bullet": ParagraphStyle("bullet", fontName=reg, fontSize=10.5, leading=16, textColor=HexColor("#22303c"), alignment=align, leftIndent=0 if rtl else 14, rightIndent=14 if rtl else 0, spaceAfter=4),
        "small": ParagraphStyle("small", fontName=reg, fontSize=8.5, leading=12.5, textColor=SLATE, alignment=align, spaceBefore=14),
    }
    slug = GUIDE_SLUGS[guide_id][locale]
    url = f"https://www.healixistanbul.com.tr/{locale}/guides/{slug}"

    def footer(canvas, doc):
        canvas.saveState()
        canvas.setStrokeColor(GOLD)
        canvas.setLineWidth(1.2)
        canvas.line(18 * mm, 16 * mm, A4[0] - 18 * mm, 16 * mm)
        canvas.setFont("DVS", 8)
        canvas.setFillColor(SLATE)
        canvas.drawString(18 * mm, 11 * mm, "HEALIX MEDICAL — www.healixistanbul.com.tr")
        canvas.drawRightString(A4[0] - 18 * mm, 11 * mm, url.replace("https://www.healixistanbul.com.tr", ""))
        canvas.restoreState()

    out = os.path.join(REPO, "public", "checklists", f"{country}-{locale}.pdf")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    doc = BaseDocTemplate(out, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=22 * mm,
                          title=content["name"], author="HEALIX MEDICAL")
    frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id="main")
    doc.addPageTemplates([PageTemplate(id="page", frames=[frame], onPage=footer)])

    story = [Paragraph("HEALIX MEDICAL", styles["brand"]), Spacer(1, 3 * mm),
             Paragraph(shape(content["name"], rtl), styles["title"]),
             Paragraph(shape(content["intro"], rtl), styles["intro"])]
    for section in content["sections"]:
        story.append(Paragraph(shape(section["heading"], rtl), styles["h2"]))
        for bullet in section.get("bullets", []):
            box = '<font name="DVS">☐</font>  '
            story.append(Paragraph(box + shape(bullet, rtl) if not rtl else shape(bullet, rtl) + box, styles["bullet"]))
    story.append(Paragraph(shape(content["disclaimer"], rtl), styles["small"]))
    story.append(Paragraph(shape(f"{url} — {content['updated']}", rtl), styles["small"]))
    doc.build(story)
    return out


def main():
    made = []
    for locale in LOCALES:
        guides = json.load(open(os.path.join(REPO, "content", "guides", f"{locale}.json"), encoding="utf-8"))
        for country, guide_id in COUNTRIES.items():
            made.append(build(country, guide_id, locale, guides[guide_id]))
    print(f"generated {len(made)} PDFs")
    for path in made:
        print(" ", os.path.relpath(path, REPO), os.path.getsize(path), "bytes")


if __name__ == "__main__":
    main()
