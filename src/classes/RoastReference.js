import FmUtils from './FmUtils';
import CubicSpline from './CubicSpline';
/**
 * Returns Roast reference temperature (interpolation) class.
 * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
 * @version 1.0.19
 * 
 * @link https://github.com/bellwethercoffee/roaster-APP/blob/5ae183940879b2489fc0e35ae5f72566548643d1/utilsLibMod/lib/roastProfile.ts
 * 
 * @param {object} config
 *
 * @return {object}
 */
module.exports = function(config) {
  // Self reference
  var self = this;
  /**
   * FmUtils class instance.
   * @since 1.0.19
   * @var {object}
   */
  self.fmUtils = new FmUtils();
  /**
   * Class options.
   * @since 1.0.19
   * @var object
   */
  self.config = Object.assign({
    maxProfileSteps: 900,
    preheatMaxTemperature: 300,
  }, config);
  /**
   * Returns normalized reference steps.
   * @since 1.0.19
   * 
   * @throws {Error}
   * 
   * @param {array} steps
   * 
   * @return {array}
   */
  self.normalizeSteps = function(steps) {
    steps = self._evenIntervals(steps, 80);
    steps = self._curvedRoastProfile(steps);
    steps = self._evenIntervals(steps);
    steps = self._normalizedRoastProfile(steps);
    self._validateSteps(steps);
    steps = self._roundTemps(steps);
    return steps;
  };
  /**
   * Returns steps, evens step count.
   * @since 1.0.19
   * 
   * @param {array} profileSteps
   * @param {int}   count
   * 
   * @return {array}
   */
  self._evenIntervals = function(profileSteps, count = 98) {
    let duration = profileSteps[profileSteps.length - 1].time;
    let {interval, core, remainder} = self._calcIntervals(count, duration);
    var evenSteps = []
    for (let i = 0; i <= core; i++) {
        let time = i * interval
        evenSteps.push({temp: self._temp(time, profileSteps), time: time, skin: self._skin(time, profileSteps)})
    }
    if (remainder != 0) {
        evenSteps.push({temp: self._temp(duration, profileSteps), time: duration, skin: self._skin(duration, profileSteps)})
    }
    return evenSteps
  };
  /**
   * Returns interval, core and remainder from calculated intervals.
   * @since 1.0.19
   * 
   * @param {int} count
   * @param {int} duration
   * 
   * @return {object}
   */
  self._calcIntervals = function(count, duration) {
    duration = parseFloat(duration)
    //round up to find the interval length
    var interval = Math.ceil(duration / count);
    let core = Math.floor(duration / interval); //@fixme - fatal if this is zero

    let remainder = Math.floor(duration) - interval * core;
    return {interval, core, remainder}
  };
  /**
   * Returns temperature based on current time and steps.
   * @since 1.0.19
   * 
   * @param {int}   current
   * @param {array} profileSteps
   * 
   * @return {float}
   */
  self._temp = function(current, profileSteps) {
    let result;
    for (let i = 0; i < profileSteps.length; i++) {
      if (result)
        break;
      if (profileSteps[i].time >= current) {
        if (i == 0) {
          result = profileSteps[0].temp;
        } else {
          let deltaY = profileSteps[i].temp - profileSteps[i - 1].temp;
          let deltaX = profileSteps[i].time - profileSteps[i - 1].time;
          let m = deltaY / deltaX;
          let k = profileSteps[i].temp - m * profileSteps[i].time;
          result = m * current + k;
        }
      }
    }
    return result;
  };
  /**
   * Returns skin temperature based on current time and steps.
   * @since 1.0.19
   * 
   * @param {int}   current
   * @param {array} profileSteps
   * 
   * @return {float}
   */
  self._skin = function(current, profileSteps) {
    let result;
    for (let i = 0; i < profileSteps.length; i++) {
      if (result)
        break;
      if (profileSteps[i].time >= current) {
        if (i == 0) {
          result = profileSteps[0].skin;
        } else {
          let deltaY = profileSteps[i].skin - profileSteps[i - 1].skin;
          let deltaX = profileSteps[i].time - profileSteps[i - 1].time;
          let m = deltaY / deltaX;
          let k = profileSteps[i].skin - m * profileSteps[i].time;
          result = m * current + k;
        }
      }
    }
    return result;
  };
  /**
   * Returns curved steps.
   * @since 1.0.19
   * 
   * @param {array} profileSteps
   * @param {int}   maxNumberOfSteps
   * 
   * @return {array}
   */
  self._curvedRoastProfile = function(profileSteps, maxNumberOfSteps = 100) {
    if (profileSteps.length === 1) {
      return profileSteps;
    }
    let points = profileSteps.map(step => {
      return {x: step.time, y: step.temp, skin: step.skin};
    })
    let cubicSpline = new CubicSpline(points);

    var resultSteps = [];
    var currentKeyPointIndex = 0;
    var currentKeyPoint = profileSteps[currentKeyPointIndex];
    var time = currentKeyPoint.time;
    let duration = profileSteps[profileSteps.length - 1].time;
    let step = duration / maxNumberOfSteps;

    while (time <= duration && currentKeyPointIndex < profileSteps.length) {
      currentKeyPoint = profileSteps[currentKeyPointIndex];

      let point = null
      if (time <= currentKeyPoint.time && currentKeyPoint.time < time + step) {
        point = {temp: currentKeyPoint.temp, time: currentKeyPoint.time, skin: currentKeyPoint.skin};
        currentKeyPointIndex += 1;
      } else {
        point = {temp: cubicSpline.getTemperature(time), time: time, skin: currentKeyPoint.skin};
      }

      time += step;

      resultSteps.push(point);
    }
    return resultSteps;
  };
  /**
   * Validates roast profile steps.
   * @since 1.0.18
   * 
   * @throws {Error}
   * 
   * @param {array} steps
   */
  self._validateSteps = function(steps) {
    if (steps.length > self.config.maxProfileSteps) {
      throw new Error(`ROAST_PROFILE_TOO_MANY_STEPS_ERROR! Allowed maximum - ${self.config.maxProfileSteps}, found - ${steps.length}`);
    }
    steps.forEach((step, index) => {
      self._validateTemp(index, step.temp);
    });
  };
  /**
   * Validates roast profile step temperature.
   * @since 1.0.18
   * 
   * @throws {Error}
   * 
   * @param {int}   index
   * @param {float} temp
   */
  self._validateTemp = function(index, temp) {
    return;
    temp = parseInt(temp);
    if (index === 0 && temp > self.config.preheatMaxTemperature) {
      throw new Error(`Preheat temperature ${self.fmUtils.cels100ToFa(temp)} is higher than the allowed maximum of ${self.fmUtils.cels100ToFa(self.config.preheatMaxTemperature)}`)
    }
    if (temp > self.config.maxRoastTemperature) {
      throw new Error(`Profile temperature ${self.fmUtils.cels100ToFa(temp)} is higher than the allowed maximum of ${self.fmUtils.cels100ToFa(self.config.maxRoastTemperature)}`)
    }
    if (temp < self.config.minRoastTemperature) {
      throw new Error(`Profile temperature ${self.fmUtils.cels100ToFa(temp)} is lower than the allowed minimum of ${self.fmUtils.cels100ToFa(self.config.minRoastTemperature)}`)
    }
  };
  // Return class.
  return self;
};