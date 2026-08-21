from flask import Flask, request, jsonify, render_template
import mysql.connector
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)
@app.route("/")
def home():
    return render_template("index.html")


def get_db_connection():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME")
    )



@app.route("/employees", methods=["GET"])
def get_employees():

    db = get_db_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM employees")
    employees = cursor.fetchall()

    cursor.close()
    db.close()

    return jsonify(employees)


@app.route("/employees", methods=["POST"])
def add_employee():

    data = request.get_json()

    if not data or "name" not in data or "role" not in data:
        return jsonify({
            "error": "name and role are required"
        }), 400

    db = get_db_connection()
    cursor = db.cursor()

    query = """
        INSERT INTO employees (name, role)
        VALUES (%s, %s)
    """

    cursor.execute(
        query,
        (data["name"], data["role"])
    )

    db.commit()

    employee_id = cursor.lastrowid

    cursor.close()
    db.close()

    return jsonify({
        "id": employee_id,
        "name": data["name"],
        "role": data["role"]
    }), 201
@app.route("/employees/<int:employee_id>", methods=["PUT"])
def update_employee(employee_id):

    data = request.get_json()

    db = get_db_connection()
    cursor = db.cursor()

    query = """
        UPDATE employees
        SET name = %s, role = %s
        WHERE id = %s
    """

    cursor.execute(
        query,
        (data["name"], data["role"], employee_id)
    )

    db.commit()

    if cursor.rowcount == 0:
        cursor.close()
        db.close()

        return jsonify({
            "error": "Employee not found"
        }), 404

    cursor.close()
    db.close()

    return jsonify({
        "message": "Employee updated successfully"
    })
@app.route("/employees/<int:employee_id>", methods=["DELETE"])
def delete_employee(employee_id):

    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute(
        "DELETE FROM employees WHERE id = %s",
        (employee_id,)
    )

    db.commit()

    if cursor.rowcount == 0:
        cursor.close()
        db.close()

        return jsonify({
            "error": "Employee not found"
        }), 404

    cursor.close()
    db.close()

    return jsonify({
        "message": "Employee deleted successfully"
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)