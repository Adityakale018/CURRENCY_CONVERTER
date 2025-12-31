import React from "react";

const InputBox = ({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectedCurrency = "usd",
  amountDisabled = false,
  currencyDisabled = false,
}) => {
  return (
    <div className="bg-white p-4 rounded-lg flex items-center justify-between shadow-md gap-2">
      {/* Left Input Section */}
      <div className="w-1/2">
        <label className="text-gray-500 text-sm inline-block">{label}</label>
        <input
          type="number"
          placeholder="0"
          className="w-full bg-transparent border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500"
          value={amount}
          onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
          disabled={amountDisabled}
        />
      </div>

      {/* Right Currency Dropdown */}
      <div className="w-1/2 text-right">
        <p className="text-gray-500 text-sm">Currency Type</p>
        <select
          className="w-full bg-transparent border border-gray-300 rounded-md px-3 py-2 focus:outline-none cursor-pointer"
          value={selectedCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          disabled={currencyDisabled}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default InputBox;

