'''
Command to run: python EmailFilter.py
'''

import csv
import os

def main():

    filenames = ["originalList.csv", "removedList.csv", "filteredList.csv"]
    originalList = []
    removedListLower = []

    for file in filenames:

        if not os.path.exists(file):

            print(f"{file} not found. Please make sure that this file exists in your folder.")
            return

    # Reading:
    with open(filenames[0], 'r') as file:
        csv_reader = csv.reader(file)
        for row in csv_reader:
            originalList.append(row[0])

    with open(filenames[1], 'r') as file:
        csv_reader = csv.reader(file)
        for row in csv_reader:
            removedListLower.append(row[0].lower())

    # Writing:
    with open(filenames[2], 'w') as file:
        for email in originalList:
            if email.lower() not in removedListLower:
                file.write(email + "\n")

    print(f"Check {filenames[2]} for new emails.")



if __name__ == "__main__":

    main()


        
            