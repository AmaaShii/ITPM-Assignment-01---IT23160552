import { test, expect } from "@playwright/test";

// Increase navigation timeout for all tests in this file
test.use({ navigationTimeout: 60000 });

const testCases = [
  {
    id: "Pos_Fun_0001",
    name: "Greeting phrase",
    input: "kohomadha oyaa?",
    expected: "කොහොමද ඔයා?",
  },
  {
    id: "Pos_Fun_0002",
    name: "Mixed-language input",
    input: "ayyaa mata heta meeting ekak thiyenavaa",
    expected: "අය්යා මට හෙට meeting එකක් තියෙනවා",
  },
  {
    id: "Pos_Fun_0003",
    name: "Short request",
    input: "maava iskoolee gihin dhaanna puLuvandha?",
    expected: "මාව ඉස්කෝලේ ගිහින් දාන්න පුළුවන්ද?",
  },
  {
    id: "Pos_Fun_0004",
    name: "Simple sentence",
    input: "api kadeta yanavaa",
    expected: "අපි කඩෙට යනවා",
  },
  {
    id: "Pos_Fun_0005",
    name: "Compound sentence",
    input: "api heta gamata yanavaa, sathiyee ennam",
    expected: "අපි හෙට ගමට යනවා, සතියේ එන්නම්",
  },
  {
    id: "Pos_Fun_0006",
    name: "Question sentence",
    input: "eyaa kohetadha yanee?",
    expected: "එයා කොහෙටද යනේ?",
  },
  {
    id: "Pos_Fun_0007",
    name: "Imperative",
    input: "dhora vahanna",
    expected: "දොර වහන්න",
  },
  {
    id: "Pos_Fun_0008",
    name: "Polite phrase",
    input: "karunaakaralaa balanna",
    expected: "කරුනාකරලා බලන්න",
  },
  {
    id: "Pos_Fun_0009",
    name: "Negative sentence",
    input: "api yannee naehae",
    expected: "අපි යන්නේ නැහැ",
  },
  {
    id: "Pos_Fun_0010",
    name: "Long sentence",
    input: "nimal adha lassana sindhuvak kiyuvaa",
    expected: "නිමල් අද ලස්සන සින්දුවක් කියුවා",
  },
  {
    id: "Pos_Fun_0011",
    name: "Thanks phrase",
    input: "bohoma sthuthiyi",
    expected: "බොහොම ස්තුතියි",
  },
  {
    id: "Pos_Fun_0012",
    name: "Apology phrase",
    input: "karuNaakara samaavenna",
    expected: "කරුණාකර සමාවෙන්න",
  },
  {
    id: "Pos_Fun_0013",
    name: "Instruction sentence",
    input: "potha liyanna",
    expected: "පොත ලියන්න",
  },
  {
    id: "Pos_Fun_0014",
    name: "Request sentence",
    input: "mata vathura tikak dhenna puluvandha?",
    expected: "මට වතුර ටිකක් දෙන්න පුලුවන්ද?",
  },
  {
    id: "Pos_Fun_0015",
    name: "Future tense",
    input: "api labana maasee ennam",
    expected: "අපි ලබන මාසේ එන්නම්",
  },
  {
    id: "Pos_Fun_0016",
    name: "Past tense",
    input: "eyaata prashnayak thibbaa",
    expected: "එයාට ප්‍රශ්නයක් තිබ්බා",
  },
  {
    id: "Pos_Fun_0017",
    name: "Emotional phrase",
    input: "mata harima santhoshayi",
    expected: "මට හරිම සන්තොශයි",
  },
  {
    id: "Pos_Fun_0018",
    name: "Advice sentence",
    input: "dinapatha vyaayaama karanna",
    expected: "ඩිනපත ව්යායාම කරන්න",
  },
  {
    id: "Pos_Fun_0019",
    name: "Motivation",
    input: "obata eya kala haekiyi",
    expected: "ඔබට එය කල හැකියි",
  },
  {
    id: "Pos_Fun_0020",
    name: "Simple chat",
    input: "mokakdha karannee?",
    expected: "මොකක්ද කරන්නේ?",
  },
  {
    id: "Pos_Fun_0021",
    name: "Polite request",
    input: "karuNakaralaa ahuva dhenna",
    expected: "කරුණකරලා අහුව දෙන්න",
  },
  {
    id: "Pos_Fun_0022",
    name: "Simple answer",
    input: "hariyatama",
    expected: "හරියටම",
  },
  {
    id: "Pos_Fun_0023",
    name: "Simple negative",
    input: "narakayi",
    expected: "නරකයි",
  },
  {
    id: "Pos_Fun_0024",
    name: "Simple thanks",
    input: "aadhareniyi",
    expected: "ආදරෙනියි",
  },
];

test.describe("Positive Functional Tests", () => {
  for (const tc of testCases) {
    test(`${tc.id} - ${tc.name}`, async ({ page }) => {
      await page.goto("https://www.swifttranslator.com/", {
        waitUntil: "networkidle",
      });
      const inputArea = page.getByPlaceholder("Input Your Singlish Text Here.");
      const inputSelector =
        'textarea[placeholder="Input Your Singlish Text Here."]';
      await page.fill(inputSelector, "");
      await inputArea.click();
      await inputArea.pressSequentially(tc.input, { delay: 35 });
      await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        if (!el) return;
        el.dispatchEvent(
          new CompositionEvent("compositionend", {
            bubbles: true,
            cancelable: true,
            data: (el as HTMLTextAreaElement).value,
          }),
        );
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }, inputSelector);
      await page.waitForTimeout(2000);
      const outputBox = page.locator('.card:has-text("Sinhala") .bg-slate-50');
      await expect(outputBox).toContainText(tc.expected, { timeout: 15000 });
      const output = await outputBox.textContent();
      expect(output).toContain(tc.expected);
      await page.close();
    });
  }
});
