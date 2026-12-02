#!/usr/bin/env bash
set -e

read -rp "GitHub kullanıcı adınız: " GH_USER
read -rp "Repo adı [nabiz-x]: " REPO_NAME
REPO_NAME=${REPO_NAME:-nabiz-x}

git init
git branch -M main
git add .
git commit -m "Initial commit: NabızX web uygulaması"

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "https://github.com/${GH_USER}/${REPO_NAME}.git"
else
  git remote add origin "https://github.com/${GH_USER}/${REPO_NAME}.git"
fi

echo "GitHub'a gönderiliyor: https://github.com/${GH_USER}/${REPO_NAME}.git"
git push -u origin main
