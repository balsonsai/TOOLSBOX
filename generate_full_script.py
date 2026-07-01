import pandas as pd
import json
import re
from pathlib import Path

EXCEL_FILE = "master main list of tools by jupiter.xlsx"

def clean_value(val):
    if pd.isna(val):
        return ""
    return str(val).strip()

def build_tool_list(sheet_name):
    df = pd.read_excel(EXCEL_FILE, sheet_name=sheet_name, header=0)
    tools = []
    for _, row in df.iterrows():
        sr = row.get("Sr. No")
        if pd.isna(sr):
            continue
        try:
            sr = int(float(sr))
        except:
            sr = str(sr)
        category = clean_value(row.get("Category"))
        name = clean_value(row.get("Tool Name"))
        specs = clean_value(row.get("Detailed Specifications"))
        unit = clean_value(row.get("Unit"))
        qty = clean_value(row.get("Quantity"))
        if not specs:
            specs = "---"
        tools.append({
            "sr": sr,
            "category": category,
            "name": name,
            "specs": specs,
            "unit": unit,
            "qty": qty
        })
    return tools

# Load all tools
all_tools = []
sheets = ["Categorized Mechanical Tools", "Categorized Electrical Tools"]
for sheet in sheets:
    try:
        tools = build_tool_list(sheet)
        all_tools.extend(tools)
        print(f"✅ Loaded {len(tools)} tools from '{sheet}'")
    except Exception as e:
        print(f"❌ Error reading '{sheet}': {e}")

all_tools.sort(key=lambda x: x['sr'] if isinstance(x['sr'], int) else 0)
print(f"\n📦 Total tools loaded: {len(all_tools)}")

# Convert to JSON string
tools_json = json.dumps(all_tools, indent=2, ensure_ascii=False)

# ============================================================
# BALSONS DASHBOARD – Full JavaScript Code (template)
# ============================================================
js_template = f'''// ================================================================
// BALSONS RFQ Tool Searcher Pro – Full Dashboard
// Generated from Excel: {EXCEL_FILE}
// Total tools: {len(all_tools)}
// ================================================================

// 1. DATA – Imported from Excel
const toolsData = {tools_json};

// 2. CONFIGURATION
const API_BASE = 'http://localhost:5000/api/price';

const SUPPLIERS = [
    {{ key: 'moglix', label: 'Moglix', icon: 'fas fa-store', cls: 'moglix' }},
    {{ key: 'industrybuying', label: 'Industrybuying', icon: 'fas fa-industry', cls: 'industrybuying' }},
    {{ key: 'lntsufin', label: 'L&T-SuFin', icon: 'fas fa-building', cls: 'lntsufin' }},
    {{ key: 'amazonin', label: 'Amazon.in', icon: 'fab fa-amazon', cls: 'amazonin' }},
    {{ key: 'flipkart', label: 'Flipkart', icon: 'fas fa-shopping-cart', cls: 'flipkart' }},
];

const BATCH_SIZE = 3;
const REFRESH_DELAY = 500;

// 3. DOM REFERENCES
const grid = document.getElementById('toolGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const clearBtn = document.getElementById('clearFilters');
const resultCount = document.getElementById('resultCount');
const refreshBtn = document.getElementById('refreshBtn');
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const themeToggle = document.getElementById('themeToggle');
const apiStatus = document.getElementById('apiStatus');
const apiStatusText = document.getElementById('apiStatusText');

let currentData = [...toolsData];
let isRefreshing = false;

// 4. UTILITY FUNCTIONS
function buildSearchQuery(item) {{
    let q = `${{item.name}} ${{item.specs}}`.replace(/----/g, '').replace(/\\s+/g, ' ').trim();
    return encodeURIComponent(q);
}}

function getInitials(name) {{
    const words = name.split(' ');
    if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
    return name.substring(0, 2).toUpperCase();
}}

function getSearchUrl(key, query) {{
    const encoded = encodeURIComponent(query);
    const base = {{
        moglix: `https://www.moglix.com/catalogsearch/result/?q=${{encoded}}`,
        industrybuying: `https://www.industrybuying.com/search?q=${{encoded}}`,
        lntsufin: `https://www.lntsufin.com/search?q=${{encoded}}`,
        amazonin: `https://www.amazon.in/s?k=${{encoded}}`,
        flipkart: `https://www.flipkart.com/search?q=${{encoded}}`,
    }};
    return base[key] || '#';
}}

function formatCurrency(amount) {{
    if (!amount || amount === 'N/A' || amount === 'Click to search') return amount;
    return amount;
}}

// 5. API CALLS
async function fetchPriceAndUrl(query, source = 'amazonin') {{
    try {{
        const resp = await fetch(`${{API_BASE}}?query=${{encodeURIComponent(query)}}&source=${{source}}`);
        if (!resp.ok) throw new Error(`HTTP ${{resp.status}}`);
        const data = await resp.json();
        return {{ 
            price: data.price || 'N/A', 
            url: data.url || '#',
            title: data.title || 'N/A'
        }};
    }} catch (err) {{
        console.warn(`Fetch error for "${{query}}":`, err.message);
        return {{ price: '⚠️ Offline', url: '#', title: 'Error' }};
    }}
}}

async function checkAPIStatus() {{
    try {{
        const resp = await fetch('http://localhost:5000/api/health');
        if (resp.ok) {{
            apiStatus.className = 'status-dot online';
            apiStatusText.textContent = 'API Online';
            return true;
        }}
    }} catch {{
        apiStatus.className = 'status-dot offline';
        apiStatusText.textContent = 'API Offline';
        return false;
    }}
}}

// 6. RENDER FUNCTIONS
function populateCategories(data) {{
    const cats = [...new Set(data.map(d => d.category))].sort();
    categoryFilter.innerHTML = `<option value="all">📂 All Categories</option>`;
    cats.forEach(c => {{
        const opt = document.createElement('option');
        opt.value = c;
        opt.textContent = c;
        categoryFilter.appendChild(opt);
    }});
}}

function updateKPIs(data) {{
    document.getElementById('totalItems').textContent = data.length;
    const uniqueCats = new Set(data.map(d => d.category)).size;
    document.getElementById('totalCategories').textContent = uniqueCats;
    const totalQty = data.reduce((sum, d) => sum + (Number(d.qty) || 0), 0);
    document.getElementById('totalQty').textContent = totalQty.toLocaleString();
    document.getElementById('totalSuppliers').textContent = SUPPLIERS.length;
}}

function renderCards(data) {{
    updateKPIs(data);

    if (data.length === 0) {{
        grid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-box-open"></i>
                <h3>No tools match your filters</h3>
                <p style="color:var(--text-light);font-size:14px;">Try adjusting your search or category.</p>
            </div>
        `;
        resultCount.textContent = 'Showing 0 tools';
        return;
    }}

    let html = '';
    data.forEach(item => {{
        const query = buildSearchQuery(item);
        const initials = getInitials(item.name);
        const imgUrl = `https://ui-avatars.com/api/?name=${{encodeURIComponent(item.name)}}&background=1a4f73&color=fff&size=120&font-size=0.5`;

        let supplierButtons = '';
        SUPPLIERS.forEach(s => {{
            const url = getSearchUrl(s.key, item.name + ' ' + item.specs);
            supplierButtons += `
                <a href="${{url}}" target="_blank" rel="noopener" class="supplier-btn ${{s.cls}}" title="Search on ${{s.label}}">
                    <i class="${{s.icon}}"></i> ${{s.label}}
                </a>
            `;
        }});

        html += `
            <div class="tool-card" data-sr="${{item.sr}}" data-name="${{item.name}}" data-specs="${{item.specs}}" data-category="${{item.category}}">
                <div class="card-img">
                    <img src="${{imgUrl}}" alt="${{item.name}}" loading="lazy" onerror="this.style.display='none'" />
                    <div class="initials">${{initials}}</div>
                </div>
                <div class="card-body">
                    <span class="tool-category">${{item.category}}</span>
                    <div class="tool-name">${{item.name}}</div>
                    <div class="tool-specs"><i class="fas fa-ruler" style="color:var(--text-light);margin-right:6px;"></i>${{item.specs}}</div>
                    <div class="price-row">
                        <span class="price-badge loading">⏳ Fetching...</span>
                        <a href="#" target="_blank" rel="noopener" class="buynow-btn" style="opacity:0.5;pointer-events:none;">
                            <i class="fas fa-shopping-bag"></i> Fetching...
                        </a>
                    </div>
                    <div class="tool-meta">
                        <span><strong>Qty:</strong> ${{item.qty}}</span>
                        <span><strong>Unit:</strong> ${{item.unit}}</span>
                        <span><strong>#${{item.sr}}</strong></span>
                    </div>
                    <div class="supplier-links">${{supplierButtons}}</div>
                </div>
            </div>
        `;
    }});

    grid.innerHTML = html;
    resultCount.textContent = `Showing ${{data.length}} tools`;

    document.querySelectorAll('.card-img img').forEach(img => {{
        img.addEventListener('error', function() {{
            this.style.display = 'none';
            const parent = this.closest('.card-img');
            const init = parent.querySelector('.initials');
            if (init) init.style.display = 'block';
        }});
    }});
}}

// 7. FILTER LOGIC
function filterTools() {{
    const term = searchInput.value.toLowerCase().trim();
    const cat = categoryFilter.value;

    const filtered = toolsData.filter(item => {{
        const matchSearch = item.name.toLowerCase().includes(term) ||
            item.specs.toLowerCase().includes(term) ||
            item.category.toLowerCase().includes(term);
        const matchCat = cat === 'all' || item.category === cat;
        return matchSearch && matchCat;
    }});

    currentData = filtered;
    renderCards(filtered);
}}

searchInput.addEventListener('input', filterTools);
categoryFilter.addEventListener('change', filterTools);

clearBtn.addEventListener('click', () => {{
    searchInput.value = '';
    categoryFilter.value = 'all';
    filterTools();
}});

// 8. REFRESH PRICES
async function refreshPrices() {{
    if (isRefreshing) return;
    isRefreshing = true;
    
    refreshBtn.disabled = true;
    refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Fetching...';

    const apiOnline = await checkAPIStatus();
    if (!apiOnline) {{
        refreshBtn.disabled = false;
        refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Fetch Prices';
        isRefreshing = false;
        return;
    }}

    const cards = document.querySelectorAll('.tool-card');
    const items = [];

    cards.forEach(card => {{
        const name = card.dataset.name;
        const specs = card.dataset.specs;
        const query = `${{name}} ${{specs}}`.replace(/----/g, '').trim();
        if (query) {{
            items.push({{ card, query, sr: card.dataset.sr }});
        }}
    }});

    let priceSum = 0;
    let priceCount = 0;

    for (let i = 0; i < items.length; i += BATCH_SIZE) {{
        const batch = items.slice(i, i + BATCH_SIZE);

        await Promise.all(batch.map(async ({{ card, query }}) => {{
            const badge = card.querySelector('.price-badge');
            const buyBtn = card.querySelector('.buynow-btn');

            if (!badge) return;

            badge.textContent = '⏳ ...';
            badge.className = 'price-badge loading';
            if (buyBtn) {{
                buyBtn.textContent = '⏳ ...';
                buyBtn.style.opacity = '0.5';
                buyBtn.style.pointerEvents = 'none';
                buyBtn.href = '#';
            }}

            const {{ price, url }} = await fetchPriceAndUrl(query, 'amazonin');

            const displayPrice = formatCurrency(price);
            badge.textContent = displayPrice;
            badge.className = 'price-badge';
            
            if (price.includes('Error') || price.includes('Offline') || price === 'N/A') {{
                badge.classList.add('error');
            }} else {{
                const cleanPrice = price.replace(/[₹,]/g, '').trim();
                const numPrice = parseFloat(cleanPrice);
                if (!isNaN(numPrice)) {{
                    priceSum += numPrice;
                    priceCount++;
                }}
            }}

            if (buyBtn) {{
                buyBtn.href = url;
                buyBtn.style.opacity = '1';
                buyBtn.style.pointerEvents = 'auto';
                if (url === '#' || url === getSearchUrl('amazonin', query)) {{
                    buyBtn.style.background = '#94a3b8';
                    buyBtn.textContent = '🔍 Search';
                }} else {{
                    buyBtn.style.background = '#22c55e';
                    buyBtn.textContent = '🛒 Buy Now';
                }}
            }}
        }}));

        if (i + BATCH_SIZE < items.length) {{
            await new Promise(r => setTimeout(r, REFRESH_DELAY));
        }}
    }}

    const avgPrice = priceCount > 0 ? (priceSum / priceCount) : 0;
    const avgPriceEl = document.getElementById('avgPrice');
    if (avgPrice > 0) {{
        avgPriceEl.textContent = `₹${{avgPrice.toFixed(0)}}`;
        avgPriceEl.classList.remove('loading');
    }} else {{
        avgPriceEl.textContent = '-';
    }}

    refreshBtn.disabled = false;
    refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Fetch Prices';
    isRefreshing = false;
}}

refreshBtn.addEventListener('click', refreshPrices);

// 9. SIDEBAR TOGGLE
sidebarToggle.addEventListener('click', () => {{
    sidebar.classList.toggle('collapsed');
}});

mobileMenuBtn.addEventListener('click', () => {{
    sidebar.classList.toggle('open');
}});

document.addEventListener('click', (e) => {{
    if (window.innerWidth <= 768) {{
        if (!sidebar.contains(e.target) && !mobileMenuBtn.contains(e.target)) {{
            sidebar.classList.remove('open');
        }}
    }}
}});

// 10. DARK / LIGHT MODE
function toggleTheme() {{
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    const icon = themeToggle.querySelector('i');
    const text = themeToggle.querySelector('span');
    if (newTheme === 'dark') {{
        icon.className = 'fas fa-sun';
        text.textContent = 'Light Mode';
    }} else {{
        icon.className = 'fas fa-moon';
        text.textContent = 'Dark Mode';
    }}
}}

themeToggle.addEventListener('click', toggleTheme);

const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
if (savedTheme === 'dark') {{
    const icon = themeToggle.querySelector('i');
    const text = themeToggle.querySelector('span');
    icon.className = 'fas fa-sun';
    text.textContent = 'Light Mode';
}}

// 11. SIDEBAR NAVIGATION
document.querySelectorAll('.sidebar-nav a').forEach(link => {{
    link.addEventListener('click', function(e) {{
        e.preventDefault();
        document.querySelectorAll('.sidebar-nav li').forEach(li => li.classList.remove('active'));
        this.closest('li').classList.add('active');
        if (window.innerWidth <= 768) {{
            sidebar.classList.remove('open');
        }}
    }});
}});

// 12. INIT
function init() {{
    populateCategories(toolsData);
    renderCards(toolsData);
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    checkAPIStatus();
    setTimeout(() => {{
        refreshPrices();
    }}, 1000);
    console.log('🏢 BALSONS RFQ Tool Searcher Pro v3.0 loaded.');
    console.log(`📦 ${{toolsData.length}} tools loaded.`);
    console.log(`🔗 ${{SUPPLIERS.length}} suppliers configured.`);
}}

if (document.readyState === 'loading') {{
    document.addEventListener('DOMContentLoaded', init);
}} else {{
    init();
}}
'''

# Write to script.js
output_path = Path("script.js")
output_path.write_text(js_template, encoding="utf-8")
print(f"\n✅ Generated complete script.js with {len(all_tools)} tools!")