import pymupdf
doc = pymupdf.open("public/trizyalCV.pdf")
for i, page in enumerate(doc, 1):
    page.get_pixmap(dpi=200).save(f"public/resume-{i}.png")