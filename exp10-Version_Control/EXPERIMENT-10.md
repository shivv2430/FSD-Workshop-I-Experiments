cat > EXPERIMENT-10.md <<'EOF'
# Experiment 10: Version Control and GitHub Submission

## Objective
To upload the MongoDB and Express REST API project to GitHub using Git version control.

## Concepts
- Repository: A location where project files and their history are stored.
- Commit: A snapshot of changes in the repository.
- Branch: An independent line of development.
- Remote: A link between the local repository and GitHub.

## Git Commands Used

1. git init - Initializes a local Git repository.
2. git branch -M main - Renames the branch to main.
3. git add . - Stages project files.
4. git commit -m "Initial student REST API" - Creates a commit.
5. git remote add origin <repository-url> - Connects GitHub.
6. git push -u origin main - Uploads files to GitHub.

## GitHub Repository
https://github.com/shivv2430/fsd-student-api

## Output Verification
The project was successfully uploaded to GitHub.
README.md, .gitignore, package.json, package-lock.json,
server.js and screenshots are available in the repository.

The .env file and node_modules folder are excluded
using .gitignore.
EOF