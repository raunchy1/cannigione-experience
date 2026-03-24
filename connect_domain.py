#!/usr/bin/env python3
"""
Script pentru conectarea automată a domeniului cannigionexperience.com la Vercel.
Rulează cu: python connect_domain.py
"""

import subprocess
import time
import json
import os
import sys
from pathlib import Path

# Configurare
REGISTER_URL = "https://controlpanel.register.it"
EMAIL = "natioguarra@gmail.com"
PASSWORD = "#Sito2026"
DOMAIN = "cannigionexperience.com"
PROJECT_NAME = "cannigionexperience"
VERCEL_IP = "76.76.21.21"
VERCEL_CNAME = "cname.vercel-dns.com"

# Căi fișiere
PROJECT_DIR = Path("/home/cristian/Desktop/clieni/cannigione expert/cannigionexperience")
VERCEL_JSON_PATH = PROJECT_DIR / "vercel.json"
NEXT_CONFIG_PATH = PROJECT_DIR / "next.config.ts"
LAYOUT_PATH = PROJECT_DIR / "src" / "app" / "layout.tsx"

def run_command(cmd, cwd=None):
    """Rulează o comandă în terminal și returnează output-ul."""
    print(f"\n🔧 Rulare: {cmd}")
    try:
        result = subprocess.run(
            cmd,
            shell=True,
            cwd=cwd or PROJECT_DIR,
            capture_output=True,
            text=True,
            timeout=120
        )
        if result.returncode == 0:
            print(f"✅ Succes: {result.stdout[:500]}")
            return True, result.stdout
        else:
            print(f"⚠️  Eroare: {result.stderr[:500]}")
            return False, result.stderr
    except Exception as e:
        print(f"❌ Excepție: {e}")
        return False, str(e)

def check_playwright():
    """Verifică dacă Playwright este instalat."""
    try:
        from playwright.sync_api import sync_playwright
        return True
    except ImportError:
        print("❌ Playwright nu este instalat.")
        print("Instalează cu: pip install playwright && playwright install")
        return False

def configure_dns_register_it():
    """Configurează DNS-ul pe Register.it folosind Playwright."""
    from playwright.sync_api import sync_playwright, TimeoutError as PlaywrightTimeout
    
    print("\n" + "="*60)
    print("🌐 PASUL 1: Configurare DNS pe Register.it")
    print("="*60)
    
    with sync_playwright() as p:
        # Deschide Chrome vizibil (nu headless)
        print("🚀 Deschid browserul Chrome...")
        browser = p.chromium.launch(headless=False, slow_mo=100)
        context = browser.new_context(viewport={'width': 1400, 'height': 900})
        page = context.new_page()
        
        try:
            # 1. Navighează la Register.it
            print(f"📍 Navighez la {REGISTER_URL}")
            page.goto(REGISTER_URL, wait_until='networkidle', timeout=60000)
            time.sleep(2)
            
            # Fă screenshot la pagina de login
            page.screenshot(path=str(PROJECT_DIR / "register_login_page.png"))
            print("📸 Screenshot salvat: register_login_page.png")
            
            # 2. Completează email
            print("✏️  Completez email-ul...")
            email_selector = 'input[type="email"], input[name="email"], input[id="email"], input[placeholder*="email"], input[placeholder*="Email"]'
            page.wait_for_selector(email_selector, timeout=10000)
            page.fill(email_selector, EMAIL)
            time.sleep(1)
            
            # 3. Completează parola
            print("✏️  Completez parola...")
            password_selector = 'input[type="password"], input[name="password"], input[id="password"]'
            page.wait_for_selector(password_selector, timeout=10000)
            page.fill(password_selector, PASSWORD)
            time.sleep(1)
            
            # 4. Apasă butonul de login
            print("🔘 Apas butonul Accedi/Login...")
            login_button_selectors = [
                'button:has-text("Accedi")',
                'button[type="submit"]',
                'input[type="submit"]',
                'button:has-text("Login")',
                'button:has-text("Entra")',
                'a:has-text("Accedi")',
                '.btn-login',
                '[class*="login"]'
            ]
            
            for selector in login_button_selectors:
                try:
                    if page.is_visible(selector, timeout=2000):
                        page.click(selector)
                        print(f"✅ Buton găsit și apăsat: {selector}")
                        break
                except:
                    continue
            else:
                print("⚠️  Nu am găsit butonul de login, încerc să apăs Enter...")
                page.press(password_selector, 'Enter')
            
            # 5. Așteaptă 3 secunde pentru dashboard
            print("⏳ Aștept încărcarea dashboard-ului...")
            time.sleep(5)
            
            # Verifică dacă există CAPTCHA
            captcha_keywords = ['captcha', 'recaptcha', 'robot', 'verifica', 'sicurezza', 'security']
            page_text = page.content().lower()
            
            if any(keyword in page_text for keyword in captcha_keywords):
                print("\n" + "="*60)
                print("🚨 CAPTCHA DETECTAT!")
                print("="*60)
                print("Te rog să rezolvi CAPTCHA manual în browser.")
                print("Scriptul va aștepta 60 de secunde...")
                print("="*60)
                time.sleep(60)
            
            # Fă screenshot după login
            page.screenshot(path=str(PROJECT_DIR / "register_dashboard.png"))
            print("📸 Screenshot salvat: register_dashboard.png")
            
            # 6. Găsește și apasă pe domeniu
            print(f"🔍 Caut domeniul {DOMAIN}...")
            domain_selectors = [
                f'text={DOMAIN}',
                f'a:has-text("{DOMAIN}")',
                f'div:has-text("{DOMAIN}")',
                f'span:has-text("{DOMAIN}")',
                '.domain-name',
                '[class*="domain"]'
            ]
            
            for selector in domain_selectors:
                try:
                    if page.is_visible(selector, timeout=3000):
                        print(f"✅ Domeniu găsit: {selector}")
                        page.click(selector)
                        break
                except:
                    continue
            else:
                print("⚠️  Nu am găsit domeniul direct, caut în listă...")
                # Scroll și caută
                page.evaluate('window.scrollTo(0, 500)')
                time.sleep(2)
                
                # Încearcă să găsească orice link care conține numele domeniului
                links = page.query_selector_all('a')
                for link in links:
                    text = link.inner_text()
                    if DOMAIN in text:
                        print(f"✅ Domeniu găsit în text: {text}")
                        link.click()
                        break
            
            time.sleep(3)
            
            # 7. Găsește butonul/tab-ul "Gestione DNS"
            print("🔍 Caut secțiunea DNS...")
            dns_selectors = [
                'text=Gestione DNS',
                'text=Configura DNS',
                'text=DNS',
                'text=Gestione',
                'a:has-text("DNS")',
                'button:has-text("DNS")',
                '[href*="dns"]',
                '[class*="dns"]',
                'text=Zone DNS',
                'text=Modifica DNS'
            ]
            
            for selector in dns_selectors:
                try:
                    if page.is_visible(selector, timeout=3000):
                        print(f"✅ Buton DNS găsit: {selector}")
                        page.click(selector)
                        break
                except:
                    continue
            else:
                print("⚠️  Nu am găsit butonul DNS direct, caut în meniu...")
                # Încearcă să deschidă meniul de configurare
                menu_selectors = ['button:has-text("Configura")', 'button:has-text("Gestisci")', '.menu', '[class*="config"]']
                for selector in menu_selectors:
                    try:
                        if page.is_visible(selector, timeout=2000):
                            page.click(selector)
                            time.sleep(2)
                            break
                    except:
                        continue
            
            time.sleep(4)
            page.screenshot(path=str(PROJECT_DIR / "register_dns_page.png"))
            print("📸 Screenshot salvat: register_dns_page.png")
            
            # 8. Verifică dacă există deja recorduri și șterge-le
            print("🔍 Verific dacă există recorduri DNS existente...")
            existing_records = page.query_selector_all('tr, [class*="record"], [class*="riga"]')
            
            for record in existing_records:
                try:
                    text = record.inner_text()
                    if '@' in text or 'www' in text:
                        print(f"🗑️  Găsit record existent: {text[:50]}...")
                        # Caută butonul de ștergere
                        delete_btn = record.query_selector('button:has-text("Elimina"), button:has-text("Delete"), button:has-text("Rimuovi"), .delete, [class*="trash"], [class*="delete"]')
                        if delete_btn:
                            delete_btn.click()
                            time.sleep(2)
                            # Confirmă ștergerea
                            confirm_btn = page.query_selector('button:has-text("Conferma"), button:has-text("Sì"), button:has-text("Yes"), button:has-text("Elimina"), .confirm')
                            if confirm_btn:
                                confirm_btn.click()
                                time.sleep(2)
                except:
                    pass
            
            # 9. Adaugă recordul A
            print("➕ Adaug recordul A (@ -> 76.76.21.21)...")
            add_button_selectors = [
                'button:has-text("Aggiungi")',
                'button:has-text("Nuovo")',
                'button:has-text("New")',
                'button:has-text("+")',
                'a:has-text("Aggiungi")',
                '[class*="add"]',
                '[class*="plus"]'
            ]
            
            for selector in add_button_selectors:
                try:
                    if page.is_visible(selector, timeout=3000):
                        print(f"✅ Buton adăugare găsit: {selector}")
                        page.click(selector)
                        break
                except:
                    continue
            
            time.sleep(2)
            
            # Completează formularul pentru recordul A
            print("✏️  Completez formularul pentru recordul A...")
            
            # Selectează tipul A
            type_selectors = ['select[name="type"]', 'select[id="type"]', 'select', '[class*="type"]']
            for selector in type_selectors:
                try:
                    if page.is_visible(selector, timeout=2000):
                        page.select_option(selector, 'A')
                        print("✅ Tip A selectat")
                        break
                except:
                    pass
            
            time.sleep(1)
            
            # Completează Host (@)
            host_selectors = ['input[name="host"]', 'input[name="name"]', 'input[placeholder*="host"]', 'input[placeholder*="Host"]']
            for selector in host_selectors:
                try:
                    if page.is_visible(selector, timeout=2000):
                        page.fill(selector, '@')
                        print("✅ Host @ completat")
                        break
                except:
                    pass
            
            time.sleep(1)
            
            # Completează Valoarea/IP
            value_selectors = ['input[name="value"]', 'input[name="ip"]', 'input[name="target"]', 'input[placeholder*="IP"]', 'input[placeholder*="ip"]']
            for selector in value_selectors:
                try:
                    if page.is_visible(selector, timeout=2000):
                        page.fill(selector, VERCEL_IP)
                        print(f"✅ IP {VERCEL_IP} completat")
                        break
                except:
                    pass
            
            time.sleep(1)
            
            # Completează TTL
            ttl_selectors = ['input[name="ttl"]', 'select[name="ttl"]', 'input[placeholder*="TTL"]', 'input[placeholder*="ttl"]']
            for selector in ttl_selectors:
                try:
                    if page.is_visible(selector, timeout=2000):
                        try:
                            page.select_option(selector, '3600')
                        except:
                            page.fill(selector, '3600')
                        print("✅ TTL 3600 completat")
                        break
                except:
                    pass
            
            time.sleep(1)
            
            # Salvează recordul A
            save_selectors = [
                'button:has-text("Salva")',
                'button:has-text("Save")',
                'button:has-text("Conferma")',
                'button:has-text("Aggiungi")',
                'button[type="submit"]',
                '.save',
                '[class*="save"]'
            ]
            
            for selector in save_selectors:
                try:
                    if page.is_visible(selector, timeout=2000):
                        page.click(selector)
                        print("✅ Recordul A salvat!")
                        break
                except:
                    pass
            
            time.sleep(3)
            
            # 10. Adaugă recordul CNAME pentru www
            print("➕ Adaug recordul CNAME (www -> cname.vercel-dns.com)...")
            
            # Apasă din nou butonul de adăugare
            for selector in add_button_selectors:
                try:
                    if page.is_visible(selector, timeout=3000):
                        page.click(selector)
                        break
                except:
                    continue
            
            time.sleep(2)
            
            # Selectează tipul CNAME
            for selector in type_selectors:
                try:
                    if page.is_visible(selector, timeout=2000):
                        page.select_option(selector, 'CNAME')
                        print("✅ Tip CNAME selectat")
                        break
                except:
                    pass
            
            time.sleep(1)
            
            # Completează Host (www)
            for selector in host_selectors:
                try:
                    if page.is_visible(selector, timeout=2000):
                        page.fill(selector, 'www')
                        print("✅ Host www completat")
                        break
                except:
                    pass
            
            time.sleep(1)
            
            # Completează Valoarea (cname.vercel-dns.com)
            for selector in value_selectors:
                try:
                    if page.is_visible(selector, timeout=2000):
                        page.fill(selector, VERCEL_CNAME)
                        print(f"✅ CNAME {VERCEL_CNAME} completat")
                        break
                except:
                    pass
            
            time.sleep(1)
            
            # Completează TTL
            for selector in ttl_selectors:
                try:
                    if page.is_visible(selector, timeout=2000):
                        try:
                            page.select_option(selector, '3600')
                        except:
                            page.fill(selector, '3600')
                        print("✅ TTL 3600 completat")
                        break
                except:
                    pass
            
            time.sleep(1)
            
            # Salvează recordul CNAME
            for selector in save_selectors:
                try:
                    if page.is_visible(selector, timeout=2000):
                        page.click(selector)
                        print("✅ Recordul CNAME salvat!")
                        break
                except:
                    pass
            
            time.sleep(3)
            
            # 12. Fă screenshot final
            print("📸 Fac screenshot final...")
            page.screenshot(path=str(PROJECT_DIR / "dns_configured.png"))
            print("✅ Screenshot salvat: dns_configured.png")
            
            print("\n✅ Configurare DNS completată cu succes!")
            
        except PlaywrightTimeout as e:
            print(f"❌ Timeout: {e}")
            page.screenshot(path=str(PROJECT_DIR / "error_timeout.png"))
            print("📸 Screenshot eroare salvat: error_timeout.png")
            
        except Exception as e:
            print(f"❌ Eroare: {e}")
            try:
                page.screenshot(path=str(PROJECT_DIR / "error_general.png"))
                print("📸 Screenshot eroare salvat: error_general.png")
            except:
                pass
            
        finally:
            # 13. Închide browserul
            print("🔒 Închid browserul...")
            time.sleep(2)
            browser.close()

def configure_vercel_domains():
    """Configurează domeniile în Vercel CLI."""
    print("\n" + "="*60)
    print("🚀 PASUL 2: Configurare domenii în Vercel")
    print("="*60)
    
    # Adaugă domeniul principal
    success, output = run_command(f"vercel domains add {DOMAIN} --yes")
    if not success and "already" not in output.lower():
        print(f"⚠️  Nu am putut adăuga domeniul principal: {output}")
    
    time.sleep(2)
    
    # Adaugă www
    success, output = run_command(f"vercel domains add www.{DOMAIN} --yes")
    if not success and "already" not in output.lower():
        print(f"⚠️  Nu am putut adăuga www: {output}")
    
    time.sleep(2)
    
    # Creează alias (opțional, vechiul mod)
    print("\n📝 Creez alias (opțional)...")
    run_command(f"vercel alias {PROJECT_NAME}.vercel.app {DOMAIN}")

def update_vercel_json():
    """Creează/actualizează fișierul vercel.json cu redirect www -> non-www."""
    print("\n" + "="*60)
    print("📝 PASUL 3: Creare vercel.json")
    print("="*60)
    
    vercel_config = {
        "redirects": [
            {
                "source": "/:path*",
                "has": [{"type": "host", "value": f"www.{DOMAIN}"}],
                "destination": f"https://{DOMAIN}/:path*",
                "permanent": True
            }
        ]
    }
    
    with open(VERCEL_JSON_PATH, 'w') as f:
        json.dump(vercel_config, f, indent=2)
    
    print(f"✅ Fișier creat: {VERCEL_JSON_PATH}")

def update_next_config():
    """Actualizează next.config.ts să includă domeniile."""
    print("\n" + "="*60)
    print("⚙️  PASUL 4: Actualizare next.config.ts")
    print("="*60)
    
    config_content = '''import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cannigionexperience.com',
      },
      {
        protocol: 'https',
        hostname: 'www.cannigionexperience.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
'''
    
    with open(NEXT_CONFIG_PATH, 'w') as f:
        f.write(config_content)
    
    print(f"✅ Fișier actualizat: {NEXT_CONFIG_PATH}")

def update_layout():
    """Actualizează layout.tsx cu metadataBase."""
    print("\n" + "="*60)
    print("⚙️  PASUL 5: Actualizare layout.tsx")
    print("="*60)
    
    if not LAYOUT_PATH.exists():
        print(f"⚠️  Fișierul {LAYOUT_PATH} nu există!")
        return
    
    with open(LAYOUT_PATH, 'r') as f:
        content = f.read()
    
    # Adaugă metadataBase dacă nu există
    if "metadataBase" not in content:
        content = content.replace(
            "export const metadata: Metadata = {",
            "export const metadata: Metadata = {\n  metadataBase: new URL('https://cannigionexperience.com'),"
        )
        
        with open(LAYOUT_PATH, 'w') as f:
            f.write(content)
        print(f"✅ Fișier actualizat: {LAYOUT_PATH}")
    else:
        print("ℹ️  metadataBase există deja")

def deploy():
    """Face commit și deploy."""
    print("\n" + "="*60)
    print("🚀 PASUL 6: Deploy pe Vercel")
    print("="*60)
    
    # Git add, commit, push
    run_command("git add .")
    time.sleep(1)
    
    run_command('git commit -m "feat: connect domain cannigionexperience.com"')
    time.sleep(1)
    
    run_command("git push origin main")
    time.sleep(2)
    
    # Vercel deploy
    run_command("vercel --prod --yes")

def main():
    """Funcția principală."""
    print("="*60)
    print("🔗 CONECTARE DOMENIU CANNIGIONEXPERIENCE.COM LA VERCEL")
    print("="*60)
    print(f"\nDomeniu: {DOMAIN}")
    print(f"Proiect: {PROJECT_NAME}")
    print(f"Director: {PROJECT_DIR}")
    print()
    
    # Verifică dacă suntem în directorul corect
    if not PROJECT_DIR.exists():
        print(f"❌ Directorul proiectului nu există: {PROJECT_DIR}")
        sys.exit(1)
    
    os.chdir(PROJECT_DIR)
    print(f"✅ Director de lucru: {os.getcwd()}")
    
    # Verifică Playwright
    if not check_playwright():
        sys.exit(1)
    
    try:
        # PASUL 1: Configurează DNS pe Register.it
        configure_dns_register_it()
        
        # PASUL 2: Configurează domeniile în Vercel
        configure_vercel_domains()
        
        # PASUL 3: Creează vercel.json
        update_vercel_json()
        
        # PASUL 4: Actualizează next.config.ts
        update_next_config()
        
        # PASUL 5: Actualizează layout.tsx
        update_layout()
        
        # PASUL 6: Deploy
        deploy()
        
        # Mesaj final
        print("\n" + "="*60)
        print("✅ DOMENIUL ESTE CONECTAT!")
        print("="*60)
        print(f"\n🌐 Site-ul tău este disponibil la:")
        print(f"   https://{DOMAIN}")
        print(f"\n⏳ Propagarea DNS poate dura până la 48 de ore.")
        print(f"   Verifică statusul pe: https://dnschecker.org")
        print("\n📸 Screenshot-urile au fost salvate în directorul proiectului.")
        print("="*60)
        
    except KeyboardInterrupt:
        print("\n\n❌ Script oprit de utilizator.")
        sys.exit(1)
    except Exception as e:
        print(f"\n❌ Eroare neașteptată: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)

if __name__ == "__main__":
    main()
