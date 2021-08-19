// ------------- OPTIONS -------------

export const breakpoints = {
  b1: '500px',
  b2: '501px',
  b3: '900px',
  b4: '901px',
  b5: '1200px',
  b6: '1201px',
}

export const colors = {
  black: '#000000',
  green: {
    g1: '#06D6A0',
    g2: '#7ED6A1',
  },
  grey: {
    g1: '#312F39',
    g2: '#3B3B3B',
    g3: '#828282',
    g4: '#BDBDBD',
    g5: '#F4F5F9',
  },
  purple: {
    p1: '#7876E0',
    p2: '#7C7CB6',
  },
  red: {
    r1: '#EF6749',
    r2: '#ECBEAA',
  },
  white: '#ffffff',
  yellow: '#F9D159',
};

export const radius = {
  r1: '100%',
  r2: '25px',
  r3: '10px',
  r4: '8px',
  r5: '5px',
  r6: '3px',
}

export const typography = {
  lineHeight: {
    lh1: '1.35',
    lh2: '1',
  },
  size: {
    s1: '3.2rem',
    s2: '2.8rem',
    s3: '2.4rem',
    s4: '2rem',
    s5: '1.6rem',
    s6: '1.4rem',
  },
  type: {
    avenirNext: 'AvenirNext',
  },
  weight: {
    w1: '900',
    w2: '700',
    w3: '600',
    w4: '500',
    w5: '400',
    w6: '200',
  },
}


// ------------- DECISIONS -------------
export const mainTheme = {
  backgroundColor: {
    black: colors.grey.g2,
    critical: colors.red.r1,
    grey: colors.grey.g4,
    input: colors.grey.g5,
    light: colors.grey.g5,
    primary: colors.purple.p1,
    secondary: colors.red.r1,
    success: colors.green.g1,
    tertiary: colors.yellow,
    trueBlack: colors.black,
    white: colors.white,
  },

  border: {
    black: colors.grey.g2,
    critical: colors.red.r1,
    grey: colors.grey.g4,
    input: colors.grey.g5,
    primary: colors.purple.p1,
    secondary: colors.red.r1,
    success: colors.green.g1,
    tertiary: colors.yellow,
  },

  borderRadius: {
    circle: radius.r1,
    default: radius.r3,
    large: radius.r2,
    medium: radius.r4,
    small: radius.r5,
    xs: radius.r6,
  },

  breakpoints: {
    mobile: breakpoints.b1,
    tablet: breakpoints.b3,
    tabletMin: breakpoints.b2,
    laptop: breakpoints.b5,
    laptopMin: breakpoints.b4,
    desktopMin: breakpoints.b6,
  },

  font: {
    default: typography.type.avenirNext,
    lineHeight: {
      default: typography.lineHeight.lh1,
      small: typography.lineHeight.lh2,
    },
    size: {
      desktop: {
        h1: typography.size.s1,
        h2: typography.size.s2,
        h3: typography.size.s3,
      },
      mobile: {
        h1: typography.size.s2,
        h2: typography.size.s3,
        h3: typography.size.s4,
      },
      constant: {
        h4: typography.size.s4,
        icon: typography.size.s3,
        text: typography.size.s5,
        textLarge: typography.size.s4,
        textSmall: typography.size.s6,
      },
    },
    weight: {
      heavy: typography.weight.w1,
      bold: typography.weight.w2,
      semibold: typography.weight.w3,
      medium: typography.weight.w4,
      regular: typography.weight.w5,
      light: typography.weight.w6,
    },
  },

  textColor: {
    critical: colors.red.r1,
    default: colors.grey.g2,
    onDark: colors.white,
    grey: colors.grey.g4,
    input: colors.grey.g5,
    primary: colors.purple.p1,
    secondary: colors.red.r1,
    success: colors.green.g1,
    tertiary: colors.yellow,
    white: colors.white,
  },
}
