with open("marks.txt", "w") as f:
    index_no = int(input("Enter the next index no (-1 to stop): "))
    while index_no != -1:
        x = input("Enter the first mark: ")
        y = input("Enter the second mark: ")
        z = input("Enter the third mark: ")
        data = f"{index_no},{x},{y},{z}\n"
        f.write(data)
        index_no = int(input("Enter the next index no (-1 to stop): "))