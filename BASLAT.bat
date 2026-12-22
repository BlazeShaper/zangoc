@echo off
title Zangoc - bu pencere acik kalsin
cd /d "%~dp0"
if exist "arac\cloudflared.exe" goto basla
echo.
echo   Ilk acilis: davet linki icin Cloudflare'in ucretsiz tunel araci indiriliyor (yaklasik 50 MB).
echo   Kaynak: github.com/cloudflare/cloudflared  -  hesap gerekmez, yalniz bir kere iner.
echo.
if not exist "arac" mkdir "arac"
curl.exe -L --fail --progress-bar -o "arac\cloudflared.indir" "https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe"
if errorlevel 1 (
  echo   Indirilemedi. Oyun yine acilir, davet icin yedek yol denenir.
  del "arac\cloudflared.indir" 2>nul
) else (
  ren "arac\cloudflared.indir" "cloudflared.exe"
)
:basla
if exist "Zangoc.exe" (
  "Zangoc.exe"
  if not errorlevel 1 goto son
)
echo.
echo   Zangoc.exe calismadi, yedek sunucu deneniyor...
where node >nul 2>nul
if errorlevel 1 (
  echo   Yedek icin Node.js gerekli: https://nodejs.org
  echo   Ya da Windows Guvenligi Zangoc.exe dosyasini engellediyse izin ver.
  goto son
)
node yedek-sunucu.mjs
:son
echo.
pause
