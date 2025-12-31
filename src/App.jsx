import { useState } from "react";
import InputBox from "./components/InputBox";
import useCurrencyInfo from "./hooks/usecurrencyinfo";

function App() {
  const [amount, setAmount] = useState(0);
  const [fromCurrency, setFromCurrency] = useState("usd");
  const [toCurrency, setToCurrency] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(fromCurrency);
  const currencyOptions = Object.keys(currencyInfo);

  const swap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  const convert = () => {
    if (!currencyInfo[toCurrency]) return;
    setConvertedAmount(amount * currencyInfo[toCurrency]);
  };

  return (
    <div className="w-full h-screen flex justify-center items-center bg-cover bg-center bg-no-repeat" style={{
    backgroundImage:
      "url('https://png.pngtree.com/background/20230525/original/pngtree-stock-market-graph-with-neon-lights-picture-image_2736109.jpg')",
  }}>
      <div className="bg-white/20 backdrop-blur-lg p-8 rounded-3xl shadow-xl w-[450px]">
        
        {/* FROM BOX */}
        <InputBox
          label="From"
          amount={amount}
          onAmountChange={setAmount}
          onCurrencyChange={setFromCurrency}
          currencyOptions={currencyOptions}
          selectedCurrency={fromCurrency}
        />

        {/* SWAP BUTTON */}
        <div className="flex justify-center my-4">
          <button
            onClick={swap}
            className="bg-blue-600 text-white px-4 py-1 rounded-md shadow-md active:scale-95"
          >
            Swap
          </button>
        </div>

        {/* TO BOX */}
        <InputBox
          label="To"
          amount={convertedAmount}
          onCurrencyChange={setToCurrency}
          currencyOptions={currencyOptions}
          selectedCurrency={toCurrency}
          amountDisabled
        />

        {/* CONVERT BUTTON */}
        <button
          onClick={convert}
          className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg shadow-lg font-semibold active:scale-95"
        >
          Convert {fromCurrency.toUpperCase()} to {toCurrency.toUpperCase()}
        </button>
      </div>
    </div>
  );
}

export default App;

