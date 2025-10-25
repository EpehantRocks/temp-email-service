import { randomBytes } from "node:crypto";

export const now = () => Date.now();

const firstNames = [
  "rahul", "priya", "amit", "anjali", "vikram", "sneha", "rohit", "pooja",
  "arjun", "divya", "karan", "neha", "raj", "kavya", "aditya", "ishita",
  "sanjay", "riya", "vishal", "meera", "rakesh", "swati", "deepak", "tanvi"
];

const lastNames = [
  "sharma", "kumar", "singh", "patel", "gupta", "verma", "yadav", "reddy",
  "desai", "joshi", "mehta", "shah", "nair", "iyer", "pillai", "rao",
  "patil", "kulkarni", "jain", "agarwal", "malhotra", "kapoor", "chopra", "bose"
];

const randomNum = () => Math.floor(Math.random() * 9999) + 1000;

export const randomLocalPart = () => {
  const firstName = pick(firstNames);
  const lastName = pick(lastNames);
  const number = randomNum();
  return `${firstName}.${lastName}${number}`;
};

export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
