import { test, expect } from '@playwright/test';

test.describe('Thanglish → Tamil Conversion Tests (Set 2)', () => {

  // =========================
  // Positive Functional Tests
  // =========================
  const positiveTests = [
    { id: 'pos_fun_0001', input: 'amma enga irukaanga ', expected: 'அம்மா எங்க இருக்காங்க' },
    { id: 'pos_fun_0002', input: 'naan indru romba sandhoshama irukken ', expected: 'நான் இன்று ரொம்ப சந்தோஷமா இருக்கேன்' },
    { id: 'pos_fun_0003', input: 'unga peyar enna ? ', expected: 'உங்க பெயர் என்ன ?' },
    { id: 'pos_fun_0004', input: 'doctor nalaikku varuvaara ', expected: 'டாக்டர் நாளைக்கு வருவாரா' },
    { id: 'pos_fun_0005', input: 'intha book romba paaram aa irukku ', expected: 'இந்த புக் ரொம்ப பாரம் ஆ இருக்கு' },
    { id: 'pos_fun_0006', input: 'naan late aa vandhuten ', expected: 'நான் லேட்டா ஆ வந்துட்டேன்' },
    { id: 'pos_fun_0007', input: 'ava enna paathu sirichaa ', expected: 'அவ என்ன பாத்து சிரிச்சா' },
    { id: 'pos_fun_0008', input: 'satham konjam kammi ', expected: 'சத்தம் கொஞ்சம் கம்மி' },
    { id: 'pos_fun_0009', input: 'unga veedu romba perusa irukku ', expected: 'உங்க வீடு ரொம்ப பெருசா இருக்கு' },
    { id: 'pos_fun_0010', input: 'naan exam ku padichitu irukken ', expected: 'நான் எக்ஸாம் கு படிச்சிட்டு இருக்கேன்' },
    { id: 'pos_fun_0011', input: 'intha padam enakku pidichirukku ', expected: 'இந்த படம் எனக்கு பிடிச்சிருக்கு' },
    { id: 'pos_fun_0012', input: 'weather inru semmaaa irukku ', expected: 'வெஅத்தேர் இன்று செம்மாஆ இருக்கு ' },
    { id: 'pos_fun_0013', input: 'naan bus la office poren ', expected: 'நான் பஸ் ல ஆபீஸ் போறேன்' },
    { id: 'pos_fun_0014', input: 'coffee illa tea edhu venum ', expected: 'காபி இல்ல டி எது வேணும்' },
    { id: 'pos_fun_0015', input: 'avan romba sincere aa work pannuraan ', expected: 'அவன் ரொம்ப சின்சரே ஆ ஒர்க் பண்ணுறான்' },
    { id: 'pos_fun_0016', input: 'unga advice romba helpful aa irundhuchu ', expected: 'உங்க அட்வைஸ் ரொம்ப ஹப்ப்பினுள் ஆ இருந்துச்சு' },
    { id: 'pos_fun_0017', input: 'naan veetla thaniya irukken ', expected: 'நான் வீட்டுல தனியா இருக்கேன்' },
    { id: 'pos_fun_0018', input: 'intha problem easy aa solve aagum ', expected: 'இந்த ப்ரோப்லேம் எஅசி ஆ சொல்லவே ஆகும்' },
    { id: 'pos_fun_0019', input: 'unga phone number anuppunga ', expected: 'உங்க போன் நம்பர் அனுப்புங்க' },
    { id: 'pos_fun_0020', input: 'naan konjam tired aa irukken ', expected: 'நான் கொஞ்சம் டிரேட் ஆ இருக்கேன்' },
    { id: 'pos_fun_0021', input: 'enga meet pannalaam ', expected: 'எங்க மீட் பண்ணலாம்' },
    { id: 'pos_fun_0022', input: 'intha idea super aa irukku ', expected: 'இந்த ஐடியா சூப்பர் ஆ இருக்கு' },
    { id: 'pos_fun_0023', input: 'naan thirutha mattum thaan sonnen ', expected: 'நான் திருத்த மட்டும் தான் சொன்னேன்' },
    { id: 'pos_fun_0024', input: 'unga help ku romba nandri ', expected: 'உங்க ஹெல்ப் கு ரொம்ப நன்றி' }
  ];

  positiveTests.forEach(({ id, input, expected }) => {
    test(`Positive Test ${id}: "${input}" → "${expected}"`, async ({ page }) => {
      test.setTimeout(120000);

      await page.goto('https://tamil.changathi.com/');
      const inputBox = page.locator('#transliterateTextarea');

      await inputBox.fill('');
      await inputBox.type(input, { delay: 80 });
      await page.waitForTimeout(600);

      const convertedText = await inputBox.evaluate(el => el.value.trim());
      await expect(convertedText).toBe(expected);
    });
  });

  // =========================
  // Negative / Robustness Tests
  // =========================
  const negativeTests = [
    { id: 'neg_fun_0001', input: '1234567890 ', expected: '1234567890' },
    { id: 'neg_fun_0002', input: '@#$%^&*( ) ', expected: '@#$%^&*()' },
    { id: 'neg_fun_0003', input: 'naaaaan rombaa happiii ', expected: 'நான் ரொம்ப ஹாப்பி' },
    { id: 'neg_fun_0004', input: 'HelloWorld ', expected: 'ஹலோ வேர்ல்ட்' },
    { id: 'neg_fun_0005', input: '2026-01-31 ', expected: '2026-01-31' },
    { id: 'neg_fun_0006', input: 'HTTP404 error ', expected: 'எச்.டி.டி.பி 404 எரர்' },
    { id: 'neg_fun_0007', input: 'ABC xyz ', expected: 'ஏபிசி எக்ஸ் வை ஸெட்' },
    { id: 'neg_fun_0008', input: 'nan ', expected: 'நான்' },
    { id: 'neg_fun_0009', input: 'Rs 1000/- ', expected: 'ரூ. 1000/-' },
    { id: 'neg_fun_0010', input: 'indha velai romba easyy ', expected: 'இந்த வேலை ரொம்ப ஈஸி' }
  ];

  negativeTests.forEach(({ id, input, expected }) => {
    test(`Negative Test ${id}: "${input}" → "${expected}"`, async ({ page }) => {
      await page.goto('https://tamil.changathi.com/', {
        waitUntil: 'domcontentloaded',
        timeout: 120000
      });

      const inputBox = page.locator('#transliterateTextarea');
      await inputBox.waitFor();

      await inputBox.fill('');
      await inputBox.type(input);
      await page.waitForTimeout(3000);

      const convertedText = await inputBox.evaluate(el => el.value.trim());

      // Negative assertion
      expect(convertedText).not.toBe(expected);
    });
  });
}); 