# Assumptions:
# - Present reading >= Previous reading
# - Household number is a string or integer
# - Units consumed is non-negative

hno = input("Enter household number -> ")
rpast = int(input("Last meter reading -> "))
rpresent = int(input("Present meter reading -> "))

unitsUsed = rpresent - rpast

if unitsUsed > 64:
    payment = 64 * 5.00 + (unitsUsed - 64) * 10.00
else:
    payment = unitsUsed * 5.00

print(f"Household No: {hno}")
print(f"Units Consumed: {unitsUsed}")
print(f"Total Payment: Rs {payment:.2f}")