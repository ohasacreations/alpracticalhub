# Create a MySQL Database Using MySQLi and PDO

The SQL command `CREATE DATABASE` is used to create a database in MySQL.

> **Note:** You will need administrative privileges to create or delete a MySQL database.

The following examples create a database named **"myDB"**:

### MySQLi Implementation
When you create a new database, you must only specify the first three arguments to the `mysqli` object:
1.  **servername**
2.  **username**
3.  **password**

**Tip:** If you have to use a specific port, add an empty string for the database-name argument, like this:
`new mysqli("localhost", "username", "password", "", port)`

---

### PDO Implementation
**Tip:** PDO has an **exception class** to handle any problems that may occur in our database queries. 

* If an exception is thrown within the `try{ }` block, the script stops executing and flows directly to the first `catch(){ }` block. 
* In the `catch` block, we can echo the SQL statement and the generated error message.