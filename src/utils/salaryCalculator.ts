export const calculateTax = (grossSalary: number): number => {
    const annual = grossSalary * 12;
  
    if (annual <= 300000) return 0;
    if (annual <= 600000) return annual * 0.05;
    if (annual <= 1000000) return annual * 0.10;
    return annual * 0.15;
  };
  
  export const calculateSalary = ({
    grossSalary,
    basicSalary,
    fullDays,
    halfDays,
    workingDays,
    deductions,
  }: any) => {
    
    const dailyWage = grossSalary / workingDays;
  
    const fullPay = fullDays * dailyWage;
    const halfPay = halfDays * (dailyWage / 2);
  
    const pf = basicSalary * 0.12;
    const tax = calculateTax(grossSalary) / 12; // Monthly tax
  
    const totalSalary = fullPay + halfPay;
    const netSalary = totalSalary - tax - pf - deductions;
  
    return {
      grossSalary,
      fullDays,
      halfDays,
      pf,
      tax,
      totalSalary,
      netSalary,
    };
  };