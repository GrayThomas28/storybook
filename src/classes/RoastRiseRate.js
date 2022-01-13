/**
 * Returns Roast Log / Rise Rate class.
 * Has functionality needed to calculate rate of rise.
 *
 * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
 * @version 1.0.13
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
  self.mapMeasurementsRate = function() {
    self.measurements.map((measurement, index) => {
      measurement.riseRate = self._getTemp(index);
      return measurement;
    });
  };
  /**
   * Returns the temperature at a given index.
   * @since 1.0.13
   * 
   * @param {int} index Starter index position.
   * 
   * @return {float}
   */
  self._getTemp = function(index) {
    var range = [];
    // We blend the results over a range to smooth out the curve
    let blend = 2;
    let from = index - blend;
    let to = index + blend;
    while (from <= to) {
      range.push(from);
      from++;
    }
    let values = range.map(self._temp)
      .filter((temp) => {
        return temp !== 0.0;
      });
    let temp = values.reduce((previousValue, currentValue) => {
      return previousValue + currentValue;
    }, 0) / parseFloat(values.length);
    return isNaN(temp) ? 0.0 : temp;
  };
  /**
   * Returns the temperature at a given index based on measurements range.
   * @since 1.0.13
   * 
   * @param {int} index Starter index position.
   * 
   * @return {float}
   */
  self._temp = function(index) {
    let range = 15;
    if (index < range
      && index >= self.measurements.length
    ) {
      return 0.0;
    }
    // Obtain the range of measurements we care about
    let trail = self.measurements.slice((index - range), index);
    let firstTemp = trail.length && trail[0].temperature
      ? trail[0].temperature
      : (trail.length && trail[0].temp
        ? trail[0].temp
        : 0.0
      );
    let lastTemp = trail.length && trail[trail.length - 1].temperature
      ? trail[trail.length - 1].temperature
      : (trail.length && trail[trail.length - 1].temp
        ? trail[trail.length - 1].temp
        : 0.0
      );
    let firstTime = trail.length && trail[0].time
      ? trail[0].time
      : (trail.length && trail[0].time
        ? trail[0].time
        : 0.0
      );
    let lastTime = trail.length && trail[trail.length - 1].time
      ? trail[trail.length - 1].time
      : (trail.length && trail[trail.length - 1].time
        ? trail[trail.length - 1].time
        : 0.0
      );
    let deltaTemp = lastTemp - firstTemp;
    let deltaTime = lastTime - firstTime;
    if (deltaTime == 0)
      return 0.0;
    // Express in terms of 30 seconds
    return 30.0 * deltaTemp / deltaTime;
  };
  /**
   * Returns last rate of rise value.
   * @since 1.0.13
   * 
   * @param {int} from Starter index position.
   * @param {int} to   Last index position.
   * 
   * @return {array}
   */
  self.lastRORValue = function() {
    var index = self.measurements.length - 1;
    while (index > 0) {
      let ror = self._temp(index);
      if (isNaN(ror)) {
        index--;
      } else {
        return ror;
      }
    }
    return 0.0;
  };
  // Auto-map slopes
  self.mapMeasurementsRate();
  // Return self
  return self;
};