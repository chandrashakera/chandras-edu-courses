// js/curriculum/ldica-unit1.js — LDICA Unit 1 topic list (Batch 1: 7 live topics; special amplifiers, wave-shaping, comparators and regulators to follow)
export const GROUPS = {
    'tg-opamp': [
      { id:'ideal-op-amp', title:"The Ideal Op-Amp", desc:"What is inside an op-amp, ideal characteristics, equivalent circuit and open-loop use.", time:'13 min', href:'ideal-op-amp.html', status:'active' },
      { id:'op-amp-dc-characteristics', title:"Practical Op-Amp: Offset, Bias and Drift", desc:"Input offset voltage, bias and offset currents, total output offset, drift and CMRR.", time:'14 min', href:'op-amp-dc-characteristics.html', status:'active' },
      { id:'op-amp-ac-characteristics', title:"Op-Amp Frequency Response and Slew Rate", desc:"Open-loop frequency response, gain–bandwidth product, closed-loop bandwidth and slew rate.", time:'14 min', href:'op-amp-ac-characteristics.html', status:'active' },
      { id:'ic-741', title:"The 741 Op-Amp: Internal Stages and Features", desc:"Internal stages, features, pin connections and data-sheet values of the 741.", time:'15 min', href:'ic-741.html', status:'active' },
    ],
    'tg-basic-config': [
      { id:'non-inverting-amplifier', title:"Non-Inverting Amplifier and Voltage Follower", desc:"Voltage-series feedback, gain 1 + RF/R1, resistances and bandwidth, voltage follower.", time:'14 min', href:'non-inverting-amplifier.html', status:'active' },
      { id:'inverting-amplifier', title:"The Inverting Amplifier", desc:"Voltage-shunt feedback, gain −RF/R1, virtual ground, I-to-V converter and inverter.", time:'14 min', href:'inverting-amplifier.html', status:'active' },
      { id:'differential-amplifier', title:"The Differential Amplifier", desc:"One- and two-op-amp differential amplifiers, matching condition and CMRR from mismatch.", time:'14 min', href:'differential-amplifier.html', status:'active' },
    ],
};

export const GROUP_LABELS = {
  'tg-opamp': '🔺 Op-Amp Characteristics',
  'tg-basic-config': '🔁 Basic Op-Amp Configurations',
};
