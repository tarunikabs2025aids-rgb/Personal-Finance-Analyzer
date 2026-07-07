@echo off
echo ==========================================
echo Starting AuraFinance Server Setup...
echo ==========================================

:: Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Python is not installed or not in PATH.
    echo Please install Python and try again.
    pause
    exit /b 1
)

:: Create virtual environment if it doesn't exist
if not exist .venv (
    echo Creating virtual environment (.venv)...
    python -m venv .venv
    if %errorlevel% neq 0 (
        echo WARNING: Failed to create virtual environment. Running globally.
        goto global_run
    )
)

:: Activate virtual environment and install requirements
echo Activating virtual environment...
call .venv\Scripts\activate
echo Installing dependencies...
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo WARNING: Pip installation encountered errors.
)

echo Starting Flask backend...
python app.py
goto end

:global_run
echo Installing dependencies globally...
pip install -r requirements.txt
echo Starting Flask backend globally...
python app.py

:end
pause
