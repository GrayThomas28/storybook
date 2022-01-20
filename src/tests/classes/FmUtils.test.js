import FmUtils from './../../classes/FmUtils';

test('FmUtils::construct', () => {
    // Prepare & run
    let fmUtils = new FmUtils();
    // Assert
    expect(fmUtils).toBeDefined();
});

test('FmUtils::cels100ToCels', () => {
    // Prepare & run
    let fmUtils = new FmUtils();
    // Run
    let cels = fmUtils.cels100ToCels(150);
    // Assert
    expect(cels).toBeDefined();
    expect(cels).toBe(1.5);
});

test('FmUtils::cels100ToFa', () => {
    // Prepare & run
    let fmUtils = new FmUtils();
    // Run
    let fa = fmUtils.cels100ToFa(150);
    // Assert
    expect(fa).toBeDefined();
    expect(fa).toBe(34.7);
});