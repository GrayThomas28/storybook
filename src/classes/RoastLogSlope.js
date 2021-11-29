/**
 * Returns Roast Log / Slope class.
 * Has functionality needed to calculate slope
 * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
 * @version 1.0.13
 * 
 * @link https://github.com/bellwethercoffee/roaster-APP/blob/dcf5e60a8ae4a191c4a512b010c19b8a5708294d/serviceIntegrationModule/lib/services/slope.service.ts
 * 
 * @param {array} measurements
 *
 * @return {object}
 */
module.exports = function(measurements) {
  // Self reference
  var self = this;

  /**
   * Roast log measurements.
   * @since 1.0.13
   * 
   * @var {array}
   */
  self.measurements = measurements;
  /**
   * Maps measurements and adds slope prop to each measurement.
   * @since 1.0.13
   */
  self.mapMeasurementsSlope = function() {
    self.measurements.map((measurement, index) => {
      measurement.slope = self._getCalculatedSlope(index);
      return measurement;
    });
  };
  /**
   * Returns the calculated slope for a measurement object.
   * @since 1.0.13
   * 
   * @param {int} index
   * 
   * @return {int}|{float}
   */
  self._getCalculatedSlope = function(index) {
    let range = self._getRange(index - 2, index + 2);
    let slopes = range.map((index) => {
        return self._getSlope(index);
      })
      .filter((slope) => {
        return slope != -10 && slope != 0;
      });
    return slopes.reduce((accumulator, currentValue) => {
      return accumulator + currentValue;
    }, 0) / slopes.length || -10;
  };
  /**
   * Returns a slope value based on the index passed.
   * @since 1.0.13
   * 
   * @param {int} index
   * 
   * @return {int}|{float}
   */
  self._getSlope = function(index) {
    let range = 15;
    if (index < range || index > measurements.length) {
      return -10;
    }
    let trail = self.measurements.slice((index - range), index);
    let firstTemp = trail[0].temp;
    let lastTemp = trail[trail.length - 1].temp;
    let firstTime = trail[0].time;
    let lastTime = trail[trail.length - 1].time;
    let deltaTemp = lastTemp - firstTemp;
    let deltaTime = lastTime - firstTime;
    if (deltaTime == 0) {
      return -10;
    }
    // Express in terms of 30 seconds
    return 30.0 * deltaTemp / deltaTime;
  };
  /**
   * Returns range of integer values in an array.
   * @since 1.0.13
   * 
   * @param {int} from
   * @param {int} to
   * 
   * @return {array}
   */
  self._getRange = function(from, to) {
    let output = [];
    for(let i = from; i <= to; i++) {
        output.push(i);
    }
    return output;
  };
  // Auto-map slopes
  self.mapMeasurementsSlope();
  // Return self
  return self;
};