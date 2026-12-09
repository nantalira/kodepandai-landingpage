#!/usr/bin/env bash
set -e

echo "Menyiapkan 2 GitHub Milestones berbasis Semantic Versioning..."

gh api repos/{owner}/{repo}/milestones -f title="v1.0.0" \
  -f description="MVP Production Release: Spesifikasi OpenSpec terkunci, core & 4-state UI teruji 100%, deployment live, & webhook pembayaran tervalidasi." --silent

gh api repos/{owner}/{repo}/milestones -f title="v1.1.0" \
  -f description="Post-Production Gate: pSEO terindeks & eksekusi evaluasi biner pada ambang batas 300 targeted visitors." --silent

# Pasca-rilis: Untuk hotfix (v1.0.1) atau fitur lanjutan (v1.2.0), jalankan:
# gh api repos/{owner}/{repo}/milestones -f title="v1.0.1" -f description="Hotfix release..." --silent
# gh api repos/{owner}/{repo}/milestones -f title="v1.2.0" -f description="Major feature update..." --silent

echo "Setup 2 Milestone selesai!"