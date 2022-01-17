import CubicSpline from './../../classes/CubicSpline';

test('CubicSpline::construct', () => {
    // Prepare & run
    let cubicSpline = new CubicSpline([{x:0, y:0, skin: 0}]);
    // Assert
    expect(cubicSpline.splines.length).toBe(1);
});

test('CubicSpline::_calculateCurves()', () => {
    // Prepare
    let points = [
        {x:120, y:50, skin: 120},
        {x:125, y:70, skin: 170},
    ];
    let expectedSplines = [
        {
            coeficients: {a: 50, b: 0, c: 0, d: 0},
            skin: 120,
            x0: 120,
        },
        {
            coeficients: {a: 70, b: 4, c: 0, d: 0},
            skin: 170,
            x0: 125,
        }
    ];
    // Run
    let cubicSpline = new CubicSpline(points);
    // Assert
    expect(cubicSpline.splines).toBeDefined();
    expect(cubicSpline.splines).toEqual(expectedSplines);
});

test('CubicSpline::_calculateTemperature()', () => {
    // Prepare
    let cubicSpline = new CubicSpline([{x:125, y:70, skin: 170}]);
    let spline = {
        coeficients: {a: 70, b: 4, c: 0, d: 0},
        skin: 170,
        x0: 125,
    };
    let x = 130;
    // Run
    let temp = cubicSpline._calculateTemperature(spline, x);
    // Assert
    expect(temp).toBeDefined();
    expect(temp).toBe(90);
});

test('CubicSpline::getTemperature()', () => {
    // Prepare
    let cubicSpline = new CubicSpline([
        {x:120, y:50, skin: 120},
        {x:125, y:70, skin: 170},
    ]);
    let x = 130;
    // Run
    let temp = cubicSpline.getTemperature(x);
    // Assert
    expect(temp).toBeDefined();
    expect(temp).toBe(90);
    expect(cubicSpline.getTemperature(119)).toBe(50);
});