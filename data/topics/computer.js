/* Computer Knowledge (Tier-II Section-III) — Structured Atlas */
window.SSC_TOPICS_PARTS = window.SSC_TOPICS_PARTS || {};
window.SSC_TOPICS_PARTS.CK = [
  {
    id: "ck-arch", subject: "CK", tier: "Tier-II", status: "Core", estMin: 25,
    title: "Computer Architecture & Memory",
    summary: "CPU, input/output devices, memory & organisation, backup devices, ports, Windows Explorer, and keyboard shortcuts.",
    subtopics: ["CPU, I/O devices & memory hierarchy", "Backup devices & hardware ports", "Windows Explorer", "Keyboard shortcuts"],
    coreRule: "Speed hierarchy (fastest→slowest): Registers > Cache (L1/L2/L3) > RAM > SSD > HDD.",
    facts: [
      "Temporary memory (cleared when power turns off): RAM (SRAM = cache, DRAM = main memory). Permanent memory: ROM, SSD, HDD.",
      "1 Byte = 8 bits | 1 Nibble = 4 bits | 1 KB = 1024 Bytes (binary convention).",
      "CPU follows Fetch → Decode → Execute cycle."
    ],
    trap: "PROM/EPROM/EEPROM are all types of ROM (non-volatile)."
  },
  {
    id: "ck-os", subject: "CK", tier: "Tier-II", status: "Core", estMin: 20,
    title: "Operating Systems & MS Office",
    summary: "OS functions, file systems, MS Word/Excel/PowerPoint core formulas and shortcuts.",
    coreRule: "Excel formula ALWAYS starts with '='. '$A$1' locks both row and column.",
    facts: [
      "Common Excel functions: SUM, AVERAGE, COUNT, COUNTA, IF, VLOOKUP, MIN, MAX.",
      "Word: Ctrl+B/I/U, Ctrl+E (center), Ctrl+J (justify), Ctrl+H (replace), Ctrl+K (hyperlink).",
      "PowerPoint: F5 (from start), Shift+F5 (from current slide)."
    ],
    trap: "Ctrl+J is Justify in Word, NOT Downloads."
  },
  {
    id: "ck-net", subject: "CK", tier: "Tier-II", status: "Core", estMin: 25,
    title: "Networking & Internet Protocols",
    summary: "Browsing, searching, downloading/uploading, managing e-mail, e-banking, OSI 7 layers, TCP/UDP, IP addressing, DNS, HTTP/HTTPS, and LAN/WAN topologies.",
    subtopics: ["Web browsing, searching & file transfers", "E-mail management & e-banking", "Networking devices & protocols", "OSI layers, IPv4/IPv6 & ports"],
    coreRule: "OSI Layers (1→7): Physical, Data Link, Network, Transport, Session, Presentation, Application.",
    facts: [
      "Common Ports: HTTP 80, HTTPS 443, FTP 21, SSH 22, SMTP 25, DNS 53.",
      "IPv4 = 32 bits (4 octets); IPv6 = 128 bits (hexadecimal).",
      "Devices: Hub (L1), Switch (L2/MAC), Router (L3/IP)."
    ],
    trap: "DNS translates domain names to IP addresses (not the reverse)."
  },
  {
    id: "ck-sec", subject: "CK", tier: "Tier-II", status: "Core", estMin: 20,
    title: "Cyber Security & Malware",
    summary: "Virus, worm, trojan, ransomware, phishing, firewall, and encryption basics.",
    coreRule: "Virus needs a host file & user action; Worm self-replicates across networks automatically.",
    facts: [
      "Trojan Horse: disguises itself as legitimate software.",
      "Ransomware: encrypts user files and demands payment.",
      "Phishing: fraudulent messages designed to steal credentials/banking details.",
      "Symmetric key = same key (AES); Asymmetric = public/private pair (RSA)."
    ],
    trap: "Spyware silently logs/steals activity (e.g., keyloggers) rather than encrypting disks."
  },
  {
    id: "ck-db", subject: "CK", tier: "Tier-II", status: "Core", estMin: 20,
    title: "Database Basics & DBMS",
    summary: "Tables, rows (tuples), columns (attributes), Primary Key, Foreign Key, and basic SQL commands.",
    coreRule: "A Primary Key uniquely identifies every row and can NEVER be NULL or duplicated.",
    facts: [
      "Row = Tuple / Record. Column = Attribute / Field. Table = Relation.",
      "SQL DDL: CREATE, ALTER, DROP. DML: SELECT, INSERT, UPDATE, DELETE.",
      "A Foreign Key links one table to the Primary Key of another table."
    ],
    trap: "DELETE removes rows (can use WHERE); DROP deletes the entire table structure."
  }
];
