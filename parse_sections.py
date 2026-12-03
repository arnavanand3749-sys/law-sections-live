import os
import json
from bs4 import BeautifulSoup
import re

files_map = {
    "section 302.html": {"slug": "ipc-302", "act": "IPC"},
    "section 307.html": {"slug": "ipc-307", "act": "IPC"},
    "section 376.html": {"slug": "ipc-376", "act": "IPC"},
    "section 304b.html": {"slug": "ipc-304b", "act": "IPC"},
    "section 420.html": {"slug": "ipc-420", "act": "IPC"},
    "section 379.html": {"slug": "ipc-379", "act": "IPC"},
    "CRPC 125.html": {"slug": "crpc-125", "act": "CrPC"}
}

sections = []

for filename, meta in files_map.items():
    if not os.path.exists(filename):
        continue
    with open(filename, 'r', encoding='utf-8') as f:
        soup = BeautifulSoup(f.read(), 'html.parser')
        
        section_data = {
            "slug": meta["slug"],
            "act": meta["act"],
            "link": filename,
            "title": "",
            "section": "",
            "subtitle": "",
            "plainEnglish": "",
            "statutoryText": "",
            "officialSourceUrl": "",
            "keyFacts": [],
            "examples": [],
            "landmarks": [],
            "faqs": []
        }
        
        header = soup.select_one('.page-header h1')
        if header:
            section_data["section"] = header.text.replace("IPC", "").replace("CrPC", "").strip()
            
        subtitle = soup.select_one('.page-header p.subtitle')
        if subtitle:
            section_data["subtitle"] = subtitle.text.strip()
            section_data["title"] = subtitle.text.strip()
            
        quote = soup.select_one('.statute-quote')
        if quote:
            # remove citation link text
            cit = quote.select_one('.citation')
            cit_url = ""
            if cit:
                if cit.name == 'a':
                    cit_url = cit.get('href', '')
                else:
                    a_tag = cit.find('a')
                    if a_tag:
                        cit_url = a_tag.get('href', '')
                cit.decompose()
            section_data["statutoryText"] = quote.text.strip()
            section_data["officialSourceUrl"] = cit_url
            
        plain = soup.select_one('.plain-english')
        if plain:
            for strong in plain.find_all('strong'):
                strong.decompose()
            section_data["plainEnglish"] = plain.text.strip()
            
        # Facts
        fact_rows = soup.select('.fact-grid .fact-item')
        if fact_rows:
            for row in fact_rows:
                lbl = row.select_one('.fact-label')
                val = row.select_one('.fact-value')
                if lbl and val:
                    section_data["keyFacts"].append({
                        "label": lbl.text.strip(),
                        "value": val.text.strip()
                    })
                    
        # Punishment Grid
        punish_grid = soup.select('.punishment-grid .punishment-card')
        if punish_grid:
            section_data["punishment"] = {"grid": []}
            for card in punish_grid:
                icon = card.select_one('i')
                icon_cls = " ".join(icon.get('class')) if icon else ""
                h4 = card.select_one('h4')
                p = card.select_one('p')
                section_data["punishment"]["grid"].append({
                    "label": h4.text.strip() if h4 else "",
                    "description": p.text.strip() if p else "",
                    "icon": icon_cls
                })
                
        # Comparison
        comp_table = soup.select_one('.comparison-table')
        if comp_table:
            comp = {"title": "", "headers": [], "rows": []}
            th = comp_table.select('th')
            comp["headers"] = [t.text.strip() for t in th]
            tr = comp_table.select('tbody tr')
            for row in tr:
                tds = row.select('td')
                comp["rows"].append([td.text.strip() for td in tds])
            section_data["comparison"] = comp

        # Examples
        ex_cards = soup.select('.example-card')
        for ex in ex_cards:
            h4 = ex.select_one('h4')
            p = ex.select_one('p')
            section_data["examples"].append({
                "title": h4.text.strip() if h4 else "",
                "description": p.text.strip() if p else ""
            })
            
        # Landmarks
        land_cards = soup.select('.landmark-card')
        for lc in land_cards:
            h4 = lc.select_one('h4')
            p = lc.select_one('p')
            section_data["landmarks"].append({
                "name": h4.text.strip() if h4 else "",
                "doctrine": p.text.strip() if p else ""
            })
            
        # FAQs
        faq_items = soup.select('.faq-item')
        for item in faq_items:
            q = item.select_one('.faq-q')
            a = item.select_one('.faq-a')
            section_data["faqs"].append({
                "question": q.text.strip() if q else "",
                "answer": a.text.strip() if a else ""
            })
            
        sections.append(section_data)

js_content = "export const sections = " + json.dumps(sections, indent=2) + ";\n"
with open('client/src/data/sections.js', 'w', encoding='utf-8') as f:
    f.write(js_content)
    
print("sections.js generated!")
