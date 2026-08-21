Employee Management Application

A full-stack Employee Management application built using Flask, MySQL, HTML, CSS, and JavaScript. The application provides REST APIs for employee CRUD operations and includes a web-based dashboard.

Features

- Add new employees
- View employee records
- Update employee details
- Delete employees
- Web-based dashboard
- RESTful APIs using Flask
- MySQL database integration
- Docker containerization
- Git/GitHub version control
- GitHub Actions CI pipeline
- Automated Docker image build
- Docker image publishing to GitHub Container Registry (GHCR)

Tech Stack

Frontend

- HTML5
- CSS3
- JavaScript

Backend

- Python
- Flask
- REST API

Database

- MySQL

DevOps

- Git
- GitHub
- Docker
- GitHub Actions
- GitHub Container Registry (GHCR)

Application Architecture

Browser
   |
   v
HTML + CSS + JavaScript
   |
   v
Flask REST API
   |
   v
MySQL Database

DevOps Flow

Developer
   |
   v
Git Push
   |
   v
GitHub
   |
   v
GitHub Actions
   |
   +--> Install Dependencies
   |
   +--> Python Syntax Check
   |
   +--> Docker Image Build
   |
   +--> Push Image to GHCR
   |
   v
GitHub Container Registry

API Endpoints

Method| Endpoint| Description
GET| "/employees"| Get all employees
POST| "/employees"| Add an employee
PUT| "/employees/<id>"| Update an employee
DELETE| "/employees/<id>"| Delete an employee

Run Locally

1. Clone the repository

git clone https://github.com/Pranjal1316/employee-api.git
cd employee-api

2. Create virtual environment

python -m venv venv

3. Activate virtual environment

Windows PowerShell:

venv\Scripts\Activate.ps1

4. Install dependencies

pip install -r requirements.txt

5. Configure environment variables

Create a ".env" file:

DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=employee_db

6. Run the application

python app.py

Open:

http://127.0.0.1:5000/

Run with Docker

Build the image:

docker build -t employee-api .

Run the container:

docker run -d --name employee-api-container -p 5000:5000 employee-api

Open:

http://127.0.0.1:5000/

Run from GitHub Container Registry

Pull the published image:

docker pull ghcr.io/pranjal1316/employee-api:latest

Run it:

docker run -d --name employee-api-ghcr -p 5001:5000 ghcr.io/pranjal1316/employee-api:latest

Open:

http://127.0.0.1:5001/

CI Pipeline

GitHub Actions automatically runs when changes are pushed to the "main" branch.

The pipeline performs:

1. Checkout source code
2. Set up Python
3. Install dependencies
4. Check Python syntax
5. Build Docker image
6. Login to GitHub Container Registry
7. Push Docker image to GHCR

Project Structure

employee-api/
│
├── app.py
├── Dockerfile
├── requirements.txt
├── .dockerignore
├── .gitignore
├── .env
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
└── .github/
    └── workflows/
        └── ci.yml

Future Enhancements

- Authentication and authorization
- Employee search and filtering
- Pagination
- Automated API testing
- Cloud deployment
- Production database configuration
- Monitoring and logging

Author

Pranjal Badgujar
