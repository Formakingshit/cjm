import { Symbol } from "../types";
import "./SlotMachine.css";

interface SlotMachineProps {
  symbols: (Symbol | "X")[];
  isSpinning: boolean;
}

const SlotMachine = ({ symbols, isSpinning }: SlotMachineProps) => {
  return (
    <div className="slot-machine">
      <div className="slots">
        {symbols.map((symbol, index) => (
          <div
            key={index}
            className={`slot ${isSpinning && symbol === "X" ? "spinning" : ""}`}
          >
            <span className="symbol">{symbol}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SlotMachine;
