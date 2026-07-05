class bankAccount {
  constructor(name, accountType) {
    this.name = name;
    this.accountNumber = this.generateAccountNumber();
    this.balance = 0;
    this.status = "active";

    if (accountType !== "Current" && accountType !== "Savings") {
      console.log("Invalid account type");
      this.accountType = null;
    } else {
      this.accountType = accountType;
    }
  }

  generateAccountNumber() {
    let accountNum = "";
    for (let i = 0; i < 10; i++) {
      let randomNumber = Math.floor(Math.random() * 10);
      accountNum = accountNum + randomNumber;
    }
    return accountNum;
  }

  checkStatus() {
    if (this.status === "active") {
      console.log("Active");
    } else {
      console.log("Not active");
    }
  }

  freeze(actor) {
    if (actor !== "bank") {
      console.log("only the bank can freeze an account");
      return;
    }
    this.status = "frozen";
    console.log(`${this.name} account has been frozen`);
  }

  deactivate(actor) {
    if (actor !== "bank" && actor !== "customer") {
      console.log("Invalid actor");
      return;
    }
    this.status = "deactivated";
    console.log(`${this.name}'s account has been deactivated`);
  }

  activate(actor) {
    if (actor !== "bank") {
      console.log("Only the bank can reactivate an account");
      return;
    }
    this.status = "active";
    console.log(`${this.name} account has been reactivated`);
  }

  deposit(amount) {
    if (this.status !== "active") {
      console.log(`Cannot deposit, account is ${this.status}`);
      return;
    }
    if (amount <= 0) {
      console.log("You can't deposit less than $1");
      return;
    }
    this.balance = this.balance + amount;
    console.log(`${this.name} deposited ${amount}`);
    console.log(`New balance ${this.balance}`);
  }

  withdraw(amount) {
    if (this.status !== "active") {
      console.log(`Cannot withdraw, account is ${this.status}`);
      return;
    }
    if (amount <= 0) {
      console.log("You can't withdraw");
      return;
    }
    if (amount > this.balance) {
      console.log("Insufficient balance");
      return;
    }
    this.balance = this.balance - amount;
    console.log(`${this.name} withdrew ${amount}`);
    console.log(`New balance ${this.balance}`);
  }
}