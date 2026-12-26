/* ==========================================================================
   SSC CGL 2027 AIR-1 Studio — Computer Knowledge Complete Lessons (Tier-II)
   Covers: Architecture & Memory, OS & MS Office, Networking, Cybersecurity, DBMS
   ========================================================================== */
window.SSC_LESSONS = window.SSC_LESSONS || [];
window.SSC_LESSONS.push(
  {
    id: "les-ck-arch", subject: "CK", title: "Computer Fundamentals, Hardware & Memory",
    prereqs: [], shortGoal: "Understand CPU, RAM vs ROM, speed hierarchy, and storage units.",
    sessionMin: 12, nextLessonId: "les-ck-os",
    nextReason: "Next, master Operating Systems and MS Office shortcuts.",
    microUnits: [{ id: "mu-ck-1", title: "1. Speed hierarchy & RAM vs ROM", doneDefault: false }],
    step1Idea: ["A computer works like a desk: the CPU is your brain, RAM is your open desk space (clears when you turn off power), and SSD/HDD is your permanent cupboard."],
    hindiNote: "RAM अस्थायी मेमोरी है (बिजली जाने पर मिट जाती है)। ROM/SSD/HDD स्थायी मेमोरी हैं।",
    step2Everyday: ["1 Byte = 8 bits. 1 Nibble = 4 bits. 1 KB = 1024 Bytes."],
    step3HowItWorks: ["Speed fastest → slowest: Registers > Cache > RAM > SSD > HDD.", "CPU cycle: Fetch → Decode → Execute.", "ALU does math/logic; CU controls signals."],
    whyDetails: "Smaller memory closer to the CPU responds faster but holds less data.",
    extraExample: "PROM, EPROM, and EEPROM are all non-volatile types of ROM.",
    shortcut: "SRAM = fast Cache; DRAM = main RAM.",
    commonMistake: "Calling ROM temporary — ROM is PERMANENT (non-volatile)!",
    step4WorkedExamples: [
      { title: "Example 1", question: "How many bits in 1 Byte?", steps: ["8 bits."], answer: "8 bits" },
      { title: "Example 2", question: "Fastest memory?", steps: ["CPU Registers."], answer: "Registers" },
      { title: "Example 3", question: "Volatile memory?", steps: ["RAM (loses data on power off)."], answer: "RAM" }
    ],
    step5YourTurn: {
      q: "Which memory loses its data when power turns off?", opts: ["ROM", "SSD", "RAM", "HDD"], ans: 2,
      concept: "Volatile memory",
      okWhy: "RAM is temporary (volatile).",
      wrongWhy: "RAM clears on shutdown; ROM/SSD/HDD keep data.",
      simplerQ: { q: "1 Nibble = ___ bits?", opts: ["2", "4", "8"], ans: 1, why: "Half a byte = 4 bits." }
    },
    step6Harder: {
      q: "Correct order from FASTEST to SLOWEST:", opts: ["RAM > Cache > Registers", "Registers > Cache > RAM", "HDD > RAM > Cache", "Cache > Registers > RAM"], ans: 1,
      concept: "Memory hierarchy",
      okWhy: "Registers sit inside CPU, then Cache, then RAM.",
      wrongWhy: "Closer to CPU = faster: Registers > Cache > RAM > SSD > HDD."
    },
    step7SscApp: "2–4 easy marks in Tier-II Computer Knowledge.",
    step8Remember: ["1 Byte = 8 bits, 1 Nibble = 4 bits.", "Registers > Cache > RAM > SSD > HDD."],
    step9QuickTest: [
      { q: "1 KB equals:", opts: ["1000 Bytes", "1024 Bytes", "512 Bytes", "8 Bytes"], ans: 1, exp: "Binary convention: 1024 Bytes." },
      { q: "Brain of the computer:", opts: ["RAM", "CPU", "Monitor", "Mouse"], ans: 1, exp: "Central Processing Unit." },
      { q: "ALU stands for:", opts: ["Arithmetic Logic Unit", "Active Link Unit", "Auto Load Unit", "None"], ans: 0, exp: "Handles math & comparisons." }
    ]
  },
  {
    id: "les-ck-os", subject: "CK", title: "Operating Systems & MS Office Shortcuts",
    prereqs: ["les-ck-arch"], shortGoal: "Learn OS role and high-frequency MS Word, Excel & PowerPoint shortcuts.",
    sessionMin: 12, nextLessonId: "les-ck-db",
    nextReason: "Next, learn Database Basics (DBMS & SQL).",
    microUnits: [{ id: "mu-ck-2", title: "1. Excel formulas & Word shortcuts", doneDefault: false }],
    step1Idea: ["An Operating System (Windows, Linux, macOS, Android) manages hardware so apps can run smoothly."],
    hindiNote: "Excel में हर फ़ॉर्मूला '=' से शुरू होता है। Word में Ctrl+J का मतलब Justify है।",
    step2Everyday: ["In Excel, type `=SUM(A1:A5)` to add five cells instantly."],
    step3HowItWorks: ["Excel formulas ALWAYS start with `=`. `$A$1` locks both row and column.", "Word: Ctrl+E (center), Ctrl+J (justify), Ctrl+H (find & replace), Ctrl+K (hyperlink).", "PowerPoint: F5 (start slideshow), Shift+F5 (from current slide)."],
    whyDetails: "Absolute reference `$` stops Excel from shifting the cell when you copy a formula.",
    extraExample: "Ctrl+Z = Undo, Ctrl+Y = Redo.",
    shortcut: "F5 in PowerPoint = full slideshow from slide 1.",
    commonMistake: "Confusing Ctrl+J in Word (Justify) with Ctrl+J in a browser (Downloads).",
    step4WorkedExamples: [
      { title: "Example 1", question: "Every Excel formula starts with:", steps: ["'=' sign."], answer: "=" },
      { title: "Example 2", question: "Word shortcut to center text:", steps: ["Ctrl+E."], answer: "Ctrl+E" },
      { title: "Example 3", question: "Slide show from current slide:", steps: ["Shift+F5."], answer: "Shift+F5" }
    ],
    step5YourTurn: {
      q: "In MS Word, Ctrl+H opens:", opts: ["Help", "Hyperlink", "Find & Replace", "Header"], ans: 2,
      concept: "Word shortcuts",
      okWhy: "Ctrl+H = Replace; Ctrl+K = Hyperlink.",
      wrongWhy: "Memorize: Ctrl+H = Replace, Ctrl+J = Justify, Ctrl+K = Hyperlink.",
      simplerQ: { q: "Ctrl+C does:", opts: ["Cut", "Copy", "Paste"], ans: 1, why: "Copy." }
    },
    step6Harder: {
      q: "In Excel, `$B$2` is an example of:", opts: ["Relative reference", "Absolute reference", "Mixed reference", "Error"], ans: 1,
      concept: "Cell locking",
      okWhy: "Both column B and row 2 are locked with '$'.",
      wrongWhy: "'$' before both letter and number = absolute reference."
    },
    step7SscApp: "Most heavily tested section of Tier-II Computer Knowledge!",
    step8Remember: ["Excel starts with '='.", "Ctrl+E center, Ctrl+J justify, Ctrl+H replace.", "Shift+F5 = current slide."],
    step9QuickTest: [
      { q: "Ctrl+K in Word inserts:", opts: ["Image", "Hyperlink", "Table", "Page break"], ans: 1, exp: "Hyperlink." },
      { q: "F5 in PowerPoint starts show from:", opts: ["First slide", "Last slide", "Current slide", "None"], ans: 0, exp: "Slide 1." },
      { q: "Linux is an example of:", opts: ["Browser", "Operating System", "Antivirus", "Spreadsheet"], ans: 1, exp: "Open-source OS." }
    ]
  },
  {
    id: "les-ck-db", subject: "CK", title: "Database Basics & SQL Essentials",
    prereqs: ["les-ck-os"], shortGoal: "Understand tables, primary keys, foreign keys, and basic SQL words.",
    sessionMin: 10, nextLessonId: "les-ck-net",
    nextReason: "Next, learn Internet & Networking protocols.",
    microUnits: [{ id: "mu-ck-3", title: "1. Rows, columns & keys", doneDefault: false }],
    step1Idea: ["A database stores organized records in tables — just like a giant Excel sheet with strict rules."],
    hindiNote: "Primary Key हर पंक्ति (Row) की अनूठी पहचान है — यह न खाली (NULL) हो सकती है न दोहराई जा सकती है।",
    step2Everyday: ["Your Aadhaar number or exam Roll Number is a Primary Key: unique for every person."],
    step3HowItWorks: ["Row = Tuple/Record. Column = Attribute/Field.", "Primary Key = unique, NOT NULL.", "SQL: SELECT reads data, INSERT adds, UPDATE edits, DELETE removes rows, DROP deletes the whole table."],
    whyDetails: "Unique keys prevent duplicate student/bank records.",
    extraExample: "Foreign Key links one table to another table's Primary Key.",
    shortcut: "DELETE = rows only; DROP = whole table structure.",
    commonMistake: "Thinking Primary Key can be empty (NULL).",
    step4WorkedExamples: [
      { title: "Example 1", question: "Another name for a row?", steps: ["Tuple / Record."], answer: "Tuple" },
      { title: "Example 2", question: "Can Primary Key be NULL?", steps: ["Never."], answer: "No" },
      { title: "Example 3", question: "Command to read rows?", steps: ["SELECT."], answer: "SELECT" }
    ],
    step5YourTurn: {
      q: "Which key uniquely identifies every row in a table?", opts: ["Foreign Key", "Primary Key", "Backup Key", "Temp Key"], ans: 1,
      concept: "Keys",
      okWhy: "Primary Key is unique and never NULL.",
      wrongWhy: "Primary Key identifies rows; Foreign Key links tables.",
      simplerQ: { q: "A column in a table is called a:", opts: ["Tuple", "Attribute", "Key"], ans: 1, why: "Column = Attribute/Field." }
    },
    step6Harder: {
      q: "Which SQL command removes the entire table structure permanently?", opts: ["DELETE", "DROP", "SELECT", "UPDATE"], ans: 1,
      concept: "DELETE vs DROP",
      okWhy: "DROP deletes both data and the table itself.",
      wrongWhy: "DELETE removes rows; DROP removes the entire table."
    },
    step7SscApp: "1–2 conceptual questions in Tier-II CK.",
    step8Remember: ["Row = Tuple; Column = Attribute.", "Primary Key = unique + NOT NULL."],
    step9QuickTest: [
      { q: "SQL SELECT is used to:", opts: ["Delete table", "Retrieve data", "Create backup", "Close DB"], ans: 1, exp: "Read rows." },
      { q: "Links two tables together:", opts: ["Foreign Key", "Primary Key", "Loop", "Index"], ans: 0, exp: "References another PK." },
      { q: "DELETE vs DROP:", opts: ["Same", "DELETE removes rows, DROP removes table", "Opposite", "None"], ans: 1, exp: "DDL vs DML." }
    ]
  },
  {
    id: "les-ck-net", subject: "CK", title: "Internet, IP & Networking Basics",
    prereqs: ["les-ck-os"], shortGoal: "Learn common ports, IPv4 vs IPv6, DNS, and Hub/Switch/Router.",
    sessionMin: 12, nextLessonId: "les-ck-sec",
    nextReason: "Finish Computer Knowledge with Cybersecurity!",
    microUnits: [{ id: "mu-ck-4", title: "1. Ports, DNS & OSI layers", doneDefault: false }],
    step1Idea: ["A network connects computers so they can share files and web pages using agreed rules (protocols)."],
    hindiNote: "DNS वेबसाइट का नाम (example.com) IP पते में बदलता है। HTTPS (पोर्ट 443) सुरक्षित होता है।",
    step2Everyday: ["DNS is the internet's phonebook: you type a name, DNS finds the number (IP address)."],
    step3HowItWorks: ["Ports: HTTP 80, HTTPS 443, FTP 21, SSH 22, SMTP 25, DNS 53.", "IPv4 = 32 bits; IPv6 = 128 bits.", "Devices: Hub (L1), Switch (L2/MAC), Router (L3/IP)."],
    whyDetails: "Encryption in HTTPS protects passwords and card numbers while travelling online.",
    extraExample: "OSI 7 layers (1→7): Physical, Data Link, Network, Transport, Session, Presentation, Application.",
    shortcut: "Mnemonic: Please Do Not Throw Sausage Pizza Away.",
    commonMistake: "Thinking DNS turns IP into domain by default — mainly domain → IP!",
    step4WorkedExamples: [
      { title: "Example 1", question: "HTTPS default port?", steps: ["443."], answer: "443" },
      { title: "Example 2", question: "IPv4 bit length?", steps: ["32 bits."], answer: "32 bits" },
      { title: "Example 3", question: "Device operating on IP addresses?", steps: ["Router (Layer 3)."], answer: "Router" }
    ],
    step5YourTurn: {
      q: "Which protocol turns domain names into IP addresses?", opts: ["HTTP", "DNS", "FTP", "SMTP"], ans: 1,
      concept: "DNS",
      okWhy: "DNS = Domain Name System.",
      wrongWhy: "Think phonebook: DNS looks up IP addresses for names.",
      simplerQ: { q: "Which is safer for banking?", opts: ["HTTP", "HTTPS"], ans: 1, why: "'S' stands for Secure (encrypted)." }
    },
    step6Harder: {
      q: "How many bits long is an IPv6 address?", opts: ["32", "64", "128", "256"], ans: 2,
      concept: "IPv4 vs IPv6",
      okWhy: "IPv4 = 32 bits; IPv6 = 128 bits.",
      wrongWhy: "IPv6 quadruples IPv4: 32 × 4 = 128 bits."
    },
    step7SscApp: "2–4 frequent questions in Tier-II Computer Knowledge.",
    step8Remember: ["HTTP 80, HTTPS 443, FTP 21, DNS 53.", "IPv4 = 32b, IPv6 = 128b."],
    step9QuickTest: [
      { q: "SMTP is used for:", opts: ["Sending email", "Browsing", "Downloads", "Printing"], ans: 0, exp: "Simple Mail Transfer Protocol." },
      { q: "HTTP default port:", opts: ["21", "53", "80", "443"], ans: 2, exp: "Port 80." },
      { q: "Router works at OSI layer:", opts: ["Layer 1", "Layer 2", "Layer 3", "Layer 7"], ans: 2, exp: "Network layer." }
    ]
  },
  {
    id: "les-ck-sec", subject: "CK", title: "Cyber Security & Malware",
    prereqs: ["les-ck-net"], shortGoal: "Tell Virus, Worm, Trojan, Ransomware, and Phishing apart instantly.",
    sessionMin: 10, nextLessonId: "les-st-core",
    nextReason: "You completed all mandatory Tier-I & II core lessons! Optional JSO/AAO lessons follow.",
    microUnits: [{ id: "mu-ck-5", title: "1. Malware types & defenses", doneDefault: false }],
    step1Idea: ["Malware is harmful software. Each type behaves differently — like a burglar vs a disguise vs a lock."],
    hindiNote: "Phishing = नकली संदेश से पासवर्ड चुराना। Ransomware = फ़ाइलें लॉक करके पैसे माँगना।",
    step2Everyday: ["A fake SMS saying 'Your KYC expired, click here' is Phishing."],
    step3HowItWorks: ["Virus: needs a host file & user click.", "Worm: spreads on its own across networks.", "Trojan: pretends to be useful software.", "Ransomware: locks/encrypts files and demands money."],
    whyDetails: "A Firewall filters incoming/outgoing traffic like a security guard at a gate.",
    extraExample: "Spyware silently tracks keystrokes/activity.",
    shortcut: "Virus = host needed; Worm = self-spreading.",
    commonMistake: "Confusing Spyware (watches secretly) with Ransomware (locks files for money).",
    step4WorkedExamples: [
      { title: "Example 1", question: "Self-replicating without user click?", steps: ["Worm."], answer: "Worm" },
      { title: "Example 2", question: "Fake bank email stealing login?", steps: ["Phishing."], answer: "Phishing" },
      { title: "Example 3", question: "Encrypts files for ransom?", steps: ["Ransomware."], answer: "Ransomware" }
    ],
    step5YourTurn: {
      q: "Malware that disguises itself as a safe, useful app is a:", opts: ["Worm", "Trojan Horse", "Firewall", "Cookie"], ans: 1,
      concept: "Trojan",
      okWhy: "Like the wooden horse story, it hides harm inside a friendly disguise.",
      wrongWhy: "Trojan = disguise; Worm = self-spreading; Ransomware = locks files.",
      simplerQ: { q: "A Firewall helps:", opts: ["Block unsafe traffic", "Speed up Wi-Fi"], ans: 0, why: "Acts as a network gatekeeper." }
    },
    step6Harder: {
      q: "Key difference between Virus and Worm:", opts: ["Same thing", "Virus needs a host file; Worm self-replicates", "Worm only affects phones", "Virus is legal"], ans: 1,
      concept: "Propagation",
      okWhy: "Worms spread automatically across networks without attaching to a host file.",
      wrongWhy: "Virus attaches to a file/needs action; Worm self-spreads."
    },
    step7SscApp: "2–4 reliable marks in Tier-II Computer Knowledge.",
    step8Remember: ["Trojan = disguise.", "Phishing = fake message trap.", "Ransomware = locks files."],
    step9QuickTest: [
      { q: "Fake KYC link SMS is:", opts: ["Phishing", "Patch", "Backup", "Router"], ans: 0, exp: "Social engineering trap." },
      { q: "Silently logs passwords typed:", opts: ["Keylogger / Spyware", "Firewall", "BIOS", "RAM"], ans: 0, exp: "Tracks input secretly." },
      { q: "Protects network traffic:", opts: ["Firewall", "Trojan", "Worm", "Virus"], ans: 0, exp: "Filters traffic." }
    ]
  }
);
