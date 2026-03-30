#Awnser for part (b)
def bubbleSort(nList):
    for pNumber in range(0, len(nList)-1):   # P=0, Q=len(nList)-1, R=1
        for i in range(len(nList)-1):        # S = for i in range(len(nList)-1):
            if nList[i] > nList[i+1]:
                temp = nList[i]
                nList[i] = nList[i+1]        # T
                nList[i+1] = temp            # U

#Awnser for part (c)
# currency notes used in Sri Lanka
notes = [5000,1000,500,100,50,20]
# total notes required from each currency note type
totals = [0,0,0,0,0,0]

file = open('employees.txt','r')

while True:
    required = [0,0,0,0,0,0] # notes required for employee

    line = file.readline()
    if not line:
        break

    empDetails = line.split()
    netpay = int(float(empDetails[1]))
    if netpay < 0:
        continue

    print("\n")
    print(empDetails[0],"Net pay =",netpay)
    topay = netpay
    i = 0
    while topay > 0:
        required[i] = topay//notes[i]
        totals[i] = totals[i] + required[i]
        topay = topay%notes[i]
        i = i + 1

    # print employee netpay breakdown
    for i in range(0, len(required)):
        print("Rs.",notes[i],":", required[i])

file.close()

print("\nTOTAL REQUIREMENT: ")
for i in range(0, len(totals)):
    print("Rs.",notes[i],":",totals[i])