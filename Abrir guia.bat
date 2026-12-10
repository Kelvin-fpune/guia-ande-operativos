@echo off
title Guia de estudio - ANDE operativos
cd /d "%~dp0"
where python >nul 2>nul
if %errorlevel%==0 (
  python servidor.py
) else (
  py servidor.py
)
if errorlevel 1 pause
