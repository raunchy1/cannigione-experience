#!/usr/bin/env python3
"""
Script simplu pentru conectarea domeniului la Vercel (doar CLI, fără browser).
Pentru DNS, configurează manual pe Register.it.

Rulează cu: python connect_domain_cli_only.py
"""

import subprocess
import time
import json
import os
from pathlib import Path

# Configurare
DOMAIN = "cannigionexperience.com"
PROJECT_DIR = Path("/home/cristian/Desktop/clieni/cannigione expert/cannigionexperience")

def run_command(cmd):
    """Rulează o comandă în terminal."""
    print(f"\n🔧 {cmd}")
    result = subprocess.run(cmd, shell=True, cwd=PROJECT_DIR, capture_output=True, text=True)
    print(result.stdout if result.returncode == 0 else result.stderr)
    return result.returncode == 0

def main():
    print("="*60)
    print("🔗 CONECTARE DOMENIU - MODUL CLI ONLY")
    print("="*60)
    print(f"\n⚠️  IMPORTANT: Configurează mai întâi DNS-ul manual pe Register.it:")
    print(f"   1. Intră pe https://controlpanel.register.it")
    print(f"   2. Login cu: natioguarra@gmail.com / #Sito2026")
    print(f"   3. Găsește domeniul {DOMAIN}")
    print(f"   4. Mergi la 'Gestione DNS'")
    print(f"   5. Adaugă recordul A: @ -> 76.76.21.21")
    print(f"   6. Adaugă recordul CNAME: www -> cname.vercel-dns.com")
    print()
    
    input("Apasă ENTER când ai terminat configurarea DNS...")
    
    os.chdir(PROJECT_DIR)
    
    # 1. Adaugă domeniile în Vercel
    print("\n" + "="*60)
    print("🚀 Adăugare domenii în Vercel...")
    print("="*60)
    
    run_command(f"vercel domains add {DOMAIN} --yes")
    time.sleep(2)
    
    run_command(f"vercel domains add www.{DOMAIN} --yes")
    time.sleep(2)
    
    # 2. Creează vercel.json
    print("\n📝 Creare vercel.json...")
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
    
    with open(PROJECT_DIR / "vercel.json", 'w') as f:
        json.dump(vercel_config, f, indent=2)
    print("✅ vercel.json creat!")
    
    # 3. Actualizează next.config.ts
    print("\n⚙️  Actualizare next.config.ts...")
    config = '''import type { NextConfig } from "next";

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
    with open(PROJECT_DIR / "next.config.ts", 'w') as f:
        f.write(config)
    print("✅ next.config.ts actualizat!")
    
    # 4. Git commit și deploy
    print("\n🚀 Deploy...")
    run_command("git add .")
    run_command('git commit -m "feat: connect domain"')
    run_command("git push origin main")
    run_command("vercel --prod --yes")
    
    print("\n" + "="*60)
    print("✅ GATA! Verifică https://cannigionexperience.com")
    print("="*60)

if __name__ == "__main__":
    main()
