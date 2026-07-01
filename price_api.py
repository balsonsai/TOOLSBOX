#!/usr/bin/env python3
"""
BALSONS India Price API – Full Feature
Scrapes Amazon.in, Flipkart, Moglix
Returns: Price + Direct Product URL (Buy Now)
"""

import urllib.parse
import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from playwright.sync_api import sync_playwright

app = Flask(__name__)
CORS(app)

# ------------------------------------------------------------------
# 1. SEARCH URL GENERATORS (fallback)
# ------------------------------------------------------------------
def get_search_url(source, query):
    encoded = urllib.parse.quote_plus(query)
    base = {
        "moglix": f"https://www.moglix.com/catalogsearch/result/?q={encoded}",
        "industrybuying": f"https://www.industrybuying.com/search?q={encoded}",
        "lntsufin": f"https://www.lntsufin.com/search?q={encoded}",
        "amazonin": f"https://www.amazon.in/s?k={encoded}",
        "flipkart": f"https://www.flipkart.com/search?q={encoded}",
    }
    return base.get(source, "#")

# ------------------------------------------------------------------
# 2. SCRAPERS
# ------------------------------------------------------------------
def scrape_amazon_in(query):
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page()
            page.set_default_timeout(15000)
            page.goto(f"https://www.amazon.in/s?k={query}")
            page.wait_for_selector(".s-main-slot", timeout=10000)

            item = page.query_selector(".s-main-slot .s-result-item")
            if not item:
                return {"title": "N/A", "price": "N/A", "url": get_search_url("amazonin", query)}

            title_elem = item.query_selector("h2 a span")
            price_elem = item.query_selector(".a-price-whole")
            link_elem = item.query_selector("h2 a")

            title = title_elem.inner_text().strip() if title_elem else "N/A"
            price = f"₹{price_elem.inner_text().strip()}" if price_elem else "N/A"
            url = "https://www.amazon.in" + link_elem.get_attribute("href") if link_elem else get_search_url("amazonin", query)

            browser.close()
            return {"title": title, "price": price, "url": url}
    except Exception as e:
        return {"title": "Error", "price": f"Error: {str(e)[:30]}", "url": get_search_url("amazonin", query)}

def scrape_flipkart(query):
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page()
            page.set_default_timeout(15000)
            page.goto(f"https://www.flipkart.com/search?q={query}")
            page.wait_for_selector("._1YokD2", timeout=10000)

            item = page.query_selector("._1AtVbE")
            if not item:
                return {"title": "N/A", "price": "N/A", "url": get_search_url("flipkart", query)}

            title_elem = item.query_selector("._4rR01T")
            price_elem = item.query_selector("._30jeq3")
            link_elem = item.query_selector("a._1fQZEK")

            title = title_elem.inner_text().strip() if title_elem else "N/A"
            price = price_elem.inner_text().strip() if price_elem else "N/A"
            url = "https://www.flipkart.com" + link_elem.get_attribute("href") if link_elem else get_search_url("flipkart", query)

            browser.close()
            return {"title": title, "price": price, "url": url}
    except Exception as e:
        return {"title": "Error", "price": f"Error: {str(e)[:30]}", "url": get_search_url("flipkart", query)}

def scrape_moglix(query):
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page()
            page.set_default_timeout(15000)
            page.goto(f"https://www.moglix.com/catalogsearch/result/?q={query}")
            page.wait_for_selector(".product-item", timeout=10000)

            item = page.query_selector(".product-item")
            if not item:
                return {"title": "N/A", "price": "N/A", "url": get_search_url("moglix", query)}

            title_elem = item.query_selector(".product-item-link")
            price_elem = item.query_selector(".price")
            link_elem = item.query_selector("a.product-item-link")

            title = title_elem.inner_text().strip() if title_elem else "N/A"
            price = price_elem.inner_text().strip() if price_elem else "N/A"
            url = link_elem.get_attribute("href") if link_elem else get_search_url("moglix", query)
            if url and not url.startswith("http"):
                url = "https://www.moglix.com" + url

            browser.close()
            return {"title": title, "price": price, "url": url}
    except Exception as e:
        return {"title": "Error", "price": f"Error: {str(e)[:30]}", "url": get_search_url("moglix", query)}

# ------------------------------------------------------------------
# 3. API ENDPOINTS
# ------------------------------------------------------------------
@app.route('/api/price', methods=['GET'])
def get_price():
    query = request.args.get('query', '').strip()
    source = request.args.get('source', 'amazonin').lower()

    if not query:
        return jsonify({"error": "Missing 'query' parameter"}), 400

    query = query.replace("----", "").replace("nan", "").strip()
    if not query:
        return jsonify({"error": "Empty query"}), 400

    if source == "amazonin":
        result = scrape_amazon_in(query)
    elif source == "flipkart":
        result = scrape_flipkart(query)
    elif source == "moglix":
        result = scrape_moglix(query)
    else:
        return jsonify({
            "source": source,
            "query": query,
            "title": "Search on " + source,
            "price": "Click to search",
            "url": get_search_url(source, query)
        })

    return jsonify({
        "source": source,
        "query": query,
        "title": result.get("title", "N/A"),
        "price": result.get("price", "N/A"),
        "url": result.get("url", "#")
    })

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({
        "status": "ok",
        "message": "BALSONS India Price API is running.",
        "version": "3.0.0"
    })

@app.route('/api/suppliers', methods=['GET'])
def get_suppliers():
    return jsonify({
        "suppliers": [
            {"key": "moglix", "name": "Moglix", "icon": "fas fa-store"},
            {"key": "industrybuying", "name": "Industrybuying", "icon": "fas fa-industry"},
            {"key": "lntsufin", "name": "L&T-SuFin", "icon": "fas fa-building"},
            {"key": "amazonin", "name": "Amazon.in", "icon": "fab fa-amazon"},
            {"key": "flipkart", "name": "Flipkart", "icon": "fas fa-shopping-cart"}
        ]
    })

# ------------------------------------------------------------------
# 4. RUN
# ------------------------------------------------------------------
if __name__ == "__main__":
    print("🏢 BALSONS India Price API – Full Feature")
    print("   🔹 Scrapes: Amazon.in, Flipkart, Moglix")
    print("   🔹 Returns: Price + Direct Product URL (Buy Now)")
    print("   🔹 Version: 3.0.0")
    
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=False)