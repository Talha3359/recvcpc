@echo off
echo --- GIT STATUS --- > git_debug.log
git status >> git_debug.log 2>&1
echo. >> git_debug.log
echo --- GIT BRANCH --- >> git_debug.log
git branch >> git_debug.log 2>&1
echo. >> git_debug.log
echo --- GIT CONFIG --- >> git_debug.log
git config --list >> git_debug.log 2>&1
echo. >> git_debug.log
echo --- ATTEMPTING COMMIT --- >> git_debug.log
git add . >> git_debug.log 2>&1
git commit -m "Force commit" >> git_debug.log 2>&1
echo. >> git_debug.log
echo --- ATTEMPTING PUSH --- >> git_debug.log
git push -u origin main >> git_debug.log 2>&1
