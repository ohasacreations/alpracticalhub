#Awnser for part (b)

# Method 1
def Party_method1(studentName, foodItem):
    if ((studentName[0] == foodItem[0]) and
        (studentName[len(studentName)-1] == foodItem[len(foodItem)-1])):
        return "True"
    else:
        return "False"


# Method 2
def Party_method2(name, food):
    if name[0] == food[0] and name[-1] == food[-1]:
        a = "True"
    else:
        a = "False"
    return a


# Method 3
def Party_method3(name, food):
    a = "False"
    if name[0] == food[0]:
        if name[-1] == food[-1]:
            a = "True"
    return a

# Method 4
def Party_method4(studentName, foodItem):
    return studentName[0] == foodItem[0] and studentName[len(studentName)-1] == foodItem[len(foodItem)-1]


# Method 5
def Party_method5(studentName, foodItem):
    return studentName[0] == foodItem[0] and studentName[-1] == foodItem[-1]


#Awnser for part (c)

# Method 1: Using i from 1 to n
def method1(n):
    i = 1
    fac = 1
    while i <= n:
        fac = fac * i
        i = i + 1
    return fac

# Method 2: Decreasing n until 0
def method2(n):
    fac = 1
    while n > 0:
        fac = fac * n
        n = n - 1
    return fac

# Method 3: Using i with condition i > n
def method3(n):
    i = 1
    fac = 1
    while not (i > n):
        fac = fac * i
        i = i + 1
    return fac

# Method 4: Decreasing n with condition n <= 0
def method4(n):
    fac = 1
    while not (n <= 0):
        fac = fac * n
        n = n - 1
    return fac
