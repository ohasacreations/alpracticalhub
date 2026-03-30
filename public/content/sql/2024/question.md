# 2024 AL Practical - SQL

This is the question for 2024.
Consider the following description relevant to a database that is to be developed for a fuel
eeeeeeestation to manage the details of customer transactions:
• Each customer [Customer] has a unique identifier [Cid], a name [Cname] (consisting of
a first name [Cfname] and a surname [Csname]) and a phone number [Cphone]. Each
customer may have multiple phone numbers. Each customer owns [owns] one or more
vehicles.
• Each vehicle [Vehicle] has a unique vehicle number [Vno] and a model [Vmodel]. Each
vehicle is owned by only one customer.
• The fuel station sells several petrol types [Petrol]. Each petrol type has a unique identifier [Pid]
and a price per liter [Pprice].
• Different petrol types can be purchased for a vehicle [purchases], and each petrol type
may be purchased for multiple vehicles.
• Each petrol purchase is recorded with a vehicle number [Vno], a petrol type identifier
[Pid], the quantity of petrol sold [Sqty] and the date of sale [Sdate].
• Each employee [Employee] has a unique number [Eno], a name [Ename], a position
[Eposition] and a type [Etype] (which could be either full-time or part-time). An employee
may sell [sells] multiple petrol types. Each petrol type can be sold by many employees.