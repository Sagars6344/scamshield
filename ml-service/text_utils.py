import re

URL_RE = re.compile(r"https?://\S+|www\.\S+")
TAG_RE = re.compile(r"<[^>]+>")
SPACE_RE = re.compile(r"\s+")


def clean_text(text: str) -> str:
    """Lowercase, strip HTML and links, keep letters/digits and a few signal symbols."""
    text = str(text or "")
    text = TAG_RE.sub(" ", text)
    text = URL_RE.sub(" urltoken ", text)
    text = text.lower()
    text = re.sub(r"[^a-z0-9@₹$ ]+", " ", text)
    return SPACE_RE.sub(" ", text).strip()
