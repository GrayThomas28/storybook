import FmUtils from './FmUtils';
import CubicSpline from './CubicSpline';

/**
 * Returns Roast reference temperature (interpolation) class.
 * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
 * @version 1.0.19
 * 
 * @link https://github.com/bellwethercoffee/roaster-APP/blob/5ae183940879b2489fc0e35ae5f72566548643d1/utilsLibMod/lib/roastProfile.ts
 * @link https://github.com/bellwethercoffee/bw-ios/blob/9e9d7025b46b726ee7a9534be9e0695b4fdfbe33/Bellwether%20Coffee/Plotter/Model/BWRoastProfile%2BCurvedApproximation.swift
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
    //steps = self._normalizedRoastProfile(steps); // @fixme this method destroys data time looks buggy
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
        evenSteps.push({temp: self._temp(time, profileSteps), time: time})
    }
    if (remainder != 0) {
        evenSteps.push({temp: self._temp(duration, profileSteps), time: duration})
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
    let core = interval ? Math.floor(duration / interval) : 0; //@fixme - fatal if this is zero

    let remainder = Math.floor(duration) - interval * core;
    return {interval, core, remainder};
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
      return {x: step.time, y: step.temp};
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
        point = {temp: currentKeyPoint.temp, time: currentKeyPoint.time};
        currentKeyPointIndex += 1;
      } else {
        point = {temp: cubicSpline.getTemperature(time), time: time};
      }

      time += step;

      resultSteps.push(point);
    }
    return resultSteps;
  };
  /**
   * Returns normalized profile steps.
   * @since 1.0.19
   * 
   * @param {array} profileSteps
   * 
   * @return {array}
   */
  self._normalizedRoastProfile = function(profileSteps) {
    var normalizedSteps = [];
    for (let i = 0; i < profileSteps.length - 1; i++) {
      let currentStep = profileSteps[i];
      let nextStep = profileSteps[i + 1];
      let normalizedStep = {temp: currentStep.temp, time: nextStep.time - currentStep.time};
      normalizedSteps.push(normalizedStep);
    }
    let lastStep = profileSteps[profileSteps.length - 1];
    if (lastStep) {
      normalizedSteps.push({temp: lastStep.temp, time: 0});
    }
    return normalizedSteps;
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
  /**
   * Retuns profile steps with rounded temperature values.
   * @since 1.0.19
   * 
   * @param {array} steps
   * 
   * @return {array}
   */
  self._roundTemps = function(steps) {
    steps.forEach(step => {
      step.temp = Math.round(step.temp * 10) / 10
    });
    return steps;
  };
  // Return class.
  return self;
};