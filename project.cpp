// Student Marks Analyzer      
    //  Concepts Used: Arrays, Sorting (Bubble/Selection/Quick),  Searching (Linear/Binary)
    //   Functions
    //   Features:      
    //   Input and store marks of students
    //   Calculate average, maximum, and minimum marks
    //   Sort marks in ascending or descending order
    //   Search for a specific student's marks

#include <iostream>
#include <string>
using namespace std;
const int MAX = 100;

struct Student {
    string name;
    int marks;
};

void inputStudents(Student s[], int &n) {
    cout << "Enter no. of students: ";
    cin >> n;
    for (int i = 0; i < n; i++) {
        cout << "Enter name of student " << i + 1 << ": ";
        cin >> s[i].name;
        cout << "Enter marks of " << s[i].name << ": ";
        cin >> s[i].marks;
    }
}

void displayStudents(Student s[], int n) {
    cout << "\nStudent Records:\n";
    for (int i = 0; i < n; i++) {
        cout << s[i].name << " - " << s[i].marks << endl;
    }
}

void calculateStats(Student s[], int n) {
    int sum = 0, maxMarks = s[0].marks, minMarks = s[0].marks;
    for (int i = 0; i < n; i++) {
        sum += s[i].marks;
        if (s[i].marks > maxMarks) maxMarks = s[i].marks;
        if (s[i].marks < minMarks) minMarks = s[i].marks;
    }
    float average = (float)sum / n;
    cout << "\nAverage Marks: " << average;
    cout << "\nHighest Marks: " << maxMarks;
    cout << "\nLowest Marks: " << minMarks << endl;
}

void bubbleSort(Student s[], int n, bool asc = true) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if ((asc && s[j].marks > s[j+1].marks) || (!asc && s[j].marks < s[j+1].marks)) {
                swap(s[j], s[j+1]);
            }
        }
    }
}

void searchByName(Student s[], int n, string searchName) {
    bool found = false;
    for (int i = 0; i < n; i++) {
        if (s[i].name == searchName) {
            cout << "\nMarks of " << searchName << ": " << s[i].marks << endl;
            found = true;
            break;
        }
    }
    if (!found) {
        cout << "\nStudent " << searchName << " not found!" << endl;
    }
}

int main() {
    Student students[MAX];
    int totalStudents;
    int choice;
    string searchName;

    inputStudents(students, totalStudents);

    do {
        // cout << "\n--- Student Marks Analyzer Menu ";
        // cout << "1. Display All Students\n";
        // cout << "2. Calculate Average, Max, Min Marks";
        // cout << "3. Sort Marks (Ascending)";
        // cout << "4. Sort Marks (Descending)";
        // cout << "5. Search by Student Name";
        // cout << "6. Exit\n";
        cout << "Enter your choice: ";
        cin >> choice;

        switch (choice) {
            case 1:
                displayStudents(students, totalStudents);
                break;
            case 2:
                calculateStats(students, totalStudents);
                break;
            case 3:
                bubbleSort(students, totalStudents, true);
                cout << "\nSorted in Asc Order.\n";
                displayStudents(students, totalStudents);
                break;
            case 4:
                bubbleSort(students, totalStudents, false);
                cout << "\nSorted in Desc Order.\n";
                displayStudents(students, totalStudents);
                break;
            case 5:
                cout << "Enter name to search: ";
                cin >> searchName;
                searchByName(students, totalStudents, searchName);
                break;
            case 6:
                cout << "Exiting...\n";
                break;
            default:
                cout << "Invalid choice. Try again!\n";
        }

    } while (choice != 6);

    return 0;
}
