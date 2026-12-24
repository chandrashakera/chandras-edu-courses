// js/curriculum/fes-unit1.js — FES Unit 1 topic list (Batch FES_U1_B1: 6 live topics)
export const GROUPS = {
    'tg-mpu-mcu': [
      { id:'8086-architecture', title:'8086 Microprocessor Architecture', desc:'BIU and EU, instruction queue, registers, flags, segmentation and addressing modes.', time:'12 min', href:'8086-architecture.html', status:'active' },
      { id:'8051-architecture', title:'8051 Microcontroller Architecture', desc:'Blocks, register banks, PSW, internal RAM and SFR map, interrupts, instruction groups.', time:'13 min', href:'8051-architecture.html', status:'active' },
    ],
    'tg-cortex-arch': [
      { id:'cortex-m3-introduction', title:'Microcontrollers and the Cortex-M3', desc:'MPU vs MCU, Arm licensing, the Cortex-M family, Cortex-M3 features and block diagram.', time:'9 min', href:'cortex-m3-introduction.html', status:'active' },
      { id:'cortex-m3-programming-model', title:'Cortex-M3 Programming Model', desc:'Register bank, MSP/PSP, xPSR and flags, mask and CONTROL registers, modes.', time:'12 min', href:'cortex-m3-programming-model.html', status:'active' },
    ],
    'tg-cortex-exc-isa': [
      { id:'cortex-m3-exceptions-reset', title:'Exceptions, Interrupts and Reset', desc:'Exception types and numbers, NVIC, vector table, faults and the reset sequence.', time:'12 min', href:'cortex-m3-exceptions-reset.html', status:'active' },
      { id:'cortex-m3-instruction-set-ual', title:'Cortex-M3 Instruction Set and UAL', desc:'Thumb-2, assembly syntax, UAL, suffixes and conditions, IT blocks, instruction groups.', time:'11 min', href:'cortex-m3-instruction-set-ual.html', status:'active' },
    ],
};

export const GROUP_LABELS = {
  'tg-mpu-mcu': '🧮 8086 and 8051',
  'tg-cortex-arch': '🧠 Cortex-M3 Architecture',
  'tg-cortex-exc-isa': '⚡ Exceptions and Instruction Set',
};
