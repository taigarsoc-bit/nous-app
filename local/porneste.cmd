@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist server.mjs (
  echo Dosarul Nous nu e dezarhivat. Inchide fereastra asta, apasa cu butonul din dreapta pe arhiva,
  echo alege Extract All si porneste din dosarul care apare.
  pause
  exit /b 1
)
where node >nul 2>nul
if errorlevel 1 (
  echo Lipseste Node. Ia-l de pe https://nodejs.org ^(butonul LTS^), instaleaza-l si porneste din nou.
  pause
  exit /b 1
)
node server.mjs --deschide
pause
