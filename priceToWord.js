export default function priceToWords(num) {
  if (num === 0) return "ноль сум";

  const ones = [
    "",
    "один",
    "два",
    "три",
    "четыре",
    "пять",
    "шесть",
    "семь",
    "восемь",
    "девять",
  ];

  const teens = [
    "десять",
    "одиннадцать",
    "двенадцать",
    "тринадцать",
    "четырнадцать",
    "пятнадцать",
    "шестнадцать",
    "семнадцать",
    "восемнадцать",
    "девятнадцать",
  ];

  const tens = [
    "",
    "",
    "двадцать",
    "тридцать",
    "сорок",
    "пятьдесят",
    "шестьдесят",
    "семьдесят",
    "восемьдесят",
    "девяносто",
  ];

  const hundreds = [
    "",
    "сто",
    "двести",
    "триста",
    "четыреста",
    "пятьсот",
    "шестьсот",
    "семьсот",
    "восемьсот",
    "девятьсот",
  ];

  function belowThousand(n) {
    let res = "";

    if (n >= 100) {
      res += hundreds[Math.floor(n / 100)] + " ";
      n %= 100;
    }

    if (n >= 10 && n <= 19) {
      res += teens[n - 10] + " ";
      return res.trim();
    }

    if (n >= 20) {
      res += tens[Math.floor(n / 10)] + " ";
      n %= 10;
    }

    if (n > 0) {
      res += ones[n] + " ";
    }

    return res.trim();
  }

  let result = "";

  const millions = Math.floor(num / 1_000_000);
  const thousands = Math.floor((num % 1_000_000) / 1_000);
  const rest = num % 1_000;

  if (millions > 0) {
    result += belowThousand(millions) + " миллионов ";
  }

  if (thousands > 0) {
    result += belowThousand(thousands) + " тысяч ";
  }

  if (rest > 0) {
    result += belowThousand(rest) + " ";
  }

  return result.trim() + " сум";
}
