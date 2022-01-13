/**
 * Returns FmUtils utility class.
 * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
 * @version 1.0.19
 * 
 * @link https://github.com/bellwethercoffee/roaster-APP/blob/5ae183940879b2489fc0e35ae5f72566548643d1/utilsLibMod/lib/fmUtils.ts
 *
 * @return {object}
 */
module.exports = function() {
  // Self reference
  var self = this;
  /**
   * Returns Celcius (100 base) to Farenheight.
   * @since 1.0.19
   * 
   * @param {float} cels100
   * 
   * @return {float}
   */
  self.cels100ToFa = function(cels100) {
    return (self.cels100ToCels(cels100) * 9) / 5 + 32;
  };
  /**
   * Returns Celcius (100 base) to regular Celcius.
   * @since 1.0.19
   * 
   * @param {float} cels100
   * 
   * @return {float}
   */
  self.cels100ToCels = function(cels100) {
    return cels100 / 100;
  };
  return self;
};