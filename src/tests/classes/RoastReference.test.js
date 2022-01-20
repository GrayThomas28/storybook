import RoastReference from './../../classes/RoastReference';

test('RoastReference::construct', () => {
    // Prepare & run
    let ref = new RoastReference();
    // Assert
    expect(ref).toBeDefined();
    expect(ref.config).toBeDefined();
    expect(ref.config.maxProfileSteps).toBe(900);
    expect(ref.config.preheatMaxTemperature).toBe(300);
});

test('RoastReference::construct|override', () => {
    // Prepare & run
    let ref = new RoastReference({preheatMaxTemperature:200});
    // Assert
    expect(ref).toBeDefined();
    expect(ref.config).toBeDefined();
    expect(ref.config.maxProfileSteps).toBe(900);
    expect(ref.config.preheatMaxTemperature).toBe(200);
});

test('RoastReference::_roundTemps()', () => {
    // Prepare
    let ref = new RoastReference();
    let steps = [
        {temp: 105.15},
        {temp: 120.5},
        {temp: 135.7856},
        {temp: 140},
    ];
    let expected  = [
        {temp: 105.2},
        {temp: 120.5},
        {temp: 135.8},
        {temp: 140.0},
    ];
    // Run
    let rounded = ref._roundTemps(steps);
    // Assert
    expect(rounded).toBeDefined();
    expect(rounded).toEqual(expected);
});

test('RoastReference::_roundTemps()', () => {
    // Prepare
    let ref = new RoastReference();
    let steps = [
        {temp: 105.15},
        {temp: 120.5},
        {temp: 135.7856},
        {temp: 140},
    ];
    let expected  = [
        {temp: 105.2},
        {temp: 120.5},
        {temp: 135.8},
        {temp: 140.0},
    ];
    // Run
    let rounded = ref._roundTemps(steps);
    // Assert
    expect(rounded).toBeDefined();
    expect(rounded).toEqual(expected);
});

test('RoastReference::_validateSteps()', () => {
    // Prepare
    let ref = new RoastReference();
    let steps = [
        {temp: 105.15},
        {temp: 120.5},
    ];
    // Run
    ref._validateSteps(steps);
    // Assert
    expect(ref).toBeDefined();
});

test('RoastReference::_validateSteps()|ROAST_PROFILE_TOO_MANY_STEPS_ERROR', () => {
    // Prepare
    let ref = new RoastReference({maxProfileSteps:1});
    let steps = [
        {temp: 105.15},
        {temp: 120.5},
    ];
    // Run
    try {
        ref._validateSteps(steps);
    } catch (e) {
        // Assert
        expect(e.message).toMatch('ROAST_PROFILE_TOO_MANY_STEPS_ERROR! Allowed maximum - 1, found - 2');
    }
});

test('RoastReference::_temp()', () => {
    // Prepare
    let ref = new RoastReference();
    let steps = [
        {time: 120, temp: 250},
        {time: 200, temp: 320},
        {time: 300, temp: 210},
        {time: 380, temp: 100},
        {time: 450, temp: 50},
    ];
    // Run & Assert
    expect(ref._temp(50, steps)).toBe(250);
    expect(ref._temp(215, steps)).toBe(303.5);
    expect(ref._temp(250, steps)).toBe(265);
    expect(ref._temp(350, steps)).toBe(141.25);
});

test('RoastReference::_calcIntervals()', () => {
    // Prepare
    let ref = new RoastReference();
    let expected = {interval: 7, core: 8, remainder: 6};
    let expected2 = {interval: 7, core: 85, remainder: 5};
    // Run
    let intervals = ref._calcIntervals(10, 62.2);
    let intervals2 = ref._calcIntervals(98, 600);
    // Run & Assert
    expect(intervals).toBeDefined();
    expect(intervals).toEqual(expected);
    expect(intervals2).toBeDefined();
    expect(intervals2).toEqual(expected2);
});

test('RoastReference::_evenIntervals()', () => {
    // Prepare
    let ref = new RoastReference();
    let steps = [
        {time: 120, temp: 250},
        {time: 200, temp: 320},
        {time: 300, temp: 210},
        {time: 380, temp: 100},
        {time: 450, temp: 50},
    ];
    let expected = [
        {time: 0, temp: 250},
        {time: 30, temp: 250},
        {time: 60, temp: 250},
        {time: 90, temp: 250},
        {time: 120, temp: 250},
        {time: 150, temp: 276.25},
        {time: 180, temp: 302.5},
        {time: 210, temp: 309},
        {time: 240, temp: 276},
        {time: 270, temp: 243},
        {time: 300, temp: 210},
        {time: 330, temp: 168.75},
        {time: 360, temp: 127.5},
        {time: 390, temp: 92.85714285714289},
        {time: 420, temp: 71.42857142857144},
        {time: 450, temp: 50},
    ];
    // Run
    let even = ref._evenIntervals(steps, 15);
    // Run & Assert
    expect(even).toBeDefined();
    expect(even).toEqual(expected);
});

test('RoastReference::_curvedRoastProfile()', () => {
    // Prepare
    let ref = new RoastReference();
    let evenSteps = [
        {time: 0, temp: 250},
        {time: 30, temp: 250},
        {time: 60, temp: 250},
        {time: 90, temp: 250},
        {time: 120, temp: 250},
        {time: 150, temp: 276.25},
        {time: 180, temp: 302.5},
        {time: 210, temp: 309},
        {time: 240, temp: 276},
        {time: 270, temp: 243},
        {time: 300, temp: 210},
        {time: 330, temp: 168.75},
        {time: 360, temp: 127.5},
        {time: 390, temp: 92.85714285714289},
        {time: 420, temp: 71.42857142857144},
        {time: 450, temp: 50},
    ];
    let expected = [
        {time: 0, temp: 250},
        {time: 30, temp: 250},
        {time: 60, temp: 250},
        {time: 90, temp: 250},
        {time: 120, temp: 250},
        {time: 150, temp: 276.25},
        {time: 180, temp: 302.5},
        {time: 210, temp: 309},
        {time: 211.76470588235293, temp: 307.98332064396095},
        {time: 240, temp: 276},
        {time: 270, temp: 243},
        {time: 300, temp: 210},
        {time: 330, temp: 168.75},
        {time: 360, temp: 127.5},
        {time: 390, temp: 92.85714285714289},
        {time: 420, temp: 71.42857142857144},
        {time: 450, temp: 50},
    ];
    // Run
    let curved = ref._curvedRoastProfile(evenSteps, 17);
    // Run & Assert
    expect(curved).toBeDefined();
    expect(curved).toEqual(expected);
});

test('RoastReference::_evenIntervals()|curved', () => {
    // Prepare
    let ref = new RoastReference();
    let curvedSteps = [
        {time: 0, temp: 250},
        {time: 30, temp: 250},
        {time: 60, temp: 250},
        {time: 90, temp: 250},
        {time: 120, temp: 250},
        {time: 150, temp: 276.25},
        {time: 180, temp: 302.5},
        {time: 210, temp: 309},
        {time: 211.76470588235293, temp: 307.98332064396095},
        {time: 240, temp: 276},
        {time: 270, temp: 243},
        {time: 300, temp: 210},
        {time: 330, temp: 168.75},
        {time: 360, temp: 127.5},
        {time: 390, temp: 92.85714285714289},
        {time: 420, temp: 71.42857142857144},
        {time: 450, temp: 50},
    ];
    let expected = [
        {time: 0, temp: 250},
        {time: 25, temp: 250},
        {time: 50, temp: 250},
        {time: 75, temp: 250},
        {time: 100, temp: 250},
        {time: 125, temp: 254.375},
        {time: 150, temp: 276.25},
        {time: 175, temp: 298.125},
        {time: 200, temp: 306.8333333333333},
        {time: 225, temp: 292.9911390921043},
        {time: 250, temp: 265},
        {time: 275, temp: 237.5},
        {time: 300, temp: 210},
        {time: 325, temp: 175.625},
        {time: 350, temp: 141.25},
        {time: 375, temp: 110.17857142857139},
        {time: 400, temp: 85.71428571428572},
        {time: 425, temp: 67.85714285714283},
        {time: 450, temp: 50},
    ];
    // Run
    let even = ref._evenIntervals(curvedSteps, 18);
    // Run & Assert
    expect(even).toBeDefined();
    expect(even).toEqual(expected);
});

test('RoastReference::_roundTemps()|even', () => {
    // Prepare
    let ref = new RoastReference();
    let evenSteps = [
        {time: 0, temp: 250},
        {time: 25, temp: 250},
        {time: 50, temp: 250},
        {time: 75, temp: 250},
        {time: 100, temp: 250},
        {time: 125, temp: 254.375},
        {time: 150, temp: 276.25},
        {time: 175, temp: 298.125},
        {time: 200, temp: 306.8333333333333},
        {time: 225, temp: 292.9911390921043},
        {time: 250, temp: 265},
        {time: 275, temp: 237.5},
        {time: 300, temp: 210},
        {time: 325, temp: 175.625},
        {time: 350, temp: 141.25},
        {time: 375, temp: 110.17857142857139},
        {time: 400, temp: 85.71428571428572},
        {time: 425, temp: 67.85714285714283},
        {time: 450, temp: 50},
    ];
    let expected = [
        {time: 0, temp: 250.0},
        {time: 25, temp: 250.0},
        {time: 50, temp: 250.0},
        {time: 75, temp: 250.0},
        {time: 100, temp: 250.0},
        {time: 125, temp: 254.4},
        {time: 150, temp: 276.3},
        {time: 175, temp: 298.1},
        {time: 200, temp: 306.8},
        {time: 225, temp: 293.0},
        {time: 250, temp: 265.0},
        {time: 275, temp: 237.5},
        {time: 300, temp: 210.0},
        {time: 325, temp: 175.6},
        {time: 350, temp: 141.3},
        {time: 375, temp: 110.2},
        {time: 400, temp: 85.7},
        {time: 425, temp: 67.9},
        {time: 450, temp: 50.0},
    ];
    // Run
    let rounded = ref._roundTemps(evenSteps);
    // Run & Assert
    expect(rounded).toBeDefined();
    expect(rounded).toEqual(expected);
});