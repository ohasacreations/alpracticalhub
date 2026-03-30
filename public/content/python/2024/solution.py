#Awnser for part (a)
def calculate(n):
    result = 0
    for i in range(1, n+1):
        for j in range(i):
            result += i * j
    return result

print(calculate(4))

#Awnser for part (b)
reversed_binary = ''

n = float(input("Enter a whole number: "))
if (n % 1 != 0):
    exit("Please enter a whole number.")
n = int(n)        # convert n to an integer
if (n == 0):
    print(n)

while n >= 1:
    reversed_binary = reversed_binary + str(n % 2)
    n = n // 2

binary = reversed_binary[::-1]
print(binary)

#Awnser for part (c)
def item_selector(remainder, weights, values, names):
    n = len(weights)   # A = n, B = weights
    merged = [(values[i], weights[i], names[i], i) for i in range(n)]
    print("Merged:", merged)
    merged.sort(reverse=True, key=lambda x: x[0])
    print("Sorted records:", merged)

    res = ''           # C = res
    for value, weight, name, index in merged:
        if remainder >= weight:
            res = res + name + ' '       # D = res
            remainder = remainder - weight  # E = remainder, F = remainder, G = weight
    return res

# Input:
bag_capacity = 50
weights = [49, 10, 35]
values = [60, 100, 120]
names = ["Laptop", "Book", "Clothes"]

selected = item_selector(bag_capacity, weights, values, names)  # H = item_selector
print("Selected items:", selected)  # I = selected