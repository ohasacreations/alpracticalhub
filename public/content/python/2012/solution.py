datasummary = {}
datakeys = []

def readdata():
    global datakeys, datasummary
    f1 = open('input.txt', 'r')
    line = f1.readline()
    while line:
        data = line.strip().split(",")
        for dataitem in data:
            if dataitem in datasummary:
                datasummary[dataitem] += 1
            else:
                datasummary[dataitem] = 1
                datakeys.append(dataitem)   # only add new keys
        line = f1.readline()
    f1.close()

def processdata():
    global datakeys
    # Instead of manual swapping, use Python’s sort
    datakeys.sort()

def printdata():
    global datakeys, datasummary
    f2 = open('output.txt', 'w')
    for key in datakeys:
        f2.write('{}-{}\n'.format(key, datasummary[key]))
    f2.close()

readdata()
processdata()
printdata()