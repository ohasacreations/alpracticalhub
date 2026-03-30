# Awnser for part (a)
# For-loop version
L = [12, 15, 10, 18, 9, 20]
k = 15

n = len(L)
total = 0
count = 0

for i in range(n):
    if L[i] < k:
        count += 1
        total += L[i]

if count > 0:
    average = total / count
    print("Average age (for-loop):", average)
else:
    print("No students below age", k)

# While-loop version
L = [12, 15, 10, 18, 9, 20]
k = 15

n = len(L)
total = 0
count = 0
i = 0

while i < n:
    if L[i] < k:
        count += 1
        total += L[i]
    i += 1

if count > 0:
    average = total / count
    print("Average age (while-loop):", average)
else:
    print("No students below age", k)

#------------------------------------------------------------------------------
#Awsner for part (b)

inL1 = input("Enter the elements in L1: ")
L1 = [int(x) for x in inL1.split()]

inL2 = input("Enter the elements in L2: ")
L2 = [int(x) for x in inL2.split()]

count = 0
for i1 in L1:
    for i2 in L2:
        if i1 == i2:
            count += 1

print("Number of common elements:", count)

