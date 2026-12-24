# Student Management Smart Contract

## Introduction
This project implements a Student Management System using Solidity and the Ethereum blockchain.

## Technologies Used
- Solidity
- Node.js
- Ethers.js
- Solc
- Ganache
- Visual Studio Code

## Student Structure
Each student record contains:
- ID
- Name
- Age
- Department

## Smart Contract Functions

### 1. addStudent()
Adds a new student to the blockchain and prevents duplicate student IDs.

### 2. updateStudent()
Updates the details of an existing student. The function checks whether the student exists before making changes.

### 3. getStudent()
Retrieves student information using the student ID. It prevents access to records that do not exist.

## Validation
The contract uses `require()` statements to:
- Prevent duplicate student records.
- Prevent updating non-existing students.
- Prevent retrieving non-existing students.

## Deployment
The contract is compiled using Solc and deployed to a local Ganache blockchain.

Run the project using:

```bash
npm install
node index.js
```

## Author
Maryam Shahzad  
BSCS — SZABIST Islamabad