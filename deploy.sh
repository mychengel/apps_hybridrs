#!/bin/bash
##############################################################
# deploy.sh — Upload web app ke VPS DomainEsia
# Jalankan dari laptop/lokal Anda:
#   chmod +x deploy.sh
#   ./deploy.sh
#
# Isi variabel di bawah sesuai VPS Anda sebelum menjalankan.
##############################################################

set -e

VPS_USER="root"              # user SSH VPS (biasanya root atau nama lain)
VPS_HOST="IP_ATAU_DOMAIN_VPS"   # IP VPS atau domain, contoh: 103.x.x.x
DEPLOY_DIR="/var/www/apps_hybridrs"
NGINX_CONF_SRC="nginx.conf"
NGINX_CONF_DEST="/etc/nginx/sites-available/apps_hybridrs"
NGINX_ENABLED="/etc/nginx/sites-enabled/apps_hybridrs"

echo "==> Membuat direktori di VPS..."
ssh "$VPS_USER@$VPS_HOST" "mkdir -p $DEPLOY_DIR"

echo "==> Upload file web app ke VPS..."
rsync -avz --progress \
  --exclude='.git' \
  --exclude='deploy.sh' \
  --exclude='nginx.conf' \
  --exclude='.gitignore' \
  --exclude='README.md' \
  ./ "$VPS_USER@$VPS_HOST:$DEPLOY_DIR/"

echo "==> Upload Nginx config..."
scp "$NGINX_CONF_SRC" "$VPS_USER@$VPS_HOST:/tmp/apps_hybridrs_nginx.conf"

echo "==> Pasang Nginx config & reload..."
ssh "$VPS_USER@$VPS_HOST" bash << 'REMOTE'
  # Pindahkan config
  mv /tmp/apps_hybridrs_nginx.conf /etc/nginx/sites-available/apps_hybridrs

  # Aktifkan site (buat symlink jika belum ada)
  if [ ! -f /etc/nginx/sites-enabled/apps_hybridrs ]; then
    ln -s /etc/nginx/sites-available/apps_hybridrs /etc/nginx/sites-enabled/apps_hybridrs
  fi

  # Set permission file
  chown -R www-data:www-data /var/www/apps_hybridrs
  chmod -R 755 /var/www/apps_hybridrs

  # Test config Nginx
  nginx -t

  # Reload Nginx
  systemctl reload nginx

  echo "✓ Deploy selesai!"
REMOTE

echo ""
echo "================================================"
echo "✅ Web app berhasil di-deploy!"
echo "   Akses di: http://$VPS_HOST"
echo ""
echo "Langkah selanjutnya (opsional):"
echo "  1. Pastikan dcs_hybridrs berjalan: systemctl status dcs_hybridrs"
echo "  2. Setup SSL: certbot --nginx -d YOUR_DOMAIN"
echo "================================================"
