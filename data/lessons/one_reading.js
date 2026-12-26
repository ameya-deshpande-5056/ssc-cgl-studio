/* ==========================================================================
   SSC CGL 2027 AIR-1 Studio — Plain-English 10-Step "One-Reading" Lessons
   Written for absolute beginners & ADHD-friendly focused sessions.
   Short sentences · Everyday Indian examples · Progressive disclosure · Optional Hindi
   ========================================================================== */
window.SSC_LESSONS = [
  {
    id: "les-qa-frac",
    subject: "QA",
    title: "Fractions — From Zero",
    shortGoal: "Understand parts of a whole (like 1/2, 1/4, 3/4) before starting Decimals, Percentages, or Ratios.",
    sessionMin: 10,
    nextLessonId: "les-qa-dec",
    nextReason: "You now understand fractions! Next, learn Decimals — they are just another clean way to write fractions like 1/2 = 0.5.",
    microUnits: [
      { id: "mu-fr-1", title: "1. What is a fraction?", doneDefault: false },
      { id: "mu-fr-2", title: "2. Top number vs bottom number", doneDefault: false },
      { id: "mu-fr-3", title: "3. Same-size fractions (1/2 = 2/4)", doneDefault: false },
      { id: "mu-fr-4", title: "4. Adding simple fractions", doneDefault: false }
    ],
    visual: "fraction_bar",
    step1Idea: [
      "A fraction simply shows a part of a whole thing.",
      "The bottom number tells you how many equal pieces the whole is cut into.",
      "The top number tells you how many of those pieces you take.",
      "So 1/4 means: cut into 4 equal pieces, and take 1 piece."
    ],
    hindiNote: "भिन्न (Fraction) का सीधा मतलब है — 'पूरी चीज़ का कितना हिस्सा'। नीचे वाली संख्या बताती है कुल कितने बराबर टुकड़े हुए, और ऊपर वाली बताती है आपने कितने टुकड़े लिए।",
    step2Everyday: [
      "Imagine one round roti (or pizza).",
      "Cut it into 2 equal halves. One half is written as 1/2.",
      "Cut it into 4 equal slices. One slice is 1/4. Three slices are 3/4.",
      "If you share a ₹100 note equally between 2 friends, each friend gets 1/2 of ₹100 = ₹50."
    ],
    step3HowItWorks: [
      "Step A: Look at the bottom number first — it is the total equal parts.",
      "Step B: Look at the top number — it is the parts you pick.",
      "Step C: Multiplying top and bottom by the same number does NOT change the value. (1/2 = 2/4 = 50/100.)",
      "Because the piece size gets smaller, you simply take more pieces — the total amount stays the same!"
    ],
    whyDetails: "When you cut a pizza into 4 slices instead of 2, each slice is half as big. So 2 slices out of 4 (2/4) is the exact same amount of pizza as 1 slice out of 2 (1/2).",
    extraExample: "Finding 1/4 of 80:\nCut 80 into 4 equal groups: 80 ÷ 4 = 20.\nSo 1/4 of 80 = 20.\nAnd 3/4 of 80 = 3 groups of 20 = 60.",
    shortcut: "To find a fraction of any number:\n1. First divide the number by the bottom number.\n2. Then multiply the result by the top number.\nExample: 2/5 of 100 → (100 ÷ 5) × 2 = 20 × 2 = 40.",
    commonMistake: "Never add fractions by adding both top and bottom numbers! 1/2 + 1/2 is NOT 2/4 — it is 1 whole (2/2 = 1). Make the bottom numbers equal first.",
    step4WorkedExamples: [
      {
        title: "Example 1 (Fraction of Money)",
        question: "Find 3/5 of ₹200.",
        steps: [
          "Bottom number is 5. Divide 200 by 5: 200 ÷ 5 = 40.",
          "That means 1/5 of 200 is ₹40.",
          "Top number is 3. Multiply 40 by 3: 40 × 3 = 120."
        ],
        answer: "₹120"
      },
      {
        title: "Example 2 (Same-Size / Equivalent Fractions)",
        question: "Fill in the blank: 2/3 = ? / 12",
        steps: [
          "Bottom went from 3 to 12 — that is × 4 (since 3 × 4 = 12).",
          "Multiply the top number by the same 4: 2 × 4 = 8.",
          "So 2/3 and 8/12 are the exact same size."
        ],
        answer: "8 (so 8/12)"
      },
      {
        title: "Example 3 (Adding Fractions Safely)",
        question: "Add 1/2 + 1/4.",
        steps: [
          "Bottom numbers are different (2 and 4). Turn 1/2 into quarters: 1/2 = 2/4.",
          "Now add only the top numbers: 2/4 + 1/4 = 3/4.",
          "Keep the bottom number as 4 (never add 4 + 4)."
        ],
        answer: "3/4"
      }
    ],
    step4Worked: {
      question: "Find 3/5 of ₹200.",
      steps: [
        "Bottom number is 5. Divide 200 by 5: 200 ÷ 5 = 40.",
        "That means 1/5 of 200 is ₹40.",
        "Top number is 3. Multiply 40 by 3: 40 × 3 = 120."
      ],
      answer: "₹120"
    },
    step5YourTurn: {
      q: "What is 1/4 of ₹100?",
      opts: ["₹20", "₹25", "₹40", "₹50"],
      ans: 1,
      concept: "Divide by the bottom number",
      okWhy: "1/4 means 1 out of 4 equal parts. 100 ÷ 4 = ₹25.",
      wrongWhy: "To find 1/4, split 100 into 4 equal parts: 100 ÷ 4 = ₹25.",
      simplerQ: {
        q: "Easy check: What is 1/2 (half) of ₹100?",
        opts: ["₹25", "₹50", "₹75"],
        ans: 1,
        why: "1/2 means half. 100 ÷ 2 = ₹50."
      }
    },
    step6Harder: {
      q: "What is 2/3 of 90?",
      opts: ["30", "45", "60", "75"],
      ans: 2,
      concept: "Divide by bottom, multiply by top",
      okWhy: "First 90 ÷ 3 = 30. Then 30 × 2 = 60.",
      wrongWhy: "Step 1: Divide 90 by 3 → 30. Step 2: Multiply by 2 → 60."
    },
    step7SscApp: "SSC CGL uses fractions as a speed superpower! Instead of multiplying by 12.5%, you replace it with 1/8. Instead of 16.67%, you replace it with 1/6.",
    step8Remember: [
      "Bottom number = total equal parts.",
      "Top number = parts you take.",
      "To find (a/b) of N: divide N by b, then multiply by a.",
      "Never add bottom numbers together when adding fractions."
    ],
    step9QuickTest: [
      { q: "Which fraction is equal to 1/2?", opts: ["2/6", "3/6", "4/6", "1/3"], ans: 1, exp: "3 is half of 6, so 3/6 = 1/2." },
      { q: "What is 1/5 of 50?", opts: ["5", "10", "15", "25"], ans: 1, exp: "50 ÷ 5 = 10." },
      { q: "What is 3/4 of 40?", opts: ["10", "20", "30", "35"], ans: 2, exp: "(40 ÷ 4) × 3 = 10 × 3 = 30." }
    ]
  },
  {
    id: "les-qa-dec",
    subject: "QA",
    title: "Decimals — Dot Numbers Made Simple",
    shortGoal: "Understand decimal points (like 0.5, 0.25, ₹12.50) and move the dot safely when multiplying or dividing by 10 and 100.",
    sessionMin: 10,
    nextLessonId: "les-qa-pct",
    nextReason: "Nice work! You now know Fractions and Decimals — Percentages will feel very familiar next.",
    microUnits: [
      { id: "mu-dc-1", title: "1. What does the dot mean?", doneDefault: false },
      { id: "mu-dc-2", title: "2. Adding money with decimals", doneDefault: false },
      { id: "mu-dc-3", title: "3. Moving the dot (×10, ÷10, ×100)", doneDefault: false }
    ],
    step1Idea: [
      "A decimal point (dot) separates whole numbers from parts smaller than 1.",
      "Everything to the LEFT of the dot is a whole number.",
      "Everything to the RIGHT of the dot is a small fraction of 1 (tenths, hundredths).",
      "So 0.5 means 5 out of 10 (which is just 1/2)."
    ],
    hindiNote: "दशमलव (Decimal point) पूरे नंबर और 1 से छोटे हिस्से को अलग करता है। 0.5 का मतलब है 5/10 यानी आधा (1/2)।",
    step2Everyday: [
      "Think of Indian rupees and paise: ₹12.50 means 12 whole rupees and 50 paise (half a rupee).",
      "1 metre is 100 cm. So 1.5 metres means 1 whole metre and half a metre (150 cm).",
      "Adding ₹10.50 + ₹2.25 gives ₹12.75 — you just line up the dots!"
    ],
    step3HowItWorks: [
      "Step A: When adding or subtracting decimals, ALWAYS line up the dots vertically one below another.",
      "Step B: Multiplying by 10 moves the dot 1 step RIGHT (making the number bigger). By 100 moves it 2 steps RIGHT.",
      "Step C: Dividing by 10 moves the dot 1 step LEFT (making the number smaller). By 100 moves it 2 steps LEFT.",
      "Step D: To turn a decimal into a percentage, simply multiply by 100 (move the dot 2 steps right)."
    ],
    whyDetails: "Moving the dot right makes digits move into bigger place values (ones become tens). So 2.5 × 10 = 25 (ten times bigger), while 25 ÷ 10 = 2.5 (ten times smaller).",
    extraExample: "Quick conversions:\n• 0.5 = 5/10 = 1/2 = 50%\n• 0.25 = 25/100 = 1/4 = 25%\n• 0.75 = 75/100 = 3/4 = 75%\n• 0.1 = 1/10 = 10%",
    shortcut: "Zeroes at the far RIGHT after a decimal do NOT change the value.\n0.5 = 0.50 = 0.500.\nAlways pad with zeroes when comparing (0.50 vs 0.45 → 0.50 is bigger!).",
    commonMistake: "Thinking 0.25 is bigger than 0.5 just because 25 > 5! Always write 0.5 as 0.50 first. Clearly 0.50 > 0.25.",
    step4WorkedExamples: [
      {
        title: "Example 1 (Moving the Dot)",
        question: "Find: 2.5 × 100 and 45 ÷ 10.",
        steps: [
          "For 2.5 × 100: Multiply by 100 → move the dot 2 steps RIGHT. 2.50 becomes 250.",
          "For 45 ÷ 10: Think of 45 as 45.0. Divide by 10 → move the dot 1 step LEFT. 45.0 becomes 4.5."
        ],
        answer: "250 and 4.5"
      },
      {
        title: "Example 2 (Adding Money)",
        question: "Add ₹14.50 + ₹8.75.",
        steps: [
          "Line up the dots: 14.50 + 8.75.",
          "Paise: 50 + 75 = 125 paise = ₹1 and 25 paise.",
          "Rupees: 14 + 8 + 1 = ₹23. Total = ₹23.25."
        ],
        answer: "₹23.25"
      },
      {
        title: "Example 3 (Decimal to Fraction)",
        question: "Convert 0.25 into a simple fraction.",
        steps: [
          "There are 2 digits after the dot, so put 25 over 100: 25/100.",
          "Divide top and bottom by 25 → 1/4."
        ],
        answer: "1/4"
      }
    ],
    step4Worked: {
      question: "Find: 2.5 × 100 and 45 ÷ 10.",
      steps: [
        "For 2.5 × 100: Multiply by 100 → move the dot 2 steps RIGHT.",
        "2.50 becomes 250.",
        "For 45 ÷ 10: Think of 45 as 45.0. Divide by 10 → move the dot 1 step LEFT.",
        "45.0 becomes 4.5."
      ],
      answer: "250 and 4.5"
    },
    step5YourTurn: {
      q: "Which number is BIGGER: 0.5 or 0.45?",
      opts: ["0.5", "0.45", "Both are equal"],
      ans: 0,
      concept: "Compare after matching decimal places",
      okWhy: "Write 0.5 as 0.50. Comparing 0.50 and 0.45 clearly shows 0.50 is bigger.",
      wrongWhy: "Do not compare 5 and 45 directly. Pad 0.5 with a zero → 0.50 vs 0.45. So 0.5 is bigger.",
      simplerQ: {
        q: "Easy check: Which is more money, ₹0.50 (50 paise) or ₹0.25 (25 paise)?",
        opts: ["₹0.50", "₹0.25"],
        ans: 0,
        why: "50 paise (0.50) is more than 25 paise (0.25)."
      }
    },
    step6Harder: {
      q: "What is 0.35 × 100?",
      opts: ["3.5", "35", "350", "0.0035"],
      ans: 1,
      concept: "Multiplying by 100 moves dot 2 steps right",
      okWhy: "Moving the dot 2 steps right turns 0.35 into 35.",
      wrongWhy: "Multiplying by 100 makes the number bigger — move the dot 2 steps RIGHT: 0.35 → 35."
    },
    step7SscApp: "SSC CGL Data Interpretation and Simplification often mix decimals with percentages (e.g., 0.125 = 12.5% = 1/8). Moving the dot cleanly saves precious seconds.",
    step8Remember: [
      "The dot separates whole numbers (left) from parts smaller than 1 (right).",
      "Always line up dots when adding or subtracting.",
      "×10 moves dot 1 step RIGHT; ÷10 moves dot 1 step LEFT.",
      "Pad with zeroes before comparing (0.5 = 0.50 > 0.45)."
    ],
    step9QuickTest: [
      { q: "What is 1.5 + 2.25?", opts: ["3.30", "3.75", "3.50", "4.00"], ans: 1, exp: "Line up dots: 1.50 + 2.25 = 3.75." },
      { q: "What is 72 ÷ 10?", opts: ["0.72", "7.2", "720", "7.02"], ans: 1, exp: "Move the dot 1 step left: 72.0 → 7.2." },
      { q: "Which decimal equals 1/4?", opts: ["0.2", "0.25", "0.4", "0.5"], ans: 1, exp: "1 ÷ 4 = 0.25 (just like 25 paise is 1/4 of a rupee)." }
    ]
  },
  {
    id: "les-qa-pct",
    subject: "QA",
    title: "Percentages — From Zero",
    shortGoal: "Understand what '%' means, use a 100-square picture, and solve easy SSC questions.",
    sessionMin: 10,
    nextLessonId: "les-re-series",
    nextReason: "You have started the most useful math skill. Next, try an easy Reasoning pattern lesson to give your brain a fresh win.",
    microUnits: [
      { id: "mu-pct-1", title: "1. What does percentage mean?", doneDefault: false },
      { id: "mu-pct-2", title: "2. Fractions to percentages", doneDefault: false },
      { id: "mu-pct-3", title: "3. Decimals to percentages", doneDefault: false },
      { id: "mu-pct-4", title: "4. Find a percentage of a number", doneDefault: false },
      { id: "mu-pct-5", title: "5. Increase and decrease", doneDefault: false },
      { id: "mu-pct-6", title: "6. Two changes in a row", doneDefault: false },
      { id: "mu-pct-7", title: "7. SSC CGL percentage questions", doneDefault: false }
    ],
    visual: "pct_grid",
    step1Idea: [
      "Percentage simply means 'out of 100'.",
      "The word 'per cent' means 'for every hundred'.",
      "If you score 50 marks out of 100, your score is 50%.",
      "If you score 25 marks out of 100, your score is 25%."
    ],
    hindiNote: "प्रतिशत (Percentage) का सीधा मतलब है — '100 में से कितना'। अगर आपके 100 में से 50 नंबर आए हैं, तो आपका स्कोर 50% है।",
    step2Everyday: [
      "Imagine a ₹100 note.",
      "If a shopkeeper gives you a 20% discount on a ₹100 shirt, you save ₹20. You pay ₹80.",
      "If you eat 1 slice from a pizza cut into 4 equal slices, you ate 1/4 of the pizza. Out of 100, that is 25%."
    ],
    step3HowItWorks: [
      "Step A: Think of the whole thing as 100 equal small squares.",
      "Step B: To change a fraction into a percentage, multiply it by 100.",
      "Step C: To find 'X% of a number', write X/100 and multiply by that number.",
      "Because 'of' in maths means multiply (×)."
    ],
    whyDetails: "Dividing any number into 100 equal parts lets us compare things fairly. It is hard to compare '18 out of 25' with '30 out of 40'. When both are turned into 'out of 100' (72% vs 75%), you instantly see which is bigger.",
    extraExample: "Cricket example: A batsman scores 30 runs off 20 balls. What is his strike rate (runs per 100 balls)?\n(30 / 20) × 100 = 150. That is just 150%!",
    shortcut: "Common quick pairs:\n• 50% = half (÷ 2)\n• 25% = one-fourth (÷ 4)\n• 10% = just move the dot one step left (10% of 450 = 45)\n• 20% = double of 10% (20% of 450 = 90)",
    commonMistake: "Students often mix up the base number. Always ask: 'Percent of WHAT?' That 'WHAT' goes at the bottom of the fraction.\nAlso: +20% then −20% is NOT 0%! It is −4% because the second 20% is taken from the bigger number (120).",
    step4WorkedExamples: [
      {
        title: "Example 1 (Percentage of Money)",
        question: "Find 20% of ₹350.",
        steps: [
          "Use the 10% trick: 10% of 350 = 350 ÷ 10 = ₹35.",
          "20% is double of 10%: 35 + 35 = ₹70."
        ],
        answer: "₹70"
      },
      {
        title: "Example 2 (Marks to Percentage)",
        question: "You score 36 marks out of 60. Find your percentage.",
        steps: [
          "Write as a fraction: 36 / 60.",
          "Simplify by dividing top and bottom by 12 → 3/5.",
          "Multiply by 100: (3/5) × 100 = 60%."
        ],
        answer: "60%"
      },
      {
        title: "Example 3 (Percentage Increase)",
        question: "A ₹400 book rises in price by 25%. Find the new price.",
        steps: [
          "25% means one-fourth: 400 ÷ 4 = ₹100 increase.",
          "New price = 400 + 100 = ₹500."
        ],
        answer: "₹500"
      }
    ],
    step4Worked: {
      question: "Find 20% of ₹350.",
      steps: [
        "Write 20% as a fraction: 20 / 100.",
        "Multiply by 350: (20 / 100) × 350.",
        "Or use the 10% trick: 10% of 350 is 35.",
        "So 20% is double of 35 = 35 + 35 = ₹70."
      ],
      answer: "₹70"
    },
    step5YourTurn: {
      q: "What is 10% of ₹240?",
      opts: ["₹12", "₹24", "₹48", "₹2.40"],
      ans: 1,
      concept: "10% trick (divide by 10)",
      okWhy: "10% means 10 out of 100, which is 1/10. Moving the decimal left gives 240 ÷ 10 = ₹24.",
      wrongWhy: "To find 10%, divide the number by 10. So 240 ÷ 10 = 24.",
      simplerQ: {
        q: "Easy check: What is 50% (half) of ₹100?",
        opts: ["₹25", "₹50", "₹75"],
        ans: 1,
        why: "50% means half. Half of 100 is 50."
      }
    },
    step6Harder: {
      q: "A bag costs ₹500. There is a 20% discount. How much do you pay?",
      opts: ["₹480", "₹400", "₹350", "₹420"],
      ans: 1,
      concept: "Percentage discount",
      okWhy: "First find the discount: 10% of 500 = 50, so 20% = 100. Subtract: 500 − 100 = ₹400.",
      wrongWhy: "Do not subtract 20 directly. Find 20% of 500 first (which is 100), then subtract 500 − 100 = ₹400."
    },
    step7SscApp: "SSC CGL asks two very common types:\n1. Price goes up by 25%. If old price was ₹100, new price is ₹125. To return to ₹100, drop ₹25 from ₹125. That is 25/125 = 1/5 = 20% less use.\n2. ₹100 goes up 20% to ₹120. Then it drops 20% of ₹120 (which is ₹24). Final value = 120 − 24 = ₹96 (a 4% decrease).",
    step8Remember: [
      "Percentage means 'out of 100'.",
      "10% = divide by 10. 25% = divide by 4. 50% = divide by 2.",
      "Always check which number is the base (after 'of' or 'than').",
      "+20% followed by −20% always gives a small loss (4% loss)."
    ],
    step9QuickTest: [
      { q: "You score 15 out of 25 marks. What is your percentage?", opts: ["50%", "60%", "65%", "75%"], ans: 1, exp: "(15 / 25) × 100 = 15 × 4 = 60%." },
      { q: "What is 25% of 80?", opts: ["15", "20", "25", "40"], ans: 1, exp: "25% means one-fourth. 80 ÷ 4 = 20." },
      { q: "₹100 rises by 20% and then drops by 20%. What is the final value?", opts: ["₹100", "₹96", "₹98", "₹104"], ans: 1, exp: "100 + 20% = 120. 20% of 120 is 24. 120 − 24 = ₹96." }
    ]
  },
  {
    id: "les-qa-ratio",
    subject: "QA",
    title: "Ratio & Proportion — Sharing Made Simple",
    shortGoal: "Understand how to compare and share money or quantities using ratios like 2 : 3.",
    sessionMin: 10,
    nextLessonId: "les-qa-avg",
    nextReason: "You have built Fractions, Decimals, Percentages, and Ratios! Next, learn Averages — fair equal sharing.",
    microUnits: [
      { id: "mu-ra-1", title: "1. What does 2 : 3 mean?", doneDefault: false },
      { id: "mu-ra-2", title: "2. Sharing money in a ratio", doneDefault: false },
      { id: "mu-ra-3", title: "3. Joining A:B and B:C together", doneDefault: false }
    ],
    step1Idea: [
      "A ratio compares two amounts using parts.",
      "If tea has milk and water in the ratio 2 : 1, it means for every 2 cups of milk, you add 1 cup of water.",
      "The total is always 2 + 1 = 3 equal parts."
    ],
    hindiNote: "अनुपात (Ratio) का मतलब है — दो चीज़ों की हिस्सेदारी की तुलना। 2 : 1 का मतलब है हर 2 हिस्से पर 1 हिस्सा (कुल 3 हिस्से)।",
    step2Everyday: [
      "Two friends, A and B, share ₹100 in the ratio 2 : 3.",
      "First add the parts: 2 + 3 = 5 equal shares.",
      "Each share is ₹100 ÷ 5 = ₹20.",
      "So A gets 2 shares (₹40) and B gets 3 shares (₹60)."
    ],
    step3HowItWorks: [
      "Step A: Add all the ratio numbers together to get Total Parts.",
      "Step B: Divide the total amount by Total Parts to find the value of 1 part.",
      "Step C: Multiply 1 part by each person's ratio number."
    ],
    whyDetails: "Ratios stay true even when you multiply or divide both sides by the same number. So 2 : 3 is the exact same share as 4 : 6 or 20 : 30.",
    extraExample: "Joining two ratios:\nIf A : B = 2 : 3 and B : C = 4 : 5, make B match in both!\nMultiply the first by 4 → A : B = 8 : 12.\nMultiply the second by 3 → B : C = 12 : 15.\nCombined: A : B : C = 8 : 12 : 15.",
    shortcut: "Find '1 part' first — almost every SSC ratio question finishes in 2 lines once you know 1 part.",
    commonMistake: "Dividing ₹100 by 2 or 3 separately instead of dividing by the sum (2 + 3 = 5).",
    step4WorkedExamples: [
      {
        title: "Example 1 (Sharing Money)",
        question: "Split ₹600 between Ravi and Meera in the ratio 1 : 2.",
        steps: [
          "Total parts = 1 + 2 = 3 parts.",
          "1 part = 600 ÷ 3 = ₹200.",
          "Ravi gets 1 × 200 = ₹200. Meera gets 2 × 200 = ₹400."
        ],
        answer: "Ravi: ₹200, Meera: ₹400"
      },
      {
        title: "Example 2 (Merging Two Ratios)",
        question: "If A : B = 2 : 3 and B : C = 4 : 5, find A : B : C.",
        steps: [
          "Make the common term B equal (LCM of 3 and 4 is 12).",
          "Multiply A : B by 4 → 8 : 12.",
          "Multiply B : C by 3 → 12 : 15.",
          "Combined: A : B : C = 8 : 12 : 15."
        ],
        answer: "8 : 12 : 15"
      },
      {
        title: "Example 3 (Mean Proportional)",
        question: "Find the mean proportional between 4 and 9.",
        steps: [
          "Multiply the two numbers: 4 × 9 = 36.",
          "Take the square root: √36 = 6."
        ],
        answer: "6"
      }
    ],
    step4Worked: {
      question: "Split ₹600 between Ravi and Meera in the ratio 1 : 2.",
      steps: [
        "Total parts = 1 + 2 = 3 parts.",
        "Value of 1 part = 600 ÷ 3 = ₹200.",
        "Ravi gets 1 part = ₹200.",
        "Meera gets 2 parts = 2 × 200 = ₹400."
      ],
      answer: "Ravi: ₹200, Meera: ₹400"
    },
    step5YourTurn: {
      q: "Share ₹500 between A and B in the ratio 2 : 3. How much does A get?",
      opts: ["₹100", "₹200", "₹250", "₹300"],
      ans: 1,
      concept: "Find 1 part first",
      okWhy: "Total parts = 2 + 3 = 5. One part = 500 ÷ 5 = ₹100. A gets 2 parts = ₹200.",
      wrongWhy: "Add 2 + 3 = 5 parts. Divide 500 ÷ 5 = 100. A gets 2 × 100 = ₹200.",
      simplerQ: {
        q: "Easy check: If 2 parts = ₹200, how much is 1 part?",
        opts: ["₹50", "₹100", "₹150"],
        ans: 1,
        why: "200 ÷ 2 = ₹100."
      }
    },
    step6Harder: {
      q: "If A : B = 2 : 3 and B : C = 4 : 5, what is A : C?",
      opts: ["2 : 5", "8 : 15", "6 : 15", "4 : 5"],
      ans: 1,
      concept: "Combine ratios by matching B",
      okWhy: "A:B = 8:12 and B:C = 12:15, so A : C = 8 : 15.",
      wrongWhy: "Make B equal (12): A:B becomes 8:12 and B:C becomes 12:15. So A : C = 8 : 15."
    },
    step7SscApp: "Ratio is the backbone of Profit & Loss, Mixtures, Ages, Time & Work, and Income–Savings questions in SSC CGL.",
    step8Remember: [
      "Always add ratio numbers first to find Total Parts.",
      "Find the value of 1 part by dividing Total ÷ Total Parts.",
      "To join A:B and B:C, make the middle number B equal in both."
    ],
    step9QuickTest: [
      { q: "Divide ₹90 in the ratio 1 : 2. What is the bigger share?", opts: ["₹30", "₹45", "₹60", "₹70"], ans: 2, exp: "Total 3 parts → 1 part = 30 → bigger share = 2 × 30 = ₹60." },
      { q: "Which ratio is the same as 4 : 6?", opts: ["2 : 3", "1 : 2", "3 : 4", "2 : 5"], ans: 0, exp: "Divide both by 2 → 2 : 3." },
      { q: "If 3 parts = 15, what is 5 parts?", opts: ["20", "25", "30", "35"], ans: 1, exp: "1 part = 15 ÷ 3 = 5. So 5 parts = 5 × 5 = 25." }
    ]
  },
  {
    id: "les-qa-avg",
    subject: "QA",
    title: "Averages — Fair Equal Sharing",
    shortGoal: "Understand what an average really means and find sums or missing values quickly.",
    sessionMin: 10,
    nextLessonId: "les-re-series",
    nextReason: "Great progress through the Quant foundations! Take a refreshing turn with Number Series in Reasoning.",
    microUnits: [
      { id: "mu-av-1", title: "1. What does average mean?", doneDefault: false },
      { id: "mu-av-2", title: "2. Sum = Average × Count", doneDefault: false },
      { id: "mu-av-3", title: "3. When a new person joins", doneDefault: false }
    ],
    step1Idea: [
      "Average simply means 'equal share for everyone'.",
      "If you pool everything together and divide equally among all people, each person's share is the average.",
      "Formula: Average = Total Sum ÷ Number of Items."
    ],
    hindiNote: "औसत (Average) का मतलब है — सब कुछ मिलाकर सबको बराबर-बराबर बाँटना। औसत = कुल योग ÷ कुल संख्या।",
    step2Everyday: [
      "Three friends bring ₹10, ₹20, and ₹30 for snacks.",
      "They put it all in one bowl: ₹10 + ₹20 + ₹30 = ₹60.",
      "Divide equally among 3 friends: ₹60 ÷ 3 = ₹20 each. So the average is ₹20."
    ],
    step3HowItWorks: [
      "Step A: To find the Average, add all values first, then divide by how many values there are.",
      "Step B: Flip the formula when the average is already given: Total Sum = Average × Count.",
      "Step C: When a new person joins a group, the count increases by 1 (do NOT divide or multiply by the old count!)."
    ],
    whyDetails: "Because Average = Total ÷ Count, multiplying both sides by Count immediately gives Total = Average × Count. This one flip solves most SSC average questions.",
    extraExample: "Suppose 4 tests have an average of 50 marks.\nTotal marks across all 4 tests = 50 × 4 = 200.\nIf 3 tests scored 45, 55, and 40 (sum = 140), the 4th test score must be 200 − 140 = 60.",
    shortcut: "When numbers are evenly spaced (like 10, 20, 30, 40, 50), the average is simply the middle number (30)!",
    commonMistake: "When a teacher joins 10 students, there are now 11 people (not 10). Always update the count!",
    step4WorkedExamples: [
      {
        title: "Example 1 (Member Joins)",
        question: "The average age of 10 students is 20 years. When the teacher joins, the average becomes 22 years. Find the teacher's age.",
        steps: [
          "Old total age (10 students) = 10 × 20 = 200 years.",
          "New count (students + teacher) = 10 + 1 = 11 people.",
          "New total age = 11 × 22 = 242 years.",
          "Teacher's age = 242 − 200 = 42 years."
        ],
        answer: "42 years"
      },
      {
        title: "Example 2 (Finding a Missing Score)",
        question: "A student averages 60 marks across 3 tests. First two scores are 55 and 65. Find the 3rd score.",
        steps: [
          "Total needed = Average × Count = 60 × 3 = 180.",
          "Sum of first two = 55 + 65 = 120.",
          "3rd score = 180 − 120 = 60."
        ],
        answer: "60 marks"
      },
      {
        title: "Example 3 (Evenly Spaced Numbers)",
        question: "Find the average of 12, 14, 16, 18, and 20.",
        steps: [
          "The numbers jump by +2 every time (evenly spaced).",
          "The average is simply the middle number: 16.",
          "Check: (12+14+16+18+20) ÷ 5 = 80 ÷ 5 = 16."
        ],
        answer: "16"
      }
    ],
    step4Worked: {
      question: "The average age of 10 students is 20 years. When the teacher joins, the average becomes 22 years. Find the teacher's age.",
      steps: [
        "Old total age (10 students) = 10 × 20 = 200 years.",
        "New count (students + teacher) = 10 + 1 = 11 people.",
        "New total age (11 people) = 11 × 22 = 242 years.",
        "Teacher's age = New total − Old total = 242 − 200 = 42 years."
      ],
      answer: "42 years"
    },
    step5YourTurn: {
      q: "Find the average of 10, 20, and 60.",
      opts: ["25", "30", "35", "40"],
      ans: 1,
      concept: "Average = Total ÷ Count",
      okWhy: "Total = 10 + 20 + 60 = 90. There are 3 numbers. 90 ÷ 3 = 30.",
      wrongWhy: "First add them: 10 + 20 + 60 = 90. Then divide by 3: 90 ÷ 3 = 30.",
      simplerQ: {
        q: "Easy check: What is the average of 10 and 20?",
        opts: ["12", "15", "18"],
        ans: 1,
        why: "(10 + 20) ÷ 2 = 30 ÷ 2 = 15."
      }
    },
    step6Harder: {
      q: "The average of 4 numbers is 15. What is their total sum?",
      opts: ["30", "45", "60", "75"],
      ans: 2,
      concept: "Total = Average × Count",
      okWhy: "Total Sum = 15 × 4 = 60.",
      wrongWhy: "Multiply Average by Count: 15 × 4 = 60."
    },
    step7SscApp: "SSC CGL frequently tests 'member joins/leaves/is replaced' questions and average of consecutive odd/even numbers. Using Total = Average × Count makes them reliable.",
    step8Remember: [
      "Average means fair equal sharing.",
      "Average = Total ÷ Count.",
      "Total = Average × Count (most useful flip!).",
      "Always update the Count when someone joins or leaves."
    ],
    step9QuickTest: [
      { q: "Average of 4, 6, 8, 10, 12:", opts: ["7", "8", "9", "10"], ans: 1, exp: "Evenly spaced — middle number is 8 (also 40 ÷ 5 = 8)." },
      { q: "Average of 5 items is 20. One item is removed and new average is 18. Sum of remaining 4 items?", opts: ["72", "80", "90", "100"], ans: 0, exp: "4 items × 18 = 72." },
      { q: "Using the question above, what was the removed item?", opts: ["20", "24", "28", "32"], ans: 2, exp: "Old total = 5 × 20 = 100. Remaining = 72. Removed = 100 − 72 = 28." }
    ]
  },
  {
    id: "les-re-series",
    subject: "RE",
    title: "Number Series — Spot the Pattern",
    shortGoal: "Learn one calm method to solve almost any SSC CGL missing-number question.",
    sessionMin: 10,
    nextLessonId: "les-en-sva",
    nextReason: "Great work spotting patterns! Next, let's lock in the #1 English grammar rule that appears in almost every SSC paper.",
    microUnits: [
      { id: "mu-re-1", title: "1. Find the gap between numbers", doneDefault: false },
      { id: "mu-re-2", title: "2. Check if gaps grow smoothly", doneDefault: false },
      { id: "mu-re-3", title: "3. Spot squares & cubes nearby", doneDefault: false }
    ],
    step1Idea: [
      "A number series is just a list of numbers following one secret rule.",
      "Your only job is to spot the jump from one number to the next.",
      "Always check the simple gap (+ or −) first before trying anything hard."
    ],
    hindiNote: "Number Series का मतलब है — एक ही नियम से आगे बढ़ने वाली संख्याएँ। सबसे पहले दो नंबर के बीच का अंतर (gap) निकालें।",
    step2Everyday: [
      "Think of climbing stairs.",
      "If you go 2 steps, 4 steps, 6 steps, 8 steps — you easily know the next step is 10.",
      "Number series works the exact same way."
    ],
    step3HowItWorks: [
      "Step A: Subtract each number from the next number to write down the gaps.",
      "Step B: If the gaps are the same (like +5, +5, +5), just add 5.",
      "Step C: If the gaps grow slowly (like +2, +4, +6), look at the pattern in the gaps.",
      "Step D: Sometimes numbers are 'squares' — a number multiplied by itself (like 2×2=4, 3×3=9, 4×4=16)."
    ],
    whyDetails: "Our brains struggle to see rules inside big numbers like 30, 42, 56. When we write the small gaps (+12, +14), the rule becomes obvious immediately.",
    extraExample: "Try: 5, 10, 20, 40, ?\nHere gaps are +5, +10, +20 — each number doubles (×2). So next is 40 × 2 = 80.",
    shortcut: "If numbers grow very fast (like 2, 10, 50, 250), think multiply (×), square (n²), or cube (n³).",
    commonMistake: "Jumping straight to complicated guesses. Always write the first-row gaps on paper cleanly.",
    step4WorkedExamples: [
      { title: "Example 1 (Increasing Gap)", question: "Find the next number: 2, 6, 12, 20, 30, ?", steps: ["Gaps: +4, +6, +8, +10.", "Next gap is +12.", "30 + 12 = 42."], answer: "42" },
      { title: "Example 2 (Doubling)", question: "Find the next number: 5, 10, 20, 40, ?", steps: ["Each term doubles (×2).", "40 × 2 = 80."], answer: "80" },
      { title: "Example 3 (Square Numbers)", question: "Find the next number: 1, 4, 9, 16, 25, ?", steps: ["1², 2², 3², 4², 5².", "Next is 6² = 36."], answer: "36" }
    ],
    step4Worked: {
      question: "Find the next number: 2, 6, 12, 20, 30, ?",
      steps: [
        "Gap from 2 to 6 is +4.",
        "Gap from 6 to 12 is +6.",
        "Gap from 12 to 20 is +8.",
        "Gap from 20 to 30 is +10.",
        "The gaps go +4, +6, +8, +10. So next gap is +12.",
        "30 + 12 = 42."
      ],
      answer: "42"
    },
    step5YourTurn: {
      q: "Find the next number: 4, 7, 10, 13, ?",
      opts: ["15", "16", "17", "19"],
      ans: 1,
      concept: "Constant gap (+3)",
      okWhy: "Every number goes up by +3. So 13 + 3 = 16.",
      wrongWhy: "Check the jump: 7 − 4 = 3, 10 − 7 = 3. Add 3 to 13 to get 16.",
      simplerQ: {
        q: "Easy check: 2, 4, 6, 8, ?",
        opts: ["9", "10", "12"],
        ans: 1,
        why: "It goes up by +2 every time. 8 + 2 = 10."
      }
    },
    step6Harder: {
      q: "Find the next number: 1, 4, 9, 16, 25, ?",
      opts: ["30", "32", "36", "49"],
      ans: 2,
      concept: "Square numbers",
      okWhy: "These are squares: 1×1=1, 2×2=4, 3×3=9, 4×4=16, 5×5=25. Next is 6×6 = 36.",
      wrongWhy: "Look at the gaps: +3, +5, +7, +9. Next gap is +11 → 25 + 11 = 36 (also 6²)."
    },
    step7SscApp: "SSC CGL asks a few series questions in almost every paper. If you cannot see the rule in 25 seconds, mark the question for review and come back to it after finishing the easy questions.",
    step8Remember: [
      "Always write down the gaps first.",
      "Fast growth means multiply, square, or cube.",
      "Slow growth means add or subtract.",
      "Never stay stuck on one series for more than 25 seconds."
    ],
    step9QuickTest: [
      { q: "10, 15, 20, 25, ?", opts: ["28", "30", "35", "40"], ans: 1, exp: "Constant +5 → 30." },
      { q: "3, 6, 12, 24, ?", opts: ["30", "36", "48", "50"], ans: 2, exp: "Each number doubles (×2) → 48." },
      { q: "2, 5, 10, 17, ?", opts: ["24", "26", "28", "30"], ans: 1, exp: "Gaps are +3, +5, +7 → next +9 → 17 + 9 = 26." }
    ]
  },
  {
    id: "les-en-sva",
    subject: "EN",
    title: "Subject–Verb Agreement Made Easy",
    shortGoal: "Match 'is/are' and 'was/were' correctly without confusing grammar words.",
    sessionMin: 10,
    nextLessonId: "les-ga-rights",
    nextReason: "You now know the #1 English error-spotting rule. Next, learn India's Fundamental Rights in plain English.",
    microUnits: [
      { id: "mu-en-1", title: "1. One thing vs many things", doneDefault: false },
      { id: "mu-en-2", title: "2. Ignore the distracting middle words", doneDefault: false },
      { id: "mu-en-3", title: "3. 'Either/or' and 'Neither/nor'", doneDefault: false }
    ],
    step1Idea: [
      "The subject is WHO or WHAT the sentence is talking about.",
      "If the subject is ONE (singular), use a singular verb: is, was, has, goes.",
      "If the subject is MANY (plural), use a plural verb: are, were, have, go."
    ],
    hindiNote: "अगर वाक्य में एक व्यक्ति/चीज़ की बात है, तो is / was / has लगेगा। अगर एक से ज़्यादा हैं, तो are / were / have लगेगा।",
    step2Everyday: [
      "We say: 'The boy IS playing.' (one boy)",
      "We say: 'The boys ARE playing.' (many boys)",
      "You already know this rule from everyday speech!"
    ],
    step3HowItWorks: [
      "SSC tries to fool you by placing extra words between the subject and the verb.",
      "Look at: 'The box of apples ___ heavy.'",
      "Cross out 'of apples' in your head. You are really talking about 'The box' (ONE box).",
      "So the right verb is IS: 'The box of apples IS heavy.'",
      "Also remember: words like 'each', 'everyone', and 'nobody' talk about one person at a time, so they ALWAYS take a singular verb (is / was / has)."
    ],
    whyDetails: "When a plural word like 'apples' sits right next to the blank, our ears want to say 'are'. Checking WHO the sentence is really about stops that trap.",
    extraExample: "Wrong: 'The quality of these mangoes are good.'\nRight: 'The quality of these mangoes IS good.' (We are talking about the quality, which is ONE thing.)",
    shortcut: "Words like 'each', 'everyone', 'nobody', and 'one of the' ALWAYS take a singular verb (is / was / has).",
    commonMistake: "With 'either...or' and 'neither...nor', look ONLY at the word closest to the verb!\nExample: 'Neither the teacher nor the students WERE late.' (Students is closest → WERE.)",
    step4WorkedExamples: [
      { title: "Example 1 (Cross out 'of' phrase)", question: "Fill in: 'The team of players ___ ready.'", steps: ["Real subject before 'of' is 'The team' (singular).", "Cross out 'of players'.", "'The team IS ready.'"], answer: "is" },
      { title: "Example 2 (Each / Everyone)", question: "Fill in: 'Each of the students ___ a pen.'", steps: ["'Each' is always singular.", "Use singular verb 'has'."], answer: "has" },
      { title: "Example 3 (Neither...Nor)", question: "Fill in: 'Neither the teacher nor the students ___ late.'", steps: ["Look at the noun closest to the blank: 'students' (plural).", "Use plural verb 'were'."], answer: "were" }
    ],
    step4Worked: {
      question: "Fill in the blank: 'The team of players ___ ready.'",
      steps: [
        "Find the real subject before 'of'.",
        "It is 'The team' (one group).",
        "Cross out 'of players'.",
        "Say it aloud: 'The team IS ready.'"
      ],
      answer: "is"
    },
    step5YourTurn: {
      q: "Choose the right word: 'The list of names ___ on the table.'",
      opts: ["are", "is", "were", "have"],
      ans: 1,
      concept: "Ignore words after 'of'",
      okWhy: "The main subject is 'The list' (one list), so we use 'is'.",
      wrongWhy: "Ignore 'of names'. We are talking about ONE list → 'The list IS on the table.'",
      simplerQ: {
        q: "Easy check: 'The girl ___ happy.'",
        opts: ["is", "are", "were"],
        ans: 0,
        why: "One girl takes 'is'."
      }
    },
    step6Harder: {
      q: "Choose the right word: 'Each of the students ___ a book.'",
      opts: ["have", "has", "are having", "were"],
      ans: 1,
      concept: "'Each' is always singular",
      okWhy: "'Each' means 'every single one', so it always takes a singular verb: 'has'.",
      wrongWhy: "Even though 'students' is plural, the subject is 'Each' (one by one) → use 'has'."
    },
    step7SscApp: "Subject–verb agreement is one of the most common grammar rules tested in SSC CGL Error Spotting. Always check the TRUE subject instead of a nearby plural noun.",
    step8Remember: [
      "One subject → is / was / has.",
      "Many subjects → are / were / have.",
      "Mentally cross out 'of ...' phrases before picking the verb.",
      "'Each', 'everyone', 'nobody' always take singular verbs."
    ],
    step9QuickTest: [
      { q: "The quality of the shirts ___ great.", opts: ["are", "is", "were", "have"], ans: 1, exp: "Main subject is 'quality' (singular) → is." },
      { q: "Everyone ___ ready for the test.", opts: ["are", "is", "were", "have"], ans: 1, exp: "'Everyone' always takes singular → is." },
      { q: "Neither Ravi nor his friends ___ coming.", opts: ["is", "are", "was", "has"], ans: 1, exp: "Nearest subject to verb is 'friends' (plural) → are." }
    ]
  },
  {
    id: "les-ga-rights",
    subject: "GA",
    title: "Fundamental Rights — Simply Explained",
    shortGoal: "Remember the 6 Fundamental Rights of India in 5 calm minutes.",
    sessionMin: 10,
    nextLessonId: "les-qa-pct",
    nextReason: "You have tried all 4 main SSC subjects! Loop back to Percentages to practice another micro-unit.",
    microUnits: [
      { id: "mu-ga-1", title: "1. What are Fundamental Rights?", doneDefault: false },
      { id: "mu-ga-2", title: "2. The 6 Rights grouped cleanly", doneDefault: false },
      { id: "mu-ga-3", title: "3. Article 32 (Why it matters)", doneDefault: false }
    ],
    step1Idea: [
      "The Constitution is the supreme rulebook of India.",
      "Fundamental Rights are basic promises this rulebook gives to every citizen.",
      "They protect your freedom, dignity, and fairness.",
      "If anyone breaks your rights unfairly, you can go directly to court."
    ],
    hindiNote: "मौलिक अधिकार (Fundamental Rights) संविधान द्वारा दिए गए मूल वादे हैं जो हर नागरिक की आज़ादी और समानता की रक्षा करते हैं।",
    step2Everyday: [
      "Nobody can stop you from going to school or applying for a government job just because of your caste, gender, or religion.",
      "That everyday protection comes from the Right to Equality."
    ],
    step3HowItWorks: [
      "There are 6 main groups of Fundamental Rights (Articles 14 to 32):",
      "1. Equality (14–18): Everyone is equal under the law.",
      "2. Freedom (19–22): Speak freely, travel, live safely.",
      "3. Against Exploitation (23–24): No forced labour, no child labour under 14.",
      "4. Freedom of Religion (25–28): Practice any religion peacefully.",
      "5. Cultural & Educational (29–30): Smaller communities (minorities) can protect their language and schools.",
      "6. Constitutional Remedies (32): Go to the Supreme Court if your rights are broken.",
      "Important fact: Right to Property used to be the 7th Fundamental Right, until the 44th Amendment (1978) moved it to Article 300A as a legal right."
    ],
    whyDetails: "Right to Property used to be the 7th Fundamental Right. In 1978 (44th Amendment), it was moved to Article 300A as a legal right — SSC loves asking this!",
    extraExample: "A helpful memory trick: 'E-F-E-R-C-R' (Equality, Freedom, Exploitation, Religion, Culture, Remedies).",
    shortcut: "Article 32 = 'Heart and Soul' of the Constitution (said by Dr. B.R. Ambedkar).",
    commonMistake: "Thinking there are still 7 Fundamental Rights. There are 6 Fundamental Rights today (Property was removed in 1978).",
    step4WorkedExamples: [
      { title: "Example 1 (Constitutional Remedies)", question: "Which Article lets you go directly to the Supreme Court if a Fundamental Right is violated?", steps: ["Match 'going to court for rights' with 'Constitutional Remedies'.", "That is Article 32."], answer: "Article 32" },
      { title: "Example 2 (Child Labour Ban)", question: "Can a factory employ a 12-year-old child?", steps: ["Right against Exploitation (Article 24) bans child labour under age 14."], answer: "No (banned under Art. 24)" },
      { title: "Example 3 (44th Amendment)", question: "Is Right to Property a Fundamental Right today?", steps: ["44th Amendment (1978) removed it from Fundamental Rights and moved it to Article 300A (legal right)."], answer: "No (legal right under Art. 300A)" }
    ],
    step4Worked: {
      question: "Which Article lets you go directly to the Supreme Court if a Fundamental Right is violated?",
      steps: [
        "Match 'going to court for rights' with 'Constitutional Remedies'.",
        "That is the 6th right group: Article 32."
      ],
      answer: "Article 32"
    },
    step5YourTurn: {
      q: "How many Fundamental Rights does the Indian Constitution give today?",
      opts: ["5", "6", "7", "8"],
      ans: 1,
      concept: "Count of Fundamental Rights",
      okWhy: "There are 6 Fundamental Rights today (Right to Property was removed in 1978).",
      wrongWhy: "There used to be 7, but Right to Property was removed in 1978. Now there are 6.",
      simplerQ: {
        q: "Easy check: Can a factory hire a 10-year-old child to work?",
        opts: ["Yes", "No, the law forbids it"],
        ans: 1,
        why: "Right Against Exploitation (Article 24) bans child labour under 14."
      }
    },
    step6Harder: {
      q: "Which Amendment moved the Right to Property out of Fundamental Rights?",
      opts: ["42nd (1976)", "44th (1978)", "61st (1988)", "86th (2002)"],
      ans: 1,
      concept: "44th Amendment",
      okWhy: "The 44th Amendment in 1978 moved Right to Property to Article 300A.",
      wrongWhy: "Remember: 44th Amendment (1978) = Property moved to Article 300A."
    },
    step7SscApp: "Polity gives easy, fast marks in SSC CGL Tier-I and Tier-II. Knowing just the 6 groups + Article 32 + 44th Amendment solves many recurring questions.",
    step8Remember: [
      "There are 6 Fundamental Rights (Articles 14–32).",
      "Equality (14–18) and Freedom (19–22) are the first two.",
      "Article 32 = Supreme Court remedies ('Heart and Soul').",
      "Right to Property was removed in 1978 (44th Amendment)."
    ],
    step9QuickTest: [
      { q: "Which Article is called the 'Heart and Soul' of the Constitution?", opts: ["Art 14", "Art 21", "Art 32", "Art 44"], ans: 2, exp: "Article 32 (Right to Constitutional Remedies)." },
      { q: "Right to Equality covers which Articles?", opts: ["14–18", "19–22", "23–24", "29–30"], ans: 0, exp: "Articles 14 to 18 cover Right to Equality." },
      { q: "Which right bans child labour under age 14?", opts: ["Equality", "Against Exploitation", "Religion", "Culture"], ans: 1, exp: "Right Against Exploitation (Article 24)." }
    ]
  }
];
