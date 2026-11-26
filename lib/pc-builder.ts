export type PcBuilderSlot =
  "cpu" | "motherboard" | "ram" | "storage" | "gpu" | "psu" | "casing" | "cooler" | "monitor";

export interface PcBuildPart {
  id: string;
  name: string;
  price: number;
  specs: Record<string, string>;
}

export type PcBuildSelection = Partial<Record<PcBuilderSlot, PcBuildPart>>;

export interface CompatibilityIssue {
  severity: "error" | "warning";
  message: string;
}

function parseWatts(val?: string): number {
  if (!val) return 0;
  const match = val.match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}

export function evaluatePcBuild(selection: PcBuildSelection): {
  issues: CompatibilityIssue[];
  estimatedWattage: number;
  totalPrice: number;
  isCompatible: boolean;
} {
  const issues: CompatibilityIssue[] = [];
  const { cpu, motherboard, ram, gpu, psu, casing, cooler, storage, monitor } = selection;

  // 1. CPU <-> Motherboard Socket
  if (cpu && motherboard) {
    const cpuSocket = cpu.specs["Socket"];
    const mbSocket = motherboard.specs["Socket"];
    if (cpuSocket && mbSocket && cpuSocket !== mbSocket) {
      issues.push({
        severity: "error",
        message: `CPU socket (${cpuSocket}) does not match Motherboard socket (${mbSocket}).`,
      });
    }
  }

  // 2. Motherboard <-> RAM DDR Type
  if (motherboard && ram) {
    const mbDdr = motherboard.specs["DDR Type"];
    const ramDdr = ram.specs["DDR Type"];
    if (mbDdr && ramDdr && !mbDdr.includes(ramDdr)) {
      issues.push({
        severity: "error",
        message: `Motherboard requires ${mbDdr}, but selected RAM is ${ramDdr}.`,
      });
    }
  }

  // 3. CPU <-> RAM DDR Type
  if (cpu && ram) {
    const cpuDdr = cpu.specs["DDR Type"];
    const ramDdr = ram.specs["DDR Type"];
    if (cpuDdr && ramDdr && !cpuDdr.includes(ramDdr)) {
      issues.push({
        severity: "error",
        message: `CPU supports ${cpuDdr}, which is incompatible with ${ramDdr} RAM.`,
      });
    }
  }

  // 4. Motherboard <-> Casing Form Factor
  if (motherboard && casing) {
    const mbForm = motherboard.specs["Form Factor"];
    const caseForm = casing.specs["Form Factor"];
    if (mbForm === "ATX" && caseForm === "Micro-ATX") {
      issues.push({
        severity: "error",
        message: `ATX motherboard does not fit inside a Micro-ATX casing.`,
      });
    }
  }

  // 5. Cooler <-> CPU Socket
  if (cpu && cooler) {
    const cpuSocket = cpu.specs["Socket"];
    const coolerSockets = cooler.specs["Socket"];
    if (cpuSocket && coolerSockets && !coolerSockets.includes(cpuSocket)) {
      issues.push({
        severity: "error",
        message: `Cooler does not support CPU socket ${cpuSocket}.`,
      });
    }
  }

  // 6. Estimated Wattage & PSU Check
  const baseOverhead = Object.keys(selection).length > 0 ? 45 : 0;
  const estimatedWattage =
    baseOverhead +
    parseWatts(cpu?.specs["TDP"]) +
    parseWatts(gpu?.specs["TDP"]) +
    parseWatts(ram?.specs["TDP"]) +
    parseWatts(storage?.specs["TDP"]) +
    parseWatts(cooler?.specs["TDP"]);

  if (psu) {
    const psuWatts = parseWatts(psu.specs["Wattage"]);
    if (psuWatts > 0 && estimatedWattage > psuWatts) {
      issues.push({
        severity: "error",
        message: `Estimated system draw (${estimatedWattage}W) exceeds PSU capacity (${psuWatts}W).`,
      });
    } else if (psuWatts > 0 && estimatedWattage > psuWatts * 0.8) {
      issues.push({
        severity: "warning",
        message: `Estimated load (${estimatedWattage}W) is above 80% of PSU capacity (${psuWatts}W). Consider a higher wattage PSU.`,
      });
    }
  }

  const totalPrice = [cpu, motherboard, ram, storage, gpu, psu, casing, cooler, monitor].reduce(
    (sum, part) => sum + (part?.price ?? 0),
    0
  );

  return {
    issues,
    estimatedWattage,
    totalPrice,
    isCompatible: issues.every((i) => i.severity !== "error"),
  };
}
