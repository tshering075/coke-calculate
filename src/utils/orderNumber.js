// Utility functions for order number management
let currentOrderNumber = 0;

export function getNextOrderNumber() {
  currentOrderNumber += 1;
  return currentOrderNumber;
}

export function getCurrentOrderNumber() {
  return currentOrderNumber || 0;
}

export function resetOrderNumber() {
  currentOrderNumber = 0;
}
