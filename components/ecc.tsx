import type { ChangeEvent } from "react";
import type { IJubPoint } from "../types";
import type React from "react";

interface CurvePointProps extends IJubPoint {
  label: string;
  onChange: (point: Partial<IJubPoint>) => void;
}

export const CurvePoint = ({ label, x, y, onChange }: CurvePointProps) => {
  const handleChange =
    (field: "x" | "y") => (event: ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value.trim();

      if (value === "") {
        onChange({ [field]: 0n });
        return;
      }

      try {
        const next =
          value.startsWith("0x") || value.startsWith("0X")
            ? BigInt(value)
            : BigInt(value);

        onChange({ [field]: next });
      } catch {
        // Ignore invalid input and leave the previous value unchanged.
      }
    };

  return (
    <div className="space-y-2">
      <div className="text-cyber-gray text-xs font-mono mb-1">{label}</div>
      <div className="grid grid-cols-1 gap-2">
        <label className="flex flex-col text-xs text-cyber-gray">
          <span className="mb-1 font-mono">x</span>
          <input
            type="text"
            className="bg-cyber-dark border border-cyber-green/30 rounded px-2 py-1 text-xs font-mono text-cyber-green focus:outline-none focus:border-cyber-green/70"
            value={x.toString()}
            onChange={handleChange("x")}
            placeholder="Enter x coordinate"
          />
        </label>
        <label className="flex flex-col text-xs text-cyber-gray">
          <span className="mb-1 font-mono">y</span>
          <input
            type="text"
            className="bg-cyber-dark border border-cyber-green/30 rounded px-2 py-1 text-xs font-mono text-cyber-green focus:outline-none focus:border-cyber-green/70"
            value={y.toString()}
            onChange={handleChange("y")}
            placeholder="Enter y coordinate"
          />
        </label>
      </div>
    </div>
  );
};

interface MathEquationProps {
  children: React.ReactNode;
}

export const MathEquation = ({ children }: MathEquationProps) => (
  <div className="bg-cyber-dark/40 border border-cyber-green/30 rounded-md px-3 py-2 font-mono text-cyber-gray text-sm overflow-x-auto">
    {children}
  </div>
);

interface PointOperationsProps {
  p1: IJubPoint;
  p2: IJubPoint;
}

export const PointOperations = ({ p1, p2 }: PointOperationsProps) => {
  const areEqual = p1.x === p2.x && p1.y === p2.y;

  return (
    <div className="mt-6 bg-cyber-dark/40 border border-cyber-green/30 rounded-lg p-4 space-y-3">
      <h4 className="text-cyber-green text-sm font-mono">
        Point Relationships
      </h4>
      <p className="text-xs text-cyber-gray font-mono">
        P1 = ({p1.x.toString()}, {p1.y.toString()})
      </p>
      <p className="text-xs text-cyber-gray font-mono">
        P2 = ({p2.x.toString()}, {p2.y.toString()})
      </p>
      <p className="text-xs text-cyber-gray font-mono">
        P1 and P2 are{" "}
        <span className={areEqual ? "text-cyber-green" : "text-cyber-red"}>
          {areEqual ? "identical" : "different"}
        </span>
        .
      </p>
      <p className="text-xs text-cyber-gray font-mono">
        This playground focuses on intuition rather than implementing the full
        BabyJubjub group law. You can explore how changing coordinates impacts
        the packed representation and relationships between points.
      </p>
    </div>
  );
};
