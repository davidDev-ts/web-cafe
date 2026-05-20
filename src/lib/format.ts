const formatCurrency = (amount: number): string => {
  const price = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);

  return price;
};

const formatDate = (date: string): string => {
  const formatter = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return formatter.format(new Date(date));
};

export { formatCurrency, formatDate };
