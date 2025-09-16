// utils/TestData.ts
export class TestData {
  static randomNumber(length: number = 4): string {
    return Math.floor(
      Math.random() * Math.pow(10, length)
    ).toString();
  }

  static randomEmail(prefix: string = "testuser"): string {
    return `${prefix}${this.randomNumber()}@gmail.com`;
  }

  static randomPhone(): string {
    return `+92300${this.randomNumber(7)}`;
  }

  static randomName(prefix: string = "Test"): string {
    return `${prefix}${this.randomNumber(3)}`;
  }
  static randomPrice(min: number = 10, max: number = 100): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  static randomDuration(min: number = 1, max: number = 8): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  static randomDescription(prefix: string = "Service Description"): string {
    return `${prefix} ${this.randomNumber(5)}`;
  }

}
