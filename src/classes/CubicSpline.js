/**
 * Returns Cubic Spline utility class.
 * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
 * @version 1.0.19
 * 
 * @link https://github.com/bellwethercoffee/roaster-APP/blob/5ae183940879b2489fc0e35ae5f72566548643d1/utilsLibMod/lib/cubicSpline.ts
 * 
 * @param {array} points
 *
 * @return {object}
 */
module.exports = function(points) {
  // Self reference
  var self = this;
  /**
   * Returns calculatged curve based on points.
   * @since 1.0.19
   * 
   * @param {array} points
   * 
   * @return {array}
   */
  self._calculateCurves = function(points) {
    let n = points.length
    let x = points.map(point => point.x)
    let y = points.map(point => point.y)
    let s = points.map(point => point.skin);

    var splines = []

    for (let i = 0; i<n; i++) {
      let spline = {x0: x[i], skin: s[i], coeficients: {a: y[i], b: 0, c: 0, d: 0}}
      splines.push(spline)
    }

    splines[0].coeficients.c = 0
    splines[n-1].coeficients.c = 0

    // Resolve 3diagonal quation system with Thomas method
    var alpha = new Array(n-1).fill(0)
    var beta  = new Array(n-1).fill(0)

    for (let i = 1; i<n-1; i++) {
      let hi = x[i] - x[i - 1];
      let hi1 = x[i + 1] - x[i];
      let A = hi;
      let C = 2.0 * (hi + hi1);
      let B = hi1;
      let F = 6.0 * ((y[i + 1] - y[i]) / hi1 - (y[i] - y[i - 1]) / hi);
      let z = (A * alpha[i - 1] + C);
      alpha[i] = -B / z;
      beta[i] = (F - A * beta[i - 1]) / z;
    }

    // Find solution:
    for (let i = n-2; i>=0; i--) {
      splines[i].coeficients.c = alpha[i] * splines[i + 1].coeficients.c + beta[i];
    }

    for (let i = n-1; i>=1; i--) {
      let hi = x[i] - x[i - 1];
      splines[i].coeficients.d = (splines[i].coeficients.c - splines[i - 1].coeficients.c) / hi;
      splines[i].coeficients.b = hi * (2.0 * splines[i].coeficients.c + splines[i - 1].coeficients.c) / 6.0 + (y[i] - y[i - 1]) / hi;
    }

    return splines;
  };

  /**
   * Returns the calculated temperature of a spline.
   * @since 1.0.19
   * 
   * @param {object} spline
   * @param {int}    x
   * 
   * @return {float}
   */
  self._calculateTemperature = function(spline, x) {
    return spline.coeficients.a + spline.coeficients.b * (x - spline.x0) + spline.coeficients.c / 2.0 * Math.pow(x - spline.x0, 2) + spline.coeficients.d / 6.0 * Math.pow(x - spline.x0, 3);
  };
  /**
   * Returns the temperature of a give x point.
   * @since 1.0.19
   * 
   * @param {int} x
   * 
   * @return {float}
   */
  self.getTemperature = function(x) {
    let n = self.splines.length;
    let spline = null;

    if (x <= self.splines[0].x0) {
      spline = self.splines[0];
    } else if (x >= self.splines[n - 1].x0) {
      spline = self.splines[n - 1];
    } else {
      var i = 0;
      var j = n - 1;
      while (i + 1 < j) {
        // let k = i + (j - i) / 2 // Todo this was original line from swift. Discuss with Nate
        let k = i + Math.floor((j - i) / 2);
        if (x <= this.splines[k].x0) {
          j = k;
        } else {
          i = k;
        }
      }
      spline = self.splines[j]
    }
    return self._calculateTemperature(spline, x);
  };
  /**
   * Splines.
   * @since 1.0.19
   * @var {array}
   */
  self.splines = self._calculateCurves(points);
  return self;
};