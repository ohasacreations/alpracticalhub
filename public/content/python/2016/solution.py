price_due = 0.0
# Unit prices indexed by food type (1–10)
IP = [10.00, 12.00, 15.00, 10.00, 25.00, 45.00, 50.00, 25.00, 10.00, 12.00]

print("Enter food type (1–10). Enter 0 to finish.")

FT = int(input("Enter food type: "))
while FT != 0:
    if 1 <= FT <= 10:
        IQ = int(input("Enter item quantity: "))
        price_due += IP[FT - 1] * IQ
    else:
        print("Invalid food type. Please enter a number between 1 and 10.")
    FT = int(input("Enter food type: "))

print(f"Total payment due: Rs {price_due:.2f}")