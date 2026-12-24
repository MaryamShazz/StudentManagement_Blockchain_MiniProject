
const fs = require("fs");
const solc = require("solc");
const { ethers } = require("ethers");

async function main() {

    const provider = new ethers.JsonRpcProvider(
        "http://127.0.0.1:8545"
    );

    const signer = await provider.getSigner(0);

    console.log("Connected to Ganache!");
    console.log("Account:", await signer.getAddress());

    const source = fs.readFileSync(
        "./contracts/StudentManagement.sol",
        "utf8"
    );

    const input = {
        language: "Solidity",
        sources: {
            "StudentManagement.sol": {
                content: source
            }
        },
     
        settings: {
    evmVersion: "paris",
    outputSelection: {
        "*": {
            "*": ["abi", "evm.bytecode"]
        }
    }
}
    };

    const compiled = JSON.parse(
        solc.compile(JSON.stringify(input))
    );

    if (compiled.errors) {
        const errors = compiled.errors.filter(
            e => e.severity === "error"
        );

        if (errors.length > 0) {
            throw new Error(
                errors.map(e => e.formattedMessage).join("\n")
            );
        }
    }

    const contractData =
        compiled.contracts["StudentManagement.sol"]
        ["StudentManagement"];

    console.log("Contract compiled successfully!");

    const factory = new ethers.ContractFactory(
        contractData.abi,
        contractData.evm.bytecode.object,
        signer
    );

    const contract = await factory.deploy();

    await contract.waitForDeployment();

    console.log("Contract deployed successfully!");
    console.log("Contract Address:", await contract.getAddress());

    let tx = await contract.addStudent(
        101,
        "Maryam Shahzad",
        22,
        "Computer Science"
    );

    await tx.wait();

    console.log("Student added successfully!");

    tx = await contract.updateStudent(
        101,
        "Maryam Shahzad",
        23,
        "Cyber Security"
    );

    await tx.wait();

    console.log("Student updated successfully!");

    const student = await contract.getStudent(101);

    console.log("\n--- Student Information ---");
    console.log("ID:", student[0].toString());
    console.log("Name:", student[1]);
    console.log("Age:", student[2].toString());
    console.log("Department:", student[3]);

    // Test 1: Try to retrieve a student who does not exist
try {
    await contract.getStudent(999);
    console.log("Validation failed: Non-existing student retrieved.");
} catch (error) {
    console.log("Validation passed: Cannot retrieve a non-existing student.");
}

// Test 2: Try to update a student who does not exist
try {
    const tx2 = await contract.updateStudent(
        999,
        "Test Student",
        20,
        "Computer Science"
    );
    await tx2.wait();
    console.log("Validation failed: Non-existing student updated.");
} catch (error) {
    console.log("Validation passed: Cannot update a non-existing student.");
}

}

main().catch(console.error);
