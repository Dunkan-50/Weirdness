@echo off
cd /d "%~dp0"
set "PROPOSAL_NODE=C:\Program Files\WindowsApps\OpenAI.CodexPrimaryRuntime.v26-1112-737-0_26.1112.737.0_x64__3k8sg7r9htsxt\dependencies\node\bin\node.exe"
if exist "%PROPOSAL_NODE%" (
  "%PROPOSAL_NODE%" server.cjs
) else (
  node server.cjs
)
pause
