# Creating a Table in MySQL

The SQL command `CREATE TABLE` is used to create a table in MySQL. A database table consists of columns and rows.

## Table Example: "MyGuests"

Here, we will create a table named **"MyGuests"**, with five columns: `id`, `firstname`, `lastname`, `email`, and `reg_date`.

```sql
CREATE TABLE MyGuests (
    id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    firstname VARCHAR(30) NOT NULL,
    lastname VARCHAR(30) NOT NULL,
    email VARCHAR(50),
    reg_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);