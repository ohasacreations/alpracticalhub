x = int(input("Enter an integer → "))
while x != 0:
    bn = ""
    while x > 1:
        quotient = x // 2
        remainder = x % 2
        bn = str(remainder) + bn
        x = quotient
    bn = str(x) + bn
    print("Binary Number:", bn)
    x = int(input("Enter an integer → "))