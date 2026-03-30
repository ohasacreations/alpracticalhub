# Awnser for part (a)

n = int(input("Enter number of students: "))
i = 1
total = 0

while i <= n:
    m = int(input(f"Enter marks of student {i}: "))
    total += m
    i += 1

average = total / n
print("Average mark of the class:", average)

# Awnser for part (b)
# Version 1: While loop with condition

n = int(input("Enter number of inputs: "))
a = 0

while n > 0:
    x = int(input("Enter a number: "))
    if x % 2 == 0:
        a += 1
    n -= 1

print("Number of even inputs:", a)

# Version 2: While True + break

n = int(input("Enter number of inputs: "))
a = 0

while True:
    if n <= 0:
        break
    x = int(input("Enter a number: "))
    if x % 2 == 0:
        a += 1
    n -= 1

print("Number of even inputs:", a)
