"use strict";

const formatName = (firstName, lastName) => {
  return `${firstName} ${lastName}`;
};

const getGreeting = (timeOfDay) => {
  return `Good ${timeOfDay}`;
};

const createGreeting = (firstName, lastName, timeOfDay) => {
  const name = formatName(firstName, lastName);
  const greeting = getGreeting(timeOfDay);

  return `${greeting}, ${name}`;
};

console.log(createGreeting("Ava", "Stone", "morning"));
console.log(createGreeting("Noah", "Kim", "evening"));
console.log(createGreeting("Mina", "Patel", "afternoon"));
