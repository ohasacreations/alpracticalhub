#Awnser for part (a)

# Method 1: For loop
N1 = int(input("Enter N1: "))
N2 = int(input("Enter N2: "))

print("Even numbers between", N1, "and", N2, ":")
for a in range(N1, N2 + 1):
    if a % 2 == 0:
        print(a)

# Method 2: While loop
N1 = int(input("Enter N1: "))
N2 = int(input("Enter N2: "))

print("Even numbers between", N1, "and", N2, ":")
a = N1
while a <= N2:
    if a % 2 == 0:
        print(a)
    a += 1


#Awsner for part (b)

# Inputs: L is a non-empty list of positive integers
#         K is a positive integer
# Every element in L is less than M, which is a large integer
# Output: the smallest element in L that is larger than K

# Read list input
inList = input("Enter the elements in L (space-separated): ")
L = [int(x) for x in inList.split()]

# Read K
K = int(input("Enter K: "))

# Initialize M as a large number
M = 1000
for i in L:
    if i > K and i < M:
        M = i

# If M was updated, print result
if M != 1000:
    print("Smallest element in L that is larger than K is", M)
else:
    print("No element in L is larger than K")