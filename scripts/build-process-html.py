#!/usr/bin/env python3
"""Generate process section HTML from cached Weebly pages."""
import html as hm
import re
import sys

IMG_MAP = {
    "img-1412_5.jpg": "process-img-1412_5.jpg",
    "8258197.jpg": "process-8258197.jpg",
    "8849520.jpg": "process-8849520.jpg",
    "2499544.jpg": "process-2499544.jpg",
    "8507418.jpg": "process-8507418.jpg",
    "128845.jpg": "process-128845.jpg",
    "5774554.jpg": "process-5774554.jpg",
    "1433860.jpg": "process-1433860.jpg",
    "1301423553.jpg": "process-1301423553.jpg",
    "img-1412_4.jpg": "process-img-1412_4.jpg",
    "image_1_orig.jpg": "process-image_1_orig.jpg",
    "image_2.jpg": "process-image_2.jpg",
    "7174749.jpg": "process-7174749.jpg",
    "fullsizeoutput-14a.jpeg": "process-fullsizeoutput-14a.jpeg",
    "fullsizeoutput-14b.jpeg": "process-fullsizeoutput-14b.jpeg",
}


def clean(s):
    s = re.sub(r"<br\s*/?>", "\n", s)
    s = re.sub(r"<[^>]+>", "", s)
    for a, b in [
        ("&nbsp;", " "),
        ("&rsquo;", "'"),
        ("&lsquo;", "'"),
        ("&ldquo;", '"'),
        ("&rdquo;", '"'),
        ("&hellip;", "..."),
        ("&#8203;", ""),
        ("&amp;", "&"),
        ("â€œ", '"'),
        ("â€\x9d", '"'),
        ("â€™", "'"),
        ("â€\x99", "'"),
        ("wonâ€™t", "won't"),
        ("â€œroughâ€\x9d", '"rough"'),
    ]:
        s = s.replace(a, b)
    try:
        s = s.encode("latin-1").decode("utf-8")
    except (UnicodeDecodeError, UnicodeEncodeError):
        pass
    s = hm.unescape(re.sub(r"\n{3,}", "\n\n", s).strip())
    s = s.replace("â€œroughâ€\x9d", '"rough"').replace("wonâ€™t", "won't")
    return s


def parse(path):
    raw = open(path).read()
    m = re.search(r'id="wsite-content"(.*)', raw, re.S)
    chunk = m.group(1)
    parts = re.split(r"(<img[^>]+>)", chunk)
    seq = []
    for p in parts:
        if p.strip().startswith("<img"):
            src = re.search(r'src="([^"]+)"', p)
            if src and "uploads" in src.group(1):
                name = src.group(1).split("/")[-1].split("?")[0]
                seq.append(("img", name))
        else:
            for para in re.findall(r'<div class="paragraph"[^>]*>(.*?)</div>', p, re.S):
                t = clean(para)
                if len(t) > 15:
                    seq.append(("text", t))
    return seq


def text_to_html(t):
    blocks = re.split(r"\n\s*\n", t)
    out = []
    for block in blocks:
        lines = [ln.strip() for ln in block.split("\n") if ln.strip()]
        if not lines:
            continue
        if all(ln.startswith("- ") for ln in lines):
            out.append("<ul>")
            for ln in lines:
                out.append(f"<li>{hm.escape(ln[2:])}</li>")
            out.append("</ul>")
        else:
            joined = " ".join(lines)
            out.append(f"<p>{hm.escape(joined)}</p>")
    return "\n".join(out)


def render_section(title, seq, intro=None):
    html = ['      <div class="process-section">']
    html.append(f"        <h3>{title}</h3>")
    if intro:
        html.append(f'        <p class="process-intro">{hm.escape(intro)}</p>')

    i = 0
    img_side_left = True
    while i < len(seq):
        if seq[i][0] == "img":
            imgs = []
            while i < len(seq) and seq[i][0] == "img":
                imgs.append(seq[i][1])
                i += 1
            texts = []
            while i < len(seq) and seq[i][0] == "text":
                texts.append(seq[i][1])
                i += 1
            cls = "process-row img-left" if img_side_left else "process-row img-right"
            img_side_left = not img_side_left
            imgs_html = "".join(
                f'<img src="images/{IMG_MAP.get(n, n)}" alt="" loading="lazy">' for n in imgs
            )
            if texts:
                text_html = text_to_html("\n\n".join(texts))
                if "img-left" in cls:
                    html.append(
                        f'        <div class="{cls}"><div class="process-imgs">{imgs_html}</div>'
                        f'<div class="process-text">{text_html}</div></div>'
                    )
                else:
                    html.append(
                        f'        <div class="{cls}"><div class="process-text">{text_html}</div>'
                        f'<div class="process-imgs">{imgs_html}</div></div>'
                    )
            else:
                html.append(f'        <div class="process-row"><div class="process-imgs">{imgs_html}</div></div>')
        elif seq[i][0] == "text":
            texts = []
            while i < len(seq) and seq[i][0] == "text":
                texts.append(seq[i][1])
                i += 1
            html.append(f'        <div class="process-text">{text_to_html(chr(10).join(texts))}</div>')
        else:
            i += 1

    html.append("      </div>")
    return "\n".join(html)


def main():
    fleece = parse(sys.argv[1])
    needle = parse(sys.argv[2])
    intro = (
        "From sheep to useable wool, it takes a bit of work, "
        "starting off with 'scouring' (process of cleaning the wool):"
    )
    print('    <div class="process-block" id="the-process">')
    print("      <h2>The process</h2>")
    print(render_section("From fleece to art", fleece, intro))
    print(render_section("Needle felting", needle))
    print("    </div>")


if __name__ == "__main__":
    main()
