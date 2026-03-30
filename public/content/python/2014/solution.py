def fact():
    n = int(input("Enter a number: "))
    result = 1
    while n > 1:
        result *= n
        n -= 1
    print("Factorial:", result)