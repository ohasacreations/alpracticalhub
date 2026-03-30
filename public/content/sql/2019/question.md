# 2019 AL Practical - SQL

This is the question for 2019.
A vehicle rental company has registered vehicle owners. Vehicles are obtained from the owners and
rented to the customers. Consider the following relations regarding the vehicle rental company.
A customer can rent more than one vehicle. Also, it is possible to rent one vehicle to many
customers at different instances. Each vehicle is owned by one owner and one owner can have more
than one vehicle.
I. Customer (Customer_NIC, Customer_Name, City, Postal_Code)
II. Vehicle_Owner (Owner_Id, Owner_Name, Contact_No)
III. Vehicle(Vehicle_Reg_No, Description, Owner_Id)
• The Customer relation contains customer’s national identity card number (NIC) which is
unique, name, city where he/she is living and the postal code of the city. A customer lives in
a single city and there are many customers in one city. The postal code depends on the city.
• The Vehicle_Owner relation contains the Owner_Id which is unique, owner’s name and the
contact number.
• The Vehicle relation contains the vehicle registration number which is unique, a description
about the vehicle and the Owner_Id.
A customer can rent more than one vehicle. Also, it is possible to rent one vehicle to many
customers at different instances. Each vehicle is owned by one owner and one owner can have more
than one vehicle.![alt text](image.png)