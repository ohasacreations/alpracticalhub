#awnser for part (a)
def find_max():
    max_val = -1
    n = 0
    
    while n < 100:
        x = int(input("Enter a number (-1 to stop): "))
        
        if x == -1:
            break
        
        if x > max_val:
            max_val = x
        
        n += 1
    
    print("Maximum value is:", max_val)

# Run the program
find_max()



#awnser for part (b)
# ListSearch.py
# Python 3.x program
# Input: L (a list of numbers), K (a number)
# Output: "True" if K is in L, "False" otherwise

# Read the list as space-separated numbers
L = input("Enter the list of numbers: ")
numList = [int(i) for i in L.split()]   # convert to integers

# Read the target number
K = int(input("Enter K, item to search: "))

n = len(numList)
i = 0

# Linear search loop
while i < n:
    if numList[i] == K:
        print("True")
        break
    i += 1

# If loop finishes without finding K
if not (i < n):
    print("False")