// js/curriculum/ccn-unit1.js — CCN Unit 1 topic list (Batch 1: 7 live topics + 1 supplementary; physical-layer topics to follow)
export const GROUPS = {
    'tg-uses-hardware': [
      { id:'uses-of-computer-networks', title:'Uses of Computer Networks', desc:'Why we build networks: business, home and mobile uses, and the social issues they raise.', time:'14 min', href:'uses-of-computer-networks.html', status:'active' },
      { id:'network-hardware-pan-lan', title:'Network Hardware: PAN and LAN', desc:'Point-to-point and broadcast links, scale, topologies, Bluetooth PANs and LANs.', time:'13 min', href:'network-hardware-pan-lan.html', status:'active' },
      { id:'network-hardware-man-wan-internetworks', title:'Network Hardware: MAN, WAN and Internetworks', desc:'City-wide MANs, WANs and their subnets, VPN and ISP options, and internetworks.', time:'13 min', href:'network-hardware-man-wan-internetworks.html', status:'active' },
    ],
    'tg-software': [
      { id:'protocol-hierarchies-design-issues', title:'Protocol Hierarchies and Layer Design Issues', desc:'Layers, protocols, peers and interfaces, header flow and layer design issues.', time:'14 min', href:'protocol-hierarchies-design-issues.html', status:'active' },
      { id:'connection-oriented-connectionless-services', title:'Connection-Oriented vs Connectionless Service', desc:'Connection-oriented and connectionless services, service types and primitives.', time:'14 min', href:'connection-oriented-connectionless-services.html', status:'active' },
    ],
    'tg-models': [
      { id:'osi-reference-model', title:'The OSI Reference Model', desc:'The seven OSI layers, the principles behind them, and encapsulation.', time:'14 min', href:'osi-reference-model.html', status:'active' },
      { id:'tcp-ip-reference-model', title:'The TCP/IP Reference Model', desc:'TCP/IP layers and protocols, the five-layer model, and a comparison with OSI.', time:'15 min', href:'tcp-ip-reference-model.html', status:'active' },
    ],
    // Supplementary topics: extra pages beyond the syllabus (no quiz, not required for the certificate) — see js/curriculum/supplementary.js
    'tg-supplementary': [
      { id:'osi-tcpip-critiques', title:'OSI and TCP/IP Critiques', desc:'Why OSI lost to TCP/IP, weaknesses of the TCP/IP model, and four address levels.', time:'10 min', href:'osi-tcpip-critiques.html', status:'active', supplementary:true, related:'tcp-ip-reference-model' },
    ],
};

export const GROUP_LABELS = {
  'tg-uses-hardware': '🌐 Uses and Network Hardware',
  'tg-software': '🧱 Network Software',
  'tg-models': '📚 Reference Models',
  'tg-supplementary': 'Supplementary Topics — Beyond the Syllabus',
};
