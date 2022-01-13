/**
 * Returns Cubic Spline utility class.
 * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
 * @version 1.0.19
 * 
 * @link https://github.com/bellwethercoffee/roaster-APP/blob/5ae183940879b2489fc0e35ae5f72566548643d1/utilsLibMod/lib/fmUtils.ts
 * 
 * @param {array} points
 *
 * @return {object}
 */
module.exports = function(points) {
  // Self reference
  var self = this;
  /**
   * Splines.
   * @since 1.0.19
   * @var {array}
   */
  self.splines = [];
  //
  self.splines = self._calculateCurves(points);
  return self;
};