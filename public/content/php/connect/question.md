# PHP and MySQL Extensions

## Options
- **MySQLi (MySQL Improved)**
- **PDO (PHP Data Objects)**

## Key Differences
- **PDO** supports 12 database systems; **MySQLi** only supports MySQL.  
  → Easier to switch databases with PDO.  
- Both are **object-oriented**; MySQLi also has a **procedural API**.  
- Both support **Prepared Statements** (protect against SQL injection).

## Installation
- **MySQLi**: Usually installed automatically with PHP MySQL package.  
  [Installation Guide](http://php.net/manual/en/mysqli.installation.php)  
- **PDO**: Requires installation.  
  [Installation Guide](http://php.net/manual/en/pdo.installation.php)

## Connection Requirements
To connect to MySQL, you need:  
1. Server name  
2. Username  
3. Password  
4. Database name