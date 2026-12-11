"""Write total citations and h-index from Google Scholar to scholar.json."""
import json

from scholarly import scholarly

author = scholarly.search_author_id("ape5ZyUAAAAJ")
scholarly.fill(author, sections=["basics", "indices"])
with open("scholar.json", "w") as f:
    json.dump({"citedby": author["citedby"], "hindex": author["hindex"]}, f)
