interface PricingParams {
  basePrice: number;
  passengers: number;
  date: Date;
  time: string;
}

export const calculateTransferPrice = ({ basePrice, passengers, date, time }: PricingParams): number => {
  let finalPrice = basePrice;

  // Passenger multiplier
  if (passengers > 4) {
    finalPrice *= 1.5; // 50% increase for 5+ passengers
  }

  // Peak hours multiplier (6AM-9AM and 4PM-7PM)
  const hour = parseInt(time.split(":")[0]);
  if ((hour >= 6 && hour <= 9) || (hour >= 16 && hour <= 19)) {
    finalPrice *= 1.25; // 25% increase during peak hours
  }

  // Weekend multiplier
  const day = date.getDay();
  if (day === 0 || day === 6) {
    finalPrice *= 1.2; // 20% increase on weekends
  }

  // Early morning/late night multiplier (before 6AM or after 8PM)
  if (hour < 6 || hour >= 20) {
    finalPrice *= 1.3; // 30% increase for early/late transfers
  }

  console.log("Price calculation:", {
    basePrice,
    passengers,
    date,
    time,
    finalPrice,
  });

  return Math.round(finalPrice); // Round to nearest Rand
};